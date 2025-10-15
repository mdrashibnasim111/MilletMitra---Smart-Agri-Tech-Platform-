import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 22v-2a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2" />
      <path d="M12 18V12" />
      <path d="M12 12c4 0 6-2 6-6c0-2-2-4-4-4s-4 2-4 4c0 4 2 6 6 6Z" />
      <path d="M12 12c-4 0-6-2-6-6c0-2 2-4 4-4s4 2 4 4c0 4-2 6-6 6Z" />
    </svg>
  );
}

export function TractorIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <path d="M3 4H5.23a2 2 0 0 1 1.77.78l2.5 3.34A2 2 0 0 0 11.23 9H13" />
            <path d="M13 9H14.5" />
            <path d="M13 9L11 13" />
            <path d="M14 18h-4" />
            <path d="M18 18h-2" />
            <circle cx="7" cy="18" r="3" />
            <circle cx="16" cy="18" r="3" />
            <path d="M10 15h0" />
            <path d="M8 12h3" />
            <path d="m11 13-2-5" />
        </svg>
    )
}
