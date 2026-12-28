import { useAppConfig } from "@editor/contexts/AppConfigContext";
import { Logo } from "@editor/ui/Logo";

export interface SidebarHeaderProps {
  className?: string;
}

/** Custom app name (ui.appNameNavbar) or the wordmark; the brand mark sits in the rail beside it. */
export function SidebarHeader({ className }: SidebarHeaderProps) {
  const { config } = useAppConfig();
  const customAppName = config?.appNameNavbar;

  return (
    <div className={`file-sidebar-header${className ? ` ${className}` : ""}`}>
      {customAppName ? (
        <span style={{ fontWeight: 600, whiteSpace: "nowrap" }}>
          {customAppName}
        </span>
      ) : (
        <Logo variant="textOnly" textHeight="1.3rem" />
      )}
    </div>
  );
}
