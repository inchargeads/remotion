import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
	Sequence,
	Easing,
} from "remotion";

// ─── Constants ───────────────────────────────────────────────
const GREEN_PRIMARY = "#00C853";
const GREEN_LIGHT = "#00E676";
const GREEN_MINT = "#1DE9B6";
const DARK_BG = "#0A0F1C";
const DARK_NAVY = "#0D1B2A";
const WHITE = "#FFFFFF";
const FONT = "SF Pro Display, SF Pro Text, Helvetica Neue, Helvetica, Arial, sans-serif";

// ─── Animated Gradient Background ────────────────────────────
const GradientBackground: React.FC<{
	readonly frame: number;
	readonly variant?: "dark" | "green" | "teal";
}> = ({ frame, variant = "dark" }) => {
	const angle = interpolate(frame, [0, 900], [0, 360]);
	const pulse = Math.sin(frame * 0.03) * 10;

	const gradients: Record<string, string> = {
		dark: `linear-gradient(${angle}deg, ${DARK_BG} 0%, ${DARK_NAVY} 40%, #0B2540 70%, ${DARK_BG} 100%)`,
		green: `linear-gradient(${angle}deg, #021a0a 0%, #042b10 30%, #0a4d1e ${50 + pulse}%, #021a0a 100%)`,
		teal: `linear-gradient(${angle}deg, #021a1a 0%, #0a3d3d 40%, #042b20 70%, #021a0a 100%)`,
	};

	return (
		<AbsoluteFill
			style={{
				background: gradients[variant],
			}}
		/>
	);
};

// ─── Floating Orbs ───────────────────────────────────────────
const FloatingOrbs: React.FC<{
	readonly frame: number;
	readonly color1?: string;
	readonly color2?: string;
	readonly color3?: string;
}> = ({
	frame,
	color1 = GREEN_PRIMARY,
	color2 = GREEN_MINT,
	color3 = GREEN_LIGHT,
}) => {
	const orbs = [
		{
			color: color1,
			size: 400,
			x: Math.sin(frame * 0.015) * 200 + 300,
			y: Math.cos(frame * 0.012) * 150 + 200,
			opacity: 0.25,
		},
		{
			color: color2,
			size: 350,
			x: Math.cos(frame * 0.018) * 250 + 1200,
			y: Math.sin(frame * 0.014) * 180 + 600,
			opacity: 0.2,
		},
		{
			color: color3,
			size: 300,
			x: Math.sin(frame * 0.02 + 2) * 300 + 800,
			y: Math.cos(frame * 0.016 + 1) * 200 + 300,
			opacity: 0.18,
		},
		{
			color: color1,
			size: 250,
			x: Math.cos(frame * 0.013 + 3) * 200 + 500,
			y: Math.sin(frame * 0.019 + 2) * 150 + 700,
			opacity: 0.15,
		},
	];

	return (
		<AbsoluteFill style={{ filter: "blur(80px)" }}>
			{orbs.map((orb, i) => (
				<div
					key={`orb-${i.toString()}`}
					style={{
						position: "absolute",
						width: orb.size,
						height: orb.size,
						borderRadius: "50%",
						background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
						left: orb.x - orb.size / 2,
						top: orb.y - orb.size / 2,
						opacity: orb.opacity,
					}}
				/>
			))}
		</AbsoluteFill>
	);
};

// ─── Grid Lines Overlay ──────────────────────────────────────
const GridOverlay: React.FC<{
	readonly opacity: number;
}> = ({ opacity }) => {
	return (
		<AbsoluteFill
			style={{
				opacity: opacity * 0.06,
				backgroundImage: `
          linear-gradient(${GREEN_PRIMARY}22 1px, transparent 1px),
          linear-gradient(90deg, ${GREEN_PRIMARY}22 1px, transparent 1px)
        `,
				backgroundSize: "60px 60px",
			}}
		/>
	);
};

// ─── Gradient Text Component ─────────────────────────────────
const GradientText: React.FC<{
	readonly children: React.ReactNode;
	readonly style?: React.CSSProperties;
	readonly gradient?: string;
}> = ({ children, style = {}, gradient }) => {
	const defaultGradient = `linear-gradient(135deg, ${GREEN_PRIMARY}, ${GREEN_LIGHT}, ${GREEN_MINT}, ${GREEN_PRIMARY})`;
	return (
		<span
			style={{
				background: gradient || defaultGradient,
				backgroundClip: "text",
				WebkitBackgroundClip: "text",
				WebkitTextFillColor: "transparent",
				...style,
			}}
		>
			{children}
		</span>
	);
};

// ─── Scene 1: Logo Reveal (0-5s) ────────────────────────────
const Scene1_LogoReveal: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Ring animation
	const ringScale = spring({
		frame,
		fps,
		config: { damping: 15, stiffness: 80, mass: 1.2 },
	});

	const ringRotation = interpolate(frame, [0, 150], [0, 180]);

	// Logo scale with bounce
	const logoScale = spring({
		frame: frame - 15,
		fps,
		config: { damping: 12, stiffness: 100, mass: 0.8 },
	});

	// Text fade in
	const textOpacity = interpolate(frame, [50, 80], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});

	const textY = interpolate(frame, [50, 80], [40, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
		easing: Easing.out(Easing.cubic),
	});

	// Tagline
	const taglineOpacity = interpolate(frame, [80, 110], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});

	// Sparkle particles
	const sparkles = Array.from({ length: 12 }, (_, i) => {
		const angle = (i / 12) * Math.PI * 2 + frame * 0.02;
		const radius = 200 + Math.sin(frame * 0.05 + i) * 30;
		const sparkleOpacity = interpolate(
			frame,
			[20 + i * 3, 40 + i * 3],
			[0, 0.8],
			{
				extrapolateLeft: "clamp",
				extrapolateRight: "clamp",
			},
		);
		return {
			x: Math.cos(angle) * radius,
			y: Math.sin(angle) * radius,
			opacity: sparkleOpacity * (0.4 + Math.sin(frame * 0.1 + i * 2) * 0.4),
			size: 3 + Math.sin(frame * 0.08 + i) * 2,
		};
	});

	return (
		<AbsoluteFill
			style={{
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			{/* Rotating ring */}
			<div
				style={{
					position: "absolute",
					width: 320,
					height: 320,
					borderRadius: "50%",
					border: `3px solid ${GREEN_PRIMARY}44`,
					transform: `scale(${ringScale}) rotate(${ringRotation}deg)`,
					boxShadow: `0 0 40px ${GREEN_PRIMARY}22, inset 0 0 40px ${GREEN_PRIMARY}11`,
				}}
			/>
			<div
				style={{
					position: "absolute",
					width: 380,
					height: 380,
					borderRadius: "50%",
					border: `2px solid ${GREEN_MINT}22`,
					transform: `scale(${ringScale * 0.95}) rotate(${-ringRotation * 0.7}deg)`,
				}}
			/>

			{/* Sparkles */}
			{sparkles.map((s, i) => (
				<div
					key={`sparkle-${i.toString()}`}
					style={{
						position: "absolute",
						width: s.size,
						height: s.size,
						borderRadius: "50%",
						backgroundColor: i % 2 === 0 ? GREEN_PRIMARY : GREEN_MINT,
						left: 960 + s.x - s.size / 2,
						top: 540 + s.y - s.size / 2 - 60,
						opacity: s.opacity,
						boxShadow: `0 0 ${s.size * 3}px ${i % 2 === 0 ? GREEN_PRIMARY : GREEN_MINT}`,
					}}
				/>
			))}

			{/* Logo - Chat bubble SVG */}
			<div
				style={{
					transform: `scale(${logoScale})`,
					marginTop: -60,
				}}
			>
				<svg width="180" height="180" viewBox="0 0 200 200">
					<defs>
						<linearGradient
							id="logoGrad"
							x1="0%"
							y1="0%"
							x2="100%"
							y2="100%"
						>
							<stop offset="0%" stopColor={GREEN_PRIMARY} />
							<stop offset="50%" stopColor={GREEN_LIGHT} />
							<stop offset="100%" stopColor={GREEN_MINT} />
						</linearGradient>
						<filter id="glow">
							<feGaussianBlur stdDeviation="4" result="coloredBlur" />
							<feMerge>
								<feMergeNode in="coloredBlur" />
								<feMergeNode in="SourceGraphic" />
							</feMerge>
						</filter>
					</defs>
					{/* Chat bubble */}
					<path
						d="M100 20C55 20 20 50 20 90c0 25 15 47 38 60l-8 30 35-18c5 1 10 2 15 2 45 0 80-30 80-70S145 20 100 20z"
						fill="url(#logoGrad)"
						filter="url(#glow)"
					/>
					{/* Eyes */}
					<circle cx="75" cy="85" r="12" fill={DARK_BG} opacity="0.8" />
					<circle cx="125" cy="85" r="12" fill={DARK_BG} opacity="0.8" />
					{/* Eye shine */}
					<circle cx="79" cy="81" r="4" fill="white" opacity="0.6" />
					<circle cx="129" cy="81" r="4" fill="white" opacity="0.6" />
				</svg>
			</div>

			{/* Brand Name */}
			<div
				style={{
					position: "absolute",
					top: "58%",
					opacity: textOpacity,
					transform: `translateY(${textY}px)`,
				}}
			>
				<GradientText
					style={{
						fontSize: 80,
						fontWeight: 800,
						fontFamily: FONT,
						letterSpacing: "-2px",
					}}
				>
					SmartReply
				</GradientText>
			</div>

			{/* Tagline */}
			<div
				style={{
					position: "absolute",
					top: "72%",
					opacity: taglineOpacity,
					color: `${WHITE}99`,
					fontSize: 28,
					fontFamily: FONT,
					fontWeight: 400,
					letterSpacing: "6px",
					textTransform: "uppercase",
				}}
			>
				AI Social Media Automation
			</div>
		</AbsoluteFill>
	);
};

// ─── Scene 2: #1 TikTok Shop (5-10s) ────────────────────────
const Scene2_NumberOne: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// "#1" big number animation
	const numberScale = spring({
		frame: frame - 5,
		fps,
		config: { damping: 10, stiffness: 80, mass: 1 },
	});

	const numberGlow = interpolate(frame, [0, 30, 60, 90], [0, 1, 0.6, 1], {
		extrapolateRight: "clamp",
	});

	// Subtitle lines
	const line1Opacity = interpolate(frame, [30, 50], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const line1X = interpolate(frame, [30, 50], [-80, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
		easing: Easing.out(Easing.cubic),
	});

	const line2Opacity = interpolate(frame, [45, 65], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const line2X = interpolate(frame, [45, 65], [80, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
		easing: Easing.out(Easing.cubic),
	});

	const line3Opacity = interpolate(frame, [60, 80], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const line3Y = interpolate(frame, [60, 80], [30, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
		easing: Easing.out(Easing.cubic),
	});

	// Animated underline
	const underlineWidth = interpolate(frame, [80, 110], [0, 600], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
		easing: Easing.out(Easing.cubic),
	});

	return (
		<AbsoluteFill
			style={{
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			{/* Big #1 */}
			<div
				style={{
					transform: `scale(${numberScale})`,
					marginBottom: 40,
				}}
			>
				<GradientText
					style={{
						fontSize: 220,
						fontWeight: 900,
						fontFamily: FONT,
						lineHeight: 1,
						textShadow: `0 0 ${60 * numberGlow}px ${GREEN_PRIMARY}66`,
					}}
				>
					#1
				</GradientText>
			</div>

			{/* TikTok Shop */}
			<div
				style={{
					opacity: line1Opacity,
					transform: `translateX(${line1X}px)`,
					color: WHITE,
					fontSize: 56,
					fontWeight: 700,
					fontFamily: FONT,
					letterSpacing: "2px",
				}}
			>
				TIKTOK SHOP
			</div>

			{/* Customer Service App */}
			<div
				style={{
					opacity: line2Opacity,
					transform: `translateX(${line2X}px)`,
					fontSize: 48,
					fontWeight: 600,
					fontFamily: FONT,
					marginTop: 10,
				}}
			>
				<GradientText
					style={{
						fontSize: 48,
						fontWeight: 600,
						fontFamily: FONT,
					}}
				>
					Customer Service App
				</GradientText>
			</div>

			{/* In The United States */}
			<div
				style={{
					opacity: line3Opacity,
					transform: `translateY(${line3Y}px)`,
					color: `${WHITE}88`,
					fontSize: 32,
					fontWeight: 400,
					fontFamily: FONT,
					letterSpacing: "8px",
					textTransform: "uppercase",
					marginTop: 20,
				}}
			>
				In The United States
			</div>

			{/* Animated underline */}
			<div
				style={{
					position: "absolute",
					top: "76%",
					height: 3,
					width: underlineWidth,
					background: `linear-gradient(90deg, transparent, ${GREEN_PRIMARY}, ${GREEN_MINT}, ${GREEN_PRIMARY}, transparent)`,
					borderRadius: 2,
				}}
			/>
		</AbsoluteFill>
	);
};

// ─── Scene 3: Features (10-17s) ──────────────────────────────
const FeatureCard: React.FC<{
	readonly title: string;
	readonly icon: string;
	readonly delay: number;
	readonly frame: number;
	readonly fps: number;
	readonly index: number;
}> = ({ title, icon, delay, frame, fps, index }) => {
	const cardProgress = spring({
		frame: frame - delay,
		fps,
		config: { damping: 14, stiffness: 80, mass: 0.9 },
	});

	const cardOpacity = interpolate(cardProgress, [0, 1], [0, 1]);
	const cardY = interpolate(cardProgress, [0, 1], [60, 0]);
	const cardScale = interpolate(cardProgress, [0, 0.5, 1], [0.8, 1.05, 1]);

	// Subtle floating effect after appearing
	const floatY = Math.sin((frame - delay) * 0.04 + index * 1.5) * 4;

	// Card glow pulse
	const glowIntensity = 0.3 + Math.sin((frame - delay) * 0.06 + index) * 0.15;

	return (
		<div
			style={{
				opacity: cardOpacity,
				transform: `translateY(${cardY + floatY}px) scale(${cardScale})`,
				background: `linear-gradient(135deg, ${GREEN_PRIMARY}18, ${GREEN_MINT}10, ${GREEN_PRIMARY}08)`,
				border: `1.5px solid ${GREEN_PRIMARY}44`,
				borderRadius: 24,
				padding: "36px 44px",
				display: "flex",
				alignItems: "center",
				gap: 20,
				minWidth: 380,
				boxShadow: `0 8px 32px ${GREEN_PRIMARY}${Math.round(glowIntensity * 255).toString(16).padStart(2, "0")}, inset 0 1px 0 ${WHITE}0a`,
				backdropFilter: "blur(20px)",
			}}
		>
			<span style={{ fontSize: 44 }}>{icon}</span>
			<span
				style={{
					color: WHITE,
					fontSize: 26,
					fontWeight: 600,
					fontFamily: FONT,
					letterSpacing: "0.5px",
				}}
			>
				{title}
			</span>
		</div>
	);
};

const Scene3_Features: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const features = [
		{ icon: "\u{1F916}", title: "AI-Powered Responses" },
		{ icon: "\u{1F30D}", title: "95+ Languages" },
		{ icon: "\u{1F6E1}\uFE0F", title: "Auto Comment Moderation" },
		{ icon: "\u{1F4AC}", title: "Smart DM Automation" },
	];

	// Title animation
	const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});

	return (
		<AbsoluteFill
			style={{
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			{/* Section title */}
			<div
				style={{
					position: "absolute",
					top: 120,
					opacity: titleOpacity,
					color: `${WHITE}77`,
					fontSize: 24,
					fontWeight: 500,
					fontFamily: FONT,
					letterSpacing: "6px",
					textTransform: "uppercase",
				}}
			>
				Powered By AI
			</div>

			{/* Feature cards grid */}
			<div
				style={{
					display: "flex",
					flexWrap: "wrap",
					justifyContent: "center",
					gap: 28,
					maxWidth: 900,
					marginTop: 40,
				}}
			>
				{features.map((feature, i) => (
					<FeatureCard
						key={feature.title}
						title={feature.title}
						icon={feature.icon}
						delay={15 + i * 18}
						frame={frame}
						fps={fps}
						index={i}
					/>
				))}
			</div>
		</AbsoluteFill>
	);
};

// ─── Scene 4: Stats (17-22s) ─────────────────────────────────
const AnimatedStat: React.FC<{
	readonly value: string;
	readonly label: string;
	readonly delay: number;
	readonly frame: number;
	readonly fps: number;
}> = ({ value, label, delay, frame, fps }) => {
	const progress = spring({
		frame: frame - delay,
		fps,
		config: { damping: 14, stiffness: 60, mass: 1 },
	});

	const opacity = interpolate(progress, [0, 1], [0, 1]);
	const scale = interpolate(progress, [0, 0.5, 1], [0.5, 1.08, 1]);
	const y = interpolate(progress, [0, 1], [50, 0]);

	return (
		<div
			style={{
				opacity,
				transform: `translateY(${y}px) scale(${scale})`,
				textAlign: "center",
				padding: "0 60px",
			}}
		>
			<GradientText
				style={{
					fontSize: 110,
					fontWeight: 900,
					fontFamily: FONT,
					lineHeight: 1.1,
				}}
				gradient={`linear-gradient(135deg, ${GREEN_LIGHT}, ${GREEN_PRIMARY}, ${GREEN_MINT})`}
			>
				{value}
			</GradientText>
			<div
				style={{
					color: `${WHITE}aa`,
					fontSize: 28,
					fontWeight: 500,
					fontFamily: FONT,
					marginTop: 12,
					letterSpacing: "1px",
				}}
			>
				{label}
			</div>
		</div>
	);
};

const Scene4_Stats: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	return (
		<AbsoluteFill
			style={{
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			<div
				style={{
					display: "flex",
					justifyContent: "center",
					alignItems: "center",
					gap: 100,
				}}
			>
				<AnimatedStat
					value="80%"
					label="Faster Response Time"
					delay={10}
					frame={frame}
					fps={fps}
				/>
				<div
					style={{
						width: 2,
						height: 160,
						background: `linear-gradient(180deg, transparent, ${GREEN_PRIMARY}66, transparent)`,
						opacity: interpolate(frame, [30, 50], [0, 1], {
							extrapolateLeft: "clamp",
							extrapolateRight: "clamp",
						}),
					}}
				/>
				<AnimatedStat
					value="$40K+"
					label="Saved Per Year"
					delay={25}
					frame={frame}
					fps={fps}
				/>
			</div>
		</AbsoluteFill>
	);
};

// ─── Scene 5: Platforms (22-27s) ─────────────────────────────
const PlatformBadge: React.FC<{
	readonly name: string;
	readonly color: string;
	readonly delay: number;
	readonly frame: number;
	readonly fps: number;
	readonly index: number;
}> = ({ name, color, delay, frame, fps, index }) => {
	const progress = spring({
		frame: frame - delay,
		fps,
		config: { damping: 12, stiffness: 100, mass: 0.8 },
	});

	const opacity = interpolate(progress, [0, 1], [0, 1]);
	const scale = interpolate(progress, [0, 0.6, 1], [0, 1.1, 1]);
	const floatY = Math.sin((frame - delay) * 0.04 + index * 2) * 5;

	return (
		<div
			style={{
				opacity,
				transform: `scale(${scale}) translateY(${floatY}px)`,
				background: `linear-gradient(135deg, ${color}22, ${color}11)`,
				border: `2px solid ${color}55`,
				borderRadius: 20,
				padding: "28px 48px",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				boxShadow: `0 4px 24px ${color}33`,
			}}
		>
			<span
				style={{
					color: WHITE,
					fontSize: 30,
					fontWeight: 700,
					fontFamily: FONT,
					letterSpacing: "1px",
				}}
			>
				{name}
			</span>
		</div>
	);
};

const Scene5_Platforms: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const platforms = [
		{ name: "TikTok", color: "#00F2EA" },
		{ name: "Instagram", color: "#E1306C" },
		{ name: "Facebook", color: "#1877F2" },
		{ name: "Shopify", color: "#96BF48" },
	];

	const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const titleY = interpolate(frame, [0, 20], [20, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
		easing: Easing.out(Easing.cubic),
	});

	return (
		<AbsoluteFill
			style={{
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			{/* Title */}
			<div
				style={{
					position: "absolute",
					top: 200,
					opacity: titleOpacity,
					transform: `translateY(${titleY}px)`,
					textAlign: "center",
				}}
			>
				<div
					style={{
						color: `${WHITE}77`,
						fontSize: 24,
						fontWeight: 500,
						fontFamily: FONT,
						letterSpacing: "6px",
						textTransform: "uppercase",
						marginBottom: 16,
					}}
				>
					Works Everywhere
				</div>
				<GradientText
					style={{
						fontSize: 56,
						fontWeight: 800,
						fontFamily: FONT,
					}}
				>
					All Your Platforms
				</GradientText>
			</div>

			{/* Platform badges */}
			<div
				style={{
					display: "flex",
					gap: 32,
					marginTop: 120,
				}}
			>
				{platforms.map((platform, i) => (
					<PlatformBadge
						key={platform.name}
						name={platform.name}
						color={platform.color}
						delay={25 + i * 15}
						frame={frame}
						fps={fps}
						index={i}
					/>
				))}
			</div>
		</AbsoluteFill>
	);
};

// ─── Scene 6: CTA (27-30s) ──────────────────────────────────
const Scene6_CTA: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const mainScale = spring({
		frame: frame - 5,
		fps,
		config: { damping: 12, stiffness: 80, mass: 1 },
	});

	const urlOpacity = interpolate(frame, [20, 40], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});

	const taglineOpacity = interpolate(frame, [40, 60], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});

	const taglineY = interpolate(frame, [40, 60], [20, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
		easing: Easing.out(Easing.cubic),
	});

	// Pulsing glow behind the URL
	const glowPulse = 0.5 + Math.sin(frame * 0.1) * 0.3;

	return (
		<AbsoluteFill
			style={{
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			{/* Glow behind URL */}
			<div
				style={{
					position: "absolute",
					width: 600,
					height: 200,
					borderRadius: "50%",
					background: `radial-gradient(ellipse, ${GREEN_PRIMARY}${Math.round(glowPulse * 40).toString(16).padStart(2, "0")} 0%, transparent 70%)`,
					filter: "blur(40px)",
				}}
			/>

			{/* Logo small */}
			<div
				style={{
					transform: `scale(${mainScale})`,
					marginBottom: 20,
				}}
			>
				<svg width="100" height="100" viewBox="0 0 200 200">
					<defs>
						<linearGradient
							id="logoGrad2"
							x1="0%"
							y1="0%"
							x2="100%"
							y2="100%"
						>
							<stop offset="0%" stopColor={GREEN_PRIMARY} />
							<stop offset="50%" stopColor={GREEN_LIGHT} />
							<stop offset="100%" stopColor={GREEN_MINT} />
						</linearGradient>
					</defs>
					<path
						d="M100 20C55 20 20 50 20 90c0 25 15 47 38 60l-8 30 35-18c5 1 10 2 15 2 45 0 80-30 80-70S145 20 100 20z"
						fill="url(#logoGrad2)"
					/>
					<circle cx="75" cy="85" r="12" fill={DARK_BG} opacity="0.8" />
					<circle cx="125" cy="85" r="12" fill={DARK_BG} opacity="0.8" />
					<circle cx="79" cy="81" r="4" fill="white" opacity="0.6" />
					<circle cx="129" cy="81" r="4" fill="white" opacity="0.6" />
				</svg>
			</div>

			{/* URL */}
			<div style={{ opacity: urlOpacity }}>
				<GradientText
					style={{
						fontSize: 72,
						fontWeight: 800,
						fontFamily: FONT,
						letterSpacing: "-1px",
					}}
				>
					smartreply.io
				</GradientText>
			</div>

			{/* Tagline */}
			<div
				style={{
					opacity: taglineOpacity,
					transform: `translateY(${taglineY}px)`,
					marginTop: 24,
					color: `${WHITE}cc`,
					fontSize: 32,
					fontWeight: 500,
					fontFamily: FONT,
					letterSpacing: "3px",
				}}
			>
				No Customer Slips Away
			</div>
		</AbsoluteFill>
	);
};

// ─── Cross-scene transition effect ──────────────────────────
const SceneTransition: React.FC<{
	readonly frame: number;
	readonly startFrame: number;
	readonly children: React.ReactNode;
}> = ({ frame, startFrame, children }) => {
	const fadeIn = interpolate(frame, [startFrame, startFrame + 20], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});

	return <AbsoluteFill style={{ opacity: fadeIn }}>{children}</AbsoluteFill>;
};

// ─── Main Composition ────────────────────────────────────────
export const SmartReplyAnimation: React.FC = () => {
	const frame = useCurrentFrame();
	const { durationInFrames } = useVideoConfig();

	// Scene timing (30fps, 900 frames total)
	// Scene 1: 0-150 (0-5s) - Logo Reveal
	// Scene 2: 150-300 (5-10s) - #1 TikTok Shop
	// Scene 3: 300-510 (10-17s) - Features
	// Scene 4: 510-660 (17-22s) - Stats
	// Scene 5: 660-810 (22-27s) - Platforms
	// Scene 6: 810-900 (27-30s) - CTA

	// Global fade out at the very end
	const globalFadeOut = interpolate(
		frame,
		[durationInFrames - 15, durationInFrames],
		[1, 0],
		{
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		},
	);

	// Background variant based on scene
	const bgVariant =
		frame < 300 ? "dark" : frame < 510 ? "green" : frame < 810 ? "teal" : "dark";

	// Orb colors shift per scene
	const orbColor1 =
		frame < 300
			? GREEN_PRIMARY
			: frame < 660
				? GREEN_LIGHT
				: GREEN_MINT;
	const orbColor2 =
		frame < 300
			? GREEN_MINT
			: frame < 660
				? GREEN_PRIMARY
				: GREEN_LIGHT;

	return (
		<AbsoluteFill style={{ backgroundColor: DARK_BG }}>
			<AbsoluteFill style={{ opacity: globalFadeOut }}>
				{/* Animated gradient background */}
				<GradientBackground frame={frame} variant={bgVariant} />

				{/* Floating orbs */}
				<FloatingOrbs
					frame={frame}
					color1={orbColor1}
					color2={orbColor2}
				/>

				{/* Grid overlay */}
				<GridOverlay
					opacity={interpolate(
						frame,
						[0, 50, 850, 900],
						[0, 1, 1, 0],
						{
							extrapolateLeft: "clamp",
							extrapolateRight: "clamp",
						},
					)}
				/>

				{/* Scene 1: Logo Reveal */}
				<Sequence from={0} durationInFrames={165}>
					<SceneTransition frame={frame} startFrame={0}>
						<Scene1_LogoReveal />
					</SceneTransition>
				</Sequence>

				{/* Scene 2: #1 TikTok Shop */}
				<Sequence from={150} durationInFrames={165}>
					<SceneTransition frame={frame} startFrame={150}>
						<Scene2_NumberOne />
					</SceneTransition>
				</Sequence>

				{/* Scene 3: Features */}
				<Sequence from={300} durationInFrames={225}>
					<SceneTransition frame={frame} startFrame={300}>
						<Scene3_Features />
					</SceneTransition>
				</Sequence>

				{/* Scene 4: Stats */}
				<Sequence from={510} durationInFrames={165}>
					<SceneTransition frame={frame} startFrame={510}>
						<Scene4_Stats />
					</SceneTransition>
				</Sequence>

				{/* Scene 5: Platforms */}
				<Sequence from={660} durationInFrames={165}>
					<SceneTransition frame={frame} startFrame={660}>
						<Scene5_Platforms />
					</SceneTransition>
				</Sequence>

				{/* Scene 6: CTA */}
				<Sequence from={810} durationInFrames={90}>
					<SceneTransition frame={frame} startFrame={810}>
						<Scene6_CTA />
					</SceneTransition>
				</Sequence>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
