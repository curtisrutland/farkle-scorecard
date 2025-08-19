import { SVGProps } from "react";
import { paths } from "./paths";
import { DiceFace } from "@/app/store/game/models/dice";

interface DiceProps extends SVGProps<SVGSVGElement> {
  face: DiceFace;
}

export default function Dice(props: DiceProps) {
  const { face, width = 50, ...svgProps } = props;

  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width={width} {...svgProps}>
      <path d={paths[face - 1]} />
    </svg>
  );
}
