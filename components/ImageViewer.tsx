import { Image } from "expo-image";
import {
  ImageSourcePropType,
  LayoutChangeEvent,
  StyleSheet,
  View,
} from "react-native";

type Props = {
  imgSource: ImageSourcePropType;
  selectedImage?: string;
  onLayout?: (layout: {
    x: number;
    y: number;
    width: number;
    height: number;
  }) => void;
};

export default function ImageViewer({
  imgSource,
  selectedImage,
  onLayout,
}: Props) {
  const imageSource = selectedImage ? { uri: selectedImage } : imgSource;
  // console.log(imageSource);
  const handleLayout = (event: LayoutChangeEvent) => {
    const { x, y, width, height } = event.nativeEvent.layout;
    onLayout?.({ x, y, width, height });
  };

  return (
    <View style={styles.container} onLayout={handleLayout}>
      <Image source={imageSource} style={styles.image} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 18,
    overflow: "hidden",
  },
  image: {
    width: 320,
    height: 440,
  },
});
