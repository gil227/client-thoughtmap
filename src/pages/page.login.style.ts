import styled from "@emotion/styled";
import { NODE } from "@src/constant/constant.ts";
import { Link } from "react-router";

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
    label: styled.label<{ outline?: string }>(({ outline }) => ({
      position: "relative",
      display: "flex",
      padding: "10px 10px 10px 14px",
      border: `1px solid ${outline ?? NODE.BASE_BORDER_COLOR}`,
      zIndex: outline ? "1" : "unset",
      borderTopLeftRadius: "2px",
      borderTopRightRadius: "2px",
      "+ label": {
        position: "relative",
        alignItems: "center",
        marginTop: "-1px",
        borderRadius: 0,
        ":last-of-type": {
          borderBottomLeftRadius: "2px",
          borderBottomRightRadius: "2px",
        },
      },
      input: {
        border: "none",
        width: "100%",
        background: "transparent",
        color: "#E4E1E6",
        outline: "none",
        fontSize: "14px",
        paddingRight: "10px",
      },
    })),
    join: styled.p({
      marginTop: "100px",
      paddingTop: "28px",
      borderTop: "1px solid #27272D",
      display: "flex",
      justifyContent: "space-between",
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
    Validate: styled.p({
      fontWeight: "400",
      fontSize: "10px",
      color: "#929094",
      marginTop: "3px",
    }),
  },

  Input: {
    email: styled.input({}),
    password: styled.input({}),
  },

  Submit: {
    button: styled.button({
      display: "block",
      marginLeft: "auto",
      marginTop: "26px",
      background: "#302943",
      fontSize: "14px",
      padding: "7px 26px",
      color: "#D0BCFF",
      borderRadius: "30px",
      fontWeight: "700",
    }),
  },

  Join: {
    button: styled(Link)({
      fontSize: "14px",
      color: "#D0BCFF",
      textDecoration: "underline",
    }),
    disclaimer: styled.p({
      fontSize: "13px",
      color: "#929094",
    }),
  },
};
