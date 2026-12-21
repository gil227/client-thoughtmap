import styled from "@emotion/styled";

const Bg = {
  circle: styled.span<{ bg: string | undefined }>(({ bg }) => ({
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    marginRight: "16px",
    backgroundColor: bg ?? "#2A2A2D",
  })),
};

export const IconLoginEmail = ({
  bgColor,
}: {
  bgColor: string | undefined;
}) => (
  <Bg.circle bg={bgColor}>
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#D0BCFF"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="m3 6 9 6 9-6" />
    </svg>
  </Bg.circle>
);

export const IconLoginPassword = ({
  bgColor,
}: {
  bgColor: string | undefined;
}) => (
  <Bg.circle bg={bgColor}>
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#D0BCFF"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="5" y="10" width="14" height="11" rx="1" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <circle cx="12" cy="15.5" r="1.5" fill="#D0BCFF" stroke="none" />
    </svg>
  </Bg.circle>
);
