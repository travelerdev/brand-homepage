import { PropsWithChildren } from "react";

export default function FadeInWrapper({ children }: PropsWithChildren) {
  return (
    <div className="animate-[fadeIn_0.5s_ease-in_forwards] opacity-0">
      {children}
    </div>
  );
}
