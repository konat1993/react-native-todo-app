import { SettingsSection } from "@/components";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
import { StatCard } from "./components";

export const ProgressStats = () => {
  const todos = useQuery(api.todos.getTodos);
  const totalTodos = todos?.length ?? 0;
  const completedTodos = todos?.filter((todo) => todo.isCompleted).length ?? 0;
  const activeTodos = totalTodos - completedTodos;

  return (
    <SettingsSection title="Progress Stats">
      <StatCard label="Total Todos" value={totalTodos} icon="list" variant="primary" />
      <StatCard label="Completed" value={completedTodos} icon="checkmark-circle" variant="success" />
      <StatCard label="Active" value={activeTodos} icon="time" variant="warning" />
    </SettingsSection>
  );
};
