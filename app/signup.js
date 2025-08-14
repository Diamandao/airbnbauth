import { View, Text, StyleSheet, SafeAreaView, Platform } from "react-native";
import { Link } from "expo-router";
import Constants from "expo-constants";
import { Pressable } from "react-native";

export default function SignUpScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.center}>
        <Text style={styles.title}>Signup</Text>
        <Link href="/signin" asChild>
          <Pressable>
            <Text style={styles.back}>← Back to Sign in</Text>
          </Pressable>
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: Platform.OS === "android" ? Constants.statusBarHeight : 0,
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#6b6b6b",
    marginBottom: 10,
  },
  back: { color: "#ff5a5f" },
});
