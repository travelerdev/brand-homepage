/// <reference types="vite-plugin-svgr/client" />

declare module "*.css" {
  const content: string;
  export default content;
}
