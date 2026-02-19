import { EmptyState, Header, LoadingSpinner, TodoInput, TodoItem } from "@/components";
import { useTheme, useTodoActions } from "@/hooks";
import { createHomeStyles } from "@/styles/home.styles";
import type { TodoItem as TodoItemType } from "@/types";
import { LinearGradient } from "expo-linear-gradient";
import { useCallback, useMemo } from "react";
import { FlatList, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const { colors } = useTheme();
  const styles = useMemo(() => createHomeStyles(colors), [colors]);

  const {
    todos,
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
  } = useTodoActions();

  const renderTodoItem = useCallback(
    ({ item }: { item: TodoItemType }) => (
      <TodoItem
        item={item}
        isEditing={editingId === item._id}
        editingText={editingText}
        isSubmittingEdit={isSubmittingEdit}
        onEditingTextChange={setEditingText}
        onToggle={handleToggleTodo}
        onEdit={handleEditTodo}
        onSaveEdit={handleSaveEditing}
        onCancelEdit={handleCancelEditing}
        onDelete={handleDeleteTodo}
      />
    ),
    [
      editingId,
      editingText,
      isSubmittingEdit,
      setEditingText,
      handleToggleTodo,
      handleDeleteTodo,
      handleEditTodo,
      handleCancelEditing,
      handleSaveEditing,
    ],
  );

  const listEmptyComponent = useMemo(() => <EmptyState />, []);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <LinearGradient colors={colors.gradients.background} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <Header />
        <TodoInput />
        <FlatList
          data={todos}
          keyExtractor={(item) => item._id}
          renderItem={renderTodoItem}
          style={styles.todoList}
          contentContainerStyle={styles.todoListContent}
          ListEmptyComponent={listEmptyComponent}
          showsVerticalScrollIndicator={Platform.OS !== "web"}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}
