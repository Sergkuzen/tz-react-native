import {NativeStackHeaderProps} from "@react-navigation/native-stack";
import React from "react";

export interface HeaderProps extends NativeStackHeaderProps {
  title: string;
  rightContent?: React.JSX.Element;
}