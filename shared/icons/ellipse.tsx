import Svg, {Circle} from "react-native-svg";

interface Props {
  size?: number;
  color?: string;
}
export function EllipseIcon(props: Props) {
  const {
    size = 6,
    color = "#FE5900"
  } = props

  return (
    <Svg width={size} height={size} viewBox="0 0 6 6" fill="none">
      <Circle cx="3" cy="3" r="3" fill={color}/>
    </Svg>
  )
}