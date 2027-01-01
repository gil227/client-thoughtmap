import React, { useState } from "react";
import { signupAPI } from "@src/api/auth.ts";
import { Link } from "react-router";
import { CLIENT_PASS } from "@src/constant/constant.ts";
import { ComponentsPagesKeyVisual } from "@src/components/pages/components.pages.keyvisual.tsx";
import { LoginStyles } from "@src/pages/page.login.style.ts";
import {
  IconLoginEmail,
  IconLoginEye,
  IconLoginPassword,
  IconLoginValidateInfo,
} from "@src/icon/icon.login.tsx";
import {
  utilValidateEmail,
  utilValidatePassword,
} from "@src/util/util.validate.ts";
import styled from "@emotion/styled";
import PopupMessage from "@src/components/popup/popup.message.tsx";
const { Wrapper, Text, Submit, Container, Input, Join } = LoginStyles;

const VisibleWrapper = styled.span({
  background: "#18181D",
  position: "absolute",
  right: "10px",
  top: 0,
  padding: "10px",
  transform: "translateY(-50%)",
  zIndex: 99,
});

function PagesSignup() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [checkPassword, setCheckPassword] = useState<string>("");
  const [isError, setIsError] = useState<boolean | undefined>();
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const isOutlineHighlight = (isHighlight: boolean) => {
    return isHighlight ? "#753031" : undefined;
  };

  const isValidateBlock = {
    email: !utilValidateEmail(email),
    password: utilValidatePassword(password),
    checkPassword:
      checkPassword && checkPassword !== password
        ? "비밀번호가 일치하지 않습니다"
        : "",
  };

  const onSignup = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const result = await signupAPI({
        email,
        password,
      });

      if (!result.success) return setIsError(true);
      return setIsError(false);
    } catch (e) {
      setIsError(true);
      throw e;
    }
  };

  return (
    <Wrapper.section>
      <Wrapper.article>
        <ComponentsPagesKeyVisual />
        <Wrapper.filed>
          <Wrapper.Title>
            <Text.Title>We are Team!</Text.Title>
            <Text.Disclaimer>thoughtmap의 동료가 되어 주세요.</Text.Disclaimer>
          </Wrapper.Title>
          <form onSubmit={onSignup} noValidate>
            <Container.label
              outline={isOutlineHighlight(isValidateBlock.email)}
            >
              <IconLoginEmail bgColor={"#302943"} />
              <Input.email
                type="email"
                placeholder={"이메일 주소"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {isValidateBlock.email && <IconLoginValidateInfo />}
            </Container.label>
            <Container.label
              outline={isOutlineHighlight(isValidateBlock.password !== "")}
            >
              <IconLoginPassword />
              <Input.password
                type={isVisible ? "text" : "password"}
                placeholder={"비밀번호"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {isValidateBlock.password !== "" && (
                <IconLoginValidateInfo message={isValidateBlock.password} />
              )}
            </Container.label>
            <Container.label
              outline={isOutlineHighlight(isValidateBlock.checkPassword !== "")}
            >
              <IconLoginPassword />
              <Input.password
                type={isVisible ? "text" : "password"}
                placeholder={"비밀번호 확인"}
                value={checkPassword}
                onChange={(e) => setCheckPassword(e.target.value)}
              />
              {isValidateBlock.checkPassword !== "" && (
                <IconLoginValidateInfo
                  message={isValidateBlock.checkPassword}
                />
              )}
              <VisibleWrapper>
                <IconLoginEye
                  onClick={() => setIsVisible(!isVisible)}
                  isOpen={isVisible}
                />
              </VisibleWrapper>
            </Container.label>
            <Submit.button type={"submit"}>가입하기</Submit.button>
            {/*TODO: 팝업 ui 작업 완료 api 연결작업 필요*/}
            {isError && (
              <PopupMessage
                title="이메일 중복"
                message="이미 사용 중인 이메일입니다"
                isOpen={true}
              />
            )}
            {isError !== undefined && !isError && (
              <>
                <p>가입성공</p>
                <Link to={CLIENT_PASS.LOGIN}>로그인하러가기</Link>
              </>
            )}
            <Container.join>
              <Join.disclaimer>이미 계정이 있으신가요?</Join.disclaimer>
              <Join.button to={CLIENT_PASS.LOGIN}>로그인</Join.button>
            </Container.join>
          </form>
        </Wrapper.filed>
      </Wrapper.article>
    </Wrapper.section>
  );
}

export default PagesSignup;
