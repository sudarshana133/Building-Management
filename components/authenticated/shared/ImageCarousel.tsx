import React from "react";
import { Dimensions, Image, ScrollView, StyleSheet, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const { width: screenWidth } = Dimensions.get("window");

interface ImageCarouselProps {
  images: string[] | number[];
  height?: number;
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ images, height }) => {
  const imageWidth = (screenWidth - scale(64)) / 2; // Account for card padding + spacing

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ height: height || verticalScale(200) }}
    >
      {images.map((image, index) => (
        <View
          key={index}
          style={[
            styles.imageContainer,
            { width: imageWidth },
            index === images.length - 1 ? styles.lastImage : {},
          ]}
        >
          <Image
            source={typeof image === "string" ? { uri: image } : image}
            style={styles.image}
            resizeMode="cover"
          />
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    marginHorizontal: scale(4),
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: moderateScale(12),
  },
  lastImage: {
    marginRight: scale(8),
  },
});

export default ImageCarousel;
