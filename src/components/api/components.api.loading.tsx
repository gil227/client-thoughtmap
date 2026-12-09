import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { NODE } from "@src/constant/constant.ts";

const dotPulse = keyframes({
  "0%, 80%, 100%": { opacity: 0.25, transform: "scale(0.7)" },
  "40%": { opacity: 1, transform: "scale(1)" },
});

const S = {
  Loading: styled.span({
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
    background: "rgba(10,10,12,0.6)",
    zIndex: 999,
    backdropFilter: "blur(4px)",
  }),
  Dot: styled.circle<{ delay: number }>(({ delay }) => ({
    animation: `${dotPulse} 1.2s ease-in-out ${delay}s infinite`,
    transformBox: "fill-box",
    transformOrigin: "center",
  })),
};

export const ComponentsApiLoading = () => {
  return (
    <S.Loading role="status" aria-label="로딩 중">
      <svg
        width="56"
        height="16"
        viewBox="0 0 56 16"
        fill={NODE.FONT_COLOR_TITLE}
        aria-hidden
      >
        <S.Dot cx="8" cy="8" r="5" delay={0} />
        <S.Dot cx="28" cy="8" r="5" delay={0.15} />
        <S.Dot cx="48" cy="8" r="5" delay={0.3} />
      </svg>
    </S.Loading>
  );
};
