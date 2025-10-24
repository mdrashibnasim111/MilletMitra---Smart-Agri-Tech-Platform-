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
      <path d="M14 11a2.5 2.5 0 0 0-3.5 0" />
      <path d="M16.5 13.5a2.5 2.5 0 0 0-3.5 0" />
      <path d="M11.5 8.5a2.5 2.5 0 0 0-3.5 0" />
      <path d="M9 6a2.5 2.5 0 0 0-3.5 0" />
      <path d="M14 16.5c-3 3-6 3-6 3s0-3 3-6c3-3 6-3 6-3s0 3-3 6" />
      <path d="M11.5 22c3.5 0 3.5-3.5 3.5-3.5s-3.5 0-3.5-3.5" />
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
