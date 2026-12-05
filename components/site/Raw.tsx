import type { CSSProperties, ElementType } from "react";

/* Kit fragments are pasted HTML (assets/ui/<name>/fragment.html, rewritten to MyEnum's data):
   rendered once on the server, decorated by the kit's scripts after hydration. */
export function Raw({ as: Tag = "div", html, className, style, ...rest }: {
  as?: ElementType; html: string; className?: string; style?: CSSProperties; [k: string]: unknown;
}) {
  return <Tag className={className} style={style} {...rest} dangerouslySetInnerHTML={{ __html: html }} />;
}

/* inline style with CSS custom properties: v({ "--h": 2 }) */
export const v = (o: Record<string, string | number>) => o as CSSProperties;
