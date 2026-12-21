import styled from "@emotion/styled";
import { NODE } from "@src/constant/constant.ts";

export const LoginStyles = {
  Wrapper: {
    section: styled.section({
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      backgroundImage: "radial-gradient(#212124 1px, #0F0F12 1px)",
      backgroundSize: "24px 24px",
      height: "100vh",
    }),
    article: styled.article({
      display: "flex",
      width: "410px",
      flexDirection: "column",
      background: "#18181D",
      overflow: "hidden",
    }),
    filed: styled.div({
      padding: "40px 40px 30px 40px",
      border: `1px solid ${NODE.BASE_BORDER_COLOR}`,
    }),
    Title: styled.h2({
      textAlign: "center",
      marginBottom: "42px",
    }),
  },

  Container: {
    label: styled.label({
      display: "flex",
      padding: "10px 10px 10px 14px",
      border: `1px solid ${NODE.BASE_BORDER_COLOR}`,
      borderTopLeftRadius: "2px",
      borderTopRightRadius: "2px",
      "+ label": {
        borderTop: "none",
        borderRadius: 0,
        borderBottomLeftRadius: "2px",
        borderBottomRightRadius: "2px",
      },
      input: {
        border: "none",
        background: "transparent",
        color: "#E4E1E6",
        outline: "none",
      },
    }),
  },

  Text: {
    Title: styled.strong({
      fontWeight: `bold`,
      fontSize: "16px",
      color: "#fff",
    }),
    Disclaimer: styled.p({
      fontWeight: "400",
      fontSize: "13px",
      color: "#929094",
      marginTop: "8px",
    }),
  },

  Input: {
    email: styled.input({}),
    password: styled.input({}),
  },
};
