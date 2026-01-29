import { View } from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import { useEventListener } from "expo";

// const videoSource = require("../assets/Big_Buck_Bunny_1080_10s_5MB.mp4");
const videoSource =
  "https://test-videos.co.uk/vids/bigbuckbunny/mp4/av1/1080/Big_Buck_Bunny_1080_10s_5MB.mp4";

function VideoCell() {
  const player = useVideoPlayer(videoSource, (player) => {
    player.loop = true;
    player.play();
  });

  // useEventListener(player, "playToEnd", () => {
  //   player.currentTime = 0;
  //   player.play();
  // });

  return (
    <VideoView style={{ flex: 1 }} player={player} nativeControls={false} />
  );
}

export default function Index() {
  return (
    <View style={{ flex: 1, flexDirection: "row" }}>
      {[0, 1].map((col) => (
        <View key={col} style={{ flex: 1 }}>
          {[0, 1, 2, 3].map((row) => (
            <VideoCell key={row} />
          ))}
        </View>
      ))}
    </View>
  );
}
