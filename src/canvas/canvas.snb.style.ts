import styled from "@emotion/styled";
import { NavLink } from "react-router";
import { CLIENT_SNB, NODE } from "@src/constant/constant.ts";

const COLOR = {
  POINT: "#A78BFA",
  LINE: "#3A3A42",
  DELETE: "#D9482B",
};

export const CanvasSnbStyles = {
  Wrapper: {
    section: styled.section({
      flex: `0 0 ${CLIENT_SNB.WIDTH}px`,
      position: "relative",
      display: "flex",
      flexDirection: "column",
      height: "100vh",
      padding: "44px 24px 32px 24px",
      background: "#0F0F12",
    }),
    list: styled.div({
      flex: 1,
      minHeight: 0,
      marginTop: "46px",
      overflowY: "auto",
    }),
  },

  Logo: {
    wrapper: styled.h1({
      paddingRight: "10px",
    }),
    image: styled.img({
      width: "100%",
    }),
  },

  List: {
    ul: styled.ul({
      borderBottom: "1px solid #302943",
    }),
    empty: styled.p({
      padding: "20px 0",
      fontSize: "13px",
      color: NODE.FONT_COLOR_TEXT,
    }),
    create: styled.button({
      display: "block",
      marginTop: "20px",
      marginLeft: "auto",
      marginRight: "4px",
      color: COLOR.POINT,
    }),
  },

  Item: {
    li: styled.li({
      position: "relative",
      borderTop: `1px solid ${COLOR.LINE}`,
      // 수정, 삭제는 선택된 항목이거나 마우스, 키보드로 접근했을 때만 보인다
      "&:hover ul, &:focus-within ul, & > a.active ul": {
        opacity: 1,
      },
    }),
    link: styled(NavLink)({
      display: "block",
      padding: "0 6px 0 20px",
      color: NODE.FONT_COLOR_TITLE,
      "&.active > span": {
        color: COLOR.POINT,
      },
    }),
    number: styled.span({
      position: "absolute",
      top: "5px",
      left: 0,
      fontSize: "11px",
      color: NODE.FONT_COLOR_TEXT,
    }),
    form: styled.form({
      display: "flex",
      alignItems: "center",
      gap: "10px",
      height: "58px",
    }),
    title: styled.strong({
      flex: 1,
      minWidth: 0,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      fontWeight: "600",
      fontSize: "15px",
    }),
    input: styled.input({
      flex: 1,
      minWidth: 0,
      padding: "2px 0",
      border: "none",
      borderBottom: `1px solid ${COLOR.POINT}`,
      outline: "none",
      background: "transparent",
      fontWeight: "600",
      fontSize: "15px",
      color: NODE.FONT_COLOR_TITLE,
    }),
  },

  Action: {
    ul: styled.ul({
      display: "flex",
      alignItems: "center",
      gap: "6px",
      opacity: 0,
    }),
    button: styled.button({
      display: "block",
      padding: "2px",
      color: NODE.FONT_COLOR_TITLE,
    }),
    delete: styled.button({
      display: "block",
      padding: "2px",
      color: COLOR.DELETE,
    }),
  },

  Account: {
    wrapper: styled.div({
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "10px",
      paddingTop: "20px",
      fontSize: "14px",
    }),
    email: styled.span({
      minWidth: 0,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      color: NODE.FONT_COLOR_TEXT,
    }),
    logout: styled.button({
      flexShrink: 0,
      fontWeight: "600",
      color: NODE.FONT_COLOR_TITLE,
      textDecoration: "underline",
      textUnderlineOffset: "3px",
    }),
  },
};
