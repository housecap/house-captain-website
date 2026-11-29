import "react";

declare module "react" {
  interface CSSProperties {
    "--ratio"?: number | string;
  }
}
