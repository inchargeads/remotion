import React from "react";
import {
  AbsoluteConfig,
  Composition,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const SmartreplyVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Social media platforms
  const platforms = [
    { name: "Instagram", color: "#E1306C", emoji: "📷", x: 100 },
    { name: "TikTok", color: "#000000", emoji: "🎵", x: 100, delay: 10 },
    { name: "Facebook", color: "#1877F2", emoji: "f", x: 100, delay: 20 },
    { name: "Shopify", color: "#96C12A", emoji: "🛍", x: 100, delay: 30 },
  ];

  const iconSize = 80;
  const scale = (index: number) =>
    spring({
      frame: frame - platforms[index].delay,
      fps,
      config: { damping: 10, mass: 1, stiffness: 100 },
      delay: 0,
    });

  const arrowOpacity = interpolate(frame, [60, 90], [0, 1], {
    easing: Easing.ease,
  });

  const chatbotScale = spring({
    frame: frame - 100,
    fps,
    config: { damping: 10, mass: 1, stiffness: 100 },
  });

  const textOpacity = interpolate(frame, [150, 180], [0, 1], {
    easing: Easing.ease,
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background:
          "linear-gradient(135deg, #0F2341 0%, #1A4D7A 50%, #0F2341 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        fontFamily: "Arial, sans-serif",
        color: "white",
      }}
    >
      {/* Left side - Social media icons */}
      <div style={{ position: "absolute", left: 80 }}>
        {platforms.map((platform, index) => (
          <div
            key={platform.name}
            style={{
              position: "absolute",
              left: 0,
              top: index * 120,
              opacity: scale(index) > 0.1 ? 1 : 0,
              transform: `scale(${Math.max(0, scale(index))})`,
              transition: "transform 0.1s ease",
            }}
          >
            <div
              style={{
                width: iconSize,
                height: iconSize,
                borderRadius: "50%",
                background: platform.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 40,
                fontWeight: "bold",
                color: "white",
                boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
              }}
            >
              {platform.emoji}
            </div>
            <div
              style={{
                position: "absolute",
                top: -15,
                right: -20,
                background: "#FF6B6B",
                borderRadius: "50%",
                width: 45,
                height: 45,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                fontWeight: "bold",
                color: "white",
                boxShadow: "0 4px 12px rgba(255,107,107,0.4)",
              }}
            >
              {[143, 72, 34, 21][index]}
            </div>
          </div>
        ))}
      </div>

      {/* Center - Arrow and flowing comments */}
      <div
        style={{
          position: "absolute",
          left: "45%",
          opacity: arrowOpacity,
          fontSize: 60,
          color: "rgba(255,255,255,0.8)",
        }}
      >
        →
      </div>

      {/* Right side - Chatbot */}
      <div
        style={{
          position: "absolute",
          right: 80,
          opacity: chatbotScale > 0.1 ? 1 : 0,
          transform: `scale(${Math.max(0, chatbotScale)})`,
        }}
      >
        <div
          style={{
            width: 160,
            height: 160,
            borderRadius: 30,
            background: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 80,
            boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
          }}
        >
          💬
        </div>
        <div
          style={{
            marginTop: 20,
            textAlign: "center",
            fontSize: 16,
            fontWeight: "bold",
          }}
        >
          Auto AI Replies
        </div>
      </div>

      {/* Bottom text */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          width: "100%",
          textAlign: "center",
          opacity: textOpacity,
        }}
      >
        <div style={{ fontSize: 28, fontWeight: "bold", marginBottom: 10 }}>
          Turn Comments Into Customers
        </div>
        <div style={{ fontSize: 18, color: "rgba(255,255,255,0.8)" }}>
          Instant AI replies • Auto comment moderation • All in one tab
        </div>
      </div>
    </div>
  );
};

export const Root = () => {
  return (
    <Composition
      id="smartreply-video"
      component={SmartreplyVideo}
      durationInFrames={300}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{}}
    />
  );
};
