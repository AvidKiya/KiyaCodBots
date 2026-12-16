import { SignInScreen } from "@/features/auth/screens/sign-in-screen";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function IndexScreen() {
  return (
    <View style={styles.container}>
      <SignInScreen />
      <View style={styles.standaloneDock} pointerEvents="box-none">
        <Pressable
          onPress={() => router.push("/standalone")}
          style={styles.standaloneButton}
          accessibilityRole="button"
        >
          <Text style={styles.standaloneTitle}>ورود به KiyaBot مستقل (بدون نیاز به کامپیوتر)</Text>
          <Text style={styles.standaloneSubtitle}>چت مستقیم با AvalAI · گپ‌جی‌پی‌تی · لیارا · Unsloth</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  standaloneDock: {
    position: "absolute",
    bottom: 24,
    left: 16,
    right: 16,
    alignItems: "center",
  },
  standaloneButton: {
    width: "100%",
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 18,
    backgroundColor: "#14f1c6",
    alignItems: "center",
    shadowColor: "#14f1c6",
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 6,
  },
  standaloneTitle: { color: "#031510", fontSize: 14, fontWeight: "800", textAlign: "center" },
  standaloneSubtitle: { color: "#063329", fontSize: 11, fontWeight: "600", marginTop: 2, textAlign: "center" },
});
