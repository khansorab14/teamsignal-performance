import React from "react";
import styles from "./card.module.scss";

export interface CardProps {
  variant?: "row" | "column" | string;
  children: React.ReactNode;
  typCard?: string;
  typCardList?: string;
  contentLeft?: boolean;
  type?:string;
  className?: string;
}

export default function Card({ variant = "row", children, typCard="", typCardList="", contentLeft, type="", className }: CardProps) {
  return (
    <div
      className={`
        ${styles.bsCard} 
        ${typCard? styles[typCard] : ""} 
        ${variant === "column" ? styles.column : ""}
        ${contentLeft ? styles.contentLeft : ''}
        ${type === 'fixed-width' ? styles.fixedWidth980 : ''}
        ${className ? className : ''}
      `}
    >
      <div className={`${styles.cardWrap} ${typCardList? styles[typCardList] : ""}`}>{children}</div>
    </div>
  );
}