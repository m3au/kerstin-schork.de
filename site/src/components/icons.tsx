type IconProps = { className?: string };

export function IconEnvelope({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-11Zm2.2-.5 5.8 4.35L17.8 6h-11.6ZM6 8.24V17.5c0 .55.45 1 1 1h10c.55 0 1-.45 1-1V8.24l-5.2 3.9a1.25 1.25 0 0 1-1.6 0L6 8.24Z"
      />
    </svg>
  );
}

export function IconPhone({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M8.1 3.2c.3-.7 1-.9 1.6-.7l2.4 1c.6.3.9 1 .7 1.6l-.7 2.1a1.2 1.2 0 0 0 .4 1.2l2.2 2.2c.3.3.8.4 1.2.2l2.1-.7c.6-.2 1.3.1 1.6.7l1 2.4c.2.6 0 1.3-.6 1.6l-1.9 1.1c-1.5.9-3.4.7-4.9-.3-2.2-1.4-4.5-3.6-6.8-6.8-1.1-1.5-1.3-3.4-.4-4.9l1.1-1.9Z"
      />
    </svg>
  );
}

export function IconMotionReduce({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M12 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7V3Zm1 5v6.17l4.24 4.24-1.41 1.42L10 14.34V8h3Z"
      />
    </svg>
  );
}