import { atom } from "jotai";
import type { TNode } from "@src/interface/interface.api.ts";
import type { TEditMode } from "@src/interface/interface.ts";

export const storeNodes = atom<TNode[]>([]);
export const storeSelectNode = atom<string | null>(null);
export const storeEditMode = atom<TEditMode>(null);
export const storeNodeListHover = atom<string | null>(null);
