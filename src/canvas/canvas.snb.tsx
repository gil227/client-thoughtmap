import type { ICanvasListItem } from "@src/interface/interface.api.ts";
import { useEffect, useState } from "react";
import CanvasCreate from "@src/canvas/canvas.create.tsx";
import CanvasSnbItem from "@src/canvas/canvas.snb.item.tsx";
import { API_PASS, QUERY_KEY } from "@src/constant/constant.ts";
import { useQuery } from "@tanstack/react-query";
import WithCredentialFetch from "@src/util/util.credential.fetch.ts";
import { ComponentsApiError } from "@src/components/api/components.api.error.tsx";
import { ComponentsApiLoading } from "@src/components/api/components.api.loading.tsx";
import { CanvasSnbStyles } from "@src/canvas/canvas.snb.style.ts";
import { IconSnbCreate } from "@src/icon/icon.snb.tsx";
import iconBrand from "@src/assets/thoughtmap_logo.webp";

const { Wrapper, Logo, List, Account } = CanvasSnbStyles;

function CanvasSnb() {
  const [onCreate, setOnCreate] = useState<boolean>(false);
  const {
    isPending,
    error,
    data: canvasList,
  } = useQuery<ICanvasListItem[]>({
    queryKey: [QUERY_KEY.CANVAS_LIST],
    queryFn: async () => {
      const res = await WithCredentialFetch(API_PASS.CANVAS_LIST);
      if (!res) throw new Error("리스폰스가 언디파인 입니다.");
      const resData: ICanvasListItem[] = await res.json();
      return resData.length === 0 ? [] : resData;
    },
    staleTime: 10_000,
  });

  useEffect(() => {
    // snb 핀치 줌 방지
    const onWheelBlock = (e: WheelEvent) => {
      if (e.ctrlKey) e.preventDefault();
    };

    window.addEventListener("wheel", onWheelBlock, { passive: false });

    return () => window.removeEventListener("wheel", onWheelBlock);
  }, []);

  if (error) {
    return <ComponentsApiError />;
  }
  if (isPending) {
    return <ComponentsApiLoading />;
  }
  return (
    <Wrapper.section>
      <Logo.wrapper>
        <Logo.image src={iconBrand} alt="" />
      </Logo.wrapper>
      <Wrapper.list>
        {canvasList && canvasList?.length !== 0 ? (
          <List.ul>
            {canvasList.map((item, i) => {
              return (
                <CanvasSnbItem
                  id={item.id}
                  title={item.title}
                  number={i + 1}
                  key={item.id + i}
                />
              );
            })}
          </List.ul>
        ) : (
          <List.empty>비어있음</List.empty>
        )}
        <List.create
          type="button"
          aria-label="새 캔버스 만들기"
          onClick={() =>
            setOnCreate(() => {
              return !onCreate;
            })
          }
        >
          <IconSnbCreate />
        </List.create>
      </Wrapper.list>
      {/* TODO: 이메일은 임시 값, 로그아웃은 동작 없음. API 연결 시 교체 */}
      <Account.wrapper>
        <Account.email>user@example.com</Account.email>
        <Account.logout type="button">로그아웃</Account.logout>
      </Account.wrapper>
      {onCreate && <CanvasCreate onSuccessCreate={setOnCreate} />}
    </Wrapper.section>
  );
}

export default CanvasSnb;
