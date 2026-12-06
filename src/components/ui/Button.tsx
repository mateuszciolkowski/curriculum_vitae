import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactElement } from "react";
import { buttonClass, type Size, type Variant } from "./buttonClass";

type CommonProps = { variant?: Variant; size?: Size; className?: string };

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type LinkProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** Renders an <a> when `href` is given, otherwise a <button type="button">. */
export function Button(props: ButtonProps | LinkProps): ReactElement {
  if (props.href !== undefined) {
    const { variant, size, className, ...rest } = props;
    return <a {...rest} className={buttonClass(variant, size, className)} />;
  }
  const { variant, size, className, type = "button", ...rest } = props;
  return <button type={type} {...rest} className={buttonClass(variant, size, className)} />;
}
