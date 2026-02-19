import { useTheme } from "@/hooks";
import { LinearGradient } from "expo-linear-gradient";
import { useMemo } from "react";
import { Text, TextInput, View } from "react-native";
import { createTodoItemStyles } from "./TodoItem.styles";
import { TodoItemProps } from "./TodoItem.types";
import { CompletedCheckbox, EditAction } from "./components";

export function TodoItem({
  item,
  isEditing,
  editingText,
  isSubmittingEdit,
  onEditingTextChange,
  onToggle,
  onEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
}: TodoItemProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createTodoItemStyles(colors), [colors]);

  return (
    <View style={styles.todoItemWrapper}>
      <LinearGradient
        colors={colors.gradients.surface}
        style={styles.todoItem}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <CompletedCheckbox item={item} onToggle={onToggle} />

        {isEditing ? (
          <View style={styles.editContainer}>
            <TextInput
              style={styles.editInput}
              value={editingText}
              onChangeText={onEditingTextChange}
              autoFocus
              multiline
              placeholder="Edit your todo..."
              placeholderTextColor={colors.textMuted}
            />
            <View style={styles.editActions}>
              <EditAction
                onPress={onSaveEdit}
                bgColor={colors.gradients.success}
                label="Save"
                ionIconName="checkmark"
                bgStyle={styles.editButton}
                textStyle={styles.actionButtonText}
                disabled={!editingText.trim() || isSubmittingEdit}
                accessibilityLabel="Save edit"
              />
              <EditAction
                onPress={onCancelEdit}
                bgColor={colors.gradients.muted}
                label="Cancel"
                ionIconName="close"
                bgStyle={styles.editButton}
                textStyle={styles.actionButtonText}
                accessibilityLabel="Cancel edit"
              />
            </View>
          </View>
        ) : (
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
              <EditAction
                onPress={() => onEdit(item)}
                bgColor={colors.gradients.warning}
                ionIconName="pencil"
                bgStyle={styles.actionButton}
                accessibilityLabel="Edit todo"
              />
              <EditAction
                onPress={() => onDelete(item._id)}
                bgColor={colors.gradients.danger}
                ionIconName="trash"
                bgStyle={styles.actionButton}
                accessibilityLabel="Delete todo"
              />
            </View>
          </View>
        )}
      </LinearGradient>
    </View>
  );
}
