import { __ } from "@wordpress/i18n";
import {
	useBlockProps,
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
	BlockControls,
	AlignmentToolbar,
	RichText,
} from "@wordpress/block-editor";
import {
	PanelBody,
	TextControl,
	TextareaControl,
	Button,
	RangeControl,
	ToggleControl,
	SelectControl,
} from "@wordpress/components";
import { useState } from "@wordpress/element";
import { edit } from "@wordpress/icons";
import classnames from "classnames";
import StarRating from "./star-rating";

export default function Edit({ attributes, setAttributes }) {
	const [expandedSections, setExpandedSections] = useState({});
	const [photoUrl, setPhotoUrl] = useState("");
	const {
		authorName,
		authorPosition,
		authorCompany,
		authorImage,
		testimonialText,
		rating,
		showRating,
		styleVariation,
		imageShape,
		showQuoteIcon,
		enableSchema,
		background = { color: "#f9f9f9" },
		border = { width: "0px", style: "none", color: "#e0e0e0", radius: "0px", sides: "all" },
		shadow = [],
		separator = { width: "20%", height: "3px", color: "#777777" },
		photoBorder = { radius: "50%", width: "0px", style: "none", color: "#e0e0e0" },
		testimonialColor = "#333333",
		testimonialTypo = { fontSize: "16px", fontWeight: 400, lineHeight: "1.6", letterSpacing: "0px", textTransform: "none" },
		authorNameColor = "#333333",
		authorNameTypo = { fontSize: "18px", fontWeight: 600, lineHeight: "1.2", letterSpacing: "0px", textTransform: "none" },
		authorPositionColor = "#666666",
		authorPositionTypo = { fontSize: "14px", fontWeight: 400, lineHeight: "1.5", letterSpacing: "0px", textTransform: "none" },
		authorCompanyColor = "#666666",
		authorCompanyTypo = { fontSize: "14px", fontWeight: 400, lineHeight: "1.5", letterSpacing: "0px", textTransform: "none" },
		ratingColor = "#ffc107",
		quoteIconColor = "#333333",
		isName = true,
		isPosition = true,
		isCompany = true,
		isSeparator = false,
		padding = { vertical: "30px", horizontal: "20px" },
		textAlign = "left",
	} = attributes;

	// Handle photo selection
	const onSelectPhoto = (media) => {
		if (media && media.url) {
			setAttributes({
				authorImage: {
					id: media.id,
					url: media.url,
					alt: media.alt || "",
					title: media.title || "",
				},
			});
			setPhotoUrl("");
		}
	};

	// Handle rating change
	const handleRatingChange = (value) => {
		const normalizedValue = Math.max(1, Math.min(5, value));
		setAttributes({ rating: normalizedValue });
	};

	// Build border styles for editor preview
	const borderStyles = { border: "none" };
	if (border?.width && border?.width !== "0px" && border?.style && border?.style !== "none") {
		const borderWidth = border.width;
		const borderStyleValue = border.style;
		const borderColor = border.color || "#e0e0e0";

		if (border?.sides && border.sides !== "all") {
			borderStyles.border = "none";
			if (border.sides === "top") {
				borderStyles.borderTop = `${borderWidth} ${borderStyleValue} ${borderColor}`;
			} else if (border.sides === "right") {
				borderStyles.borderRight = `${borderWidth} ${borderStyleValue} ${borderColor}`;
			} else if (border.sides === "bottom") {
				borderStyles.borderBottom = `${borderWidth} ${borderStyleValue} ${borderColor}`;
			} else if (border.sides === "left") {
				borderStyles.borderLeft = `${borderWidth} ${borderStyleValue} ${borderColor}`;
			}
		} else {
			borderStyles.border = `${borderWidth} ${borderStyleValue} ${borderColor}`;
		}
	}

	// Build shadow style
	let shadowStyle = "";
	if (shadow && shadow.length > 0 && shadow[0]) {
		const s = shadow[0];
		shadowStyle = `${s.hOffset || "0px"} ${s.vOffset || "0px"} ${s.blur || "0px"} ${s.spread || "0px"} ${s.color || "#000000"}`;
	}

	const blockProps = useBlockProps({
		className: classnames(
			"ttbp-testimonial",
			`ttbp-testimonial--${styleVariation}`,
			`ttbp-testimonial--image-${imageShape}`
		),
		style: {
			backgroundColor: background?.color || "#f9f9f9",
			borderRadius: border?.radius || "0px",
			padding: `${padding.vertical} ${padding.horizontal}`,
			textAlign: textAlign,
			...borderStyles,
			boxShadow: shadowStyle || "none",
		},
	});

	const styleOptions = [
		{ label: __("Style 1: Classic Quote", "team-testimonial-blocks-pro"), value: "style-1" },
		{ label: __("Style 2: Modern Card", "team-testimonial-blocks-pro"), value: "style-2" },
		{ label: __("Style 3: Minimal Design", "team-testimonial-blocks-pro"), value: "style-3" },
		{ label: __("Style 4: Image Left", "team-testimonial-blocks-pro"), value: "style-4" },
		{ label: __("Style 5: Centered", "team-testimonial-blocks-pro"), value: "style-5" },
	];

	const imageShapeOptions = [
		{ label: __("Circle", "team-testimonial-blocks-pro"), value: "circle" },
		{ label: __("Square", "team-testimonial-blocks-pro"), value: "square" },
	];

	return (
		<>
			<BlockControls>
				<AlignmentToolbar
					value={textAlign}
					onChange={(value) => setAttributes({ textAlign: value || "left" })}
				/>
			</BlockControls>
			<InspectorControls>
				{/* Content Panel */}
				<PanelBody title={__("Content", "team-testimonial-blocks-pro")} initialOpen={true}>
					<ToggleControl
						label={__("Show Name", "team-testimonial-blocks-pro")}
						checked={isName}
						onChange={(value) => setAttributes({ isName: value })}
					/>
					<ToggleControl
						label={__("Show Position", "team-testimonial-blocks-pro")}
						checked={isPosition}
						onChange={(value) => setAttributes({ isPosition: value })}
					/>
					<ToggleControl
						label={__("Show Company", "team-testimonial-blocks-pro")}
						checked={isCompany}
						onChange={(value) => setAttributes({ isCompany: value })}
					/>
					<ToggleControl
						label={__("Show Separator", "team-testimonial-blocks-pro")}
						checked={isSeparator}
						onChange={(value) => setAttributes({ isSeparator: value })}
					/>
					<ToggleControl
						label={__("Show Rating", "team-testimonial-blocks-pro")}
						checked={showRating}
						onChange={(value) => setAttributes({ showRating: value })}
					/>
					{showRating && (
						<RangeControl
							label={__("Rating", "team-testimonial-blocks-pro")}
							value={rating}
							onChange={handleRatingChange}
							min={1}
							max={5}
							step={1}
						/>
					)}
					<ToggleControl
						label={__("Show Quote Icon", "team-testimonial-blocks-pro")}
						checked={showQuoteIcon}
						onChange={(value) => setAttributes({ showQuoteIcon: value })}
					/>
					<SelectControl
						label={__("Style Variation", "team-testimonial-blocks-pro")}
						value={styleVariation}
						options={styleOptions}
						onChange={(value) => setAttributes({ styleVariation: value })}
					/>
					<SelectControl
						label={__("Image Shape", "team-testimonial-blocks-pro")}
						value={imageShape}
						options={imageShapeOptions}
						onChange={(value) => setAttributes({ imageShape: value })}
					/>
					<ToggleControl
						label={__("Enable Schema Markup", "team-testimonial-blocks-pro")}
						checked={enableSchema}
						onChange={(value) => setAttributes({ enableSchema: value })}
					/>
				</PanelBody>

				{/* Layout Panel */}
				<PanelBody title={__("Layout", "team-testimonial-blocks-pro")} initialOpen={false}>
					<TextControl
						label={__("Padding (Top/Bottom)", "team-testimonial-blocks-pro")}
						value={padding.vertical || "30px"}
						onChange={(value) =>
							setAttributes({
								padding: { ...padding, vertical: value || "30px" },
							})
						}
					/>
					<TextControl
						label={__("Padding (Left/Right)", "team-testimonial-blocks-pro")}
						value={padding.horizontal || "20px"}
						onChange={(value) =>
							setAttributes({
								padding: { ...padding, horizontal: value || "20px" },
							})
						}
					/>
				</PanelBody>

				{/* Styling Panel */}
				<PanelBody title={__("Styling", "team-testimonial-blocks-pro")} initialOpen={false}>
					{/* Background */}
					<div style={{ marginBottom: "15px" }}>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								marginBottom: "8px",
								cursor: "pointer",
							}}
							onClick={() => {
								setExpandedSections({ ...expandedSections, background: !expandedSections.background });
							}}
						>
							<label style={{ fontSize: "13px", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
								{__("Background:", "team-testimonial-blocks-pro")}
							</label>
							<Button
								isSmall
								icon={edit}
								onClick={(e) => {
									e.stopPropagation();
									setExpandedSections({ ...expandedSections, background: !expandedSections.background });
								}}
								style={{ minWidth: "auto", padding: "4px" }}
							/>
						</div>
						{expandedSections.background && (
							<div style={{ paddingLeft: "8px", borderLeft: "2px solid #e0e0e0" }}>
								<div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
									<label
										style={{
											position: "relative",
											cursor: "pointer",
											flexShrink: 0,
											display: "inline-block",
											overflow: "hidden",
											borderRadius: "50%",
											width: "32px",
											height: "32px",
											border: "1px solid #ddd",
											backgroundColor: background?.color || "#f9f9f9",
										}}
									>
										<div
											style={{
												position: "absolute",
												top: 0,
												left: 0,
												width: "100%",
												height: "100%",
												backgroundColor: background?.color || "#f9f9f9",
												borderRadius: "50%",
												pointerEvents: "none",
											}}
										/>
										<input
											type="color"
											value={background?.color || "#f9f9f9"}
											onChange={(e) =>
												setAttributes({
													background: { ...background, color: e.target.value },
												})
											}
											style={{
												position: "relative",
												width: "100%",
												height: "100%",
												border: "none",
												borderRadius: "50%",
												cursor: "pointer",
												padding: 0,
												margin: 0,
												appearance: "none",
												WebkitAppearance: "none",
												MozAppearance: "none",
												overflow: "hidden",
												opacity: 0,
												zIndex: 1,
												background: "transparent",
											}}
										/>
									</label>
					<TextControl
										value={background?.color || "#f9f9f9"}
										onChange={(value) =>
											setAttributes({
												background: { ...background, color: value },
											})
										}
										placeholder="#f9f9f9"
										style={{ flex: 1 }}
									/>
								</div>
							</div>
						)}
					</div>

					{/* Border */}
					<div style={{ marginBottom: "15px" }}>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								marginBottom: "8px",
								cursor: "pointer",
							}}
							onClick={() => {
								setExpandedSections({ ...expandedSections, border: !expandedSections.border });
							}}
						>
							<label style={{ fontSize: "13px", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
								{__("Border:", "team-testimonial-blocks-pro")}
							</label>
							<Button
								isSmall
								icon={edit}
								onClick={(e) => {
									e.stopPropagation();
									setExpandedSections({ ...expandedSections, border: !expandedSections.border });
								}}
								style={{ minWidth: "auto", padding: "4px" }}
							/>
						</div>
						{expandedSections.border && (
							<div style={{ paddingLeft: "8px", borderLeft: "2px solid #e0e0e0" }}>
								<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
								<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Width", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={border?.width || "0px"}
											onChange={(value) => setAttributes({ border: { ...border, width: value } })}
											placeholder="0px"
										/>
								</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Style", "team-testimonial-blocks-pro")}
										</label>
										<SelectControl
											value={border?.style || "none"}
											options={[
												{ label: "None", value: "none" },
												{ label: "Solid", value: "solid" },
												{ label: "Dashed", value: "dashed" },
												{ label: "Dotted", value: "dotted" },
											]}
											onChange={(value) => setAttributes({ border: { ...border, style: value } })}
										/>
						</div>
								</div>
								<div style={{ marginBottom: "12px" }}>
									<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
										{__("Color:", "team-testimonial-blocks-pro")}
									</label>
									<div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
										<label
											style={{
												position: "relative",
												cursor: "pointer",
												flexShrink: 0,
												display: "inline-block",
												overflow: "hidden",
												borderRadius: "50%",
												width: "32px",
												height: "32px",
												border: "1px solid #ddd",
												backgroundColor: border?.color || "#e0e0e0",
											}}
										>
											<div
												style={{
													position: "absolute",
													top: 0,
													left: 0,
													width: "100%",
													height: "100%",
													backgroundColor: border?.color || "#e0e0e0",
													borderRadius: "50%",
													pointerEvents: "none",
												}}
											/>
											<input
												type="color"
												value={border?.color || "#e0e0e0"}
												onChange={(e) => setAttributes({ border: { ...border, color: e.target.value } })}
												style={{
													position: "relative",
													width: "100%",
													height: "100%",
													border: "none",
													borderRadius: "50%",
													cursor: "pointer",
													padding: 0,
													margin: 0,
													appearance: "none",
													WebkitAppearance: "none",
													MozAppearance: "none",
													overflow: "hidden",
													opacity: 0,
													zIndex: 1,
													background: "transparent",
												}}
											/>
										</label>
										<TextControl
											value={border?.color || "#e0e0e0"}
											onChange={(value) => setAttributes({ border: { ...border, color: value } })}
											placeholder="#e0e0e0"
											style={{ flex: 1 }}
										/>
									</div>
								</div>
								<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Sides", "team-testimonial-blocks-pro")}
										</label>
					<SelectControl
											value={border?.sides || "all"}
											options={[
												{ label: "All Sides", value: "all" },
												{ label: "Top", value: "top" },
												{ label: "Right", value: "right" },
												{ label: "Bottom", value: "bottom" },
												{ label: "Left", value: "left" },
											]}
											onChange={(value) => setAttributes({ border: { ...border, sides: value } })}
										/>
									</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Radius", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={border?.radius || "0px"}
											onChange={(value) => setAttributes({ border: { ...border, radius: value } })}
											placeholder="0px"
										/>
									</div>
								</div>
							</div>
						)}
					</div>

					{/* Shadow */}
					<div style={{ marginBottom: "15px" }}>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								marginBottom: "8px",
								cursor: "pointer",
							}}
							onClick={() => {
								setExpandedSections({ ...expandedSections, shadow: !expandedSections.shadow });
							}}
						>
							<label style={{ fontSize: "13px", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
								{__("Shadow:", "team-testimonial-blocks-pro")}
							</label>
							<Button
								isSmall
								icon={edit}
								onClick={(e) => {
									e.stopPropagation();
									setExpandedSections({ ...expandedSections, shadow: !expandedSections.shadow });
								}}
								style={{ minWidth: "auto", padding: "4px" }}
							/>
						</div>
						{expandedSections.shadow && (
							<div style={{ paddingLeft: "8px", borderLeft: "2px solid #e0e0e0" }}>
								<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("H-Offset", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={shadow?.[0]?.hOffset || "0px"}
											onChange={(value) => {
												const newShadow = shadow && shadow.length > 0 ? [...shadow] : [{}];
												newShadow[0] = { ...newShadow[0], hOffset: value };
												setAttributes({ shadow: newShadow });
											}}
											placeholder="0px"
										/>
							</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("V-Offset", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={shadow?.[0]?.vOffset || "0px"}
											onChange={(value) => {
												const newShadow = shadow && shadow.length > 0 ? [...shadow] : [{}];
												newShadow[0] = { ...newShadow[0], vOffset: value };
												setAttributes({ shadow: newShadow });
											}}
											placeholder="0px"
										/>
									</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Blur", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={shadow?.[0]?.blur || "0px"}
											onChange={(value) => {
												const newShadow = shadow && shadow.length > 0 ? [...shadow] : [{}];
												newShadow[0] = { ...newShadow[0], blur: value };
												setAttributes({ shadow: newShadow });
											}}
											placeholder="0px"
										/>
									</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Spread", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={shadow?.[0]?.spread || "0px"}
											onChange={(value) => {
												const newShadow = shadow && shadow.length > 0 ? [...shadow] : [{}];
												newShadow[0] = { ...newShadow[0], spread: value };
												setAttributes({ shadow: newShadow });
											}}
											placeholder="0px"
										/>
									</div>
								</div>
								<div>
									<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
										{__("Color:", "team-testimonial-blocks-pro")}
									</label>
									<div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
										<label
											style={{
												position: "relative",
												cursor: "pointer",
												flexShrink: 0,
												display: "inline-block",
												overflow: "hidden",
												borderRadius: "50%",
												width: "32px",
												height: "32px",
												border: "1px solid #ddd",
												backgroundColor: shadow?.[0]?.color || "#000000",
											}}
										>
											<div
												style={{
													position: "absolute",
													top: 0,
													left: 0,
													width: "100%",
													height: "100%",
													backgroundColor: shadow?.[0]?.color || "#000000",
													borderRadius: "50%",
													pointerEvents: "none",
												}}
											/>
											<input
												type="color"
												value={shadow?.[0]?.color || "#000000"}
												onChange={(e) => {
													const newShadow = shadow && shadow.length > 0 ? [...shadow] : [{}];
													newShadow[0] = { ...newShadow[0], color: e.target.value };
													setAttributes({ shadow: newShadow });
												}}
												style={{
													position: "relative",
													width: "100%",
													height: "100%",
													border: "none",
													borderRadius: "50%",
													cursor: "pointer",
													padding: 0,
													margin: 0,
													appearance: "none",
													WebkitAppearance: "none",
													MozAppearance: "none",
													overflow: "hidden",
													opacity: 0,
													zIndex: 1,
													background: "transparent",
												}}
											/>
										</label>
										<TextControl
											value={shadow?.[0]?.color || "#000000"}
											onChange={(value) => {
												const newShadow = shadow && shadow.length > 0 ? [...shadow] : [{}];
												newShadow[0] = { ...newShadow[0], color: value };
												setAttributes({ shadow: newShadow });
											}}
											placeholder="#000000"
											style={{ flex: 1 }}
										/>
									</div>
								</div>
							</div>
						)}
					</div>

					{/* Separator */}
					<div style={{ marginBottom: "15px" }}>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								marginBottom: "8px",
								cursor: "pointer",
							}}
							onClick={() => {
								setExpandedSections({ ...expandedSections, separator: !expandedSections.separator });
							}}
						>
							<label style={{ fontSize: "13px", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
								{__("Separator:", "team-testimonial-blocks-pro")}
							</label>
							<Button
								isSmall
								icon={edit}
								onClick={(e) => {
									e.stopPropagation();
									setExpandedSections({ ...expandedSections, separator: !expandedSections.separator });
								}}
								style={{ minWidth: "auto", padding: "4px" }}
							/>
						</div>
						{expandedSections.separator && (
							<div style={{ paddingLeft: "8px", borderLeft: "2px solid #e0e0e0" }}>
								<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Width", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={separator?.width || "20%"}
											onChange={(value) => setAttributes({ separator: { ...separator, width: value } })}
											placeholder="20%"
										/>
									</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Height", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={separator?.height || "3px"}
											onChange={(value) => setAttributes({ separator: { ...separator, height: value } })}
											placeholder="3px"
										/>
									</div>
								</div>
								<div>
									<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
										{__("Color:", "team-testimonial-blocks-pro")}
									</label>
									<div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
										<label
											style={{
												position: "relative",
												cursor: "pointer",
												flexShrink: 0,
												display: "inline-block",
												overflow: "hidden",
												borderRadius: "50%",
												width: "32px",
												height: "32px",
												border: "1px solid #ddd",
												backgroundColor: separator?.color || "#777777",
											}}
										>
											<div
												style={{
													position: "absolute",
													top: 0,
													left: 0,
													width: "100%",
													height: "100%",
													backgroundColor: separator?.color || "#777777",
													borderRadius: "50%",
													pointerEvents: "none",
												}}
											/>
											<input
												type="color"
												value={separator?.color || "#777777"}
												onChange={(e) => setAttributes({ separator: { ...separator, color: e.target.value } })}
												style={{
													position: "relative",
													width: "100%",
													height: "100%",
													border: "none",
													borderRadius: "50%",
													cursor: "pointer",
													padding: 0,
													margin: 0,
													appearance: "none",
													WebkitAppearance: "none",
													MozAppearance: "none",
													overflow: "hidden",
													opacity: 0,
													zIndex: 1,
													background: "transparent",
												}}
											/>
										</label>
										<TextControl
											value={separator?.color || "#777777"}
											onChange={(value) => setAttributes({ separator: { ...separator, color: value } })}
											placeholder="#777777"
											style={{ flex: 1 }}
										/>
									</div>
								</div>
							</div>
						)}
					</div>

					{/* Photo Border */}
					<div style={{ marginBottom: "15px" }}>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								marginBottom: "8px",
								cursor: "pointer",
							}}
							onClick={() => {
								setExpandedSections({ ...expandedSections, photoBorder: !expandedSections.photoBorder });
							}}
						>
							<label style={{ fontSize: "13px", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
								{__("Photo Border:", "team-testimonial-blocks-pro")}
							</label>
							<Button
								isSmall
								icon={edit}
								onClick={(e) => {
									e.stopPropagation();
									setExpandedSections({ ...expandedSections, photoBorder: !expandedSections.photoBorder });
								}}
								style={{ minWidth: "auto", padding: "4px" }}
							/>
						</div>
						{expandedSections.photoBorder && (
							<div style={{ paddingLeft: "8px", borderLeft: "2px solid #e0e0e0" }}>
								<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Width", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={photoBorder?.width || "0px"}
											onChange={(value) => setAttributes({ photoBorder: { ...photoBorder, width: value } })}
											placeholder="0px"
										/>
									</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Style", "team-testimonial-blocks-pro")}
										</label>
					<SelectControl
											value={photoBorder?.style || "none"}
											options={[
												{ label: "None", value: "none" },
												{ label: "Solid", value: "solid" },
												{ label: "Dashed", value: "dashed" },
												{ label: "Dotted", value: "dotted" },
											]}
											onChange={(value) => setAttributes({ photoBorder: { ...photoBorder, style: value } })}
										/>
									</div>
								</div>
								<div style={{ marginBottom: "12px" }}>
									<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
										{__("Color:", "team-testimonial-blocks-pro")}
									</label>
									<div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
										<label
											style={{
												position: "relative",
												cursor: "pointer",
												flexShrink: 0,
												display: "inline-block",
												overflow: "hidden",
												borderRadius: "50%",
												width: "32px",
												height: "32px",
												border: "1px solid #ddd",
												backgroundColor: photoBorder?.color || "#e0e0e0",
											}}
										>
											<div
												style={{
													position: "absolute",
													top: 0,
													left: 0,
													width: "100%",
													height: "100%",
													backgroundColor: photoBorder?.color || "#e0e0e0",
													borderRadius: "50%",
													pointerEvents: "none",
												}}
											/>
											<input
												type="color"
												value={photoBorder?.color || "#e0e0e0"}
												onChange={(e) => setAttributes({ photoBorder: { ...photoBorder, color: e.target.value } })}
												style={{
													position: "relative",
													width: "100%",
													height: "100%",
													border: "none",
													borderRadius: "50%",
													cursor: "pointer",
													padding: 0,
													margin: 0,
													appearance: "none",
													WebkitAppearance: "none",
													MozAppearance: "none",
													overflow: "hidden",
													opacity: 0,
													zIndex: 1,
													background: "transparent",
												}}
											/>
										</label>
										<TextControl
											value={photoBorder?.color || "#e0e0e0"}
											onChange={(value) => setAttributes({ photoBorder: { ...photoBorder, color: value } })}
											placeholder="#e0e0e0"
											style={{ flex: 1 }}
										/>
									</div>
								</div>
								<div>
									<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
										{__("Radius", "team-testimonial-blocks-pro")}
									</label>
									<TextControl
										value={photoBorder?.radius || "50%"}
										onChange={(value) => setAttributes({ photoBorder: { ...photoBorder, radius: value } })}
										placeholder="50%"
									/>
								</div>
							</div>
						)}
					</div>

					{/* Testimonial Text Color */}
					<div style={{ marginBottom: "15px" }}>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								marginBottom: "8px",
								cursor: "pointer",
							}}
							onClick={() => {
								setExpandedSections({ ...expandedSections, testimonialColor: !expandedSections.testimonialColor });
							}}
						>
							<label style={{ fontSize: "13px", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
								{__("Testimonial Text Color:", "team-testimonial-blocks-pro")}
						</label>
							<Button
								isSmall
								icon={edit}
								onClick={(e) => {
									e.stopPropagation();
									setExpandedSections({ ...expandedSections, testimonialColor: !expandedSections.testimonialColor });
								}}
								style={{ minWidth: "auto", padding: "4px" }}
							/>
						</div>
						{expandedSections.testimonialColor && (
							<div style={{ paddingLeft: "8px", borderLeft: "2px solid #e0e0e0" }}>
								<div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
									<label
										style={{
											position: "relative",
											cursor: "pointer",
											flexShrink: 0,
											display: "inline-block",
											overflow: "hidden",
											borderRadius: "50%",
											width: "32px",
											height: "32px",
											border: "1px solid #ddd",
											backgroundColor: testimonialColor || "#333333",
										}}
									>
										<div
											style={{
												position: "absolute",
												top: 0,
												left: 0,
												width: "100%",
												height: "100%",
												backgroundColor: testimonialColor || "#333333",
												borderRadius: "50%",
												pointerEvents: "none",
											}}
										/>
										<input
											type="color"
											value={testimonialColor || "#333333"}
											onChange={(e) => setAttributes({ testimonialColor: e.target.value })}
											style={{
												position: "relative",
												width: "100%",
												height: "100%",
												border: "none",
												borderRadius: "50%",
												cursor: "pointer",
												padding: 0,
												margin: 0,
												appearance: "none",
												WebkitAppearance: "none",
												MozAppearance: "none",
												overflow: "hidden",
												opacity: 0,
												zIndex: 1,
												background: "transparent",
											}}
										/>
									</label>
						<TextControl
										value={testimonialColor || "#333333"}
										onChange={(value) => setAttributes({ testimonialColor: value })}
										placeholder="#333333"
										style={{ flex: 1 }}
						/>
					</div>
							</div>
						)}
					</div>

					{/* Testimonial Typography */}
					<div style={{ marginBottom: "15px" }}>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								marginBottom: "8px",
								cursor: "pointer",
							}}
							onClick={() => {
								setExpandedSections({ ...expandedSections, testimonialTypo: !expandedSections.testimonialTypo });
							}}
						>
							<label style={{ fontSize: "13px", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
								{__("Testimonial Typography:", "team-testimonial-blocks-pro")}
						</label>
							<Button
								isSmall
								icon={edit}
								onClick={(e) => {
									e.stopPropagation();
									setExpandedSections({ ...expandedSections, testimonialTypo: !expandedSections.testimonialTypo });
								}}
								style={{ minWidth: "auto", padding: "4px" }}
							/>
						</div>
						{expandedSections.testimonialTypo && (
							<div style={{ paddingLeft: "8px", borderLeft: "2px solid #e0e0e0" }}>
								<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Font Size", "team-testimonial-blocks-pro")}
										</label>
						<TextControl
											value={testimonialTypo?.fontSize || "16px"}
											onChange={(value) => setAttributes({ testimonialTypo: { ...testimonialTypo, fontSize: value } })}
											placeholder="16px"
										/>
									</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Font Weight", "team-testimonial-blocks-pro")}
										</label>
										<SelectControl
											value={testimonialTypo?.fontWeight || 400}
											options={[
												{ label: "100", value: 100 },
												{ label: "200", value: 200 },
												{ label: "300", value: 300 },
												{ label: "400", value: 400 },
												{ label: "500", value: 500 },
												{ label: "600", value: 600 },
												{ label: "700", value: 700 },
												{ label: "800", value: 800 },
												{ label: "900", value: 900 },
											]}
											onChange={(value) => setAttributes({ testimonialTypo: { ...testimonialTypo, fontWeight: parseInt(value) } })}
										/>
									</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Line Height", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={testimonialTypo?.lineHeight || "1.6"}
											onChange={(value) => setAttributes({ testimonialTypo: { ...testimonialTypo, lineHeight: value } })}
											placeholder="1.6"
										/>
									</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Letter Spacing", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={testimonialTypo?.letterSpacing || "0px"}
											onChange={(value) => setAttributes({ testimonialTypo: { ...testimonialTypo, letterSpacing: value } })}
											placeholder="0px"
										/>
									</div>
								</div>
								<div>
									<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
										{__("Text Transform", "team-testimonial-blocks-pro")}
									</label>
									<SelectControl
										value={testimonialTypo?.textTransform || "none"}
										options={[
											{ label: "None", value: "none" },
											{ label: "Uppercase", value: "uppercase" },
											{ label: "Lowercase", value: "lowercase" },
											{ label: "Capitalize", value: "capitalize" },
										]}
										onChange={(value) => setAttributes({ testimonialTypo: { ...testimonialTypo, textTransform: value } })}
									/>
								</div>
							</div>
						)}
					</div>

					{/* Author Name Color */}
					<div style={{ marginBottom: "15px" }}>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								marginBottom: "8px",
								cursor: "pointer",
							}}
							onClick={() => {
								setExpandedSections({ ...expandedSections, authorNameColor: !expandedSections.authorNameColor });
							}}
						>
							<label style={{ fontSize: "13px", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
								{__("Author Name Color:", "team-testimonial-blocks-pro")}
							</label>
							<Button
								isSmall
								icon={edit}
								onClick={(e) => {
									e.stopPropagation();
									setExpandedSections({ ...expandedSections, authorNameColor: !expandedSections.authorNameColor });
								}}
								style={{ minWidth: "auto", padding: "4px" }}
							/>
						</div>
						{expandedSections.authorNameColor && (
							<div style={{ paddingLeft: "8px", borderLeft: "2px solid #e0e0e0" }}>
								<div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
									<label
										style={{
											position: "relative",
											cursor: "pointer",
											flexShrink: 0,
											display: "inline-block",
											overflow: "hidden",
											borderRadius: "50%",
											width: "32px",
											height: "32px",
											border: "1px solid #ddd",
											backgroundColor: authorNameColor || "#333333",
										}}
									>
										<div
											style={{
												position: "absolute",
												top: 0,
												left: 0,
												width: "100%",
												height: "100%",
												backgroundColor: authorNameColor || "#333333",
												borderRadius: "50%",
												pointerEvents: "none",
											}}
										/>
										<input
											type="color"
											value={authorNameColor || "#333333"}
											onChange={(e) => setAttributes({ authorNameColor: e.target.value })}
											style={{
												position: "relative",
												width: "100%",
												height: "100%",
												border: "none",
												borderRadius: "50%",
												cursor: "pointer",
												padding: 0,
												margin: 0,
												appearance: "none",
												WebkitAppearance: "none",
												MozAppearance: "none",
												overflow: "hidden",
												opacity: 0,
												zIndex: 1,
												background: "transparent",
											}}
										/>
									</label>
									<TextControl
										value={authorNameColor || "#333333"}
										onChange={(value) => setAttributes({ authorNameColor: value })}
							placeholder="#333333"
										style={{ flex: 1 }}
						/>
					</div>
							</div>
						)}
					</div>

					{/* Author Name Typography */}
					<div style={{ marginBottom: "15px" }}>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								marginBottom: "8px",
								cursor: "pointer",
							}}
							onClick={() => {
								setExpandedSections({ ...expandedSections, authorNameTypo: !expandedSections.authorNameTypo });
							}}
						>
							<label style={{ fontSize: "13px", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
								{__("Author Name Typography:", "team-testimonial-blocks-pro")}
							</label>
							<Button
								isSmall
								icon={edit}
								onClick={(e) => {
									e.stopPropagation();
									setExpandedSections({ ...expandedSections, authorNameTypo: !expandedSections.authorNameTypo });
								}}
								style={{ minWidth: "auto", padding: "4px" }}
							/>
						</div>
						{expandedSections.authorNameTypo && (
							<div style={{ paddingLeft: "8px", borderLeft: "2px solid #e0e0e0" }}>
								<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Font Size", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={authorNameTypo?.fontSize || "18px"}
											onChange={(value) => setAttributes({ authorNameTypo: { ...authorNameTypo, fontSize: value } })}
											placeholder="18px"
										/>
									</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Font Weight", "team-testimonial-blocks-pro")}
										</label>
										<SelectControl
											value={authorNameTypo?.fontWeight || 600}
											options={[
												{ label: "100", value: 100 },
												{ label: "200", value: 200 },
												{ label: "300", value: 300 },
												{ label: "400", value: 400 },
												{ label: "500", value: 500 },
												{ label: "600", value: 600 },
												{ label: "700", value: 700 },
												{ label: "800", value: 800 },
												{ label: "900", value: 900 },
											]}
											onChange={(value) => setAttributes({ authorNameTypo: { ...authorNameTypo, fontWeight: parseInt(value) } })}
										/>
									</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Line Height", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={authorNameTypo?.lineHeight || "1.2"}
											onChange={(value) => setAttributes({ authorNameTypo: { ...authorNameTypo, lineHeight: value } })}
											placeholder="1.2"
										/>
									</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Letter Spacing", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={authorNameTypo?.letterSpacing || "0px"}
											onChange={(value) => setAttributes({ authorNameTypo: { ...authorNameTypo, letterSpacing: value } })}
											placeholder="0px"
										/>
									</div>
								</div>
								<div>
									<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
										{__("Text Transform", "team-testimonial-blocks-pro")}
									</label>
									<SelectControl
										value={authorNameTypo?.textTransform || "none"}
										options={[
											{ label: "None", value: "none" },
											{ label: "Uppercase", value: "uppercase" },
											{ label: "Lowercase", value: "lowercase" },
											{ label: "Capitalize", value: "capitalize" },
										]}
										onChange={(value) => setAttributes({ authorNameTypo: { ...authorNameTypo, textTransform: value } })}
									/>
								</div>
							</div>
						)}
					</div>

					{/* Author Position Color */}
					<div style={{ marginBottom: "15px" }}>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								marginBottom: "8px",
								cursor: "pointer",
							}}
							onClick={() => {
								setExpandedSections({ ...expandedSections, authorPositionColor: !expandedSections.authorPositionColor });
							}}
						>
							<label style={{ fontSize: "13px", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
								{__("Author Position Color:", "team-testimonial-blocks-pro")}
							</label>
							<Button
								isSmall
								icon={edit}
								onClick={(e) => {
									e.stopPropagation();
									setExpandedSections({ ...expandedSections, authorPositionColor: !expandedSections.authorPositionColor });
								}}
								style={{ minWidth: "auto", padding: "4px" }}
							/>
						</div>
						{expandedSections.authorPositionColor && (
							<div style={{ paddingLeft: "8px", borderLeft: "2px solid #e0e0e0" }}>
								<div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
									<label
										style={{
											position: "relative",
											cursor: "pointer",
											flexShrink: 0,
											display: "inline-block",
											overflow: "hidden",
											borderRadius: "50%",
											width: "32px",
											height: "32px",
											border: "1px solid #ddd",
											backgroundColor: authorPositionColor || "#666666",
										}}
									>
										<div
											style={{
												position: "absolute",
												top: 0,
												left: 0,
												width: "100%",
												height: "100%",
												backgroundColor: authorPositionColor || "#666666",
												borderRadius: "50%",
												pointerEvents: "none",
											}}
										/>
										<input
											type="color"
											value={authorPositionColor || "#666666"}
											onChange={(e) => setAttributes({ authorPositionColor: e.target.value })}
											style={{
												position: "relative",
												width: "100%",
												height: "100%",
												border: "none",
												borderRadius: "50%",
												cursor: "pointer",
												padding: 0,
												margin: 0,
												appearance: "none",
												WebkitAppearance: "none",
												MozAppearance: "none",
												overflow: "hidden",
												opacity: 0,
												zIndex: 1,
												background: "transparent",
											}}
										/>
									</label>
									<TextControl
										value={authorPositionColor || "#666666"}
										onChange={(value) => setAttributes({ authorPositionColor: value })}
										placeholder="#666666"
										style={{ flex: 1 }}
									/>
								</div>
							</div>
						)}
					</div>

					{/* Author Position Typography */}
					<div style={{ marginBottom: "15px" }}>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								marginBottom: "8px",
								cursor: "pointer",
							}}
							onClick={() => {
								setExpandedSections({ ...expandedSections, authorPositionTypo: !expandedSections.authorPositionTypo });
							}}
						>
							<label style={{ fontSize: "13px", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
								{__("Author Position Typography:", "team-testimonial-blocks-pro")}
							</label>
							<Button
								isSmall
								icon={edit}
								onClick={(e) => {
									e.stopPropagation();
									setExpandedSections({ ...expandedSections, authorPositionTypo: !expandedSections.authorPositionTypo });
								}}
								style={{ minWidth: "auto", padding: "4px" }}
							/>
						</div>
						{expandedSections.authorPositionTypo && (
							<div style={{ paddingLeft: "8px", borderLeft: "2px solid #e0e0e0" }}>
								<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Font Size", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={authorPositionTypo?.fontSize || "14px"}
											onChange={(value) => setAttributes({ authorPositionTypo: { ...authorPositionTypo, fontSize: value } })}
											placeholder="14px"
										/>
									</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Font Weight", "team-testimonial-blocks-pro")}
										</label>
										<SelectControl
											value={authorPositionTypo?.fontWeight || 400}
											options={[
												{ label: "100", value: 100 },
												{ label: "200", value: 200 },
												{ label: "300", value: 300 },
												{ label: "400", value: 400 },
												{ label: "500", value: 500 },
												{ label: "600", value: 600 },
												{ label: "700", value: 700 },
												{ label: "800", value: 800 },
												{ label: "900", value: 900 },
											]}
											onChange={(value) => setAttributes({ authorPositionTypo: { ...authorPositionTypo, fontWeight: parseInt(value) } })}
										/>
									</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Line Height", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={authorPositionTypo?.lineHeight || "1.5"}
											onChange={(value) => setAttributes({ authorPositionTypo: { ...authorPositionTypo, lineHeight: value } })}
											placeholder="1.5"
										/>
									</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Letter Spacing", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={authorPositionTypo?.letterSpacing || "0px"}
											onChange={(value) => setAttributes({ authorPositionTypo: { ...authorPositionTypo, letterSpacing: value } })}
											placeholder="0px"
										/>
									</div>
								</div>
								<div>
									<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
										{__("Text Transform", "team-testimonial-blocks-pro")}
									</label>
									<SelectControl
										value={authorPositionTypo?.textTransform || "none"}
										options={[
											{ label: "None", value: "none" },
											{ label: "Uppercase", value: "uppercase" },
											{ label: "Lowercase", value: "lowercase" },
											{ label: "Capitalize", value: "capitalize" },
										]}
										onChange={(value) => setAttributes({ authorPositionTypo: { ...authorPositionTypo, textTransform: value } })}
									/>
								</div>
							</div>
						)}
					</div>

					{/* Author Company Color */}
					<div style={{ marginBottom: "15px" }}>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								marginBottom: "8px",
								cursor: "pointer",
							}}
							onClick={() => {
								setExpandedSections({ ...expandedSections, authorCompanyColor: !expandedSections.authorCompanyColor });
							}}
						>
							<label style={{ fontSize: "13px", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
								{__("Author Company Color:", "team-testimonial-blocks-pro")}
							</label>
							<Button
								isSmall
								icon={edit}
								onClick={(e) => {
									e.stopPropagation();
									setExpandedSections({ ...expandedSections, authorCompanyColor: !expandedSections.authorCompanyColor });
								}}
								style={{ minWidth: "auto", padding: "4px" }}
							/>
						</div>
						{expandedSections.authorCompanyColor && (
							<div style={{ paddingLeft: "8px", borderLeft: "2px solid #e0e0e0" }}>
								<div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
									<label
										style={{
											position: "relative",
											cursor: "pointer",
											flexShrink: 0,
											display: "inline-block",
											overflow: "hidden",
											borderRadius: "50%",
											width: "32px",
											height: "32px",
											border: "1px solid #ddd",
											backgroundColor: authorCompanyColor || "#666666",
										}}
									>
										<div
											style={{
												position: "absolute",
												top: 0,
												left: 0,
												width: "100%",
												height: "100%",
												backgroundColor: authorCompanyColor || "#666666",
												borderRadius: "50%",
												pointerEvents: "none",
											}}
										/>
										<input
											type="color"
											value={authorCompanyColor || "#666666"}
											onChange={(e) => setAttributes({ authorCompanyColor: e.target.value })}
											style={{
												position: "relative",
												width: "100%",
												height: "100%",
												border: "none",
												borderRadius: "50%",
												cursor: "pointer",
												padding: 0,
												margin: 0,
												appearance: "none",
												WebkitAppearance: "none",
												MozAppearance: "none",
												overflow: "hidden",
												opacity: 0,
												zIndex: 1,
												background: "transparent",
											}}
										/>
									</label>
									<TextControl
										value={authorCompanyColor || "#666666"}
										onChange={(value) => setAttributes({ authorCompanyColor: value })}
										placeholder="#666666"
										style={{ flex: 1 }}
									/>
								</div>
							</div>
						)}
					</div>

					{/* Author Company Typography */}
					<div style={{ marginBottom: "15px" }}>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								marginBottom: "8px",
								cursor: "pointer",
							}}
							onClick={() => {
								setExpandedSections({ ...expandedSections, authorCompanyTypo: !expandedSections.authorCompanyTypo });
							}}
						>
							<label style={{ fontSize: "13px", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
								{__("Author Company Typography:", "team-testimonial-blocks-pro")}
							</label>
							<Button
								isSmall
								icon={edit}
								onClick={(e) => {
									e.stopPropagation();
									setExpandedSections({ ...expandedSections, authorCompanyTypo: !expandedSections.authorCompanyTypo });
								}}
								style={{ minWidth: "auto", padding: "4px" }}
							/>
						</div>
						{expandedSections.authorCompanyTypo && (
							<div style={{ paddingLeft: "8px", borderLeft: "2px solid #e0e0e0" }}>
								<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Font Size", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={authorCompanyTypo?.fontSize || "14px"}
											onChange={(value) => setAttributes({ authorCompanyTypo: { ...authorCompanyTypo, fontSize: value } })}
											placeholder="14px"
										/>
									</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Font Weight", "team-testimonial-blocks-pro")}
										</label>
										<SelectControl
											value={authorCompanyTypo?.fontWeight || 400}
											options={[
												{ label: "100", value: 100 },
												{ label: "200", value: 200 },
												{ label: "300", value: 300 },
												{ label: "400", value: 400 },
												{ label: "500", value: 500 },
												{ label: "600", value: 600 },
												{ label: "700", value: 700 },
												{ label: "800", value: 800 },
												{ label: "900", value: 900 },
											]}
											onChange={(value) => setAttributes({ authorCompanyTypo: { ...authorCompanyTypo, fontWeight: parseInt(value) } })}
										/>
									</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Line Height", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={authorCompanyTypo?.lineHeight || "1.5"}
											onChange={(value) => setAttributes({ authorCompanyTypo: { ...authorCompanyTypo, lineHeight: value } })}
											placeholder="1.5"
										/>
									</div>
									<div>
										<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
											{__("Letter Spacing", "team-testimonial-blocks-pro")}
										</label>
										<TextControl
											value={authorCompanyTypo?.letterSpacing || "0px"}
											onChange={(value) => setAttributes({ authorCompanyTypo: { ...authorCompanyTypo, letterSpacing: value } })}
											placeholder="0px"
										/>
									</div>
								</div>
								<div>
									<label style={{ fontSize: "12px", color: "#666", display: "block", marginBottom: "6px", fontWeight: 500 }}>
										{__("Text Transform", "team-testimonial-blocks-pro")}
									</label>
									<SelectControl
										value={authorCompanyTypo?.textTransform || "none"}
										options={[
											{ label: "None", value: "none" },
											{ label: "Uppercase", value: "uppercase" },
											{ label: "Lowercase", value: "lowercase" },
											{ label: "Capitalize", value: "capitalize" },
										]}
										onChange={(value) => setAttributes({ authorCompanyTypo: { ...authorCompanyTypo, textTransform: value } })}
									/>
								</div>
							</div>
						)}
					</div>

					{/* Rating Color */}
					<div style={{ marginBottom: "15px" }}>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								marginBottom: "8px",
								cursor: "pointer",
							}}
							onClick={() => {
								setExpandedSections({ ...expandedSections, ratingColor: !expandedSections.ratingColor });
							}}
						>
							<label style={{ fontSize: "13px", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
								{__("Rating Color:", "team-testimonial-blocks-pro")}
							</label>
							<Button
								isSmall
								icon={edit}
								onClick={(e) => {
									e.stopPropagation();
									setExpandedSections({ ...expandedSections, ratingColor: !expandedSections.ratingColor });
								}}
								style={{ minWidth: "auto", padding: "4px" }}
							/>
						</div>
						{expandedSections.ratingColor && (
							<div style={{ paddingLeft: "8px", borderLeft: "2px solid #e0e0e0" }}>
								<div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
									<label
										style={{
											position: "relative",
											cursor: "pointer",
											flexShrink: 0,
											display: "inline-block",
											overflow: "hidden",
											borderRadius: "50%",
											width: "32px",
											height: "32px",
											border: "1px solid #ddd",
											backgroundColor: ratingColor || "#ffc107",
										}}
									>
										<div
											style={{
												position: "absolute",
												top: 0,
												left: 0,
												width: "100%",
												height: "100%",
												backgroundColor: ratingColor || "#ffc107",
												borderRadius: "50%",
												pointerEvents: "none",
											}}
										/>
										<input
											type="color"
											value={ratingColor || "#ffc107"}
											onChange={(e) => setAttributes({ ratingColor: e.target.value })}
											style={{
												position: "relative",
												width: "100%",
												height: "100%",
												border: "none",
												borderRadius: "50%",
												cursor: "pointer",
												padding: 0,
												margin: 0,
												appearance: "none",
												WebkitAppearance: "none",
												MozAppearance: "none",
												overflow: "hidden",
												opacity: 0,
												zIndex: 1,
												background: "transparent",
											}}
										/>
									</label>
									<TextControl
										value={ratingColor || "#ffc107"}
										onChange={(value) => setAttributes({ ratingColor: value })}
										placeholder="#ffc107"
										style={{ flex: 1 }}
									/>
								</div>
							</div>
						)}
					</div>

					{/* Quote Icon Color */}
					<div style={{ marginBottom: "15px" }}>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								marginBottom: "8px",
								cursor: "pointer",
							}}
							onClick={() => {
								setExpandedSections({ ...expandedSections, quoteIconColor: !expandedSections.quoteIconColor });
							}}
						>
							<label style={{ fontSize: "13px", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
								{__("Quote Icon Color:", "team-testimonial-blocks-pro")}
							</label>
							<Button
								isSmall
								icon={edit}
								onClick={(e) => {
									e.stopPropagation();
									setExpandedSections({ ...expandedSections, quoteIconColor: !expandedSections.quoteIconColor });
								}}
								style={{ minWidth: "auto", padding: "4px" }}
							/>
						</div>
						{expandedSections.quoteIconColor && (
							<div style={{ paddingLeft: "8px", borderLeft: "2px solid #e0e0e0" }}>
								<div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
									<label
										style={{
											position: "relative",
											cursor: "pointer",
											flexShrink: 0,
											display: "inline-block",
											overflow: "hidden",
											borderRadius: "50%",
											width: "32px",
											height: "32px",
											border: "1px solid #ddd",
											backgroundColor: quoteIconColor || "#333333",
										}}
									>
										<div
											style={{
												position: "absolute",
												top: 0,
												left: 0,
												width: "100%",
												height: "100%",
												backgroundColor: quoteIconColor || "#333333",
												borderRadius: "50%",
												pointerEvents: "none",
											}}
										/>
										<input
											type="color"
											value={quoteIconColor || "#333333"}
											onChange={(e) => setAttributes({ quoteIconColor: e.target.value })}
											style={{
												position: "relative",
												width: "100%",
												height: "100%",
												border: "none",
												borderRadius: "50%",
												cursor: "pointer",
												padding: 0,
												margin: 0,
												appearance: "none",
												WebkitAppearance: "none",
												MozAppearance: "none",
												overflow: "hidden",
												opacity: 0,
												zIndex: 1,
												background: "transparent",
											}}
										/>
									</label>
									<TextControl
										value={quoteIconColor || "#333333"}
										onChange={(value) => setAttributes({ quoteIconColor: value })}
										placeholder="#333333"
										style={{ flex: 1 }}
									/>
								</div>
							</div>
						)}
					</div>
				</PanelBody>
			</InspectorControls>

			{/* Editor Preview */}
			<div {...blockProps}>
				<div className="ttbp-testimonial__content">
					{showQuoteIcon && (
						<div
							className="ttbp-testimonial__quote-icon"
							style={{
								color: quoteIconColor || "#333333",
								opacity: 1
							}}
						>
							<svg
								width="60"
								height="60"
								viewBox="0 0 24 24"
								fill="none"
								stroke={quoteIconColor || "#333333"}
								strokeWidth="1.5"
								style={{
									color: quoteIconColor || "#333333",
									fill: "none",
									stroke: quoteIconColor || "#333333"
								}}
							>
								<path
									d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"
									fill="none"
									stroke={quoteIconColor || "#333333"}
									style={{ stroke: quoteIconColor || "#333333" }}
								/>
								<path
									d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"
									fill="none"
									stroke={quoteIconColor || "#333333"}
									style={{ stroke: quoteIconColor || "#333333" }}
								/>
							</svg>
						</div>
					)}
					<RichText
						tagName="blockquote"
						className="ttbp-testimonial__quote"
						value={testimonialText || ""}
						onChange={(value) => setAttributes({ testimonialText: value })}
						placeholder={__("Enter testimonial text...", "team-testimonial-blocks-pro")}
						style={{
							color: testimonialColor,
							fontSize: testimonialTypo?.fontSize || "16px",
							fontWeight: testimonialTypo?.fontWeight || 400,
							lineHeight: testimonialTypo?.lineHeight || "1.6",
							letterSpacing: testimonialTypo?.letterSpacing || "0px",
							textTransform: testimonialTypo?.textTransform || "none",
						}}
					/>
					{showRating && (
						<div className="ttbp-testimonial__rating-wrapper" style={{ color: ratingColor }}>
							<StarRating rating={rating} showLabel={false} color={ratingColor || "#ffc107"} />
						</div>
					)}
				</div>
				<div className="ttbp-testimonial__author">
					{/* Photo Upload Section */}
					<div className="ttbp-testimonial__author-image-wrapper" style={{ marginBottom: "15px" }}>
						{authorImage?.url ? (
							<div
								className="author-photo"
								style={{
									width: "100px",
									height: "100px",
									margin: "0 auto",
									borderRadius: imageShape === "square" ? (photoBorder?.radius || "0%") : (photoBorder?.radius || "50%"),
									overflow: "hidden",
									position: "relative",
									borderWidth:
										photoBorder?.width && photoBorder?.width !== "0px" && photoBorder?.style !== "none"
											? photoBorder.width
											: "0",
									borderStyle:
										photoBorder?.style && photoBorder?.style !== "none" ? photoBorder.style : "none",
									borderColor:
										photoBorder?.width && photoBorder?.width !== "0px" && photoBorder?.style !== "none"
											? photoBorder.color || "#e0e0e0"
											: "transparent",
									boxSizing: "border-box",
								}}
							>
								<img
									src={authorImage.url}
									alt={authorImage.alt || authorName || __("Author", "team-testimonial-blocks-pro")}
									style={{
										width: "100%",
										height: "100%",
										display: "block",
										objectFit: "cover",
										borderRadius: imageShape === "square" ? (photoBorder?.radius || "0%") : (photoBorder?.radius || "50%"),
									}}
								/>
								<MediaUploadCheck>
									<MediaUpload
										onSelect={onSelectPhoto}
										allowedTypes={["image"]}
										value={authorImage?.id}
										render={({ open }) => (
											<div
												onClick={open}
												style={{
													position: "absolute",
													top: 0,
													left: 0,
													right: 0,
													bottom: 0,
													backgroundColor: "rgba(0,0,0,0.5)",
													display: "flex",
													alignItems: "center",
													justifyContent: "center",
													color: "white",
													fontSize: "12px",
													opacity: 0,
													transition: "opacity 0.3s",
													cursor: "pointer",
												}}
												onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
												onMouseLeave={(e) => (e.currentTarget.style.opacity = "0")}
											>
												{__("Change Photo", "team-testimonial-blocks-pro")}
											</div>
										)}
									/>
								</MediaUploadCheck>
							</div>
						) : (
							<div style={{ width: "100%" }}>
								<div
									style={{
										fontSize: "13px",
								fontWeight: 600,
										color: "#1e1e1e",
										marginBottom: "12px",
									}}
								>
									{__("Upload image", "team-testimonial-blocks-pro")}
								</div>
								<MediaUploadCheck>
									<MediaUpload
										onSelect={onSelectPhoto}
										allowedTypes={["image"]}
										value={authorImage?.id}
										render={({ open }) => (
											<div style={{ width: "100%" }}>
												<Button
													onClick={open}
													isPrimary
													style={{
														marginBottom: "12px",
														width: "100%",
														justifyContent: "center",
													}}
												>
													{__("Upload", "team-testimonial-blocks-pro")}
												</Button>
												<div
													style={{
														fontSize: "13px",
														color: "#1e1e1e",
														marginBottom: "10px",
														textAlign: "center",
														fontWeight: 400,
													}}
												>
													{__("OR Paste or type a image URL", "team-testimonial-blocks-pro")}
												</div>
												<div
													style={{
														display: "flex",
														gap: "8px",
														width: "100%",
														alignItems: "stretch",
														justifyContent: "center",
													}}
												>
													<TextControl
														value={photoUrl !== undefined ? photoUrl : authorImage?.url || ""}
														onChange={(value) => setPhotoUrl(value)}
														placeholder={__("Paste or type a image URL", "team-testimonial-blocks-pro")}
														style={{ flex: 1, minWidth: 0 }}
													/>
													<Button
														isPrimary
														isSmall
														onClick={() => {
															const url = photoUrl || "";
															if (url) {
																setAttributes({
																	authorImage: {
																		id: null,
																		url: url,
																		alt: "",
																		title: "",
																	},
																});
																setPhotoUrl("");
															}
														}}
														disabled={!photoUrl || photoUrl === authorImage?.url}
														style={{
															flexShrink: 0,
															height: "36px",
															padding: "0 16px",
														}}
													>
														{__("Apply", "team-testimonial-blocks-pro")}
													</Button>
												</div>
											</div>
										)}
									/>
								</MediaUploadCheck>
							</div>
						)}
					</div>

					<div className="ttbp-testimonial__author-info">
						{isName && (
							<RichText
								tagName="div"
								className="ttbp-testimonial__author-name"
								value={authorName || ""}
								onChange={(value) => setAttributes({ authorName: value })}
								placeholder={__("Enter author name...", "team-testimonial-blocks-pro")}
								style={{
									color: authorNameColor,
									fontSize: authorNameTypo?.fontSize || "18px",
									fontWeight: authorNameTypo?.fontWeight || 600,
									lineHeight: authorNameTypo?.lineHeight || "1.2",
									letterSpacing: authorNameTypo?.letterSpacing || "0px",
									textTransform: authorNameTypo?.textTransform || "none",
									marginBottom: "5px",
								}}
								allowedFormats={[]}
							/>
						)}
						{(isPosition || isCompany) && (
							<div className="ttbp-testimonial__author-meta">
								{isPosition && (
									<RichText
										tagName="span"
										className="ttbp-testimonial__author-position"
										value={authorPosition || ""}
										onChange={(value) => setAttributes({ authorPosition: value })}
										placeholder={__("Enter position...", "team-testimonial-blocks-pro")}
										style={{
											color: authorPositionColor,
											fontSize: authorPositionTypo?.fontSize || "14px",
											fontWeight: authorPositionTypo?.fontWeight || 400,
											lineHeight: authorPositionTypo?.lineHeight || "1.5",
											letterSpacing: authorPositionTypo?.letterSpacing || "0px",
											textTransform: authorPositionTypo?.textTransform || "none",
										}}
										allowedFormats={[]}
									/>
								)}
								{isPosition && isCompany && <span>, </span>}
								{isCompany && (
									<RichText
										tagName="span"
										className="ttbp-testimonial__author-company"
										value={authorCompany || ""}
										onChange={(value) => setAttributes({ authorCompany: value })}
										placeholder={__("Enter company...", "team-testimonial-blocks-pro")}
										style={{
											color: authorCompanyColor,
											fontSize: authorCompanyTypo?.fontSize || "14px",
											fontWeight: authorCompanyTypo?.fontWeight || 400,
											lineHeight: authorCompanyTypo?.lineHeight || "1.5",
											letterSpacing: authorCompanyTypo?.letterSpacing || "0px",
											textTransform: authorCompanyTypo?.textTransform || "none",
										}}
										allowedFormats={[]}
									/>
								)}
							</div>
						)}
						{isSeparator && (
							<span
								className="ttbp-testimonial__separator"
								style={{
									display: "block",
									width: separator?.width || "20%",
									height: separator?.height || "3px",
									backgroundColor: separator?.color || "#777777",
									margin: "10px auto",
								}}
							></span>
						)}
					</div>
				</div>
			</div>
		</>
	);
}
