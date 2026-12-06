import type { ElementType, ReactElement, ReactNode } from "react";

const WIDTHS = {
  /** CV page: reading width */
  page: "max-w-screen-lg px-6 sm:px-8 lg:px-12",
  /** Projects / Hackathons: index + detail */
  wide: "max-w-screen-xl px-6 sm:px-8",
} as const;

export type ContainerWidth = keyof typeof WIDTHS;

type ContainerProps = {
  width?: ContainerWidth;
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

/** The one horizontal grid of the site — navbar, content and footer share it so edges line up. */
export function Container({ width = "page", as: Tag = "div", className = "", children }: ContainerProps): ReactElement {
  return <Tag className={`mx-auto w-full ${WIDTHS[width]} ${className}`}>{children}</Tag>;
}
