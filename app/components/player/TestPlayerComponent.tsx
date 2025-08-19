"use client";
import { useEffect } from "react";
import { useAppSelector } from "@/app/store/hooks";
import { selectors } from "@/app/store/game";
import { useRouter } from "next/navigation";

export default function TestPlayerComponent({ id }: { id: string }) {
  const player = useAppSelector((state) => selectors.getPlayerById(state, id));
  const router = useRouter();

  useEffect(() => {
    if (player === null) router.push("/");
  }, [player]);

  if (player == null) return null;

  return <>{player.name}</>;
}
