import { useEffect, useRef, useState } from "react";
import { Animated, PanResponder, StyleSheet, Text, View } from "react-native";
import { colors } from "../../common";
import { onboardingSlides } from "../../mock";

type HomeScreenProps = {
  onStartRecipes: () => void;
};

export function HomeScreen({ onStartRecipes }: HomeScreenProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const slideIndexRef = useRef(0);
  const panX = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(1)).current;
  const slide = onboardingSlides[slideIndex];

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event([null, { dx: panX }], { useNativeDriver: false }),
      onPanResponderRelease: (evt, { dx }) => {
        const threshold = 50;
        const currentSlideIndex = slideIndexRef.current;

        if (Math.abs(dx) > threshold) {
          if (dx > 0) {
            // Swipe right - previous slide
            if (currentSlideIndex > 0) {
              setSlideIndex((idx) => Math.max(0, idx - 1));
            }
          } else {
            // Swipe left - next slide or finish
            if (currentSlideIndex < onboardingSlides.length - 1) {
              setSlideIndex((idx) => Math.min(onboardingSlides.length - 1, idx + 1));
            } else {
              onStartRecipes();
            }
          }
        }

        Animated.spring(panX, {
          toValue: 0,
          useNativeDriver: false,
        }).start();
      },
    }),
  ).current;

  useEffect(() => {
    slideIndexRef.current = slideIndex;
    panX.setValue(0);
    slideAnim.setValue(0);

    Animated.timing(slideAnim, {
      toValue: 1,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [slideIndex, panX]);

  const slideStyle = {
    opacity: slideAnim,
    transform: [
      {
        translateX: slideAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [24, 0],
        }),
      },
    ],
  };

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      <Animated.View style={[styles.slideContent, slideStyle]}>
        <View style={styles.heroGlow} />
        <View style={styles.heroIconWrap}>
          <Text style={styles.heroIcon}>{slide.icon}</Text>
        </View>
        <Text style={styles.heroTitle}>{slide.title}</Text>
        <Text style={styles.heroDescription}>{slide.description}</Text>
      </Animated.View>

      <View style={styles.dotsRow}>
        {onboardingSlides.map((_, index) => (
          <View key={index} style={[styles.dot, index === slideIndex && styles.dotActive]} />
        ))}
      </View>

      <Text style={styles.hintText}>
        {slideIndex === onboardingSlides.length - 1 ? "Przesuwaj, aby ukończyć" : "Przesuwaj, aby kontynuować"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  slideContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  heroGlow: {
    position: "absolute",
    top: -80,
    right: -40,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: colors.accentSoft,
  },
  heroIconWrap: {
    width: 100,
    height: 100,
    borderRadius: 30,
    backgroundColor: colors.accentSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
  },
  heroIcon: {
    fontSize: 48,
  },
  heroTitle: {
    fontSize: 36,
    lineHeight: 44,
    fontWeight: "800",
    color: colors.text,
    letterSpacing: -1,
    textAlign: "center",
    marginBottom: 16,
  },
  heroDescription: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
    textAlign: "center",
    maxWidth: "90%",
  },
  dotsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#CBD3C7",
  },
  dotActive: {
    width: 28,
    backgroundColor: colors.accent,
  },
  hintText: {
    fontSize: 13,
    color: colors.muted,
    marginBottom: 40,
    fontWeight: "600",
  },
});
