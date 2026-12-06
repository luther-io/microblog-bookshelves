import { Action, ActionPanel, Icon, Keyboard, List } from "@raycast/api";

interface Props {
  title: string;
  error: Error;
  onRetry: () => void;
}

export function ListLoadError({ title, error, onRetry }: Props): React.JSX.Element {
  return (
    <List.EmptyView
      icon={Icon.Warning}
      title={title}
      description={error.message}
      actions={
        <ActionPanel>
          <Action
            title="Retry"
            icon={Icon.ArrowClockwise}
            shortcut={Keyboard.Shortcut.Common.Refresh}
            onAction={onRetry}
          />
        </ActionPanel>
      }
    />
  );
}
