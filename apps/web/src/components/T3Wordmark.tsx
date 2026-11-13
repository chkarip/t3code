import type { SVGProps } from "react";

/** Polyphemus fork: the single-eye mark replaces the T3 wordmark everywhere it is used. */
export function T3Wordmark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 5.5C6.9 5.5 3 9.6 2 12c1 2.4 4.9 6.5 10 6.5s9-4.1 10-6.5c-1-2.4-4.9-6.5-10-6.5Zm0 10.2a3.7 3.7 0 1 1 0-7.4 3.7 3.7 0 0 1 0 7.4Z"
        fill="currentColor"
      />
    </svg>
  );
}
