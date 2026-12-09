import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronRight, LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface SubMenuItemProps {
  label: string;
  to: string;
  icon: LucideIcon;
  eyebrow?: string;
  description?: string;
}

interface MenuItemProps {
  label: string;
  to: string;
  icon: LucideIcon;
  description?: string;
  group?: string;
  subItems?: SubMenuItemProps[];
}


interface MenuItemComponentProps extends MenuItemProps {
  index: number;
  isVisible: boolean;
  isFlyoutActive?: boolean;
  onFlyoutEnter?: (el: HTMLDivElement, subItems: SubMenuItemProps[], parentTo: string) => void;
  onFlyoutLeave?: () => void;
}

interface MegaMenuProps {
  trigger: string;
  items: MenuItemProps[];
  columns?: 2 | 3;
  className?: string;
}

interface MenuItemInternalProps extends MenuItemComponentProps {
  onItemClick: () => void;
}

const MenuItem = ({
  label,
  to,
  icon: Icon,
  description,
  subItems,
  index,
  isVisible,
  isFlyoutActive,
  onFlyoutEnter,
  onFlyoutLeave,
  onItemClick,
}: MenuItemInternalProps) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const hasSubItems = Boolean(subItems && subItems.length > 0);

  const handleEnter = () => {
    if (hasSubItems && itemRef.current && subItems && onFlyoutEnter) {
      onFlyoutEnter(itemRef.current, subItems, to);
    } else if (onFlyoutLeave) {
      onFlyoutLeave();
    }
  };

  return (
    <div
      ref={itemRef}
      role="menuitem"
      onMouseEnter={handleEnter}
      onFocus={handleEnter}
      className={cn(
        "rounded-lg p-3 transition-all duration-200 hover:bg-muted/70 dark:hover:bg-white/5 hover:scale-[1.02]",
        isFlyoutActive && "bg-muted/70 dark:bg-white/5"
      )}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(8px)',
        transition: `opacity 0.2s ease-out ${index * 30}ms, transform 0.2s ease-out ${index * 30}ms`,
      }}
    >
      <Link
        to={to}
        onClick={onItemClick}
        className="group flex items-start gap-3"
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all duration-200 group-hover:bg-primary/20 group-hover:shadow-[0_0_12px_hsl(var(--primary)/0.4)]">
          <Icon className="h-4 w-4" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className={cn(
            "text-sm font-medium text-foreground group-hover:text-primary transition-colors",
            isFlyoutActive && "text-primary"
          )}>
            {label}
          </span>
          {description && (
            <span className="text-xs text-muted-foreground line-clamp-1">
              {description}
            </span>
          )}
        </div>
        {hasSubItems && (
          <ChevronRight
            className={cn(
              "h-4 w-4 shrink-0 self-center text-muted-foreground transition-all duration-200 group-hover:text-primary",
              isFlyoutActive && "text-primary translate-x-0.5"
            )}
          />
        )}
      </Link>
    </div>
  );
};

interface ActiveFlyout {
  parentTo: string;
  items: SubMenuItemProps[];
  top: number;
  left: number;
  side: "right" | "left";
}


export const MegaMenu = ({ trigger, items, columns = 3, className }: MegaMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeFlyout, setActiveFlyout] = useState<ActiveFlyout | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flyoutTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const clearFlyoutTimeout = () => {
    if (flyoutTimeoutRef.current) {
      clearTimeout(flyoutTimeoutRef.current);
      flyoutTimeoutRef.current = null;
    }
  };

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
      setActiveFlyout(null);
    }, 150);
  };

  const handleFlyoutEnter = (el: HTMLDivElement, subItems: SubMenuItemProps[], parentTo: string) => {
    clearFlyoutTimeout();
    const dropdown = dropdownRef.current;
    if (!dropdown) return;
    const itemRect = el.getBoundingClientRect();
    const dropdownRect = dropdown.getBoundingClientRect();
    const flyoutWidth = 248;
    const gap = 8;
    const fitsRight = dropdownRect.right + gap + flyoutWidth <= window.innerWidth - 16;
    const side: "right" | "left" = fitsRight ? "right" : "left";
    const left = fitsRight
      ? dropdownRect.width + gap
      : -flyoutWidth - gap;
    const top = Math.max(8, itemRect.top - dropdownRect.top - 10);
    setActiveFlyout({ parentTo, items: subItems, top, left, side });
  };

  const handleFlyoutScheduleClose = () => {
    clearFlyoutTimeout();
    flyoutTimeoutRef.current = setTimeout(() => {
      setActiveFlyout(null);
    }, 140);
  };

  const handleButtonKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsOpen((prev) => !prev);
    } else if (e.key === "Escape") {
      setIsOpen(false);
      setActiveFlyout(null);
    }
  };

  const handleMenuKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsOpen(false);
      setActiveFlyout(null);
      // Return focus to the trigger button
      const button = menuRef.current?.querySelector("button");
      button?.focus();
    }
  };

  const handleItemClick = () => {
    setIsOpen(false);
    setActiveFlyout(null);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (flyoutTimeoutRef.current) {
        clearTimeout(flyoutTimeoutRef.current);
      }
    };
  }, []);

  const gridCols = columns === 2 ? "grid-cols-2" : "grid-cols-3";
  const menuWidth = columns === 2 ? "w-[500px] max-w-[90vw]" : "w-[700px] max-w-[90vw]";

  // Check if items have groups
  const hasGroups = items.some((item) => item.group);

  // Build grouped structure preserving order of first appearance
  const groups: { name: string; items: MenuItemProps[] }[] = [];
  if (hasGroups) {
    const seen = new Map<string, number>();
    for (const item of items) {
      const groupName = item.group || "Other";
      if (seen.has(groupName)) {
        groups[seen.get(groupName)!].items.push(item);
      } else {
        seen.set(groupName, groups.length);
        groups.push({ name: groupName, items: [item] });
      }
    }
  }

  let itemIndex = 0;

  return (
    <div
      ref={menuRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Button
        variant="ghost"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onKeyDown={handleButtonKeyDown}
        className={cn(
          "text-foreground hover:text-primary transition-colors gap-1",
          isOpen && "text-primary",
          className
        )}
      >
        {trigger}
        <ChevronDown
          className={cn(
            "h-4 w-4 transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </Button>

      {/* Mega Menu Dropdown */}
      <div
        ref={dropdownRef}
        className={cn(
          "absolute left-1/2 -translate-x-1/2 top-full pt-2 z-50",
          "opacity-0 invisible translate-y-2",
          "transition-all duration-200 ease-out",
          isOpen && "opacity-100 visible translate-y-0"
        )}
        onKeyDown={handleMenuKeyDown}
      >
        <div
          role="menu"
          className={cn(
            "rounded-xl border border-white/10 bg-background/95 backdrop-blur-xl shadow-2xl shadow-black/20",
            "p-4 max-h-[calc(100vh-6rem)] overflow-y-auto",
            menuWidth
          )}
        >
          {hasGroups ? (
            <div className={cn("grid gap-x-6 gap-y-0", gridCols)}>
              {groups.map((group) => (
                <div key={group.name} className="mb-2">
                  <div className="text-xs uppercase text-muted-foreground font-semibold mb-2 mt-2 px-3 tracking-wider">
                    {group.name}
                  </div>
                  {group.items.map((item) => {
                    const idx = itemIndex++;
                    return (
                      <MenuItem
                        key={item.to}
                        {...item}
                        index={idx}
                        isVisible={isOpen}
                        isFlyoutActive={activeFlyout?.parentTo === item.to}
                        onFlyoutEnter={handleFlyoutEnter}
                        onFlyoutLeave={handleFlyoutScheduleClose}
                        onItemClick={handleItemClick}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          ) : (
            <div className={cn("grid gap-1", gridCols)}>
              {items.map((item, index) => (
                <MenuItem
                  key={item.to}
                  {...item}
                  index={index}
                  isVisible={isOpen}
                  isFlyoutActive={activeFlyout?.parentTo === item.to}
                  onFlyoutEnter={handleFlyoutEnter}
                  onFlyoutLeave={handleFlyoutScheduleClose}
                  onItemClick={handleItemClick}
                />
              ))}
            </div>
          )}
        </div>

        {isOpen && activeFlyout && (
          <div
            role="menu"
            onMouseEnter={clearFlyoutTimeout}
            onMouseLeave={handleFlyoutScheduleClose}
            style={{ top: activeFlyout.top, left: activeFlyout.left }}
            className={cn(
              "absolute z-50 w-[248px] rounded-xl border border-primary/35 bg-background/95 backdrop-blur-xl p-3.5 shadow-2xl shadow-black/25 animate-in fade-in-0 zoom-in-95 duration-150",
              activeFlyout.side === "right"
                ? "before:absolute before:-left-4 before:top-0 before:h-full before:w-4 before:content-['']"
                : "before:absolute before:-right-4 before:top-0 before:h-full before:w-4 before:content-['']"
            )}
          >
            <div className="space-y-2">
              {activeFlyout.items.map((sub) => {
                const SubIcon = sub.icon;
                return (
                  <Link
                    key={sub.to}
                    to={sub.to}
                    role="menuitem"
                    onClick={handleItemClick}
                    className="group block rounded-lg p-1.5 -m-1.5 transition-colors hover:bg-primary/10"
                  >
                    {sub.eyebrow && (
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-primary mb-1">
                        {sub.eyebrow}
                      </div>
                    )}
                    <div className="flex items-center gap-1.5">
                      <SubIcon className="h-3.5 w-3.5 shrink-0 text-primary" />
                      <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                        {sub.label}
                      </span>
                    </div>
                    {sub.description && (
                      <p className="mt-1 text-xs leading-snug text-muted-foreground">
                        {sub.description}
                      </p>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
