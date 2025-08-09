import React, { useRef, useState } from "react";
import {
    Dimensions,
    Image,
    NativeScrollEvent,
    NativeSyntheticEvent,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";
import { IconButton, Surface } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const { width: screenWidth } = Dimensions.get("window");
const CARD_WIDTH = screenWidth * 0.8; // Main image takes 80% of screen width
const CARD_SPACING = scale(16); // Space between cards
const SIDE_PREVIEW = scale(20); // How much of the side images to show

interface MaintenanceImageCarouselProps {
  images: ({ uri: string } | number)[];
  height?: number;
}

const MaintenanceImageCarousel = ({
  images,
  height = verticalScale(250),
}: MaintenanceImageCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / (CARD_WIDTH + CARD_SPACING));
    setCurrentIndex(index);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    scrollViewRef.current?.scrollTo({
      x: index * (CARD_WIDTH + CARD_SPACING),
      animated: true,
    });
  };

  const goToPrevious = () => {
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : images.length - 1;
    goToSlide(prevIndex);
  };

  const goToNext = () => {
    const nextIndex = currentIndex < images.length - 1 ? currentIndex + 1 : 0;
    goToSlide(nextIndex);
  };

  if (!images || images.length === 0) {
    return null;
  }

  const getItemLayout = (data: any, index: number) => ({
    length: CARD_WIDTH + CARD_SPACING,
    offset: (CARD_WIDTH + CARD_SPACING) * index,
    index,
  });

  return (
    <Surface style={[styles.container, { height }]} elevation={2}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingHorizontal: (screenWidth - CARD_WIDTH) / 2 },
        ]}
        snapToInterval={CARD_WIDTH + CARD_SPACING}
        decelerationRate="fast"
        snapToAlignment="center"
      >
        {images.map((image, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.imageContainer,
              {
                width: CARD_WIDTH,
                marginRight: index === images.length - 1 ? 0 : CARD_SPACING,
              },
            ]}
            activeOpacity={0.9}
            onPress={() => goToSlide(index)}
          >
            <Image
              source={typeof image === "number" ? image : { uri: image.uri }}
              style={[
                styles.image,
                {
                  height: height - verticalScale(40),
                  opacity: index === currentIndex ? 1 : 0.6,
                },
              ]}
              resizeMode="cover"
            />
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Navigation Arrows - only show if more than one image */}
      {images.length > 1 && (
        <>
          <IconButton
            icon="chevron-left"
            size={moderateScale(24)}
            iconColor="#fff"
            style={[styles.navButton, styles.leftButton]}
            onPress={goToPrevious}
          />
          <IconButton
            icon="chevron-right"
            size={moderateScale(24)}
            iconColor="#fff"
            style={[styles.navButton, styles.rightButton]}
            onPress={goToNext}
          />
        </>
      )}

      {/* Pagination Dots - only show if more than one image */}
      {images.length > 1 && (
        <View style={styles.paginationContainer}>
          {images.map((_, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.paginationDot,
                index === currentIndex
                  ? styles.activePaginationDot
                  : styles.inactivePaginationDot,
              ]}
              onPress={() => goToSlide(index)}
            />
          ))}
        </View>
      )}
    </Surface>
  );
};

export default MaintenanceImageCarousel;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: scale(16),
    marginBottom: scale(12),
    borderRadius: moderateScale(12),
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    alignItems: "center",
    paddingVertical: verticalScale(20),
  },
  imageContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "100%",
    borderRadius: moderateScale(12),
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  navButton: {
    position: "absolute",
    top: "50%",
    transform: [{ translateY: -moderateScale(20) }],
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    margin: 0,
  },
  leftButton: {
    left: scale(10),
  },
  rightButton: {
    right: scale(10),
  },
  paginationContainer: {
    position: "absolute",
    bottom: verticalScale(15),
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  paginationDot: {
    width: moderateScale(10),
    height: moderateScale(10),
    borderRadius: moderateScale(5),
    marginHorizontal: scale(4),
  },
  activePaginationDot: {
    backgroundColor: "#2F61D5",
    width: moderateScale(12),
    height: moderateScale(12),
    borderRadius: moderateScale(6),
  },
  inactivePaginationDot: {
    backgroundColor: "rgba(255, 255, 255, 0.6)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.8)",
  },
});
