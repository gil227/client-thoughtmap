import { API_PASS, QUERY_KEY } from "@src/constant/constant.ts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  TNode,
  INodePatch,
  TNodeMake,
  TNodeImage,
} from "@src/interface/interface.api.ts";
import WithCredentialFetch from "@src/util/util.credential.fetch.ts";
import {
  utilNodeBaseValue,
  utilNodeImagePreload,
} from "@src/util/util.node.ts";
import { useSetAtom } from "jotai";
import { storeEditMode, storeSelectNode } from "@src/store/store.nodes.ts";
import { utilImageResize } from "@src/util/util.image.resize.ts";

export const useNodeMutate = () => {
  const setSelectNode = useSetAtom(storeSelectNode);
  const setEditMode = useSetAtom(storeEditMode);
  const queryClient = useQueryClient();

  const { mutate: onPatchNode } = useMutation({
    mutationFn: async ({ id, canvasId, changes }: INodePatch) => {
      const patchRes = await WithCredentialFetch(
        `${API_PASS.CANVAS_LIST}/${canvasId}/nodes/${id}`,
        {
          method: "PATCH",
          body: JSON.stringify(changes),
        },
      );
      if (!patchRes.ok) throw new Error("수정실패");
      return patchRes.json();
    },
    onSuccess: (update) => {
      queryClient.setQueryData<TNode[]>(
        QUERY_KEY.CANVAS_NODES(update.canvasId),
        (before) => {
          return before?.map((oldNode) => {
            return oldNode.id === update.id ? update : oldNode;
          });
        },
      );
      setSelectNode(update.id);
    },
  });

  const { mutate: onDeleteNode } = useMutation({
    mutationFn: async (node: TNode) => {
      const deleteNode = await WithCredentialFetch(
        `${API_PASS.CANVAS_LIST}/${node.canvasId}/nodes/${node.id}`,
        {
          method: "DELETE",
        },
      );
      if (!deleteNode.ok) throw new Error("삭제실패");
    },
    onSuccess: (_, selectNode) => {
      queryClient.setQueryData<TNode[]>(
        QUERY_KEY.CANVAS_NODES(selectNode.canvasId),
        (before) => {
          return before?.filter((node) => node.id !== selectNode.id);
        },
      );
    },
  });

  const { mutate: onMakeNode } = useMutation({
    mutationFn: async ({
      x,
      y,
      canvasId,
      type,
    }: {
      x: number;
      y: number;
      canvasId: string;
      type: TNodeMake["type"];
    }): Promise<TNode> => {
      const makeRes = await WithCredentialFetch(
        `${API_PASS.CANVAS_LIST}/${canvasId}/nodes`,
        {
          method: "POST",
          body: JSON.stringify({
            ...utilNodeBaseValue(type),
            positionX: x,
            positionY: y,
          }),
        },
      );
      if (!makeRes.ok) throw new Error("노드 추가 실패");
      return makeRes.json();
    },
    onSuccess: (resData) => {
      queryClient.setQueryData<TNode[]>(
        QUERY_KEY.CANVAS_NODES(resData.canvasId),
        (before) => {
          return [...(before ?? []), resData];
        },
      );
    },
  });

  const { mutate: onUploadImage, isPending: isUploadPending } = useMutation({
    //프리사인드 URL 방식
    mutationFn: async ({ node, file }: { node: TNodeImage; file: File }) => {
      const { blob, ratio } = await utilImageResize(file);

      const urlRes = await WithCredentialFetch(
        `${API_PASS.CANVAS_LIST}/${node.canvasId}/images/upload-url`,
        {
          method: "POST",
        },
      );

      if (!urlRes.ok) throw new Error("URL 발급 실패");

      const { uploadUrl, url } = await urlRes.json();
      const form = new FormData();
      form.append("cacheControl", "31536000");
      form.append("", blob);

      const upRes = await fetch(uploadUrl, {
        method: "PUT",
        body: form,
      });

      if (!upRes.ok) throw new Error("이미지 업로드 실패");

      //발급된 URL 이미지 프리로드 (검은색 화면으로 깜박임 방지)
      await utilNodeImagePreload(url);

      const patchRes = await WithCredentialFetch(
        `${API_PASS.CANVAS_LIST}/${node.canvasId}/nodes/${node.id}`,
        {
          method: "PATCH",
          body: JSON.stringify({ content: { ...node.content, url, ratio } }),
        },
      );

      if (!patchRes.ok) throw new Error("수정실패");
      return patchRes.json();
    },
    onSuccess: (update) => {
      queryClient.setQueryData<TNode[]>(
        QUERY_KEY.CANVAS_NODES(update.canvasId),
        (before) => {
          return before?.map((node) => {
            return node.id === update.id ? update : node;
          });
        },
      );
    },
    onSettled: () => setEditMode(null),
  });

  return {
    onPatchNode,
    onMakeNode,
    onDeleteNode,
    uploadImage: {
      fetch: onUploadImage,
      isPending: isUploadPending,
    },
  };
};
