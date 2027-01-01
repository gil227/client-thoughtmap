import { useNavigate } from "react-router";
import { useState } from "react";
import React from "react";
import { useLogin } from "@src/hooks/use.login.ts";
import { CLIENT_PASS } from "@src/constant/constant.ts";
import { LoginStyles } from "@src/pages/page.login.style.ts";
import { ComponentsPagesKeyVisual } from "@src/components/pages/components.pages.keyvisual.tsx";
import {
  IconLoginEmail,
  IconLoginEye,
  IconLoginPassword,
} from "@src/icon/icon.login.tsx";
const { Wrapper, Container, Text, Input, Submit, Join } = LoginStyles;

function PagesLogin() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isError, setIsError] = useState<boolean>(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false);
  const { login } = useLogin();
  const navigate = useNavigate();

  const onLoginHandler = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const result = await login({
        email,
        password,
      });

      if (!result.success) {
        setIsError(true);
        return;
      }

      return navigate(CLIENT_PASS.CANVAS);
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
            <Text.Title>Welcome Toughtmap</Text.Title>
            <Text.Disclaimer>
              생각을 연결하는 나만의 캔버스를 만들어 보세요.
            </Text.Disclaimer>
          </Wrapper.Title>
          <form onSubmit={onLoginHandler} noValidate>
            <Container.label>
              <IconLoginEmail bgColor={"#302943"} />
              <Input.email
                placeholder={"이메일 주소"}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Container.label>
            <Container.label>
              <IconLoginPassword />
              <Input.password
                placeholder={"비밀번호"}
                type={isPasswordVisible ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <IconLoginEye
                isOpen={isPasswordVisible}
                onClick={() => setIsPasswordVisible(!isPasswordVisible)}
              />
            </Container.label>
            <Submit.button type={"submit"}>LOGIN</Submit.button>
            <Container.join>
              <Join.disclaimer>아직 계정이 없으신가요?</Join.disclaimer>
              <Join.button to={CLIENT_PASS.SIGN_UP}>회원가입</Join.button>
            </Container.join>
            {/*TODO: 팝업 연결*/}
            {isError && <p>로그인 실패</p>}
          </form>
        </Wrapper.filed>
      </Wrapper.article>
    </Wrapper.section>
  );
}

export default PagesLogin;
