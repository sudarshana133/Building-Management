import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ImageProps,
  ImageSourcePropType,
  ImageStyle,
  StyleProp,
  View,
} from "react-native";

type LocalImage = number;
type RemoteImage = { uri: string };

export interface AsyncImageProps extends Omit<ImageProps, "source"> {
  // Can be require('...') asset, or { uri }
  image: LocalImage | RemoteImage;
  style?: StyleProp<ImageStyle>;
}

// Helper: is local file URI (file://...)
const isLocalUri = (uri: string): boolean => uri.startsWith("file://");

const AsyncImage: React.FC<AsyncImageProps> = ({ image, style, ...props }) => {
  const [imageSource, setImageSource] = useState<ImageSourcePropType | null>(
    null
  );

  useEffect(() => {
    let isMounted = true;

    if (typeof image === "number") {
      // Local require asset
      setImageSource(image);
    } else if (
      image &&
      typeof image === "object" &&
      "uri" in image &&
      typeof image.uri === "string"
    ) {
      if (isLocalUri(image.uri)) {
        // Picked/camera file - use directly
        setImageSource({ uri: image.uri });
      } else {
        // Remote S3 URL - fetch/convert
        setImageSource({uri: image.uri})
        // getImageSourceFromS3(image.uri)
        //   .then((src) => {
        //     if (isMounted) setImageSource(src);
        //   })
        //   .catch(() => {
        //     if (isMounted) setImageSource(null);
        //   });
      }
    } else {
      setImageSource(null);
    }

    return () => {
      isMounted = false;
    };
  }, [image]);

  if (!imageSource) {
    return (
      <View style={[{ justifyContent: "center", alignItems: "center" }, style]}>
        <ActivityIndicator size="small" color="#2F61D5" />
      </View>
    );
  }

  return <Image source={imageSource} style={style} {...props} />;
};

export default AsyncImage;
