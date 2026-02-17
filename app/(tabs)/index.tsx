import { api } from "@/convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
	const todos = useQuery(api.todos.getTodos);

	const addTodo = useMutation(api.todos.addTodos);
	const clearAllTodos = useMutation(api.todos.deleteAllTodos);
	return (
		<View
			style={{
				flex: 1,
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			<Text>Edit app/index.tsx to edit this screen.</Text>

			<TouchableOpacity
				onPress={() =>
					void addTodo({ text: "Test todo" })
				}
			>
				<Text>Add a new todo</Text>
			</TouchableOpacity>
			<TouchableOpacity onPress={() => void clearAllTodos()}>
				<Text>Clear all</Text>
			</TouchableOpacity>

			<FlatList
				data={todos ?? []}
				keyExtractor={(item) => item._id.toString()}
				renderItem={({ item }) => {
					return (
						<View>
							<Text>{item.text}</Text>
						</View>
					);
				}}
			/>
		</View>
	);
}
