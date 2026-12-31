import React from "react";

// Flags are drawn as SVG rather than emoji: Windows browsers show flag emoji as two letters.
export function UnitedKingdomFlag() {
  return (
    <svg className="flag" viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <clipPath id="flag-uk-shape">
        <path d="M0 0v30h60V0z" />
      </clipPath>
      <clipPath id="flag-uk-diagonals">
        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
      </clipPath>
      <g clipPath="url(#flag-uk-shape)">
        <path d="M0 0v30h60V0z" fill="#012169" />
        <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
        <path d="M0 0l60 30m0-30L0 30" clipPath="url(#flag-uk-diagonals)" stroke="#C8102E" strokeWidth="4" />
        <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
        <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

export function BrazilFlag() {
  return (
    <svg className="flag" viewBox="0 0 30 20" aria-hidden="true" focusable="false">
      <clipPath id="flag-br-globe">
        <circle cx="15" cy="10" r="5.25" />
      </clipPath>
      <rect width="30" height="20" fill="#009C3B" />
      <path d="M15 2.2 27.4 10 15 17.8 2.6 10z" fill="#FFDF00" />
      <circle cx="15" cy="10" r="5.25" fill="#002776" />
      <path d="M9.5 8.6q6-1.6 11.2 2.4" stroke="#fff" strokeWidth="1" fill="none" clipPath="url(#flag-br-globe)" />
    </svg>
  );
}
