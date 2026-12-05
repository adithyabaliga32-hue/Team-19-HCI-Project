import { Animated, Text, View } from "react-native";

type ToastNotificationProps = {
  message: string;
  opacity: Animated.Value;
};

export function ToastNotification({
  message,
  opacity,
}: ToastNotificationProps) {
  if (!message) return null;

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: "absolute",
          bottom: 76,
          left: 20,
          right: 20,
          alignItems: "center",
          zIndex: 1000,
          elevation: 1000,
        },
        { opacity },
      ]}
    >
      <View
        accessible
        accessibilityLiveRegion="polite"
        style={{
          backgroundColor: "#252A26",
          borderRadius: 20,
          paddingHorizontal: 16,
          paddingVertical: 11,
          maxWidth: "100%",
        }}
      >
        <Text style={{ color: "#FFFFFF", fontSize: 12, fontWeight: "600" }}>
          {message}
        </Text>
      </View>
    </Animated.View>
  );
}
