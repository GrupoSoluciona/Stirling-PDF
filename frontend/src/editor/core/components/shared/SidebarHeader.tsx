import { useAppConfig } from "@editor/contexts/AppConfigContext";
import { Logo } from "@editor/ui/Logo";

export interface SidebarHeaderProps {
  className?: string;
}

/** The wordmark; the brand mark sits in the rail beside it. */
export function SidebarHeader({ className }: SidebarHeaderProps) {
  const { config } = useAppConfig();
  return (
    <div className={`file-sidebar-header${className ? ` ${className}` : ""}`}>
      <Logo
        variant="textOnly"
        textHeight="1.3rem"
        appName={config?.appNameNavbar}
      />
    </div>
  );
}
