import { create } from "zustand";

type AppState = {
  workspaceName: string;
  runtimeInfo: string | null;
  setWorkspaceName: (workspaceName: string) => void;
  setRuntimeInfo: (runtimeInfo: string) => void;
};

export const useAppStore = create<AppState>((set) => ({
  workspaceName: "我的工作区",
  runtimeInfo: null,
  setWorkspaceName: (workspaceName) => set({ workspaceName }),
  setRuntimeInfo: (runtimeInfo) => set({ runtimeInfo }),
}));
