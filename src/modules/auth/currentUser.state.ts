import { atom, useAtom } from "jotai";
import type { User } from "@supabase/supabase-js";

const currentUserAtom = atom<User>();
export const useCurrentUserStore = () => {
  const [currentUser, setCurrentUser] = useAtom(currentUserAtom);
  return { currentUser, set: setCurrentUser };
};
