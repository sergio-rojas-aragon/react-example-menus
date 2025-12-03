



import { OverlayTrigger, Tooltip } from "react-bootstrap";

interface MenuItemProps {
  icon: string;
  label: string;
  collapsed: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
  expandedFlag?: boolean;
}

export default function MenuItem({icon,label,collapsed,
      onClick,
      children,
      expandedFlag,
    }: MenuItemProps) {
  const content = (
    <div
      className="d-flex align-items-center text-white mb-1 p-2"
      style={{ cursor: "pointer", userSelect: "none" }}
      onClick={(e) => {
        e.stopPropagation();
        if (onClick) onClick();
      }}
    >
      <i className={`${icon} fs-5`} style={{ minWidth: 28 }} />

      {!collapsed && (
        <span className="ms-2 d-flex align-items-center justify-content-between w-100">
          <span>{label}</span>
          {children && (
            <i
              className={`fa-solid fa-chevron-${
                expandedFlag ? "down" : "right"
              } ms-2`}
            />
          )}
        </span>
      )}
    </div>
  );

  return (
    <>
      {collapsed ? (
        <OverlayTrigger placement="right" overlay={<Tooltip>{label}</Tooltip>}>
          <div>{content}</div>
        </OverlayTrigger>
      ) : (
        content
      )}

      {!collapsed && children}
    </>
  );
}
