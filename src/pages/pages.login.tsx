import { Link, useNavigate } from "react-router";
import { useState } from "react";
import React from "react";
import { useLogin } from "@src/hooks/use.login.ts";
import { CLIENT_PASS } from "@src/constant/constant.ts";
import { LoginStyles } from "@src/pages/page.login.style.ts";
import { ComponentsPagesKeyVisual } from "@src/components/pages/components.pages.keyvisual.tsx";
import { IconLoginEmail, IconLoginPassword } from "@src/icon/icon.login.tsx";
const { Wrapper, Container, Text, Input } = LoginStyles;

function PagesLogin() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isError, setIsError] = useState<boolean>(false);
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
          <form onSubmit={onLoginHandler}>
            <Container.label>
              <IconLoginEmail bgColor={"#302943"} />
              <Input.email
                placeholder={"Email"}
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Container.label>
            <Container.label>
              <IconLoginPassword />
              <Input.password
                placeholder={"Password"}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Container.label>
            <button type={"submit"}>로그인</button>
            <Link to={CLIENT_PASS.SIGN_UP}>회원가입</Link>
            {isError && <p>로그인 실패</p>}
          </form>
        </Wrapper.filed>
      </Wrapper.article>
    </Wrapper.section>
  );
}

export default PagesLogin;
