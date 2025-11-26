"use client";

import {
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ReactElement,
} from "react";
import clsx from "clsx";

interface TapScaleProps {
  children: ReactElement;
  scale?: number;
  className?: string;
}

type StyleWithVar = CSSProperties & {
  ["--tap-scale"]?: string;
};

export const TapScale = ({
  children,
  scale = 0.96,
  className,
}: TapScaleProps) => {
  if (!isValidElement(children)) {
    throw new Error("TapScale는 단일 React 엘리먼트만 감쌀 수 있습니다.");
  }

  const mergedClassName = clsx(children.props.className, "tap-scale", className);
  const mergedStyle: StyleWithVar = {
    ...(children.props.style ?? {}),
    "--tap-scale": scale.toString(),
  };

  return cloneElement(children, {
    className: mergedClassName,
    style: mergedStyle,
  });
};

export default TapScale;

