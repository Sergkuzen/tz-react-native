import Svg, { Path } from "react-native-svg";

interface Props {
  size?: number;
  color?: string;
}
export function SecurityIcon(props: Props) {
  const {
    size = 20,
    color = '#FE5900',
  } = props
  
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Path
        d="M10.0001 0.000189244L9.42141 0.558605C7.76051 2.16137 5.20522 2.38492 3.29125 1.09491L2.96583 0.875581L1.66675 0V15.497L2.10412 15.7332L9.60408 19.7832L10 19.997L10.0001 0.000189244Z"
        fill={color}/>
      <Path opacity="0.2"
            d="M9.99992 0.000189244L10.5786 0.558605C12.2395 2.16137 14.7948 2.38492 16.7088 1.09491L17.0342 0.875581L18.3333 0V15.497L17.8959 15.7332L10.3959 19.7832L10 19.997L9.99992 0.000189244Z"
            fill={color}/>
    </Svg>
  )
}
