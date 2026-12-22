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

export const IconLoginEmail = ({ bgColor }: { bgColor?: string }) => (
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

export const IconLoginPassword = ({ bgColor }: { bgColor?: string }) => (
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

export const IconLoginEye = ({
  isOpen = false,
  onClick,
}: {
  isOpen?: boolean;
  onClick: () => void;
}) => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#929094"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{
        cursor: "pointer",
        position: "absolute",
        right: "20px",
        transform: "translateY(1px)",
      }}
      onClick={onClick}
    >
      {isOpen ? (
        <>
          <path d="M2 12C7 5 17 5 22 12C17 19 7 19 2 12Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      ) : (
        <>
          <path d="M2 9C7 15 17 15 22 9" />
          <path d="M5.5 12L3.5 15.5" />
          <path d="M12 13.5V18" />
          <path d="M18.5 12L20.5 15.5" />
        </>
      )}
    </svg>
  );
};
