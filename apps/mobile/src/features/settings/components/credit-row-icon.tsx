import { useThemeColor } from "heroui-native/hooks";
import { View } from "react-native";
import type { KiyaHubIcon } from "@/shared/ui/icons";

export function CreditRowIcon({ icon: Icon }: { icon: KiyaHubIcon }) {
  const [foreground] = useThemeColor(["foreground"]);
  return (
    <View className="mr-1">
      <Icon color={foreground} size={22} />
    </View>
  );
}
