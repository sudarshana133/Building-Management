import React, { useEffect, useRef } from "react";
import {
  Animated,
  DimensionValue,
  StyleSheet,
  ViewStyle
} from "react-native";
import { moderateScale } from "react-native-size-matters";

interface SkeletonProps {
  /**
   * Width of the skeleton - accepts DimensionValue (number, string like '100%')
   * @default '100%'
   */
  width?: DimensionValue;

  /**
   * Height of the skeleton - accepts DimensionValue (number, string like '50%')
   * @default 20
   */
  height?: DimensionValue;

  /**
   * Border radius for rounded corners
   * @default 4
   */
  borderRadius?: number;

  /**
   * Background color of the skeleton
   * @default '#E1E9EE'
   */
  backgroundColor?: string;

  /**
   * Opacity of the skeleton
   * @default 0.7
   */
  opacity?: number;

  /**
   * Additional custom styles
   */
  style?: ViewStyle | ViewStyle[];

  /**
   * Enable pulse animation effect
   * @default false
   */
  animated?: boolean;

  /**
   * Animation duration in milliseconds
   * @default 1000
   */
  animationDuration?: number;
}

const Skeleton: React.FC<SkeletonProps> = ({
  width = "100%",
  height = 20,
  borderRadius = 4,
  backgroundColor = "#E1E9EE",
  opacity = 0.7,
  style,
  animated = false,
  animationDuration = 1000,
}) => {
  const pulseAnim = useRef(new Animated.Value(opacity)).current;

  useEffect(() => {
    if (animated) {
      // Create a pulsing animation loop
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: opacity * 0.3, // Fade to 30% of original opacity
            duration: animationDuration,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: opacity, // Fade back to original opacity
            duration: animationDuration,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      // Stop animation and reset to original opacity
      pulseAnim.stopAnimation();
      pulseAnim.setValue(opacity);
    }

    // Cleanup function to stop animation when component unmounts
    return () => {
      pulseAnim.stopAnimation();
    };
  }, [animated, opacity, animationDuration, pulseAnim]);

  return (
    <Animated.View
      style={[
        styles.skeleton,
        {
          width,
          height,
          borderRadius: moderateScale(borderRadius),
          backgroundColor,
          opacity: animated ? pulseAnim : opacity,
        } as ViewStyle,
        style,
      ]}
    />
  );
};

export default Skeleton;

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: "#E1E9EE",
  },
});
