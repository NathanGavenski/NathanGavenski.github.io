import "./TrajectoryFigure.scss";
import React from "react";
import { usePreferences } from "../../services/PreferencesService";

// Imitation, then generalisation, told with two mazes (the world of the Labyrinth benchmark):
// 1. Training maze: the expert's route is observed as a trail of states (the dots), and the
//    agent learns by following it.
// 2. New maze: one the agent has never seen. It finds its own way to the goal.

const CELL = 32;
const PAD = 4;
// Small seeded generator: a seed always gives the same maze, so a known good one can be kept.
function random(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function neighbours(id, cols, rows) {
  const c = id % cols;
  const r = Math.floor(id / cols);
  const list = [];
  if (c > 0) list.push(id - 1);
  if (c < cols - 1) list.push(id + 1);
  if (r > 0) list.push(id - cols);
  if (r < rows - 1) list.push(id + cols);
  return list;
}

const edge = (a, b) => (a < b ? `${a}|${b}` : `${b}|${a}`);

// Depth-first maze, then some dead ends opened up so routes are short enough to read.
function makeMaze(cols, rows, seed) {
  const rand = random(seed);
  const open = new Set();
  const seen = new Set([0]);
  const stack = [0];
  while (stack.length) {
    const id = stack[stack.length - 1];
    const next = neighbours(id, cols, rows).filter((n) => !seen.has(n));
    if (!next.length) {
      stack.pop();
      continue;
    }
    const n = next[Math.floor(rand() * next.length)];
    open.add(edge(id, n));
    seen.add(n);
    stack.push(n);
  }
  for (let id = 0; id < cols * rows; id++) {
    const around = neighbours(id, cols, rows);
    const exits = around.filter((n) => open.has(edge(id, n)));
    if (exits.length === 1 && rand() < 0.6) {
      const closed = around.filter((n) => !open.has(edge(id, n)));
      open.add(edge(id, closed[Math.floor(rand() * closed.length)]));
    }
  }
  return open;
}

function shortestRoute(open, cols, rows, from, to) {
  const previous = new Map([[from, null]]);
  const queue = [from];
  while (queue.length) {
    const id = queue.shift();
    if (id === to) break;
    for (const n of neighbours(id, cols, rows)) {
      if (!previous.has(n) && open.has(edge(id, n))) {
        previous.set(n, id);
        queue.push(n);
      }
    }
  }
  const route = [];
  for (let id = to; id !== null; id = previous.get(id)) route.unshift(id);
  return route;
}

function wallsPath(open, cols, rows, startRow, goalRow) {
  const x = (c) => PAD + c * CELL;
  const y = (r) => PAD + r * CELL;
  let d = `M${x(0)} ${y(0)}H${x(cols)}M${x(0)} ${y(rows)}H${x(cols)}`;
  // Outer walls, with an entrance at the start and an exit at the goal.
  for (let r = 0; r < rows; r++) {
    if (r !== startRow) d += `M${x(0)} ${y(r)}V${y(r + 1)}`;
    if (r !== goalRow) d += `M${x(cols)} ${y(r)}V${y(r + 1)}`;
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const id = r * cols + c;
      if (c < cols - 1 && !open.has(edge(id, id + 1)))
        d += `M${x(c + 1)} ${y(r)}V${y(r + 1)}`;
      if (r < rows - 1 && !open.has(edge(id, id + cols)))
        d += `M${x(c)} ${y(r + 1)}H${x(c + 1)}`;
    }
  }
  return d;
}

function buildMaze(cols, rows, seed) {
  const row = Math.floor(rows / 2);
  const start = row * cols;
  const goal = row * cols + cols - 1;
  const centre = (id) => [
    PAD + ((id % cols) + 0.5) * CELL,
    PAD + (Math.floor(id / cols) + 0.5) * CELL,
  ];
  const open = makeMaze(cols, rows, seed);
  const points = shortestRoute(open, cols, rows, start, goal).map(centre);

  return {
    width: cols * CELL + PAD * 2,
    height: rows * CELL + PAD * 2,
    walls: wallsPath(open, cols, rows, row, row),
    points,
    path: points.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(""),
    start: centre(start),
    goal: centre(goal),
  };
}

const turns = (points) => {
  let count = 0;
  for (let i = 2; i < points.length; i++) {
    const [ax, ay] = points[i - 2];
    const [bx, by] = points[i - 1];
    const [cx, cy] = points[i];
    if (bx - ax !== cx - bx || by - ay !== cy - by) count++;
  }
  return count;
};

// New mazes on every visit. A maze is kept only if its route reads well: it winds, but is
// not much longer than the maze. Usually the first or second try passes; each takes about
// 0.1 ms. After 50 failed tries (vanishingly rare) a known good maze is used instead.
function randomMaze(cols, rows, fallbackSeed) {
  for (let attempt = 0; attempt < 50; attempt++) {
    const maze = buildMaze(cols, rows, Math.floor(Math.random() * 2 ** 31));
    const length = maze.points.length / cols;
    if (length >= 1.3 && length <= 1.9 && turns(maze.points) >= cols * 0.6) return maze;
  }
  return buildMaze(cols, rows, fallbackSeed);
}

// Each maze has more columns on wider screens, so cells stay the same size.
// Built once per page load, so the mazes stay the same while browsing the site.
const plots = [
  { query: "(min-width: 90rem)", cols: 20, fallbackSeeds: [36, 76] },
  { query: "(min-width: 40.001rem)", cols: 16, fallbackSeeds: [136, 97] },
  { query: "all", cols: 8, fallbackSeeds: [132, 79] },
].map(({ query, cols, fallbackSeeds }) => ({
  query,
  plot: {
    key: cols,
    training: randomMaze(cols, 5, fallbackSeeds[0]),
    unseen: randomMaze(cols, 5, fallbackSeeds[1]),
  },
}));

const currentPlot = () =>
  plots.find(({ query }) => window.matchMedia(query).matches).plot;

function usePlot() {
  const [plot, setPlot] = React.useState(currentPlot);
  React.useEffect(() => {
    const queries = plots.map(({ query }) => window.matchMedia(query));
    const update = () => setPlot(currentPlot());
    queries.forEach((query) => query.addEventListener("change", update));
    return () =>
      queries.forEach((query) => query.removeEventListener("change", update));
  }, []);
  return plot;
}

function useReducedMotion() {
  const query = "(prefers-reduced-motion: reduce)";
  const [reduced, setReduced] = React.useState(
    () => window.matchMedia(query).matches,
  );
  React.useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setReduced(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

// Sequence (ms): the expert's states appear, the agent follows them, then solves the new maze.
const STATES_START = 300;
const STATES_LENGTH = 1000;
const ROLLOUTS = [
  { maze: "training", delay: 1500, duration: 2000 },
  { maze: "unseen", delay: 3900, duration: 2200 },
];

const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

// One clock drives both the line and the agent's dot, so the dot always sits at the line's tip.
function useRollouts(refs, plot, reduced) {
  React.useEffect(() => {
    const runs = ROLLOUTS.map((rollout) => {
      const { line, agent } = refs[rollout.maze];
      return {
        ...rollout,
        line: line.current,
        agent: agent.current,
        length: line.current.getTotalLength(),
      };
    });
    const startedAt = performance.now();
    let frame;

    const draw = (now) => {
      const elapsed = reduced ? Infinity : now - startedAt;
      let running = false;
      for (const run of runs) {
        const progress = ease(
          Math.min(Math.max((elapsed - run.delay) / run.duration, 0), 1),
        );
        if (elapsed < run.delay + run.duration) running = true;
        run.line.style.strokeDashoffset = String(1 - progress);
        const point = run.line.getPointAtLength(run.length * progress);
        run.agent.setAttribute("cx", point.x);
        run.agent.setAttribute("cy", point.y);
        run.agent.style.opacity = elapsed >= run.delay ? "1" : "0";
      }
      if (running) frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [refs, plot, reduced]);
}

function Maze({ maze, refs, showStates, caption }) {
  const step = STATES_LENGTH / maze.points.length;
  return (
    <div className="trajectory__panel">
      <svg
        className="trajectory__maze"
        viewBox={`0 0 ${maze.width} ${maze.height}`}
        aria-hidden="true"
        focusable="false"
      >
        <path className="trajectory__walls" d={maze.walls} />
        {showStates && (
          <g className="trajectory__states">
            {maze.points.map(([x, y], index) => (
              <circle
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                r="4.5"
                style={{ animationDelay: `${STATES_START + index * step}ms` }}
              />
            ))}
          </g>
        )}
        <circle
          className="trajectory__goal"
          cx={maze.goal[0]}
          cy={maze.goal[1]}
          r="11"
        />
        <path
          ref={refs.line}
          className="trajectory__learner"
          d={maze.path}
          pathLength="1"
        />
        <circle
          className="trajectory__start"
          cx={maze.start[0]}
          cy={maze.start[1]}
          r="6"
        />
        <circle
          ref={refs.agent}
          className="trajectory__agent"
          cx={maze.start[0]}
          cy={maze.start[1]}
          r="6.5"
        />
      </svg>
      <p className="trajectory__caption">{caption}</p>
    </div>
  );
}

function TrajectoryFigure() {
  const { t } = usePreferences();
  const plot = usePlot();
  const reduced = useReducedMotion();
  const refs = React.useMemo(
    () => ({
      training: { line: React.createRef(), agent: React.createRef() },
      unseen: { line: React.createRef(), agent: React.createRef() },
    }),
    [],
  );
  useRollouts(refs, plot, reduced);

  return (
    <figure className="trajectory" aria-labelledby="trajectory-title">
      <p id="trajectory-title" className="trajectory__title">
        {t("fig.title")}
      </p>
      <div className="trajectory__mazes" key={plot.key}>
        <Maze
          maze={plot.training}
          refs={refs.training}
          showStates
          caption={t("fig.training")}
        />
        <Maze maze={plot.unseen} refs={refs.unseen} caption={t("fig.unseen")} />
      </div>
    </figure>
  );
}

export default TrajectoryFigure;
