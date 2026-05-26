import { ScrollView, StyleSheet, type ScrollViewProps } from "react-native";

type ScreenScrollViewProps = ScrollViewProps;

export function ScreenScrollView(props: ScreenScrollViewProps) {
  return (
    <ScrollView
      contentContainerStyle={[styles.content, props.contentContainerStyle]}
      showsVerticalScrollIndicator={false}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 18,
    paddingBottom: 20,
    gap: 14,
  },
});
