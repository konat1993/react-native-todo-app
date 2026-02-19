import { api } from "@/convex/_generated/api";
import { useTheme } from "@/hooks";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { useMemo, useState } from "react";
import { Alert, Keyboard, TextInput, TouchableOpacity, View } from "react-native";
import { createTodoInputStyles } from "./TodoInput.styles";

export const TodoInput = () => {
  const { colors } = useTheme();

  const styles = useMemo(() => createTodoInputStyles(colors), [colors]);

  const [newTodo, setNewTodo] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const addTodo = useMutation(api.todos.addTodos);

  const handleAddTodo = async () => {
    const trimmed = newTodo.trim();
    if (!trimmed || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await addTodo({ text: trimmed });
      setNewTodo("");
      Keyboard.dismiss();
    } catch (error) {
      console.error("Failed to add todo:", error);
      const message = error instanceof Error ? error.message : "Failed to add todo";
      Alert.alert("Error", message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.inputSection}>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder="What needs to be done?"
          value={newTodo}
          onChangeText={setNewTodo}
          onSubmitEditing={handleAddTodo}
          placeholderTextColor={colors.textMuted}
        />
        <TouchableOpacity
          onPress={handleAddTodo}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Add todo"
          disabled={!newTodo.trim() || isSubmitting}
        >
          <LinearGradient
            colors={newTodo.trim() && !isSubmitting ? colors.gradients.primary : colors.gradients.muted}
            style={[styles.addButton, (!newTodo.trim() || isSubmitting) && styles.addButtonDisabled]}
          >
            <Ionicons name="add" size={24} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};
