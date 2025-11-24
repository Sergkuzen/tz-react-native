import Svg, { Path } from "react-native-svg";

interface Props {
  width?: string | number;
  height?: string | number;
  color?: string;
}
export function ChevronIcon({ width = 6, height = 10, color = 'white' }: Props) {
  return (
    <Svg width={width} height={height} viewBox="0 0 6 10" fill="none">
      <Path d="M0.530273 0.530273L4.53027 4.53027L0.530273 8.53027" stroke={color} strokeWidth="1.5"/>
    </Svg>
  )
}