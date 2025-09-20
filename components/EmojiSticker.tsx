import { ImageSourcePropType } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

type Props = {
  imageSize: number;
  stickerSource: ImageSourcePropType;
  containerLayout: { x: number; y: number; width: number; height: number };
};

export default function EmojiSticker({
  imageSize,
  stickerSource,
  containerLayout,
}: Props) {
  // 이모지 스티커의 크기와 위치
  const scaleImage = useSharedValue(imageSize);
  const translateX = useSharedValue(
    containerLayout.x + containerLayout.width / 2 - imageSize / 2,
  );
  const translateY = useSharedValue(
    containerLayout.y + containerLayout.height / 2 - imageSize / 2,
  );

  useAnimatedReaction(
    () => scaleImage.value,
    (newSize) => {
      const minX = containerLayout.x;
      const maxX = containerLayout.x + containerLayout.width - newSize;
      translateX.value = Math.min(Math.max(translateX.value, minX), maxX);

      const minY = containerLayout.y;
      const maxY = containerLayout.y + containerLayout.height - newSize;
      translateY.value = Math.min(Math.max(translateY.value, minY), maxY);
    },
    [containerLayout],
  );

  // 더블탭으로 스티커 크기 조절
  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onStart(() => {
      if (scaleImage.value !== imageSize * 2) {
        scaleImage.value = scaleImage.value * 2;
      } else {
        scaleImage.value = Math.round(scaleImage.value / 2);
      }
    });

  // 크기 애니메이션
  const imageStyle = useAnimatedStyle(() => {
    return {
      width: withSpring(scaleImage.value),
      height: withSpring(scaleImage.value),
    };
  });

  const drag = Gesture.Pan().onChange((event) => {
    // 현재 스티커 크기
    const currentSize = scaleImage.value;

    // 이동 후 예상 좌표
    let nextX = translateX.value + event.changeX;
    let nextY = translateY.value + event.changeY;

    // 이동 가능한 범위 계산
    const minX = containerLayout.x;
    const maxX = containerLayout.x + containerLayout.width - currentSize;
    const minY = containerLayout.y;
    const maxY = containerLayout.y + containerLayout.height - currentSize;

    // clamp
    translateX.value = Math.min(Math.max(nextX, minX), maxX);
    translateY.value = Math.min(Math.max(nextY, minY), maxY);
  });

  const containerStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
      ],
    };
  });

  return (
    <GestureDetector gesture={drag}>
      <Animated.View style={[{ position: "absolute" }, containerStyle]}>
        <GestureDetector gesture={doubleTap}>
          <Animated.Image
            source={stickerSource}
            resizeMode="contain"
            style={imageStyle}
          />
        </GestureDetector>
      </Animated.View>
    </GestureDetector>
  );
}
