import { useEffect } from "react";
import { useAppDispatch } from "../store/hooks";
import { setTitle } from "../store/app";

export default function useTitle(title: string) {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(setTitle(title));
  }, []);
}
