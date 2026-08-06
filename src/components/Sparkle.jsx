/** The four-point star from the wordmark, reused as a UI ornament. */
export default function Sparkle({ className = "", ...rest }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" {...rest}>
      <path
        fill="currentColor"
        d="M50,2 C55.5,42.5 57.5,44.5 98,50 C57.5,55.5 55.5,57.5 50,98 C44.5,57.5 42.5,55.5 2,50 C42.5,44.5 44.5,42.5 50,2 Z"
      />
    </svg>
  );
}
