"use client";

import { Children, isValidElement, useState, type ReactNode } from "react";
import { Pill } from "./Pill";
import { ArrowIcon } from "./Icons";

export type TabItem = { id: string; label: string };

/**
 * A rail of pills that swaps the visible panel.
 *
 * <Tabs items={[{id:'a',label:'A'}]} railClassName="rail">
 *   <TabPanel id="a">…</TabPanel>
 * </Tabs>
 *
 * Panels are plain children, so they can stay server-rendered.
 */
export function Tabs({
  items,
  children,
  railClassName = "rail",
  bodyClassName = "panel",
  wrapperClassName,
}: {
  items: TabItem[];
  children: ReactNode;
  railClassName?: string;
  bodyClassName?: string;
  wrapperClassName?: string;
}) {
  const [active, setActive] = useState(items[0]?.id);

  const panels = Children.toArray(children).filter(
    (child) => isValidElement<{ id?: string }>(child) && child.props.id === active
  );

  return (
    <div className={wrapperClassName} style={wrapperClassName ? undefined : { display: "contents" }}>
      <div className={railClassName}>
        {items.map((item) => (
          <Pill
            key={item.id}
            label={item.label}
            icon={<ArrowIcon />}
            active={item.id === active}
            onClick={() => setActive(item.id)}
          />
        ))}
      </div>
      <div className={bodyClassName}>{panels}</div>
    </div>
  );
}

export function TabPanel({ id, children }: { id: string; children: ReactNode }) {
  void id; // consumed by <Tabs> for matching
  return <>{children}</>;
}
