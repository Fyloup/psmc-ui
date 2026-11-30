import { type ForwardedRef, forwardRef } from "react";
import {
  Tab as AriaTab,
  TabList as AriaTabList,
  type TabListProps as AriaTabListProps,
  TabPanel as AriaTabPanel,
  type TabPanelProps as AriaTabPanelProps,
  type TabProps as AriaTabProps,
  Tabs as AriaTabs,
  type TabsProps as AriaTabsProps,
  composeRenderProps,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";

// The four parts take the React Aria props unchanged. Only the classes are PSMC's (openspec task 8.2).
// Arrow navigation, selection, disabled tabs and the panel link come from React Aria.
export type TabsProps = AriaTabsProps;
export type TabListProps = AriaTabListProps<object>;
export type TabProps = AriaTabProps;
export type TabPanelProps = AriaTabPanelProps;

export const Tabs = forwardRef(function Tabs(
  props: TabsProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { className, ...rest } = props;
  return (
    <AriaTabs
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-tabs", custom),
      )}
    />
  );
});

// The row of labels on a 1px line rule.
export const TabList = forwardRef(function TabList(
  props: TabListProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { className, ...rest } = props;
  return (
    <AriaTabList
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-tab-list", custom),
      )}
    />
  );
});

export const Tab = forwardRef(function Tab(
  props: TabProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { className, ...rest } = props;
  return (
    <AriaTab
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-tab", custom),
      )}
    />
  );
});

// The content of the selected tab, below the rule.
export const TabPanel = forwardRef(function TabPanel(
  props: TabPanelProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { className, ...rest } = props;
  return (
    <AriaTabPanel
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-tab-panel", custom),
      )}
    />
  );
});
