import Svg, {Path} from "react-native-svg";

interface Props {
  size?: number;
  color?: string;
}

export function HomeIcon(props: Props) {
  const {
    size = 20,
    color = 'white',
  } = props

  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Path fillRule="evenodd" clipRule="evenodd" d="M19.25 8.25L9.625 0L0 8.25V19.1628H19.25V8.25Z" fill={color}/>
    </Svg>
  )
}
