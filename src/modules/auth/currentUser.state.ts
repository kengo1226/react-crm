import { atom, useAtomValue, useSetAtom } from "jotai";
import type { User } from "@supabase/supabase-js";

export type AuthState =
  | { status: "loading"; user: null }
  | { status: "authenticated"; user: User }
  | { status: "unauthenticated"; user: null };

const authStateAtom = atom<AuthState>({ status: "loading", user: null });

export const useAuthState = () => useAtomValue(authStateAtom);
export const useSetAuthState = () => useSetAtom(authStateAtom);
