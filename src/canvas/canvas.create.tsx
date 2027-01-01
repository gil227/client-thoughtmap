import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import WithCredentialFetch from "@src/util/util.credential.fetch.ts";
import { API_PASS, NODE, QUERY_KEY } from "@src/constant/constant.ts";
import FramePopupCreate from "@src/components/frame/frame.popup.create.tsx";

const MAX_NAME_LENGTH = 30;

const COLOR = {
  POINT: "#A78BFA",
  POINT_HOVER: "#BBA5FD",
  ERROR: "#F87171",
};

type TFieldState = "base" | "active" | "error";

const FIELD_STYLE: Record<TFieldState, { border: string; ring: string }> = {
  base: { border: "#3A3A42", ring: "none" },
  active: {
    border: COLOR.POINT,
    ring: "0 0 0 3px rgb(167 139 250 / 0.25)",
  },
  error: {
    border: COLOR.ERROR,
    ring: "0 0 0 3px rgb(248 113 113 / 0.25)",
  },
};

const spin = keyframes({
  to: { transform: "rotate(360deg)" },
});

const Text = {
  Title: styled.h2({
    fontWeight: "bold",
    fontSize: "18px",
    lineHeight: "22px",
    color: "#fff",
  }),
  Row: styled.div({
    display: "flex",
    justifyContent: "space-between",
    gap: "10px",
    marginTop: "8px",
    fontSize: "14px",
    lineHeight: "18px",
    color: NODE.FONT_COLOR_TEXT,
  }),
  Info: styled.p<{ isWarning: boolean }>(({ isWarning }) => ({
    display: "flex",
    alignItems: "center",
    gap: "5px",
    color: isWarning ? COLOR.ERROR : undefined,
  })),
  Count: styled.span<{ isWarning: boolean }>(({ isWarning }) => ({
    color: isWarning ? COLOR.ERROR : undefined,
  })),
};

const Field = {
  wrapper: styled.div<{ fieldState: TFieldState }>(({ fieldState }) => ({
    display: "flex",
    alignItems: "center",
    height: "54px",
    marginTop: "16px",
    padding: "0 5px 0 20px",
    border: `1px solid ${FIELD_STYLE[fieldState].border}`,
    borderRadius: "27px",
    background: "#141418",
    boxShadow: FIELD_STYLE[fieldState].ring,
  })),
  input: styled.input({
    flex: 1,
    minWidth: 0,
    marginRight: "8px",
    border: "none",
    outline: "none",
    background: "transparent",
    fontSize: "15px",
    color: NODE.FONT_COLOR_TITLE,
    "::placeholder": {
      color: "#85858F",
    },
    ":read-only": {
      color: "#85858F",
    },
  }),
  button: styled.button<{ isLoading: boolean }>(({ isLoading }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: "88px",
    height: "42px",
    borderRadius: "21px",
    background: COLOR.POINT,
    fontWeight: "700",
    fontSize: "14px",
    color: "#1B1433",
    ":hover": {
      background: COLOR.POINT_HOVER,
    },
    ":disabled": {
      background: isLoading ? "#3D3259" : "#2A2A30",
      color: "#85858F",
      cursor: "default",
    },
  })),
  spinner: styled.span({
    width: "17px",
    height: "17px",
    border: "2px solid rgb(167 139 250 / 0.35)",
    borderTopColor: "#E4DBFF",
    borderRadius: "50%",
    animation: `${spin} 0.8s linear infinite`,
  }),
};

interface IProps {
  onSuccessCreate: React.Dispatch<boolean>;
}

function CanvasCreate(props: IProps) {
  const queryClient = useQueryClient();
  const [canvasName, setCanvasName] = useState<string>("");

  const { mutate, isPending, isError, reset } = useMutation({
    mutationFn: async () => {
      const res = await WithCredentialFetch(API_PASS.CANVAS_LIST, {
        method: "POST",
        body: JSON.stringify({ title: canvasName }),
      });

      if (!res?.ok) throw new Error("생성 실패");
      return res.json();
    },
    // promise를 반환해 목록이 갱신될 때까지 만드는 중 상태를 유지한다
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.CANVAS_LIST],
      });
      props.onSuccessCreate(false);
    },
  });

  const isEmpty = !canvasName.trim();
  const isOver = canvasName.length > MAX_NAME_LENGTH;
  const isDisabled = isEmpty || isOver || isPending;

  const getFieldState = (): TFieldState => {
    if (isOver) return "error";
    if (isEmpty || isPending || isError) return "base";
    return "active";
  };

  const getInfoText = () => {
    if (isOver) return `${MAX_NAME_LENGTH}자까지 쓸 수 있어요.`;
    if (isError) return "만들지 못했어요. 다시 시도해 주세요.";
    return "이름은 나중에 바꿀 수 있어요.";
  };

  const onCreate = () => {
    if (isDisabled) return;
    mutate();
  };

  return (
    <FramePopupCreate
      isOpen={true}
      isPending={isPending}
      onClose={() => props.onSuccessCreate(false)}
      onCreate={onCreate}
    >
      <Text.Title>새 캔버스 만들기</Text.Title>
      <Text.Row>
        <Text.Info isWarning={isOver || isError} role="status">
          {(isOver || isError) && (
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              aria-hidden
            >
              <circle cx="7" cy="7" r="5.8" />
              <path d="M7 4v3.4M7 9.8v.1" />
            </svg>
          )}
          {getInfoText()}
        </Text.Info>
        <Text.Count isWarning={isOver}>
          {canvasName.length}/{MAX_NAME_LENGTH}
        </Text.Count>
      </Text.Row>
      <Field.wrapper fieldState={getFieldState()}>
        <Field.input
          type="text"
          aria-label="캔버스 이름"
          aria-invalid={isOver}
          placeholder="캔버스 이름을 입력하세요"
          value={canvasName}
          readOnly={isPending}
          onChange={(e) => {
            setCanvasName(e.target.value);
            // 이름을 고치면 이전 실패 표시를 지운다
            if (isError) reset();
          }}
        />
        <Field.button
          type="submit"
          aria-label={isPending ? "만드는 중" : undefined}
          disabled={isDisabled}
          isLoading={isPending}
        >
          {isPending && <Field.spinner />}
          {!isPending && (isError ? "다시 시도" : "만들기")}
        </Field.button>
      </Field.wrapper>
    </FramePopupCreate>
  );
}

export default CanvasCreate;
