import { api } from "@/convex/_generated/api";
import type { TodoItem } from "@/types";
import { useMutation, useQuery } from "convex/react";
import { useCallback, useState } from "react";
import { Alert } from "react-native";

export function useTodoActions() {
  const [editingId, setEditingId] = useState<TodoItem["_id"] | null>(null);
  const [editingText, setEditingText] = useState("");
  const [isSubmittingEdit, setIsSubmittingEdit] = useState(false);

  const todos = useQuery(api.todos.getTodos);
  const toggleTodo = useMutation(api.todos.toggleTodo);
  const deleteTodo = useMutation(api.todos.deleteTodo);
  const updateTodo = useMutation(api.todos.updateTodo);

  const isLoading = todos === undefined;

  const handleToggleTodo = useCallback(
    async (id: TodoItem["_id"]) => {
      try {
        await toggleTodo({ id });
      } catch (error) {
        console.error("Failed to toggle todo:", error);
        Alert.alert("Error", "Failed to toggle todo");
      }
    },
    [toggleTodo],
  );

  const handleDeleteTodo = useCallback(
    (id: TodoItem["_id"]) => {
      Alert.alert("Delete Todo", "Are you sure you want to delete this todo?", [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteTodo({ id });
            } catch (error) {
              console.error("Failed to delete todo:", error);
              Alert.alert("Error", "Failed to delete todo");
            }
          },
        },
      ]);
    },
    [deleteTodo],
  );

  const handleEditTodo = useCallback((todo: TodoItem) => {
    setEditingText(todo.text);
    setEditingId(todo._id);
  }, []);

  const handleCancelEditing = useCallback(() => {
    setEditingId(null);
    setEditingText("");
  }, []);

  const handleSaveEditing = useCallback(async () => {
    if (!editingId) return;
    const trimmed = editingText.trim();

    if (!trimmed) {
      handleCancelEditing();
      return;
    }
    if (isSubmittingEdit) return;

    setIsSubmittingEdit(true);
    try {
      await updateTodo({ id: editingId, text: trimmed });
      handleCancelEditing();
    } catch (error) {
      console.error("Failed to update todo:", error);
      Alert.alert("Error", "Failed to update todo");
    } finally {
      setIsSubmittingEdit(false);
    }
  }, [editingId, editingText, updateTodo, handleCancelEditing, isSubmittingEdit]);

  return {
    todos: todos ?? [],
    isLoading,
    editingId,
    editingText,
    setEditingText,
    isSubmittingEdit,
    handleToggleTodo,
    handleDeleteTodo,
    handleEditTodo,
    handleCancelEditing,
    handleSaveEditing,
  };
}
