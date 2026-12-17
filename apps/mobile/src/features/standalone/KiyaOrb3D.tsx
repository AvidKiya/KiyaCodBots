import type { KiyaBotCharacter } from "@kiyahub/brand/kiyabot-characters";
import { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";

export interface KiyaOrb3DProps {
  character: KiyaBotCharacter;
  size?: number;
  mood?: "idle" | "thinking" | "happy";
}

function shapeRadius(shape: KiyaBotCharacter["plushShape"], bodySize: number): number {
  switch (shape) {
    case "squircle":
      return bodySize * 0.34;
    case "hexagone":
      return bodySize * 0.28;
    case "losange":
      return bodySize * 0.24;
    case "capsule":
      return bodySize * 0.48;
    case "galet":
      return bodySize * 0.46;
    case "nuage":
      return bodySize * 0.44;
    default:
      return bodySize * 0.38;
  }
}

/**
 * Native 60 FPS Live Animated 3D Orbital Plush Avatar for KiyaBot Mobile (v2.1).
 * Uses pure React Native Animated drivers — zero extra native module risk.
 */
export function KiyaOrb3D({ character, size = 64, mood = "idle" }: KiyaOrb3DProps) {
  const breathe = useRef(new Animated.Value(0)).current;
  const blink = useRef(new Animated.Value(1)).current;
  const orbit = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(breathe, {
          toValue: 1,
          duration: mood === "thinking" ? 950 : 1900,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(breathe, {
          toValue: 0,
          duration: mood === "thinking" ? 950 : 1900,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );

    const orbitLoop = Animated.loop(
      Animated.timing(orbit, {
        toValue: 1,
        duration: mood === "thinking" ? 2600 : 6200,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );

    const blinkLoop = Animated.loop(
      Animated.sequence([
        Animated.delay(2400),
        Animated.timing(blink, { toValue: 0.1, duration: 90, useNativeDriver: true }),
        Animated.timing(blink, { toValue: 1, duration: 110, useNativeDriver: true }),
        Animated.delay(1400),
      ]),
    );

    floatLoop.start();
    orbitLoop.start();
    blinkLoop.start();
    return () => {
      floatLoop.stop();
      orbitLoop.stop();
      blinkLoop.stop();
    };
  }, [blink, breathe, mood, orbit]);

  const bodySize = size * 0.72;
  const radius = shapeRadius(character.plushShape, bodySize);
  const eyeW = Math.max(4, bodySize * 0.17);
  const eyeH = Math.max(5, bodySize * 0.22);
  const isDiamond = character.plushShape === "losange";
  const isCapsule = character.plushShape === "capsule";

  const translateY = breathe.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -Math.max(2, size * 0.05)],
  });
  const scale = breathe.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.045],
  });
  const ringRotate = orbit.interpolate({
    inputRange: [0, 1],
    outputRange: ["-18deg", "-10deg"],
  });
  const satX = orbit.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: [size * 0.44, 0, -size * 0.44, 0, size * 0.44],
  });
  const satY = orbit.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: [0, size * 0.15, 0, -size * 0.15, 0],
  });

  return (
    <View style={[styles.wrap, { width: size, height: size }]}>
      {/* Ambient orbital halo glow */}
      <View
        style={[
          styles.aura,
          {
            width: size * 0.96,
            height: size * 0.96,
            borderRadius: size * 0.48,
            backgroundColor: character.glow,
          },
        ]}
      />

      {/* Tilted orbital ring */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.ring,
          {
            width: size * 1.08,
            height: size * 0.42,
            borderRadius: size * 0.22,
            borderColor: character.accent,
            borderStyle: character.orbitStyle === "radar" ? "dashed" : "solid",
            transform: [{ rotate: ringRotate }],
          },
        ]}
      />

      {/* Animated soft-body 3D plush torso */}
      <Animated.View
        style={[
          styles.body,
          {
            width: isCapsule ? bodySize * 0.86 : bodySize,
            height: bodySize,
            borderRadius: radius,
            backgroundColor: character.plushColor,
            shadowColor: character.accent,
            transform: [
              { translateY },
              { scale },
              { rotate: isDiamond ? "45deg" : "0deg" },
            ],
          },
        ]}
      >
        {/* Inner specular studio highlight */}
        <View
          style={[
            styles.specular,
            {
              width: bodySize * 0.52,
              height: bodySize * 0.24,
              borderRadius: bodySize * 0.12,
              top: bodySize * 0.1,
              left: bodySize * 0.14,
            },
          ]}
        />

        {/* Expressive blinking eyes & cheeks */}
        <View style={[styles.face, { transform: [{ rotate: isDiamond ? "-45deg" : "0deg" }] }]}>
          <View style={[styles.eyeRow, { gap: bodySize * 0.18 }]}>
            <Animated.View
              style={[
                styles.eye,
                { width: eyeW, height: eyeH, borderRadius: eyeW * 0.5, transform: [{ scaleY: blink }] },
              ]}
            >
              <View style={[styles.catchlight, { width: eyeW * 0.36, height: eyeW * 0.36 }]} />
            </Animated.View>
            <Animated.View
              style={[
                styles.eye,
                { width: eyeW, height: eyeH, borderRadius: eyeW * 0.5, transform: [{ scaleY: blink }] },
              ]}
            >
              <View style={[styles.catchlight, { width: eyeW * 0.36, height: eyeW * 0.36 }]} />
            </Animated.View>
          </View>
          <View style={[styles.cheekRow, { width: bodySize * 0.72, marginTop: bodySize * 0.05 }]}>
            <View style={[styles.cheek, { width: bodySize * 0.14, height: bodySize * 0.075 }]} />
            <View
              style={[
                styles.mouth,
                {
                  width: mood === "thinking" ? bodySize * 0.12 : bodySize * 0.18,
                  height: mood === "thinking" ? bodySize * 0.05 : bodySize * 0.09,
                },
              ]}
            />
            <View style={[styles.cheek, { width: bodySize * 0.14, height: bodySize * 0.075 }]} />
          </View>
        </View>
      </Animated.View>

      {/* Orbiting glowing photon satellite dot */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.satellite,
          {
            width: Math.max(5, size * 0.1),
            height: Math.max(5, size * 0.1),
            borderRadius: Math.max(3, size * 0.05),
            backgroundColor: "#ffffff",
            shadowColor: character.orbitSecondary,
            transform: [{ translateX: satX }, { translateY: satY }],
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    justifyContent: "center",
  },
  aura: {
    position: "absolute",
    opacity: 0.24,
  },
  ring: {
    position: "absolute",
    borderWidth: 1.5,
    opacity: 0.78,
  },
  body: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.34)",
    shadowOpacity: 0.55,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
    overflow: "hidden",
  },
  specular: {
    position: "absolute",
    backgroundColor: "rgba(255, 255, 255, 0.38)",
  },
  face: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  eyeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  eye: {
    backgroundColor: "#06131a",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    padding: 1.5,
  },
  catchlight: {
    borderRadius: 99,
    backgroundColor: "#ffffff",
  },
  cheekRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cheek: {
    borderRadius: 99,
    backgroundColor: "rgba(255, 143, 195, 0.52)",
  },
  mouth: {
    borderBottomWidth: 2,
    borderColor: "#06131a",
    borderBottomLeftRadius: 99,
    borderBottomRightRadius: 99,
  },
  satellite: {
    position: "absolute",
    shadowOpacity: 1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  },
});
