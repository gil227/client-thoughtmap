import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export const IconSnbRename = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...props}>
    <path d="M16.5 3.5a2.5 2.5 0 0 1 4 4L8 20l-5 1 1-5Z" />
  </svg>
);

export const IconSnbRenameDone = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...props}>
    <path d="M4.5 12.5 10 18 20 6.5" />
  </svg>
);

export const IconSnbDelete = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...props}>
    <path d="M3.5 6h17M9 6V3.5h6V6M6 6v14.5h12V6" />
  </svg>
);

export const IconSnbCreate = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} width={26} height={26} {...props}>
    <path d="M12 2v20M2 12h20" />
  </svg>
);
