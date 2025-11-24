import Svg, {Path} from "react-native-svg";

interface Props {
  width?: number;
  height?: number;
  color?: string;
}

export function HistoryIcon(props: Props) {
  const {
    width = 21,
    height = 20,
    color = 'white',
  } = props

  return (
    <Svg width={width} height={height} viewBox="0 0 21 20" fill="none">
      <Path fillRule="evenodd" clipRule="evenodd"
            d="M10.4951 0.666016C8.06439 0.666016 5.73322 1.63179 4.01445 3.35087C2.29567 5.06996 1.33008 7.40157 1.33008 9.83266C1.33008 12.2638 2.29567 14.5954 4.01445 16.3145C5.73322 18.0336 8.06439 18.9993 10.4951 18.9993C12.9258 18.9993 15.257 18.0336 16.9757 16.3145C18.6945 14.5954 19.6601 12.2638 19.6601 9.83266C19.6601 7.40157 18.6945 5.06996 16.9757 3.35087C15.257 1.63179 12.9258 0.666016 10.4951 0.666016ZM9.66187 4.83282V10.6662H13.8278V8.99949H11.3282V4.83282H9.66187Z"
            fill={color}/>
    </Svg>

  )
}
