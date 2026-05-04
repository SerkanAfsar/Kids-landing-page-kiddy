import React from "react";

type CustomElementProps<T extends React.ElementType> = {
  as?: T;
  children?: React.ReactNode;
} & React.ComponentPropsWithoutRef<T>;

export default function CustomElement<T extends React.ElementType>({
  children,
  as,
  ...rest
}: CustomElementProps<T>) {
  const Component = as || "div";
  return <Component {...rest}>{children}</Component>;
}
