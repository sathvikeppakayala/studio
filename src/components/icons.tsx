import type { SVGProps } from "react";

export function MindEaseLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z"
        className="stroke-primary fill-primary/20"
        strokeWidth="1.5"
      />
      <path
        d="M8.5 10.5C8.5 10.5 9.5 9 12 9C14.5 9 15.5 10.5 15.5 10.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
       <path
        d="M12 13C11.4477 13 11 13.4477 11 14C11 14.5523 11.4477 15 12 15C12.5523 15 13 14.5523 13 14C13 13.4477 12.5523 13 12 13Z"
        fill="currentColor"
      />
    </svg>
  );
}
