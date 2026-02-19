import { TodoItem } from "@/types";

export type TodoItemProps = {
  item: TodoItem;
  isEditing: boolean;
  editingText: string;
  isSubmittingEdit: boolean;
  onEditingTextChange: (text: string) => void;
  onToggle: (id: TodoItem["_id"]) => void;
  onEdit: (item: TodoItem) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
  onDelete: (id: TodoItem["_id"]) => void;
};
