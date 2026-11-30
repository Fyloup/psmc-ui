import { ArrowRight } from "@<owner>/psmc-icons";
import {
  type ForwardedRef,
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { Button } from "../Button/Button.tsx";
import { LinkButton } from "../LinkButton/LinkButton.tsx";
import { joinClasses } from "../shared/classes.ts";
import { TechTag } from "../TechTag/TechTag.tsx";

export type CardAction =
  | { label: string; href: string; onPress?: never }
  | { label: string; onPress: () => void; href?: never };

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Card title, required. Rendered in the title style at the level set by `as`. */
  title: ReactNode;
  /** Role and organisation line, shown in capitals above the title. */
  meta?: ReactNode;
  description?: ReactNode;
  /** Bullet points, rendered with dash bullets. */
  points?: ReactNode[];
  tags?: ReactNode[];
  /** 56px media slot. */
  media?: ReactNode;
  /** One primary action: a link (href) or a button (onPress). */
  action?: CardAction;
  /** Heading level of the title. Defaults to h3. */
  as?: "h2" | "h3" | "h4";
}

// A static content card. It has no React Aria equivalent, so it is a styled element (design.md D6b).
// Its action is a React Aria based psmc-ui component.
export const Card = forwardRef(function Card(
  props: CardProps,
  ref: ForwardedRef<HTMLElement>,
) {
  const {
    title,
    meta,
    description,
    points,
    tags,
    media,
    action,
    as: Heading = "h3",
    className,
    ...rest
  } = props;
  return (
    <article
      {...rest}
      ref={ref}
      className={joinClasses("psmc-ui-card", className)}
    >
      <div className="psmc-ui-card__head">
        {media ? <div className="psmc-ui-card__media">{media}</div> : null}
        <div className="psmc-ui-card__titles">
          <Heading className="psmc-ui-card__title psmc-ui-text-title">
            {title}
          </Heading>
          {meta ? (
            <p className="psmc-ui-card__meta psmc-ui-text-label">{meta}</p>
          ) : null}
        </div>
      </div>
      {description ? (
        <p className="psmc-ui-card__description psmc-ui-text-description">
          {description}
        </p>
      ) : null}
      {points?.length ? (
        <ul className="psmc-ui-card__list">
          {points.map((point, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static list rendered in order
            <li key={index} className="psmc-ui-text-body-sm">
              {point}
            </li>
          ))}
        </ul>
      ) : null}
      {tags?.length ? (
        <div className="psmc-ui-card__tags">
          {tags.map((tag, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static list rendered in order
            <TechTag key={index}>{tag}</TechTag>
          ))}
        </div>
      ) : null}
      {action ? (
        <div className="psmc-ui-card__action">
          {action.href !== undefined ? (
            <LinkButton
              href={action.href}
              variant="primary"
              endIcon={<ArrowRight aria-hidden="true" />}
            >
              {action.label}
            </LinkButton>
          ) : (
            <Button
              variant="primary"
              onPress={action.onPress}
              endIcon={<ArrowRight aria-hidden="true" />}
            >
              {action.label}
            </Button>
          )}
        </div>
      ) : null}
    </article>
  );
});
