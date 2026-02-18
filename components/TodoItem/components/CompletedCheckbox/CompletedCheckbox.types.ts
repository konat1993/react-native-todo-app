import type { TodoItem } from "@/types";

export type CompletedCheckboxProps = {
  item: TodoItem;
  onToggle: (id: TodoItem["_id"]) => void;
};
