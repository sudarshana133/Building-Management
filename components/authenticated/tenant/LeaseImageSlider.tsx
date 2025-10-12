import { PropertyImage } from "@/api/tenant/types";
import { Image, StyleSheet, View } from "react-native";

import PagerView from "react-native-pager-view";
import { Badge, Card } from "react-native-paper";
import { scale } from "react-native-size-matters";

const LeaseImageSlider = ({ images }: { images: PropertyImage[] | null }) => {
  if (!images || images.length === 0) {
    return null;
  }
  return (
    <Card.Content style={styles.container}>
      <PagerView style={styles.pagerView} initialPage={0}>
        {images.map((image, index) => (
          <View key={index} style={styles.imageWrapper}>
            <Image
              source={{ uri: image.imageUrl }}
              style={styles.image}
              resizeMode="cover"
            />
            <Badge style={styles.badge}>
              {`${index + 1}/${images.length}`}
            </Badge>
          </View>
        ))}
      </PagerView>
    </Card.Content>
  );
};

export default LeaseImageSlider;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: scale(220),
    borderRadius: scale(12),
  },
  pagerView: {
    flex: 1,
  },
  imageWrapper: {
    width: "100%",
    height: "100%",
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  badge: {
    position: "absolute",
    bottom: scale(8),
    right: scale(8),
    width: scale(40),
    backgroundColor: "#ffffff",
    color: "#000000",
  },
});
