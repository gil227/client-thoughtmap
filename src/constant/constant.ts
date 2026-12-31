export const DOMAIN = {
  // DATA_BASE:'https://server-thoughtmap.onrender.com'
  DATA_BASE: import.meta.env.VITE_API_URL,
};

export const CLIENT_SNB = {
  WIDTH: 300,
};

export const API_PASS = {
  LOGIN: DOMAIN.DATA_BASE + "/auth/login",
  SIGN_UP: DOMAIN.DATA_BASE + "/auth/signup",
  AUTH_ME: DOMAIN.DATA_BASE + "/auth/me",
  AUTH_ME_REFRESH: DOMAIN.DATA_BASE + "/auth/refresh",
  CANVAS_LIST: DOMAIN.DATA_BASE + "/canvases",
};

export const CLIENT_PASS = {
  LOGIN: "/",
  SIGN_UP: "/signup",
  CANVAS: "/canvas",
};

export const DASHBOARD = {
  MIN: -10000,
  MAX: 10000,
  GRID: 10,
  MIN_SCALE: 0.1,
  MAX_SCALE: 5,
  ZOOM_SPEED: 0.02,
  RULER_BG_HEIGHT: 40,
  //RULER_LONG_HEIGHT는 최소0, 최대1
  RULER_LONG_HEIGHT: 0.6,
};

export const QUERY_KEY = {
  CANVAS_LIST: "canvasList",
  CANVAS_DISPATCH: "canvasDispatched",
  CANVAS_NODES: (canvasId: string) => ["canvasNodes", canvasId],
};

export const NODE = {
  WIDTH_PRESET: (type: "S" | "L") => {
    if (type === "S") return 200;
    return 320;
  },
  ADD_BUTTON_SIZE: 24,
  PADDING: 16,
  BASE_BG: "#1C1C21",
  BASE_BORDER_COLOR: "#2C2C33",
  MAX_HEIGHT: 500,
  TYPE_IMAGE_BASE_HEIGHT: 250,
  TYPE_TEXT_PLACEHOLDER: "내용을 입력해 주세요",
  ROUND: 5,
  MAX_TEXT_LINE: 4,
  FONT_FAMILY: "Pretendard Variable, sans-serif",
  FONT_LETTER_SPACING: "-0.08em",
  FONT_LINE_HEIGHT: 22,
  FONT_TITLE: "600 15px",
  FONT_TEXT: "400 13px",
  FONT_TITLE_TEXT_SPACING: 5,
  FONT_COLOR_TITLE: "#F4F4F5",
  FONT_COLOR_TEXT: "#A1A1AA",
  LINE_COLOR: "#27272D",
  ICON_SIZE: 14,
} as const;
