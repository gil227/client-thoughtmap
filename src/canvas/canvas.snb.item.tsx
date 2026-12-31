import { useMutation, useQueryClient } from "@tanstack/react-query";
import WithCredentialFetch from "@src/util/util.credential.fetch.ts";
import { API_PASS, CLIENT_PASS, QUERY_KEY } from "@src/constant/constant.ts";
import { useState } from "react";
import { CanvasSnbStyles } from "@src/canvas/canvas.snb.style.ts";
import {
  IconSnbDelete,
  IconSnbRename,
  IconSnbRenameDone,
} from "@src/icon/icon.snb.tsx";

const { Item, Action } = CanvasSnbStyles;

interface IProps {
  id: string;
  title: string;
  number: number;
}

function CanvasSnbItem(props: IProps) {
  const queryClient = useQueryClient();
  const [isRepair, setRepair] = useState<boolean>(false);
  const [repairTitle, setRepairTitle] = useState<string | undefined>(undefined);
  const { mutate: onRepair } = useMutation({
    mutationFn: async () => {
      const res = await WithCredentialFetch(
        `${API_PASS.CANVAS_LIST}/${props.id}`,
        {
          method: "PATCH",
          body: JSON.stringify({ title: repairTitle }),
        },
      );

      if (!res?.ok) throw new Error("수정실패");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.CANVAS_LIST] });
      setRepair(false);
    },
  });
  const { mutate: onDelete } = useMutation({
    mutationFn: async () => {
      const res = await WithCredentialFetch(
        `${API_PASS.CANVAS_LIST}/${props.id}`,
        {
          method: "DELETE",
        },
      );

      if (!res?.ok) throw new Error("삭제 실패");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.CANVAS_LIST] });
    },
  });
  return (
    <Item.li data-canvas-id={props.id}>
      <Item.link to={`${CLIENT_PASS.CANVAS}/${props.id}/nodes`}>
        <Item.number>{props.number}</Item.number>
        <Item.form
          onSubmit={(e) => {
            e.preventDefault();
            if (!repairTitle?.trim()) return console.log("빈값입니다");
            onRepair();
          }}
        >
          {isRepair && (
            <Item.input
              type="text"
              aria-label="캔버스 이름"
              value={!repairTitle ? props.title : repairTitle}
              onChange={(e) => setRepairTitle(e.target.value)}
            />
          )}
          {!isRepair && <Item.title>{props.title}</Item.title>}
          {/*TODO: 이름 수정 후 완료 안되는 버그 수정 필요*/}
          <Action.ul>
            <li>
              {!isRepair && (
                <Action.button
                  type={"button"}
                  aria-label="이름 수정"
                  onClick={() => {
                    setRepair(() => !isRepair);
                  }}
                >
                  <IconSnbRename />
                </Action.button>
              )}
              {isRepair && (
                <Action.button type={"submit"} aria-label="수정 완료">
                  <IconSnbRenameDone />
                </Action.button>
              )}
            </li>
            <li>
              <Action.delete
                type={"button"}
                aria-label="삭제"
                onClick={() => onDelete()}
              >
                <IconSnbDelete />
              </Action.delete>
            </li>
          </Action.ul>
        </Item.form>
      </Item.link>
    </Item.li>
  );
}

export default CanvasSnbItem;
