import { Text, View, Button, Alert, Platform, StyleSheet } from "react-native";
import * as BackgroundTask from "expo-background-task";
import * as TaskManager from "expo-task-manager";

const TASK_NAME = "repro-task";

// Define in global scope
TaskManager.defineTask(TASK_NAME, async () => {
	try {
		console.log("[repro] task executed at", new Date().toISOString());
		return BackgroundTask.BackgroundTaskResult.Success;
	} catch (e) {
		console.warn("[repro] task error", e);
		return BackgroundTask.BackgroundTaskResult.Failed;
	}
});

export default function App() {
	const register = async () => {
		try {
			const already = await TaskManager.isTaskRegisteredAsync(TASK_NAME);
			if (!already) await BackgroundTask.registerTaskAsync(TASK_NAME);
			Alert.alert("Registered", "Task registered");
		} catch (e) {
			Alert.alert("Register error", String(e?.message || e));
		}
	};

	const unregister = async () => {
		try {
			await BackgroundTask.unregisterTaskAsync(TASK_NAME);
			Alert.alert("Unregistered", "Task unregistered");
		} catch (e) {
			Alert.alert("Unregister error", String(e?.message || e));
		}
	};

	const triggerTest = async () => {
		try {
			const result = await BackgroundTask.triggerTaskWorkerForTestingAsync();
			console.log(
				"[repro] triggerTaskWorkerForTestingAsync result:",
				result,
				typeof result,
				"platform:",
				Platform.OS,
			);
			Alert.alert("Trigger called", `result=${String(result)} typeof=${typeof result} platform=${Platform.OS}`);
		} catch (e) {
			Alert.alert("Trigger error", String(e?.message || e));
		}
	};

	return (
		<View style={styles.container}>
			<Text style={{ marginBottom: 12 }}>Minimal Repro for expo-background-task return type</Text>
			<Button title="Register Task" onPress={register} />
			<View style={{ height: 8 }} />
			<Button title="Unregister Task" onPress={unregister} />
			<View style={{ height: 8 }} />
			<Button title="Trigger Test Worker" onPress={triggerTest} />
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#fff",
		alignItems: "center",
		justifyContent: "center",
	},
});
