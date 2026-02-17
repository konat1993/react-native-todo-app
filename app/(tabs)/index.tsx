import { EmptyState, Header, LoadingSpinner, TodoInput } from "@/components";
import { api } from "@/convex/_generated/api";
import { useTheme } from "@/hooks";
import { createHomeStyles } from "@/styles/home.styles";
import type { TodoItem } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { useCallback, useMemo } from "react";
import { Alert, FlatList, Platform, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const { colors } = useTheme();

  const styles = useMemo(() => createHomeStyles(colors), [colors]);

  const todos = useQuery(api.todos.getTodos);

  const toggleTodo = useMutation(api.todos.toggleTodo);
  const deleteTodo = useMutation(api.todos.deleteTodo);
  // TODO: wire edit — use useMutation(api.todos.updateTodo) when implementing edit flow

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

  const renderTodoItem = useCallback(
    ({ item }: { item: TodoItem }) => {
      return (
        <View style={styles.todoItemWrapper}>
          <LinearGradient
            colors={colors.gradients.surface}
            style={styles.todoItem}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <TouchableOpacity
              style={styles.checkbox}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel="Toggle todo"
              onPress={() => handleToggleTodo(item._id)}
            >
              <LinearGradient
                colors={item.isCompleted ? colors.gradients.success : colors.gradients.muted}
                style={[styles.checkboxInner, { borderColor: item.isCompleted ? "transparent" : colors.border }]}
              >
                {item.isCompleted && <Ionicons name="checkmark" size={18} color="#fff" />}
              </LinearGradient>
            </TouchableOpacity>
            <View style={styles.todoTextContainer}>
              <Text
                style={[
                  styles.todoText,
                  item.isCompleted && {
                    textDecorationLine: "line-through",
                    opacity: 0.6,
                    color: colors.textMuted,
                  },
                ]}
              >
                {item.text}
              </Text>

              <View style={styles.todoActions}>
                {/* TODO: implement edit — e.g. inline edit or modal using api.todos.updateTodo */}
                <TouchableOpacity
                  onPress={() => {}}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                  accessibilityLabel="Edit todo"
                >
                  <LinearGradient colors={colors.gradients.warning} style={styles.actionButton}>
                    <Ionicons name="pencil" size={14} color="#fff" />
                  </LinearGradient>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleDeleteTodo(item._id)}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                  accessibilityLabel="Delete todo"
                >
                  <LinearGradient colors={colors.gradients.danger} style={styles.actionButton}>
                    <Ionicons name="trash" size={14} color="#fff" />
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </LinearGradient>
        </View>
      );
    },
    [styles, colors, handleToggleTodo, handleDeleteTodo],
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
          data={todos || []}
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
