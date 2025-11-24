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
	ColorPicker,
	__experimentalColorGradientControl as ColorGradientControl,
} from "@wordpress/components";
import { useState } from "@wordpress/element";
import { trash, plus, chevronDown, chevronUp, edit } from "@wordpress/icons";
import { IconButton } from "@wordpress/components";

export default function Edit({ attributes, setAttributes }) {
	const [expandedSections, setExpandedSections] = useState({});
	const {
		members = [],
		columns = { desktop: 3, tablet: 2, mobile: 1 },
		columnGap = "30px",
		rowGap = "30px",
		layout = "vertical",
		textAlign = "center",
		padding = { vertical: "50px", horizontal: "20px" },
		photoWidth = "170px",
		photoMargin = { side: 4, bottom: "20px" },
		nameMargin = { side: 4, bottom: "10px" },
		isTitle = true,
		titleMargin = { side: 4, bottom: "10px" },
		isSep = true,
		sepMargin = { side: 4, bottom: "15px" },
		isBio = true,
		bioMargin = { side: 4, bottom: "15px" },
		isSocial = true,
		socialSize = "22px",
		socialIconMargin = { side: 2, vertical: "10px", horizontal: "10px" },
		isLinkNewTab = false,
	} = attributes;

	const [selectedMemberIndex, setSelectedMemberIndex] = useState(0);
	const [photoUrls, setPhotoUrls] = useState({});
	const [expandedSocial, setExpandedSocial] = useState({}); // Track expanded social items: { "memberIndex-socialIndex": true }

	// Ensure members array is not empty
	if (!members || members.length === 0) {
		const defaultMembers = [
			{
				background: { color: "#ffffff" },
				border: { radius: "0px" },
				shadow: [],
				photo: { id: null, url: "", alt: "", title: "" },
				photoBorder: { radius: "50%", width: "0px", style: "none", color: "#e0e0e0" },
				name: "Martin",
				nameColor: "#333333",
				nameTypo: {
					fontSize: "20px",
					fontWeight: 600,
					lineHeight: "1.2",
					letterSpacing: "0px",
					textTransform: "none",
				},
				title: "Founder",
				titleColor: "#333333",
				titleTypo: {
					fontSize: "16px",
					fontWeight: 400,
					lineHeight: "1.5",
					letterSpacing: "0px",
					textTransform: "none",
				},
				separator: { width: "20%", height: "3px", color: "#777777" },
				bio: "I am a self-motivated and self-taught professional who likes to solve problems.",
				bioColor: "#333333",
				bioTypo: {
					fontSize: "15px",
					fontWeight: 400,
					lineHeight: "1.6",
					letterSpacing: "0px",
					textTransform: "none",
				},
				social: [
					{ link: "#", icon: { class: "fab fa-facebook-f" } },
					{ link: "#", icon: { class: "fab fa-twitter" } },
					{ link: "#", icon: { class: "fab fa-linkedin-in" } },
				],
				socialIconColors: {
					color: "#4e4e4e",
					bg: "transparent",
					hoverColor: "#333333",
					fontSize: "22px",
					padding: "8px",
				},
				socialTypo: { fontSize: "22px", fontWeight: 400 },
			},
			{
				background: { color: "#ffffff" },
				border: { radius: "0px" },
				shadow: [],
				photo: { id: null, url: "", alt: "", title: "" },
				photoBorder: { radius: "50%", width: "0px", style: "none", color: "#e0e0e0" },
				name: "Mary",
				nameColor: "#333333",
				nameTypo: {
					fontSize: "20px",
					fontWeight: 600,
					lineHeight: "1.2",
					letterSpacing: "0px",
					textTransform: "none",
				},
				title: "Co-Founder",
				titleColor: "#333333",
				titleTypo: {
					fontSize: "16px",
					fontWeight: 400,
					lineHeight: "1.5",
					letterSpacing: "0px",
					textTransform: "none",
				},
				separator: { width: "20%", height: "3px", color: "#777777" },
				bio: "I am a self-motivated and self-taught professional who likes to solve problems.",
				bioColor: "#333333",
				bioTypo: {
					fontSize: "15px",
					fontWeight: 400,
					lineHeight: "1.6",
					letterSpacing: "0px",
					textTransform: "none",
				},
				social: [
					{ link: "#", icon: { class: "fab fa-facebook-f" } },
					{ link: "#", icon: { class: "fab fa-twitter" } },
					{ link: "#", icon: { class: "fab fa-linkedin-in" } },
				],
				socialIconColors: {
					color: "#4e4e4e",
					bg: "transparent",
					hoverColor: "#333333",
					fontSize: "22px",
					padding: "8px",
				},
				socialTypo: { fontSize: "22px", fontWeight: 400 },
			},
			{
				background: { color: "#ffffff" },
				border: { radius: "0px" },
				shadow: [],
				photo: { id: null, url: "", alt: "", title: "" },
				photoBorder: { radius: "50%", width: "0px", style: "none", color: "#e0e0e0" },
				name: "John Doe",
				nameColor: "#333333",
				nameTypo: {
					fontSize: "20px",
					fontWeight: 600,
					lineHeight: "1.2",
					letterSpacing: "0px",
					textTransform: "none",
				},
				title: "CEO",
				titleColor: "#333333",
				titleTypo: {
					fontSize: "16px",
					fontWeight: 400,
					lineHeight: "1.5",
					letterSpacing: "0px",
					textTransform: "none",
				},
				separator: { width: "20%", height: "3px", color: "#777777" },
				bio: "I am a self-motivated and self-taught professional who likes to solve problems.",
				bioColor: "#333333",
				bioTypo: {
					fontSize: "15px",
					fontWeight: 400,
					lineHeight: "1.6",
					letterSpacing: "0px",
					textTransform: "none",
				},
				social: [
					{ link: "#", icon: { class: "fab fa-facebook-f" } },
					{ link: "#", icon: { class: "fab fa-twitter" } },
					{ link: "#", icon: { class: "fab fa-linkedin-in" } },
				],
				socialIconColors: {
					color: "#4e4e4e",
					bg: "transparent",
					hoverColor: "#333333",
					fontSize: "22px",
					padding: "8px",
				},
				socialTypo: { fontSize: "22px", fontWeight: 400 },
			},
		];
		setAttributes({ members: defaultMembers });
		return null;
	}

	const selectedMember = members[selectedMemberIndex] || members[0];

	// Update member function
	const updateMember = (index, updates) => {
		const newMembers = [...members];
		newMembers[index] = { ...newMembers[index], ...updates };
		setAttributes({ members: newMembers });
	};

	// Add new member
	const addMember = () => {
		const newMember = {
			background: { color: "#ffffff" },
			border: { radius: "0px" },
			shadow: [],
			photo: { id: null, url: "", alt: "", title: "" },
			photoBorder: { radius: "50%", width: "0px", style: "none", color: "#e0e0e0" },
			name: "New Member",
			nameColor: "#333333",
			title: "Position",
			titleColor: "#333333",
			separator: { width: "20%", height: "3px", color: "#777777" },
			bio: "Member bio description.",
			bioColor: "#333333",
			bioTypo: {
				fontSize: "15px",
				fontWeight: 400,
				lineHeight: "1.6",
				letterSpacing: "0px",
				textTransform: "none",
			},
			social: [],
			socialIconColors: {
				color: "#4e4e4e",
				bg: "transparent",
				hoverColor: "#333333",
				fontSize: "22px",
				padding: "8px",
			},
			socialTypo: { fontSize: "22px", fontWeight: 400 },
		};
		setAttributes({ members: [...members, newMember] });
		setSelectedMemberIndex(members.length);
	};

	// Remove member
	const removeMember = (index) => {
		if (members.length <= 1) return;
		const newMembers = members.filter((_, i) => i !== index);
		setAttributes({ members: newMembers });
		if (selectedMemberIndex >= newMembers.length) {
			setSelectedMemberIndex(newMembers.length - 1);
		}
	};

	// Duplicate member
	const duplicateMember = (index) => {
		const newMember = { ...members[index] };
		const newMembers = [...members];
		newMembers.splice(index + 1, 0, newMember);
		setAttributes({ members: newMembers });
	};

	// Update member photo
	const onSelectPhoto = (media, index) => {
		updateMember(index, {
			photo: {
				id: media.id,
				url: media.url,
				alt: media.alt || "",
				title: media.title || "",
			},
		});
	};

	// Add social icon
	const addSocialIcon = (index) => {
		const newSocial = {
			link: "#",
			icon: { class: "fab fa-facebook-f" },
		};
		const member = members[index];
		const currentSocial = member.social || [];
		const newSocialArray = [...currentSocial, newSocial];
		updateMember(index, {
			social: newSocialArray,
		});

		// Automatically expand the newly added social link
		const newSocialIndex = newSocialArray.length - 1;
		const socialKey = `${index}-${newSocialIndex}`;
		setExpandedSocial({
			...expandedSocial,
			[socialKey]: true,
		});
	};

	// Remove social icon
	const removeSocialIcon = (memberIndex, socialIndex) => {
		const member = members[memberIndex];
		const newSocial = member.social.filter((_, i) => i !== socialIndex);
		updateMember(memberIndex, { social: newSocial });
	};

	const blockProps = useBlockProps({
		className: `ttbp-team-section layout-${layout} align-${textAlign}`,
	});

	// Generate grid styles
	const gridStyles = {
		display: "grid",
		gridTemplateColumns: `repeat(${columns.desktop || 3}, 1fr)`,
		gap: `${rowGap} ${columnGap}`,
		padding: `${padding.vertical} ${padding.horizontal}`,
	};

	return (
		<>
			<BlockControls>
				<AlignmentToolbar
					value={textAlign}
					onChange={(value) =>
						setAttributes({ textAlign: value || "center" })
					}
				/>
			</BlockControls>
			<InspectorControls>
				<PanelBody
					title={__(
						"Add or Remove Members",
						"team-testimonial-blocks-pro",
					)}
					initialOpen={true}
				>
					{/* Member Selector */}
					<div style={{ marginBottom: "15px" }}>
						<strong
							style={{ display: "block", marginBottom: "10px" }}
						>
							{__(
								"Select Member:",
								"team-testimonial-blocks-pro",
							)}
						</strong>
						<SelectControl
							value={selectedMemberIndex}
							options={members.map((member, index) => ({
								label: `Member ${index + 1}: ${
									member.name || "Unnamed"
								}`,
								value: index,
							}))}
							onChange={(value) =>
								setSelectedMemberIndex(parseInt(value))
							}
						/>
					</div>

					{/* Only show the selected member's panel */}
					{members[selectedMemberIndex] &&
						(() => {
							const member = members[selectedMemberIndex];
							const index = selectedMemberIndex;
							return (
								<PanelBody
									key={index}
									title={`Member ${index + 1}: ${
										member.name || "Unnamed"
									}`}
									initialOpen={true}
								>
									<MediaUploadCheck>
										<MediaUpload
											onSelect={(media) =>
												onSelectPhoto(media, index)
											}
											allowedTypes={["image"]}
											value={member.photo?.id}
											render={({ open }) => (
												<div>
													{member.photo?.url ? (
														<div
															style={{
																marginBottom:
																	"10px",
															}}
														>
															<img
																src={
																	member.photo
																		.url
																}
																alt={
																	member.photo
																		.alt
																}
																style={{
																	width: "100%",
																	maxWidth:
																		"200px",
																	height: "auto",
																	borderRadius:
																		member
																			.photoBorder
																			?.radius ||
																		"50%",
																}}
															/>
															<Button
																isDestructive
																onClick={() =>
																	updateMember(
																		index,
																		{
																			photo: {
																				id: null,
																				url: "",
																				alt: "",
																				title: "",
																			},
																		},
																	)
																}
																style={{
																	marginTop:
																		"10px",
																}}
															>
																{__(
																	"Remove Photo",
																	"team-testimonial-blocks-pro",
																)}
															</Button>
														</div>
													) : (
														<Button
															onClick={open}
															isPrimary
														>
															{__(
																"Upload Photo",
																"team-testimonial-blocks-pro",
															)}
														</Button>
													)}
												</div>
											)}
										/>
									</MediaUploadCheck>

									<TextControl
										label={__(
											"Name",
											"team-testimonial-blocks-pro",
										)}
										value={member.name || ""}
										onChange={(value) =>
											updateMember(index, { name: value })
										}
									/>

									<TextControl
										label={__(
											"Title/Position",
											"team-testimonial-blocks-pro",
										)}
										value={member.title || ""}
										onChange={(value) =>
											updateMember(index, {
												title: value,
											})
										}
									/>

									<TextareaControl
										label={__(
											"Bio",
											"team-testimonial-blocks-pro",
										)}
										value={member.bio || ""}
										onChange={(value) =>
											updateMember(index, { bio: value })
										}
										rows={3}
									/>

									<div style={{ marginTop: "15px" }}>
										<strong>
											{__(
												"Social Media Links",
												"team-testimonial-blocks-pro",
											)}
										</strong>
										{member.social?.map(
											(social, socialIndex) => (
												<div
													key={socialIndex}
													style={{
														display: "flex",
														gap: "10px",
														marginTop: "10px",
														alignItems: "center",
													}}
												>
													<SelectControl
														value={
															social.icon
																?.class ||
															"fab fa-facebook-f"
														}
														options={[
															{
																label: "Facebook",
																value: "fab fa-facebook-f",
															},
															{
																label: "Twitter",
																value: "fab fa-twitter",
															},
															{
																label: "LinkedIn",
																value: "fab fa-linkedin-in",
															},
															{
																label: "Instagram",
																value: "fab fa-instagram",
															},
															{
																label: "YouTube",
																value: "fab fa-youtube",
															},
														]}
														onChange={(value) => {
															const newSocial = [
																...member.social,
															];
															newSocial[
																socialIndex
															] = {
																...newSocial[
																	socialIndex
																],
																icon: {
																	class: value,
																},
															};
															updateMember(
																index,
																{
																	social: newSocial,
																},
															);
														}}
													/>
													<TextControl
														value={
															social.link || "#"
														}
														onChange={(value) => {
															const newSocial = [
																...member.social,
															];
															newSocial[
																socialIndex
															] = {
																...newSocial[
																	socialIndex
																],
																link: value,
															};
															updateMember(
																index,
																{
																	social: newSocial,
																},
															);
														}}
														placeholder={__(
															"URL",
															"team-testimonial-blocks-pro",
														)}
													/>
													<Button
														isDestructive
														isSmall
														icon={trash}
														onClick={() =>
															removeSocialIcon(
																index,
																socialIndex,
															)
														}
													/>
												</div>
											),
										)}
										<Button
											isSecondary
											isSmall
											icon={plus}
											onClick={() => addSocialIcon(index)}
											style={{ marginTop: "10px" }}
										>
											{__(
												"Add Social",
												"team-testimonial-blocks-pro",
											)}
										</Button>
									</div>

									<div
										style={{
											marginTop: "20px",
											paddingTop: "20px",
											borderTop: "1px solid #ddd",
										}}
									>
										<strong
											style={{
												display: "block",
												marginBottom: "15px",
												fontSize: "13px",
												fontWeight: 600,
											}}
										>
											{__(
												"Styling",
												"team-testimonial-blocks-pro",
											)}
										</strong>

										{/* Background Color */}
										<div style={{ marginBottom: "15px" }}>
											<div
												style={{
													display: "flex",
													alignItems: "center",
													justifyContent:
														"space-between",
													marginBottom: "8px",
													cursor: "pointer",
												}}
												onClick={() => {
													const key = `background-${index}`;
													setExpandedSections({
														...expandedSections,
														[key]: !expandedSections[
															key
														],
													});
												}}
											>
												<label
													style={{
														fontSize: "13px",
														fontWeight: 500,
														cursor: "pointer",
														display: "flex",
														alignItems: "center",
														gap: "6px",
													}}
												>
													{__(
														"Background:",
														"team-testimonial-blocks-pro",
													)}
												</label>
												<Button
													isSmall
													icon={edit}
													onClick={(e) => {
														e.stopPropagation();
														const key = `background-${index}`;
														setExpandedSections({
															...expandedSections,
															[key]: !expandedSections[
																key
															],
														});
													}}
													style={{
														minWidth: "auto",
														padding: "4px",
													}}
												/>
											</div>
											{expandedSections[
												`background-${index}`
											] && (
												<div
													style={{
														paddingLeft: "8px",
														borderLeft:
															"2px solid #e0e0e0",
													}}
												>
													<div
														style={{
															display: "flex",
															gap: "8px",
															alignItems:
																"center",
														}}
													>
														<label
															style={{
																position:
																	"relative",
																cursor: "pointer",
																flexShrink: 0,
																display:
																	"inline-block",
																overflow:
																	"hidden",
																borderRadius:
																	"50%",
																width: "32px",
																height: "32px",
																border: "1px solid #ddd",
																backgroundColor:
																	member
																		.background
																		?.color ||
																	"#ffffff",
															}}
														>
															<div
																style={{
																	position:
																		"absolute",
																	top: 0,
																	left: 0,
																	width: "100%",
																	height: "100%",
																	backgroundColor:
																		member
																			.background
																			?.color ||
																		"#ffffff",
																	borderRadius:
																		"50%",
																	pointerEvents:
																		"none",
																}}
															/>
															<input
																type="color"
																value={
																	member
																		.background
																		?.color ||
																	"#ffffff"
																}
																onChange={(e) =>
																	updateMember(
																		index,
																		{
																			background:
																				{
																					...member.background,
																					color: e
																						.target
																						.value,
																				},
																		},
																	)
																}
																style={{
																	position:
																		"relative",
																	width: "100%",
																	height: "100%",
																	border: "none",
																	borderRadius:
																		"50%",
																	cursor: "pointer",
																	padding: 0,
																	margin: 0,
																	appearance:
																		"none",
																	WebkitAppearance:
																		"none",
																	MozAppearance:
																		"none",
																	overflow:
																		"hidden",
																	opacity: 0,
																	zIndex: 1,
																}}
															/>
														</label>
														<TextControl
															value={
																member
																	.background
																	?.color ||
																"#ffffff"
															}
															onChange={(value) =>
																updateMember(
																	index,
																	{
																		background:
																			{
																				...member.background,
																				color: value,
																			},
																	},
																)
															}
															placeholder="#ffffff"
															style={{ flex: 1 }}
														/>
													</div>
												</div>
											)}
										</div>

										{/* Name Color */}
										<div style={{ marginBottom: "15px" }}>
											<div
												style={{
													display: "flex",
													alignItems: "center",
													justifyContent:
														"space-between",
													marginBottom: "8px",
													cursor: "pointer",
												}}
												onClick={() => {
													const key = `nameColor-${index}`;
													setExpandedSections({
														...expandedSections,
														[key]: !expandedSections[
															key
														],
													});
												}}
											>
												<label
													style={{
														fontSize: "13px",
														fontWeight: 500,
														cursor: "pointer",
														display: "flex",
														alignItems: "center",
														gap: "6px",
													}}
												>
													{__(
														"Name Color:",
														"team-testimonial-blocks-pro",
													)}
												</label>
												<Button
													isSmall
													icon={edit}
													onClick={(e) => {
														e.stopPropagation();
														const key = `nameColor-${index}`;
														setExpandedSections({
															...expandedSections,
															[key]: !expandedSections[
																key
															],
														});
													}}
													style={{
														minWidth: "auto",
														padding: "4px",
													}}
												/>
											</div>
											{expandedSections[
												`nameColor-${index}`
											] && (
												<div
													style={{
														paddingLeft: "8px",
														borderLeft:
															"2px solid #e0e0e0",
													}}
												>
													<div
														style={{
															display: "flex",
															gap: "8px",
															alignItems:
																"center",
														}}
													>
														<label
															style={{
																position:
																	"relative",
																cursor: "pointer",
																flexShrink: 0,
																display:
																	"inline-block",
																overflow:
																	"hidden",
																borderRadius:
																	"50%",
																width: "32px",
																height: "32px",
																border: "1px solid #ddd",
																backgroundColor:
																	member.nameColor ||
																	"#333",
															}}
														>
															<div
																style={{
																	position:
																		"absolute",
																	top: 0,
																	left: 0,
																	width: "100%",
																	height: "100%",
																	backgroundColor:
																		member.nameColor ||
																		"#333",
																	borderRadius:
																		"50%",
																	pointerEvents:
																		"none",
																}}
															/>
															<input
																type="color"
																value={
																	member.nameColor ||
																	"#333"
																}
																onChange={(e) =>
																	updateMember(
																		index,
																		{
																			nameColor:
																				e
																					.target
																					.value,
																		},
																	)
																}
																style={{
																	position:
																		"relative",
																	width: "100%",
																	height: "100%",
																	border: "none",
																	borderRadius:
																		"50%",
																	cursor: "pointer",
																	padding: 0,
																	margin: 0,
																	appearance:
																		"none",
																	WebkitAppearance:
																		"none",
																	MozAppearance:
																		"none",
																	overflow:
																		"hidden",
																	opacity: 0,
																	zIndex: 1,
																}}
															/>
														</label>
														<TextControl
															value={
																member.nameColor ||
																"#333"
															}
															onChange={(value) =>
																updateMember(
																	index,
																	{
																		nameColor:
																			value,
																	},
																)
															}
															placeholder="#333"
															style={{ flex: 1 }}
														/>
													</div>
												</div>
											)}
										</div>

										{/* Name Typography */}
										<div style={{ marginBottom: "15px" }}>
											<div
												style={{
													display: "flex",
													alignItems: "center",
													justifyContent:
														"space-between",
													marginBottom: "8px",
													cursor: "pointer",
												}}
												onClick={() => {
													const key = `nameTypo-${index}`;
													setExpandedSections({
														...expandedSections,
														[key]: !expandedSections[
															key
														],
													});
												}}
											>
												<label
													style={{
														fontSize: "13px",
														fontWeight: 500,
														cursor: "pointer",
														display: "flex",
														alignItems: "center",
														gap: "6px",
													}}
												>
													{__(
														"Name Typography:",
														"team-testimonial-blocks-pro",
													)}
												</label>
												<Button
													isSmall
													icon={edit}
													onClick={(e) => {
														e.stopPropagation();
														const key = `nameTypo-${index}`;
														setExpandedSections({
															...expandedSections,
															[key]: !expandedSections[
																key
															],
														});
													}}
													style={{
														minWidth: "auto",
														padding: "4px",
													}}
												/>
											</div>
											{expandedSections[
												`nameTypo-${index}`
											] && (
												<div
													style={{
														paddingLeft: "8px",
														borderLeft:
															"2px solid #e0e0e0",
													}}
												>
													<div
														style={{
															display: "grid",
															gridTemplateColumns:
																"1fr 1fr",
															gap: "12px",
															marginBottom:
																"12px",
														}}
													>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Font Size",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<TextControl
																value={
																	member
																		.nameTypo
																		?.fontSize ||
																	"20px"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			nameTypo:
																				{
																					...member.nameTypo,
																					fontSize:
																						value,
																				},
																		},
																	)
																}
																placeholder="20px"
															/>
														</div>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Font Weight",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<SelectControl
																value={
																	member
																		.nameTypo
																		?.fontWeight ||
																	600
																}
																options={[
																	{
																		label: "100",
																		value: 100,
																	},
																	{
																		label: "200",
																		value: 200,
																	},
																	{
																		label: "300",
																		value: 300,
																	},
																	{
																		label: "400",
																		value: 400,
																	},
																	{
																		label: "500",
																		value: 500,
																	},
																	{
																		label: "600",
																		value: 600,
																	},
																	{
																		label: "700",
																		value: 700,
																	},
																	{
																		label: "800",
																		value: 800,
																	},
																	{
																		label: "900",
																		value: 900,
																	},
																]}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			nameTypo:
																				{
																					...member.nameTypo,
																					fontWeight:
																						parseInt(
																							value,
																						),
																				},
																		},
																	)
																}
															/>
														</div>
													</div>
													<div
														style={{
															display: "grid",
															gridTemplateColumns:
																"1fr 1fr",
															gap: "12px",
															marginBottom:
																"12px",
														}}
													>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Line Height",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<TextControl
																value={
																	member
																		.nameTypo
																		?.lineHeight ||
																	"1.2"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			nameTypo:
																				{
																					...member.nameTypo,
																					lineHeight:
																						value,
																				},
																		},
																	)
																}
																placeholder="1.2"
															/>
														</div>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Letter Spacing",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<TextControl
																value={
																	member
																		.nameTypo
																		?.letterSpacing ||
																	"0px"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			nameTypo:
																				{
																					...member.nameTypo,
																					letterSpacing:
																						value,
																				},
																		},
																	)
																}
																placeholder="0px"
															/>
														</div>
													</div>
													<div>
														<label
															style={{
																fontSize:
																	"12px",
																color: "#666",
																display:
																	"block",
																marginBottom:
																	"6px",
																fontWeight: 500,
															}}
														>
															{__(
																"Text Transform",
																"team-testimonial-blocks-pro",
															)}
														</label>
														<SelectControl
															value={
																member.nameTypo
																	?.textTransform ||
																"none"
															}
															options={[
																{
																	label: "None",
																	value: "none",
																},
																{
																	label: "Uppercase",
																	value: "uppercase",
																},
																{
																	label: "Lowercase",
																	value: "lowercase",
																},
																{
																	label: "Capitalize",
																	value: "capitalize",
																},
															]}
															onChange={(value) =>
																updateMember(
																	index,
																	{
																		nameTypo:
																			{
																				...member.nameTypo,
																				textTransform:
																					value,
																			},
																	},
																)
															}
														/>
													</div>
												</div>
											)}
										</div>

										{/* Title Color */}
										<div style={{ marginBottom: "15px" }}>
											<div
												style={{
													display: "flex",
													alignItems: "center",
													justifyContent:
														"space-between",
													marginBottom: "8px",
													cursor: "pointer",
												}}
												onClick={() => {
													const key = `titleColor-${index}`;
													setExpandedSections({
														...expandedSections,
														[key]: !expandedSections[
															key
														],
													});
												}}
											>
												<label
													style={{
														fontSize: "13px",
														fontWeight: 500,
														cursor: "pointer",
														display: "flex",
														alignItems: "center",
														gap: "6px",
													}}
												>
													{__(
														"Designation/Title Color:",
														"team-testimonial-blocks-pro",
													)}
												</label>
												<Button
													isSmall
													icon={edit}
													onClick={(e) => {
														e.stopPropagation();
														const key = `titleColor-${index}`;
														setExpandedSections({
															...expandedSections,
															[key]: !expandedSections[
																key
															],
														});
													}}
													style={{
														minWidth: "auto",
														padding: "4px",
													}}
												/>
											</div>
											{expandedSections[
												`titleColor-${index}`
											] && (
												<div
													style={{
														paddingLeft: "8px",
														borderLeft:
															"2px solid #e0e0e0",
													}}
												>
													<div
														style={{
															display: "flex",
															gap: "8px",
															alignItems:
																"center",
														}}
													>
														<label
															style={{
																position:
																	"relative",
																cursor: "pointer",
																flexShrink: 0,
																display:
																	"inline-block",
																overflow:
																	"hidden",
																borderRadius:
																	"50%",
																width: "32px",
																height: "32px",
																border: "1px solid #ddd",
																backgroundColor:
																	member.titleColor ||
																	"#333",
															}}
														>
															<div
																style={{
																	position:
																		"absolute",
																	top: 0,
																	left: 0,
																	width: "100%",
																	height: "100%",
																	backgroundColor:
																		member.titleColor ||
																		"#333",
																	borderRadius:
																		"50%",
																	pointerEvents:
																		"none",
																}}
															/>
															<input
																type="color"
																value={
																	member.titleColor ||
																	"#333"
																}
																onChange={(e) =>
																	updateMember(
																		index,
																		{
																			titleColor:
																				e
																					.target
																					.value,
																		},
																	)
																}
																style={{
																	position:
																		"relative",
																	width: "100%",
																	height: "100%",
																	border: "none",
																	borderRadius:
																		"50%",
																	cursor: "pointer",
																	padding: 0,
																	margin: 0,
																	appearance:
																		"none",
																	WebkitAppearance:
																		"none",
																	MozAppearance:
																		"none",
																	overflow:
																		"hidden",
																	opacity: 0,
																	zIndex: 1,
																}}
															/>
														</label>
														<TextControl
															value={
																member.titleColor ||
																"#333"
															}
															onChange={(value) =>
																updateMember(
																	index,
																	{
																		titleColor:
																			value,
																	},
																)
															}
															placeholder="#333"
															style={{ flex: 1 }}
														/>
													</div>
												</div>
											)}
										</div>

										{/* Title Typography */}
										<div style={{ marginBottom: "15px" }}>
											<div
												style={{
													display: "flex",
													alignItems: "center",
													justifyContent:
														"space-between",
													marginBottom: "8px",
													cursor: "pointer",
												}}
												onClick={() => {
													const key = `titleTypo-${index}`;
													setExpandedSections({
														...expandedSections,
														[key]: !expandedSections[
															key
														],
													});
												}}
											>
												<label
													style={{
														fontSize: "13px",
														fontWeight: 500,
														cursor: "pointer",
														display: "flex",
														alignItems: "center",
														gap: "6px",
													}}
												>
													{__(
														"Designation/Title Typography:",
														"team-testimonial-blocks-pro",
													)}
												</label>
												<Button
													isSmall
													icon={edit}
													onClick={(e) => {
														e.stopPropagation();
														const key = `titleTypo-${index}`;
														setExpandedSections({
															...expandedSections,
															[key]: !expandedSections[
																key
															],
														});
													}}
													style={{
														minWidth: "auto",
														padding: "4px",
													}}
												/>
											</div>
											{expandedSections[
												`titleTypo-${index}`
											] && (
												<div
													style={{
														paddingLeft: "8px",
														borderLeft:
															"2px solid #e0e0e0",
													}}
												>
													<div
														style={{
															display: "grid",
															gridTemplateColumns:
																"1fr 1fr",
															gap: "12px",
															marginBottom:
																"12px",
														}}
													>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Font Size",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<TextControl
																value={
																	member
																		.titleTypo
																		?.fontSize ||
																	"16px"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			titleTypo:
																				{
																					...member.titleTypo,
																					fontSize:
																						value,
																				},
																		},
																	)
																}
																placeholder="16px"
															/>
														</div>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Font Weight",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<SelectControl
																value={
																	member
																		.titleTypo
																		?.fontWeight ||
																	400
																}
																options={[
																	{
																		label: "100",
																		value: 100,
																	},
																	{
																		label: "200",
																		value: 200,
																	},
																	{
																		label: "300",
																		value: 300,
																	},
																	{
																		label: "400",
																		value: 400,
																	},
																	{
																		label: "500",
																		value: 500,
																	},
																	{
																		label: "600",
																		value: 600,
																	},
																	{
																		label: "700",
																		value: 700,
																	},
																	{
																		label: "800",
																		value: 800,
																	},
																	{
																		label: "900",
																		value: 900,
																	},
																]}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			titleTypo:
																				{
																					...member.titleTypo,
																					fontWeight:
																						parseInt(
																							value,
																						),
																				},
																		},
																	)
																}
															/>
														</div>
													</div>
													<div
														style={{
															display: "grid",
															gridTemplateColumns:
																"1fr 1fr",
															gap: "12px",
															marginBottom:
																"12px",
														}}
													>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Line Height",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<TextControl
																value={
																	member
																		.titleTypo
																		?.lineHeight ||
																	"1.5"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			titleTypo:
																				{
																					...member.titleTypo,
																					lineHeight:
																						value,
																				},
																		},
																	)
																}
																placeholder="1.5"
															/>
														</div>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Letter Spacing",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<TextControl
																value={
																	member
																		.titleTypo
																		?.letterSpacing ||
																	"0px"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			titleTypo:
																				{
																					...member.titleTypo,
																					letterSpacing:
																						value,
																				},
																		},
																	)
																}
																placeholder="0px"
															/>
														</div>
													</div>
													<div>
														<label
															style={{
																fontSize:
																	"12px",
																color: "#666",
																display:
																	"block",
																marginBottom:
																	"6px",
																fontWeight: 500,
															}}
														>
															{__(
																"Text Transform",
																"team-testimonial-blocks-pro",
															)}
														</label>
														<SelectControl
															value={
																member.titleTypo
																	?.textTransform ||
																"none"
															}
															options={[
																{
																	label: "None",
																	value: "none",
																},
																{
																	label: "Uppercase",
																	value: "uppercase",
																},
																{
																	label: "Lowercase",
																	value: "lowercase",
																},
																{
																	label: "Capitalize",
																	value: "capitalize",
																},
															]}
															onChange={(value) =>
																updateMember(
																	index,
																	{
																		titleTypo:
																			{
																				...member.titleTypo,
																				textTransform:
																					value,
																			},
																	},
																)
															}
														/>
													</div>
												</div>
											)}
										</div>

										{/* Bio Color */}
										<div style={{ marginBottom: "15px" }}>
											<div
												style={{
													display: "flex",
													alignItems: "center",
													justifyContent:
														"space-between",
													marginBottom: "8px",
													cursor: "pointer",
												}}
												onClick={() => {
													const key = `bioColor-${index}`;
													setExpandedSections({
														...expandedSections,
														[key]: !expandedSections[
															key
														],
													});
												}}
											>
												<label
													style={{
														fontSize: "13px",
														fontWeight: 500,
														cursor: "pointer",
														display: "flex",
														alignItems: "center",
														gap: "6px",
													}}
												>
													{__(
														"Bio Color:",
														"team-testimonial-blocks-pro",
													)}
												</label>
												<Button
													isSmall
													icon={edit}
													onClick={(e) => {
														e.stopPropagation();
														const key = `bioColor-${index}`;
														setExpandedSections({
															...expandedSections,
															[key]: !expandedSections[
																key
															],
														});
													}}
													style={{
														minWidth: "auto",
														padding: "4px",
													}}
												/>
											</div>
											{expandedSections[
												`bioColor-${index}`
											] && (
												<div
													style={{
														paddingLeft: "8px",
														borderLeft:
															"2px solid #e0e0e0",
													}}
												>
													<div
														style={{
															display: "flex",
															gap: "8px",
															alignItems:
																"center",
														}}
													>
														<label
															style={{
																position:
																	"relative",
																cursor: "pointer",
																flexShrink: 0,
																display:
																	"inline-block",
																overflow:
																	"hidden",
																borderRadius:
																	"50%",
																width: "32px",
																height: "32px",
																border: "1px solid #ddd",
																backgroundColor:
																	member.bioColor ||
																	"#333",
															}}
														>
															<div
																style={{
																	position:
																		"absolute",
																	top: 0,
																	left: 0,
																	width: "100%",
																	height: "100%",
																	backgroundColor:
																		member.bioColor ||
																		"#333",
																	borderRadius:
																		"50%",
																	pointerEvents:
																		"none",
																}}
															/>
															<input
																type="color"
																value={
																	member.bioColor ||
																	"#333"
																}
																onChange={(e) =>
																	updateMember(
																		index,
																		{
																			bioColor:
																				e
																					.target
																					.value,
																		},
																	)
																}
																style={{
																	position:
																		"relative",
																	width: "100%",
																	height: "100%",
																	border: "none",
																	borderRadius:
																		"50%",
																	cursor: "pointer",
																	padding: 0,
																	margin: 0,
																	appearance:
																		"none",
																	WebkitAppearance:
																		"none",
																	MozAppearance:
																		"none",
																	overflow:
																		"hidden",
																	opacity: 0,
																	zIndex: 1,
																}}
															/>
														</label>
														<TextControl
															value={
																member.bioColor ||
																"#333"
															}
															onChange={(value) =>
																updateMember(
																	index,
																	{
																		bioColor:
																			value,
																	},
																)
															}
															placeholder="#333"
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
													justifyContent:
														"space-between",
													marginBottom: "8px",
													cursor: "pointer",
												}}
												onClick={() => {
													const key = `border-${index}`;
													setExpandedSections({
														...expandedSections,
														[key]: !expandedSections[
															key
														],
													});
												}}
											>
												<label
													style={{
														fontSize: "13px",
														fontWeight: 500,
														cursor: "pointer",
														display: "flex",
														alignItems: "center",
														gap: "6px",
													}}
												>
													{__(
														"Border:",
														"team-testimonial-blocks-pro",
													)}
												</label>
												<Button
													isSmall
													icon={edit}
													onClick={(e) => {
														e.stopPropagation();
														const key = `border-${index}`;
														setExpandedSections({
															...expandedSections,
															[key]: !expandedSections[
																key
															],
														});
													}}
													style={{
														minWidth: "auto",
														padding: "4px",
													}}
												/>
											</div>
											{expandedSections[
												`border-${index}`
											] && (
												<div
													style={{
														paddingLeft: "8px",
														borderLeft:
															"2px solid #e0e0e0",
													}}
												>
													<div
														style={{
															display: "grid",
															gridTemplateColumns:
																"1fr 1fr",
															gap: "12px",
															marginBottom:
																"12px",
														}}
													>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Width",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<TextControl
																value={
																	member
																		.border
																		?.width ||
																	"0px"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			border: {
																				...member.border,
																				width: value,
																			},
																		},
																	)
																}
																placeholder="0px"
															/>
														</div>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Style",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<SelectControl
																value={
																	member
																		.border
																		?.style ||
																	"solid"
																}
																options={[
																	{
																		label: "Solid",
																		value: "solid",
																	},
																	{
																		label: "Dashed",
																		value: "dashed",
																	},
																	{
																		label: "Dotted",
																		value: "dotted",
																	},
																	{
																		label: "None",
																		value: "none",
																	},
																]}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			border: {
																				...member.border,
																				style: value,
																			},
																		},
																	)
																}
															/>
														</div>
													</div>
													<div
														style={{
															marginBottom:
																"12px",
														}}
													>
														<label
															style={{
																fontSize:
																	"12px",
																color: "#666",
																display:
																	"block",
																marginBottom:
																	"6px",
																fontWeight: 500,
															}}
														>
															{__(
																"Color:",
																"team-testimonial-blocks-pro",
															)}
														</label>
														<div
															style={{
																display: "flex",
																gap: "8px",
																alignItems:
																	"center",
															}}
														>
															<label
																style={{
																	position:
																		"relative",
																	cursor: "pointer",
																	flexShrink: 0,
																	display:
																		"inline-block",
																	overflow:
																		"hidden",
																	borderRadius:
																		"50%",
																	width: "32px",
																	height: "32px",
																	border: "1px solid #ddd",
																	backgroundColor:
																		member
																			.border
																			?.color ||
																		"#e0e0e0",
																}}
															>
																<div
																	style={{
																		position:
																			"absolute",
																		top: 0,
																		left: 0,
																		width: "100%",
																		height: "100%",
																		backgroundColor:
																			member
																				.border
																				?.color ||
																			"#e0e0e0",
																		borderRadius:
																			"50%",
																		pointerEvents:
																			"none",
																	}}
																/>
																<input
																	type="color"
																	value={
																		member
																			.border
																			?.color ||
																		"#e0e0e0"
																	}
																	onChange={(
																		e,
																	) =>
																		updateMember(
																			index,
																			{
																				border: {
																					...member.border,
																					color: e
																						.target
																						.value,
																				},
																			},
																		)
																	}
																	style={{
																		position:
																			"relative",
																		width: "100%",
																		height: "100%",
																		border: "none",
																		borderRadius:
																			"50%",
																		cursor: "pointer",
																		padding: 0,
																		margin: 0,
																		appearance:
																			"none",
																		WebkitAppearance:
																			"none",
																		MozAppearance:
																			"none",
																		overflow:
																			"hidden",
																		opacity: 0,
																		zIndex: 1,
																	}}
																/>
															</label>
															<TextControl
																value={
																	member
																		.border
																		?.color ||
																	"#e0e0e0"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			border: {
																				...member.border,
																				color: value,
																			},
																		},
																	)
																}
																placeholder="#e0e0e0"
																style={{
																	flex: 1,
																}}
															/>
														</div>
													</div>
													<div
														style={{
															marginBottom:
																"12px",
														}}
													>
														<label
															style={{
																fontSize:
																	"12px",
																color: "#666",
																display:
																	"block",
																marginBottom:
																	"6px",
																fontWeight: 500,
															}}
														>
															{__(
																"Sides",
																"team-testimonial-blocks-pro",
															)}
														</label>
														<SelectControl
															value={
																member.border
																	?.sides ||
																"all"
															}
															options={[
																{
																	label: "All Sides",
																	value: "all",
																},
																{
																	label: "Top",
																	value: "top",
																},
																{
																	label: "Right",
																	value: "right",
																},
																{
																	label: "Bottom",
																	value: "bottom",
																},
																{
																	label: "Left",
																	value: "left",
																},
															]}
															onChange={(value) =>
																updateMember(
																	index,
																	{
																		border: {
																			...member.border,
																			sides: value,
																		},
																	},
																)
															}
														/>
													</div>
													<div>
														<label
															style={{
																fontSize:
																	"12px",
																color: "#666",
																display:
																	"block",
																marginBottom:
																	"6px",
																fontWeight: 500,
															}}
														>
															{__(
																"Radius",
																"team-testimonial-blocks-pro",
															)}
														</label>
														<TextControl
															value={
																member.border
																	?.radius ||
																"0px"
															}
															onChange={(value) =>
																updateMember(
																	index,
																	{
																		border: {
																			...member.border,
																			radius: value,
																		},
																	},
																)
															}
															placeholder="0px"
														/>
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
													justifyContent:
														"space-between",
													marginBottom: "8px",
													cursor: "pointer",
												}}
												onClick={() => {
													const key = `separator-${index}`;
													setExpandedSections({
														...expandedSections,
														[key]: !expandedSections[
															key
														],
													});
												}}
											>
												<label
													style={{
														fontSize: "13px",
														fontWeight: 500,
														cursor: "pointer",
														display: "flex",
														alignItems: "center",
														gap: "6px",
													}}
												>
													{__(
														"Separator:",
														"team-testimonial-blocks-pro",
													)}
												</label>
												<Button
													isSmall
													icon={edit}
													onClick={(e) => {
														e.stopPropagation();
														const key = `separator-${index}`;
														setExpandedSections({
															...expandedSections,
															[key]: !expandedSections[
																key
															],
														});
													}}
													style={{
														minWidth: "auto",
														padding: "4px",
													}}
												/>
											</div>
											{expandedSections[
												`separator-${index}`
											] && (
												<div
													style={{
														paddingLeft: "8px",
														borderLeft:
															"2px solid #e0e0e0",
													}}
												>
													<div
														style={{
															display: "grid",
															gridTemplateColumns:
																"1fr 1fr",
															gap: "12px",
															marginBottom:
																"12px",
														}}
													>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Width",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<TextControl
																value={
																	member
																		.separator
																		?.width ||
																	"20%"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			separator:
																				{
																					...member.separator,
																					width: value,
																				},
																		},
																	)
																}
																placeholder="20%"
															/>
														</div>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Height",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<div
																style={{
																	display:
																		"flex",
																	gap: "4px",
																	alignItems:
																		"center",
																}}
															>
																<TextControl
																	value={
																		member
																			.separator
																			?.height ||
																		"3px"
																	}
																	onChange={(
																		value,
																	) =>
																		updateMember(
																			index,
																			{
																				separator:
																					{
																						...member.separator,
																						height: value,
																					},
																			},
																		)
																	}
																	placeholder="3px"
																/>
																<span
																	style={{
																		fontSize:
																			"12px",
																		color: "#666",
																		fontWeight: 500,
																	}}
																>
																	PX
																</span>
															</div>
														</div>
													</div>
													<div>
														<label
															style={{
																fontSize:
																	"12px",
																color: "#666",
																display:
																	"block",
																marginBottom:
																	"6px",
																fontWeight: 500,
															}}
														>
															{__(
																"Color:",
																"team-testimonial-blocks-pro",
															)}
														</label>
														<div
															style={{
																display: "flex",
																gap: "8px",
																alignItems:
																	"center",
															}}
														>
															<label
																style={{
																	position:
																		"relative",
																	cursor: "pointer",
																	flexShrink: 0,
																	display:
																		"inline-block",
																	overflow:
																		"hidden",
																	borderRadius:
																		"50%",
																	width: "32px",
																	height: "32px",
																	border: "1px solid #ddd",
																	backgroundColor:
																		member
																			.separator
																			?.color ||
																		"#777",
																}}
															>
																<div
																	style={{
																		position:
																			"absolute",
																		top: 0,
																		left: 0,
																		width: "100%",
																		height: "100%",
																		backgroundColor:
																			member
																				.separator
																				?.color ||
																			"#777",
																		borderRadius:
																			"50%",
																		pointerEvents:
																			"none",
																	}}
																/>
																<input
																	type="color"
																	value={
																		member
																			.separator
																			?.color ||
																		"#777"
																	}
																	onChange={(
																		e,
																	) =>
																		updateMember(
																			index,
																			{
																				separator:
																					{
																						...member.separator,
																						color: e
																							.target
																							.value,
																					},
																			},
																		)
																	}
																	style={{
																		position:
																			"relative",
																		width: "100%",
																		height: "100%",
																		border: "none",
																		borderRadius:
																			"50%",
																		cursor: "pointer",
																		padding: 0,
																		margin: 0,
																		appearance:
																			"none",
																		WebkitAppearance:
																			"none",
																		MozAppearance:
																			"none",
																		overflow:
																			"hidden",
																		opacity: 0,
																		zIndex: 1,
																	}}
																/>
															</label>
															<TextControl
																value={
																	member
																		.separator
																		?.color ||
																	"#777"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			separator:
																				{
																					...member.separator,
																					color: value,
																				},
																		},
																	)
																}
																placeholder="#777"
																style={{
																	flex: 1,
																}}
															/>
														</div>
													</div>
												</div>
											)}
										</div>

										{/* Social Icon Colors */}
										<div style={{ marginBottom: "15px" }}>
											<div
												style={{
													display: "flex",
													alignItems: "center",
													justifyContent:
														"space-between",
													marginBottom: "8px",
													cursor: "pointer",
												}}
												onClick={() => {
													const key = `socialIconColors-${index}`;
													setExpandedSections({
														...expandedSections,
														[key]: !expandedSections[
															key
														],
													});
												}}
											>
												<label
													style={{
														fontSize: "13px",
														fontWeight: 500,
														cursor: "pointer",
														display: "flex",
														alignItems: "center",
														gap: "6px",
													}}
												>
													{__(
														"Social Icon Colors:",
														"team-testimonial-blocks-pro",
													)}
												</label>
												<Button
													isSmall
													icon={edit}
													onClick={(e) => {
														e.stopPropagation();
														const key = `socialIconColors-${index}`;
														setExpandedSections({
															...expandedSections,
															[key]: !expandedSections[
																key
															],
														});
													}}
													style={{
														minWidth: "auto",
														padding: "4px",
													}}
												/>
											</div>
											{expandedSections[
												`socialIconColors-${index}`
											] && (
												<div
													style={{
														paddingLeft: "8px",
														borderLeft:
															"2px solid #e0e0e0",
													}}
												>
													<div
														style={{
															marginBottom:
																"12px",
														}}
													>
														<label
															style={{
																fontSize:
																	"12px",
																color: "#666",
																display:
																	"block",
																marginBottom:
																	"6px",
																fontWeight: 500,
															}}
														>
															{__(
																"Color:",
																"team-testimonial-blocks-pro",
															)}
														</label>
														<div
															style={{
																display: "flex",
																gap: "8px",
																alignItems:
																	"center",
															}}
														>
															<label
																style={{
																	position:
																		"relative",
																	cursor: "pointer",
																	flexShrink: 0,
																	display:
																		"inline-block",
																	overflow:
																		"hidden",
																	borderRadius:
																		"50%",
																	width: "32px",
																	height: "32px",
																	border: "1px solid #ddd",
																	backgroundColor:
																		member
																			.socialIconColors
																			?.color ||
																		"#ffffff",
																}}
															>
																<div
																	style={{
																		position:
																			"absolute",
																		top: 0,
																		left: 0,
																		width: "100%",
																		height: "100%",
																		backgroundColor:
																			member
																				.socialIconColors
																				?.color ||
																			"#ffffff",
																		borderRadius:
																			"50%",
																		pointerEvents:
																			"none",
																	}}
																/>
																<input
																	type="color"
																	value={
																		member
																			.socialIconColors
																			?.color ||
																		"#ffffff"
																	}
																	onChange={(
																		e,
																	) =>
																		updateMember(
																			index,
																			{
																				socialIconColors:
																					{
																						...member.socialIconColors,
																						color: e
																							.target
																							.value,
																					},
																			},
																		)
																	}
																	style={{
																		position:
																			"relative",
																		width: "100%",
																		height: "100%",
																		border: "none",
																		borderRadius:
																			"50%",
																		cursor: "pointer",
																		padding: 0,
																		margin: 0,
																		appearance:
																			"none",
																		WebkitAppearance:
																			"none",
																		MozAppearance:
																			"none",
																		overflow:
																			"hidden",
																		opacity: 0,
																		zIndex: 1,
																	}}
																/>
															</label>
															<TextControl
																value={
																	member
																		.socialIconColors
																		?.color ||
																	"#ffffff"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			socialIconColors:
																				{
																					...member.socialIconColors,
																					color: value,
																				},
																		},
																	)
																}
																placeholder="#ffffff"
																style={{
																	flex: 1,
																}}
															/>
														</div>
													</div>
													<div
														style={{
															marginBottom:
																"12px",
														}}
													>
														<label
															style={{
																fontSize:
																	"12px",
																color: "#666",
																display:
																	"block",
																marginBottom:
																	"6px",
																fontWeight: 500,
															}}
														>
															{__(
																"Background:",
																"team-testimonial-blocks-pro",
															)}
														</label>
														<div
															style={{
																display: "flex",
																gap: "8px",
																alignItems:
																	"center",
															}}
														>
															<label
																style={{
																	position:
																		"relative",
																	cursor: "pointer",
																	flexShrink: 0,
																	display:
																		"inline-block",
																	overflow:
																		"hidden",
																	borderRadius:
																		"50%",
																	width: "32px",
																	height: "32px",
																	border: "1px solid #ddd",
																	backgroundColor:
																		member
																			.socialIconColors
																			?.bg ||
																		"transparent",
																}}
															>
																<div
																	style={{
																		position:
																			"absolute",
																		top: 0,
																		left: 0,
																		width: "100%",
																		height: "100%",
																		backgroundColor:
																			member
																				.socialIconColors
																				?.bg ||
																			"transparent",
																		borderRadius:
																			"50%",
																		pointerEvents:
																			"none",
																	}}
																/>
																<input
																	type="color"
																	value={
																		member
																			.socialIconColors
																			?.bg ||
																		"transparent"
																	}
																	onChange={(
																		e,
																	) =>
																		updateMember(
																			index,
																			{
																				socialIconColors:
																					{
																						...member.socialIconColors,
																						bg: e
																							.target
																							.value,
																					},
																			},
																		)
																	}
																	style={{
																		position:
																			"relative",
																		width: "100%",
																		height: "100%",
																		border: "none",
																		borderRadius:
																			"50%",
																		cursor: "pointer",
																		padding: 0,
																		margin: 0,
																		appearance:
																			"none",
																		WebkitAppearance:
																			"none",
																		MozAppearance:
																			"none",
																		overflow:
																			"hidden",
																		opacity: 0,
																		zIndex: 1,
																	}}
																/>
															</label>
															<TextControl
																value={
																	member
																		.socialIconColors
																		?.bg ||
																	"transparent"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			socialIconColors:
																				{
																					...member.socialIconColors,
																					bg: value,
																				},
																		},
																	)
																}
																placeholder="transparent"
																style={{
																	flex: 1,
																}}
															/>
														</div>
													</div>
													<div
														style={{
															marginBottom:
																"12px",
														}}
													>
														<label
															style={{
																fontSize:
																	"12px",
																color: "#666",
																display:
																	"block",
																marginBottom:
																	"6px",
																fontWeight: 500,
															}}
														>
															{__(
																"Hover Color:",
																"team-testimonial-blocks-pro",
															)}
														</label>
														<div
															style={{
																display: "flex",
																gap: "8px",
																alignItems:
																	"center",
															}}
														>
															<label
																style={{
																	position:
																		"relative",
																	cursor: "pointer",
																	flexShrink: 0,
																	display:
																		"inline-block",
																	overflow:
																		"hidden",
																	borderRadius:
																		"50%",
																	width: "32px",
																	height: "32px",
																	border: "1px solid #ddd",
																	backgroundColor:
																		member
																			.socialIconColors
																			?.hoverColor ||
																		"#333333",
																}}
															>
																<div
																	style={{
																		position:
																			"absolute",
																		top: 0,
																		left: 0,
																		width: "100%",
																		height: "100%",
																		backgroundColor:
																			member
																				.socialIconColors
																				?.hoverColor ||
																			"#333333",
																		borderRadius:
																			"50%",
																		pointerEvents:
																			"none",
																	}}
																/>
																<input
																	type="color"
																	value={
																		member
																			.socialIconColors
																			?.hoverColor ||
																		"#333333"
																	}
																	onChange={(
																		e,
																	) =>
																		updateMember(
																			index,
																			{
																				socialIconColors:
																					{
																						...member.socialIconColors,
																						hoverColor:
																							e
																								.target
																								.value,
																					},
																			},
																		)
																	}
																	style={{
																		position:
																			"relative",
																		width: "100%",
																		height: "100%",
																		border: "none",
																		borderRadius:
																			"50%",
																		cursor: "pointer",
																		padding: 0,
																		margin: 0,
																		appearance:
																			"none",
																		WebkitAppearance:
																			"none",
																		MozAppearance:
																			"none",
																		overflow:
																			"hidden",
																		opacity: 0,
																		zIndex: 1,
																	}}
																/>
															</label>
															<TextControl
																value={
																	member
																		.socialIconColors
																		?.hoverColor ||
																	"#333333"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			socialIconColors:
																				{
																					...member.socialIconColors,
																					hoverColor:
																						value,
																				},
																		},
																	)
																}
																placeholder="#333333"
																style={{
																	flex: 1,
																}}
															/>
														</div>
													</div>
													<div
														style={{
															display: "grid",
															gridTemplateColumns:
																"1fr 1fr",
															gap: "12px",
															marginBottom:
																"12px",
														}}
													>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Font Size",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<TextControl
																value={
																	member
																		.socialIconColors
																		?.fontSize ||
																	"22px"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			socialIconColors:
																				{
																					...member.socialIconColors,
																					fontSize:
																						value,
																				},
																		},
																	)
																}
																placeholder="22px"
															/>
														</div>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Padding",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<TextControl
																value={
																	member
																		.socialIconColors
																		?.padding ||
																	"8px"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			socialIconColors:
																				{
																					...member.socialIconColors,
																					padding:
																						value,
																				},
																		},
																	)
																}
																placeholder="8px"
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
													justifyContent:
														"space-between",
													marginBottom: "8px",
													cursor: "pointer",
												}}
												onClick={() => {
													const key = `shadow-${index}`;
													setExpandedSections({
														...expandedSections,
														[key]: !expandedSections[
															key
														],
													});
												}}
											>
												<label
													style={{
														fontSize: "13px",
														fontWeight: 500,
														cursor: "pointer",
														display: "flex",
														alignItems: "center",
														gap: "6px",
													}}
												>
													{__(
														"Shadow:",
														"team-testimonial-blocks-pro",
													)}
												</label>
												<Button
													isSmall
													icon={edit}
													onClick={(e) => {
														e.stopPropagation();
														const key = `shadow-${index}`;
														setExpandedSections({
															...expandedSections,
															[key]: !expandedSections[
																key
															],
														});
													}}
													style={{
														minWidth: "auto",
														padding: "4px",
													}}
												/>
											</div>
											{expandedSections[
												`shadow-${index}`
											] && (
												<div
													style={{
														paddingLeft: "8px",
														borderLeft:
															"2px solid #e0e0e0",
													}}
												>
													<div
														style={{
															display: "grid",
															gridTemplateColumns:
																"1fr 1fr",
															gap: "12px",
															marginBottom:
																"12px",
														}}
													>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"H-Offset",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<TextControl
																value={
																	member
																		.shadow?.[0]
																		?.hOffset ||
																	"0px"
																}
																onChange={(
																	value,
																) => {
																	const newShadow =
																		member.shadow &&
																		member
																			.shadow
																			.length >
																			0
																			? [
																					...member.shadow,
																			  ]
																			: [
																					{},
																			  ];
																	newShadow[0] =
																		{
																			...newShadow[0],
																			hOffset:
																				value,
																		};
																	updateMember(
																		index,
																		{
																			shadow: newShadow,
																		},
																	);
																}}
																placeholder="0px"
															/>
														</div>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"V-Offset",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<TextControl
																value={
																	member
																		.shadow?.[0]
																		?.vOffset ||
																	"0px"
																}
																onChange={(
																	value,
																) => {
																	const newShadow =
																		member.shadow &&
																		member
																			.shadow
																			.length >
																			0
																			? [
																					...member.shadow,
																			  ]
																			: [
																					{},
																			  ];
																	newShadow[0] =
																		{
																			...newShadow[0],
																			vOffset:
																				value,
																		};
																	updateMember(
																		index,
																		{
																			shadow: newShadow,
																		},
																	);
																}}
																placeholder="0px"
															/>
														</div>
													</div>
													<div
														style={{
															display: "grid",
															gridTemplateColumns:
																"1fr 1fr",
															gap: "12px",
															marginBottom:
																"12px",
														}}
													>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Blur",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<TextControl
																value={
																	member
																		.shadow?.[0]
																		?.blur ||
																	"0px"
																}
																onChange={(
																	value,
																) => {
																	const newShadow =
																		member.shadow &&
																		member
																			.shadow
																			.length >
																			0
																			? [
																					...member.shadow,
																			  ]
																			: [
																					{},
																			  ];
																	newShadow[0] =
																		{
																			...newShadow[0],
																			blur: value,
																		};
																	updateMember(
																		index,
																		{
																			shadow: newShadow,
																		},
																	);
																}}
																placeholder="0px"
															/>
														</div>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Spread",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<TextControl
																value={
																	member
																		.shadow?.[0]
																		?.spread ||
																	"0px"
																}
																onChange={(
																	value,
																) => {
																	const newShadow =
																		member.shadow &&
																		member
																			.shadow
																			.length >
																			0
																			? [
																					...member.shadow,
																			  ]
																			: [
																					{},
																			  ];
																	newShadow[0] =
																		{
																			...newShadow[0],
																			spread: value,
																		};
																	updateMember(
																		index,
																		{
																			shadow: newShadow,
																		},
																	);
																}}
																placeholder="0px"
															/>
														</div>
													</div>
													<div
														style={{
															display: "flex",
															gap: "8px",
															alignItems:
																"center",
														}}
													>
														<label
															style={{
																position:
																	"relative",
																cursor: "pointer",
																flexShrink: 0,
																display:
																	"inline-block",
																overflow:
																	"hidden",
																borderRadius:
																	"50%",
																width: "32px",
																height: "32px",
																border: "1px solid #ddd",
																backgroundColor:
																	member
																		.shadow?.[0]
																		?.color ||
																	"#000000",
															}}
														>
															<div
																style={{
																	position:
																		"absolute",
																	top: 0,
																	left: 0,
																	width: "100%",
																	height: "100%",
																	backgroundColor:
																		member
																			.shadow?.[0]
																			?.color ||
																		"#000000",
																	borderRadius:
																		"50%",
																	pointerEvents:
																		"none",
																}}
															/>
															<input
																type="color"
																value={
																	member
																		.shadow?.[0]
																		?.color ||
																	"#000000"
																}
																onChange={(
																	e,
																) => {
																	const newShadow =
																		member.shadow &&
																		member
																			.shadow
																			.length >
																			0
																			? [
																					...member.shadow,
																			  ]
																			: [
																					{},
																			  ];
																	newShadow[0] =
																		{
																			...newShadow[0],
																			color: e
																				.target
																				.value,
																		};
																	updateMember(
																		index,
																		{
																			shadow: newShadow,
																		},
																	);
																}}
																style={{
																	position:
																		"relative",
																	width: "100%",
																	height: "100%",
																	border: "none",
																	borderRadius:
																		"50%",
																	cursor: "pointer",
																	padding: 0,
																	margin: 0,
																	appearance:
																		"none",
																	WebkitAppearance:
																		"none",
																	MozAppearance:
																		"none",
																	overflow:
																		"hidden",
																	opacity: 0,
																	zIndex: 1,
																}}
															/>
														</label>
														<TextControl
															value={
																member
																	.shadow?.[0]
																	?.color ||
																"#000000"
															}
															onChange={(
																value,
															) => {
																const newShadow =
																	member.shadow &&
																	member
																		.shadow
																		.length >
																		0
																		? [
																				...member.shadow,
																		  ]
																		: [{}];
																newShadow[0] = {
																	...newShadow[0],
																	color: value,
																};
																updateMember(
																	index,
																	{
																		shadow: newShadow,
																	},
																);
															}}
															placeholder="#000000"
															style={{ flex: 1 }}
														/>
													</div>
												</div>
											)}
										</div>

										{/* Social Typography */}
										<div style={{ marginBottom: "15px" }}>
											<div
												style={{
													display: "flex",
													alignItems: "center",
													justifyContent:
														"space-between",
													marginBottom: "8px",
													cursor: "pointer",
												}}
												onClick={() => {
													const key = `socialTypo-${index}`;
													setExpandedSections({
														...expandedSections,
														[key]: !expandedSections[
															key
														],
													});
												}}
											>
												<label
													style={{
														fontSize: "13px",
														fontWeight: 500,
														cursor: "pointer",
														display: "flex",
														alignItems: "center",
														gap: "6px",
													}}
												>
													{__(
														"Social Typography:",
														"team-testimonial-blocks-pro",
													)}
												</label>
												<Button
													isSmall
													icon={edit}
													onClick={(e) => {
														e.stopPropagation();
														const key = `socialTypo-${index}`;
														setExpandedSections({
															...expandedSections,
															[key]: !expandedSections[
																key
															],
														});
													}}
													style={{
														minWidth: "auto",
														padding: "4px",
													}}
												/>
											</div>
											{expandedSections[
												`socialTypo-${index}`
											] && (
												<div
													style={{
														paddingLeft: "8px",
														borderLeft:
															"2px solid #e0e0e0",
													}}
												>
													<div
														style={{
															display: "grid",
															gridTemplateColumns:
																"1fr 1fr",
															gap: "12px",
															marginBottom:
																"12px",
														}}
													>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Font Size",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<TextControl
																value={
																	member
																		.socialTypo
																		?.fontSize ||
																	"22px"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			socialTypo:
																				{
																					...member.socialTypo,
																					fontSize:
																						value,
																				},
																		},
																	)
																}
																placeholder="22px"
															/>
														</div>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Font Weight",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<SelectControl
																value={
																	member
																		.socialTypo
																		?.fontWeight ||
																	400
																}
																options={[
																	{
																		label: "100",
																		value: 100,
																	},
																	{
																		label: "200",
																		value: 200,
																	},
																	{
																		label: "300",
																		value: 300,
																	},
																	{
																		label: "400",
																		value: 400,
																	},
																	{
																		label: "500",
																		value: 500,
																	},
																	{
																		label: "600",
																		value: 600,
																	},
																	{
																		label: "700",
																		value: 700,
																	},
																	{
																		label: "800",
																		value: 800,
																	},
																	{
																		label: "900",
																		value: 900,
																	},
																]}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			socialTypo:
																				{
																					...member.socialTypo,
																					fontWeight:
																						parseInt(
																							value,
																						),
																				},
																		},
																	)
																}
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
													justifyContent:
														"space-between",
													marginBottom: "8px",
													cursor: "pointer",
												}}
												onClick={() => {
													const key = `photoBorder-${index}`;
													setExpandedSections({
														...expandedSections,
														[key]: !expandedSections[
															key
														],
													});
												}}
											>
												<label
													style={{
														fontSize: "13px",
														fontWeight: 500,
														cursor: "pointer",
														display: "flex",
														alignItems: "center",
														gap: "6px",
													}}
												>
													{__(
														"Photo Border:",
														"team-testimonial-blocks-pro",
													)}
												</label>
												<Button
													isSmall
													icon={edit}
													onClick={(e) => {
														e.stopPropagation();
														const key = `photoBorder-${index}`;
														setExpandedSections({
															...expandedSections,
															[key]: !expandedSections[
																key
															],
														});
													}}
													style={{
														minWidth: "auto",
														padding: "4px",
													}}
												/>
											</div>
											{expandedSections[
												`photoBorder-${index}`
											] && (
												<div
													style={{
														paddingLeft: "8px",
														borderLeft:
															"2px solid #e0e0e0",
													}}
												>
													<div
														style={{
															display: "grid",
															gridTemplateColumns:
																"1fr 1fr",
															gap: "12px",
															marginBottom:
																"12px",
														}}
													>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Width",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<TextControl
																value={
																	member
																		.photoBorder
																		?.width ||
																	"0px"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			photoBorder:
																				{
																					...member.photoBorder,
																					width: value,
																				},
																		},
																	)
																}
																placeholder="0px"
															/>
														</div>
														<div>
															<label
																style={{
																	fontSize:
																		"12px",
																	color: "#666",
																	display:
																		"block",
																	marginBottom:
																		"6px",
																	fontWeight: 500,
																}}
															>
																{__(
																	"Style",
																	"team-testimonial-blocks-pro",
																)}
															</label>
															<SelectControl
																value={
																	member
																		.photoBorder
																		?.style ||
																	"none"
																}
																options={[
																	{
																		label: "Solid",
																		value: "solid",
																	},
																	{
																		label: "Dashed",
																		value: "dashed",
																	},
																	{
																		label: "Dotted",
																		value: "dotted",
																	},
																	{
																		label: "None",
																		value: "none",
																	},
																]}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			photoBorder:
																				{
																					...member.photoBorder,
																					style: value,
																				},
																		},
																	)
																}
															/>
														</div>
													</div>
													<div
														style={{
															marginBottom:
																"12px",
														}}
													>
														<label
															style={{
																fontSize:
																	"12px",
																color: "#666",
																display:
																	"block",
																marginBottom:
																	"6px",
																fontWeight: 500,
															}}
														>
															{__(
																"Color:",
																"team-testimonial-blocks-pro",
															)}
														</label>
														<div
															style={{
																display: "flex",
																gap: "8px",
																alignItems:
																	"center",
															}}
														>
															<label
																style={{
																	position:
																		"relative",
																	cursor: "pointer",
																	flexShrink: 0,
																	display:
																		"inline-block",
																	overflow:
																		"hidden",
																	borderRadius:
																		"50%",
																	width: "32px",
																	height: "32px",
																	border: "1px solid #ddd",
																	backgroundColor:
																		member
																			.photoBorder
																			?.color ||
																		"#e0e0e0",
																}}
															>
																<div
																	style={{
																		position:
																			"absolute",
																		top: 0,
																		left: 0,
																		width: "100%",
																		height: "100%",
																		backgroundColor:
																			member
																				.photoBorder
																				?.color ||
																			"#e0e0e0",
																		borderRadius:
																			"50%",
																		pointerEvents:
																			"none",
																	}}
																/>
																<input
																	type="color"
																	value={
																		member
																			.photoBorder
																			?.color ||
																		"#e0e0e0"
																	}
																	onChange={(
																		e,
																	) =>
																		updateMember(
																			index,
																			{
																				photoBorder:
																					{
																						...member.photoBorder,
																						color: e
																							.target
																							.value,
																					},
																			},
																		)
																	}
																	style={{
																		position:
																			"relative",
																		width: "100%",
																		height: "100%",
																		border: "none",
																		borderRadius:
																			"50%",
																		cursor: "pointer",
																		padding: 0,
																		margin: 0,
																		appearance:
																			"none",
																		WebkitAppearance:
																			"none",
																		MozAppearance:
																			"none",
																		overflow:
																			"hidden",
																		opacity: 0,
																		zIndex: 1,
																	}}
																/>
															</label>
															<TextControl
																value={
																	member
																		.photoBorder
																		?.color ||
																	"#e0e0e0"
																}
																onChange={(
																	value,
																) =>
																	updateMember(
																		index,
																		{
																			photoBorder:
																				{
																					...member.photoBorder,
																					color: value,
																				},
																		},
																	)
																}
																placeholder="#e0e0e0"
																style={{
																	flex: 1,
																}}
															/>
														</div>
													</div>
													<div>
														<label
															style={{
																fontSize:
																	"12px",
																color: "#666",
																display:
																	"block",
																marginBottom:
																	"6px",
																fontWeight: 500,
															}}
														>
															{__(
																"Radius",
																"team-testimonial-blocks-pro",
															)}
														</label>
														<TextControl
															value={
																member
																	.photoBorder
																	?.radius ||
																"50%"
															}
															onChange={(value) =>
																updateMember(
																	index,
																	{
																		photoBorder:
																			{
																				...member.photoBorder,
																				radius: value,
																			},
																	},
																)
															}
															help={__(
																"e.g., 50% for circle, 0px for square",
																"team-testimonial-blocks-pro",
															)}
														/>
													</div>
												</div>
											)}
										</div>
									</div>

									<div
										style={{
											display: "flex",
											gap: "10px",
											marginTop: "20px",
											paddingTop: "20px",
											borderTop: "1px solid #ddd",
										}}
									>
										<Button
											isDestructive
											icon={trash}
											onClick={() => removeMember(index)}
											disabled={members.length <= 1}
										>
											{__(
												"Remove",
												"team-testimonial-blocks-pro",
											)}
										</Button>
										<Button
											isSecondary
											onClick={() =>
												duplicateMember(index)
											}
										>
											{__(
												"Duplicate",
												"team-testimonial-blocks-pro",
											)}
										</Button>
									</div>
								</PanelBody>
							);
						})()}
					<Button
						isPrimary
						icon={plus}
						onClick={addMember}
						style={{ marginTop: "15px", width: "100%" }}
					>
						{__("Add New Member", "team-testimonial-blocks-pro")}
					</Button>
				</PanelBody>

				<PanelBody
					title={__("Layout", "team-testimonial-blocks-pro")}
					initialOpen={false}
				>
					<RangeControl
						label={__(
							"Columns (Desktop)",
							"team-testimonial-blocks-pro",
						)}
						value={columns.desktop || 3}
						onChange={(value) =>
							setAttributes({
								columns: { ...columns, desktop: value },
							})
						}
						min={1}
						max={6}
					/>
					<RangeControl
						label={__(
							"Columns (Tablet)",
							"team-testimonial-blocks-pro",
						)}
						value={columns.tablet || 2}
						onChange={(value) =>
							setAttributes({
								columns: { ...columns, tablet: value },
							})
						}
						min={1}
						max={4}
					/>
					<RangeControl
						label={__(
							"Columns (Mobile)",
							"team-testimonial-blocks-pro",
						)}
						value={columns.mobile || 1}
						onChange={(value) =>
							setAttributes({
								columns: { ...columns, mobile: value },
							})
						}
						min={1}
						max={2}
					/>
					<TextControl
						label={__("Column Gap", "team-testimonial-blocks-pro")}
						value={columnGap}
						onChange={(value) =>
							setAttributes({ columnGap: value || "30px" })
						}
						help={__(
							"e.g., 30px, 2rem",
							"team-testimonial-blocks-pro",
						)}
					/>
					<TextControl
						label={__("Row Gap", "team-testimonial-blocks-pro")}
						value={rowGap}
						onChange={(value) =>
							setAttributes({ rowGap: value || "30px" })
						}
						help={__(
							"e.g., 30px, 2rem",
							"team-testimonial-blocks-pro",
						)}
					/>
				</PanelBody>

				<PanelBody
					title={__("Member", "team-testimonial-blocks-pro")}
					initialOpen={false}
				>
					<TextControl
						label={__(
							"Padding (Top/Bottom)",
							"team-testimonial-blocks-pro",
						)}
						value={padding.vertical || "50px"}
						onChange={(value) =>
							setAttributes({
								padding: {
									...padding,
									vertical: value || "50px",
								},
							})
						}
						help={__("e.g., 50px", "team-testimonial-blocks-pro")}
					/>
					<TextControl
						label={__(
							"Padding (Left/Right)",
							"team-testimonial-blocks-pro",
						)}
						value={padding.horizontal || "20px"}
						onChange={(value) =>
							setAttributes({
								padding: {
									...padding,
									horizontal: value || "20px",
								},
							})
						}
						help={__("e.g., 20px", "team-testimonial-blocks-pro")}
					/>
					<TextControl
						label={__("Photo Width", "team-testimonial-blocks-pro")}
						value={photoWidth}
						onChange={(value) =>
							setAttributes({ photoWidth: value || "170px" })
						}
						help={__("e.g., 170px", "team-testimonial-blocks-pro")}
					/>
					<TextControl
						label={__(
							"Photo Margin (Bottom)",
							"team-testimonial-blocks-pro",
						)}
						value={photoMargin.bottom || "20px"}
						onChange={(value) =>
							setAttributes({
								photoMargin: {
									...photoMargin,
									bottom: value || "20px",
								},
							})
						}
						help={__("e.g., 20px", "team-testimonial-blocks-pro")}
					/>
				</PanelBody>

				<PanelBody
					title={__("Elements", "team-testimonial-blocks-pro")}
					initialOpen={false}
				>
					<ToggleControl
						label={__(
							"Show Designation/Title",
							"team-testimonial-blocks-pro",
						)}
						checked={isTitle}
						onChange={(value) => setAttributes({ isTitle: value })}
					/>
					<ToggleControl
						label={__(
							"Show Separator",
							"team-testimonial-blocks-pro",
						)}
						checked={isSep}
						onChange={(value) => setAttributes({ isSep: value })}
					/>
					<ToggleControl
						label={__("Show Bio", "team-testimonial-blocks-pro")}
						checked={isBio}
						onChange={(value) => setAttributes({ isBio: value })}
					/>
					<ToggleControl
						label={__("Show Social", "team-testimonial-blocks-pro")}
						checked={isSocial}
						onChange={(value) => setAttributes({ isSocial: value })}
					/>
					<ToggleControl
						label={__(
							"Open Links in New Tab",
							"team-testimonial-blocks-pro",
						)}
						checked={isLinkNewTab}
						onChange={(value) =>
							setAttributes({ isLinkNewTab: value })
						}
					/>
				</PanelBody>
			</InspectorControls>

			<div {...blockProps}>
				<div className="ttbp-team-members" style={gridStyles}>
					{members.map((member, index) => {
						// Build border style for editor preview
						const borderStyles = {
							border: "none", // Default: no border
						};

						// Override with selection border if this member is selected
						if (index === selectedMemberIndex) {
							borderStyles.border = "2px solid #0073aa";
						} else if (
							member.border?.width &&
							member.border?.width !== "0px" &&
							member.border?.style &&
							member.border?.style !== "none"
						) {
							const borderWidth = member.border.width;
							const borderStyleValue = member.border.style;
							const borderColor =
								member.border.color || "#e0e0e0";

							// Handle border sides
							if (
								member.border?.sides &&
								member.border.sides !== "all"
							) {
								// Reset all borders first
								borderStyles.border = "none";
								// Apply border to specific side
								if (member.border.sides === "top") {
									borderStyles.borderTop = `${borderWidth} ${borderStyleValue} ${borderColor}`;
								} else if (member.border.sides === "right") {
									borderStyles.borderRight = `${borderWidth} ${borderStyleValue} ${borderColor}`;
								} else if (member.border.sides === "bottom") {
									borderStyles.borderBottom = `${borderWidth} ${borderStyleValue} ${borderColor}`;
								} else if (member.border.sides === "left") {
									borderStyles.borderLeft = `${borderWidth} ${borderStyleValue} ${borderColor}`;
								}
							} else {
								// Apply border to all sides
								borderStyles.border = `${borderWidth} ${borderStyleValue} ${borderColor}`;
							}
						}

						return (
							<div
								key={index}
								className="ttbp-team-member"
								onClick={() => setSelectedMemberIndex(index)}
								style={{
									textAlign: textAlign,
									backgroundColor:
										member.background?.color || "#ffffff",
									borderRadius:
										member.border?.radius || "0px",
									padding: `${padding.vertical} ${padding.horizontal}`,
									cursor: "pointer",
									...borderStyles,
									transition: "border-color 0.2s ease",
								}}
							>
								{/* Photo Upload - Direct in Content */}
								<div
									className="member-photo-wrapper"
									style={{
										width: "100%",
										margin:
											layout === "horizontal"
												? "0 20px 0 0"
												: `${photoMargin.bottom} auto ${photoMargin.bottom} auto`,
									}}
								>
									{member.photo?.url ? (
										<div
											className="member-photo"
											style={{
												width: photoWidth,
												margin: "0 auto",
												borderRadius:
													member.photoBorder
														?.radius || "50%",
												overflow: "hidden",
												position: "relative",
												cursor: "pointer",
												aspectRatio: "1",
												objectFit: "cover",
												display: "inline-block",
												borderWidth:
													member.photoBorder
														?.width &&
													member.photoBorder
														?.width !== "0px" &&
													member.photoBorder
														?.width !== "0"
														? member.photoBorder.width
														: "0",
												borderStyle:
													member.photoBorder
														?.style &&
													member.photoBorder
														?.style !== "none"
														? member.photoBorder.style
														: "none",
												borderColor:
													member.photoBorder
														?.width &&
													member.photoBorder
														?.width !== "0px" &&
													member.photoBorder
														?.width !== "0" &&
													member.photoBorder
														?.style &&
													member.photoBorder
														?.style !== "none"
														? (member
																.photoBorder
																?.color ||
															"#e0e0e0")
														: "transparent",
												boxSizing: "border-box",
											}}
										>
											<img
												src={member.photo.url}
												alt={
													member.photo.alt ||
													member.name
												}
												style={{
													width: "100%",
													height: "100%",
													display: "block",
													objectFit: "cover",
													borderRadius:
														member.photoBorder
															?.radius || "50%",
												}}
											/>
											<MediaUploadCheck>
												<MediaUpload
													onSelect={(media) =>
														onSelectPhoto(
															media,
															index,
														)
													}
													allowedTypes={["image"]}
													value={member.photo?.id}
													render={({ open }) => (
														<div
															onClick={open}
															style={{
																position:
																	"absolute",
																top: 0,
																left: 0,
																right: 0,
																bottom: 0,
																backgroundColor:
																	"rgba(0,0,0,0.5)",
																display: "flex",
																alignItems:
																	"center",
																justifyContent:
																	"center",
																color: "white",
																fontSize:
																	"12px",
																opacity: 0,
																transition:
																	"opacity 0.3s",
																cursor: "pointer",
															}}
															onMouseEnter={(e) =>
																(e.currentTarget.style.opacity =
																	"1")
															}
															onMouseLeave={(e) =>
																(e.currentTarget.style.opacity =
																	"0")
															}
														>
															{__(
																"Change Photo",
																"team-testimonial-blocks-pro",
															)}
														</div>
													)}
												/>
											</MediaUploadCheck>
										</div>
									) : (
										<div
											style={{
												width: "100%",
											}}
										>
											<div
												style={{
													fontSize: "13px",
													fontWeight: 600,
													color: "#1e1e1e",
													marginBottom: "12px",
												}}
											>
												{__(
													"Upload image",
													"team-testimonial-blocks-pro",
												)}
											</div>
											<MediaUploadCheck>
												<MediaUpload
													onSelect={(media) =>
														onSelectPhoto(
															media,
															index,
														)
													}
													allowedTypes={["image"]}
													value={member.photo?.id}
													render={({ open }) => (
														<div
															style={{
																width: "100%",
															}}
														>
															<Button
																onClick={open}
																isPrimary
																style={{
																	marginBottom:
																		"12px",
																	width: "100%",
																	justifyContent:
																		"center",
																}}
															>
																{__(
																	"Upload",
																	"team-testimonial-blocks-pro",
																)}
															</Button>
															<div
																style={{
																	fontSize:
																		"13px",
																	color: "#1e1e1e",
																	marginBottom:
																		"10px",
																	textAlign:
																		"center",
																	fontWeight: 400,
																}}
															>
																{__(
																	"OR Paste or type a image URL",
																	"team-testimonial-blocks-pro",
																)}
															</div>
															<div
																style={{
																	display:
																		"flex",
																	gap: "8px",
																	width: "100%",
																	alignItems:
																		"stretch",
																	justifyContent:
																		"center",
																}}
															>
																<TextControl
																	value={
																		photoUrls[
																			index
																		] !==
																		undefined
																			? photoUrls[
																					index
																			  ]
																			: member
																					.photo
																					?.url ||
																			  ""
																	}
																	onChange={(
																		value,
																	) => {
																		setPhotoUrls(
																			{
																				...photoUrls,
																				[index]:
																					value,
																			},
																		);
																	}}
																	placeholder={__(
																		"Paste or type a image URL",
																		"team-testimonial-blocks-pro",
																	)}
																	style={{
																		flex: 1,
																		minWidth: 0,
																	}}
																/>
																<Button
																	isPrimary
																	isSmall
																	onClick={() => {
																		const url =
																			photoUrls[
																				index
																			] ||
																			"";
																		if (
																			url
																		) {
																			updateMember(
																				index,
																				{
																					photo: {
																						id: null,
																						url: url,
																						alt: "",
																						title: "",
																					},
																				},
																			);
																			setPhotoUrls(
																				{
																					...photoUrls,
																					[index]:
																						"",
																				},
																			);
																		}
																	}}
																	disabled={
																		!photoUrls[
																			index
																		] ||
																		photoUrls[
																			index
																		] ===
																			member
																				.photo
																				?.url
																	}
																	style={{
																		flexShrink: 0,
																		height: "36px",
																		padding:
																			"0 16px",
																	}}
																>
																	{__(
																		"Apply",
																		"team-testimonial-blocks-pro",
																	)}
																</Button>
															</div>
														</div>
													)}
												/>
											</MediaUploadCheck>
										</div>
									)}
								</div>

								<div
									className="member-details"
									onClick={(e) => e.stopPropagation()}
								>
									{/* Editable Name */}
									<RichText
										tagName="h4"
										className="member-name"
										value={member.name || ""}
										onChange={(value) =>
											updateMember(index, { name: value })
										}
										placeholder={__(
											"Enter member name...",
											"team-testimonial-blocks-pro",
										)}
										style={{
											color:
												member.nameColor || "#333333",
											fontSize:
												member.nameTypo?.fontSize ||
												"20px",
											fontWeight:
												member.nameTypo?.fontWeight ||
												600,
											lineHeight:
												member.nameTypo?.lineHeight ||
												"1.2",
											letterSpacing:
												member.nameTypo
													?.letterSpacing || "0px",
											textTransform:
												member.nameTypo
													?.textTransform || "none",
											margin: `0 0 ${nameMargin.bottom} 0`,
										}}
										allowedFormats={[]}
									/>

									{/* Editable Title */}
									{isTitle && (
										<RichText
											tagName="p"
											className="member-title"
											value={member.title || ""}
											onChange={(value) =>
												updateMember(index, {
													title: value,
												})
											}
											placeholder={__(
												"Enter position/title...",
												"team-testimonial-blocks-pro",
											)}
											style={{
												color:
													member.titleColor ||
													"#333333",
												fontSize:
													member.titleTypo
														?.fontSize || "16px",
												fontWeight:
													member.titleTypo
														?.fontWeight || 400,
												lineHeight:
													member.titleTypo
														?.lineHeight || "1.5",
												letterSpacing:
													member.titleTypo
														?.letterSpacing ||
													"0px",
												textTransform:
													member.titleTypo
														?.textTransform ||
													"none",
												margin: `0 0 ${titleMargin.bottom} 0`,
											}}
											allowedFormats={[]}
										/>
									)}

									{/* Separator */}
									{isSep && (
										<span
											className="member-separator"
											style={{
												display: "block",
												width:
													member.separator?.width ||
													"20%",
												height:
													member.separator?.height ||
													"3px",
												backgroundColor:
													member.separator?.color ||
													"#777777",
												margin: `0 auto ${sepMargin.bottom} auto`,
											}}
										></span>
									)}

									{/* Editable Bio */}
									{isBio && (
										<RichText
											tagName="p"
											className="member-bio"
											value={member.bio || ""}
											onChange={(value) =>
												updateMember(index, {
													bio: value,
												})
											}
											placeholder={__(
												"Enter bio description...",
												"team-testimonial-blocks-pro",
											)}
											style={{
												color:
													member.bioColor || "#333",
												fontSize:
													member.bioTypo?.fontSize ||
													"15px",
												fontWeight:
													member.bioTypo
														?.fontWeight || 400,
												lineHeight:
													member.bioTypo
														?.lineHeight || "1.6",
												letterSpacing:
													member.bioTypo
														?.letterSpacing ||
													"0px",
												textTransform:
													member.bioTypo
														?.textTransform ||
													"none",
												margin: `0 0 ${bioMargin.bottom} 0`,
											}}
										/>
									)}

									{/* Social Media Links - Inline Editable (Collapsible) */}
									{isSocial && (
										<div
											className="member-social-wrapper"
											style={{
												marginTop: "15px",
											}}
										>
											{member.social &&
												member.social.length > 0 && (
													<div
														style={{
															display: "flex",
															flexDirection:
																"column",
															gap: "12px",
														}}
													>
														{/* Normal Icons Display Row */}
														<div
															style={{
																display: "flex",
																flexWrap:
																	"wrap",
																gap:
																	socialIconMargin.horizontal ||
																	"10px",
																justifyContent:
																	textAlign ===
																	"center"
																		? "center"
																		: textAlign ===
																		  "right"
																		? "flex-end"
																		: "flex-start",
																alignItems:
																	"center",
																marginBottom:
																	"8px",
															}}
														>
															{member.social.map(
																(
																	social,
																	socialIndex,
																) => {
																	const socialKey = `${index}-${socialIndex}`;
																	const isExpanded =
																		expandedSocial[
																			socialKey
																		] ||
																		false;

																	const iconColor =
																		member
																			.socialIconColors
																			?.color ||
																		"#4e4e4e";
																	const iconBg =
																		member
																			.socialIconColors
																			?.bg ||
																		"transparent";
																	const iconFontSize =
																		member
																			.socialIconColors
																			?.fontSize ||
																		socialSize ||
																		"22px";
																	const iconPadding =
																		member
																			.socialIconColors
																			?.padding ||
																		"8px";
																	const hoverColor =
																		member
																			.socialIconColors
																			?.hoverColor ||
																		iconColor;

																	// Calculate circle size: fontSize + padding on both sides
																	const fontSizeNum =
																		parseInt(
																			iconFontSize,
																		) || 22;
																	const paddingNum =
																		parseInt(
																			iconPadding,
																		) || 8;
																	const circleSize =
																		fontSizeNum +
																		paddingNum *
																			2;

																	return (
																		<div
																			key={
																				socialIndex
																			}
																			onClick={() => {
																				setExpandedSocial(
																					{
																						...expandedSocial,
																						[socialKey]:
																							!isExpanded,
																					},
																				);
																			}}
																			style={{
																				display:
																					"inline-flex",
																				alignItems:
																					"center",
																				justifyContent:
																					"center",
																				cursor: "pointer",
																				color: iconColor,
																				backgroundColor:
																					iconBg,
																				fontSize:
																					member
																						.socialTypo
																						?.fontSize ||
																					iconFontSize,
																				fontWeight:
																					member
																						.socialTypo
																						?.fontWeight ||
																					400,
																				width: `${circleSize}px`,
																				height: `${circleSize}px`,
																				padding: 0,
																				borderRadius:
																					"50%",
																				transition:
																					"all 0.3s ease",
																				lineHeight: 1,
																			}}
																			onMouseEnter={(
																				e,
																			) => {
																				if (
																					hoverColor !==
																					iconColor
																				) {
																					e.currentTarget.style.color =
																						hoverColor;
																				}
																			}}
																			onMouseLeave={(
																				e,
																			) => {
																				e.currentTarget.style.color =
																					iconColor;
																			}}
																		>
																			<i
																				className={
																					social
																						.icon
																						?.class ||
																					"fab fa-facebook-f"
																				}
																				style={{
																					fontStyle:
																						"inherit",
																				}}
																			></i>
																		</div>
																	);
																},
															)}
														</div>

														{/* Expanded Editing Panels (Inline Below) */}
														{member.social.map(
															(
																social,
																socialIndex,
															) => {
																const socialKey = `${index}-${socialIndex}`;
																const isExpanded =
																	expandedSocial[
																		socialKey
																	] || false;

																if (!isExpanded)
																	return null;

																return (
																	<div
																		key={`expanded-${socialIndex}`}
																		style={{
																			padding:
																				"15px",
																			backgroundColor:
																				"#ffffff",
																			border: "1px solid #ddd",
																			borderRadius:
																				"4px",
																			marginTop:
																				"8px",
																		}}
																	>
																		<div
																			style={{
																				display:
																					"flex",
																				flexDirection:
																					"column",
																				gap: "12px",
																			}}
																		>
																			<div
																				style={{
																					display:
																						"flex",
																					gap: "10px",
																					alignItems:
																						"center",
																				}}
																			>
																				<label
																					style={{
																						fontSize:
																							"13px",
																						fontWeight: 600,
																						color: "#1e1e1e",
																						minWidth:
																							"110px",
																					}}
																				>
																					{__(
																						"Select Icon:",
																						"team-testimonial-blocks-pro",
																					)}
																				</label>
																				<SelectControl
																					value={
																						social
																							.icon
																							?.class ||
																						"fab fa-facebook-f"
																					}
																					options={[
																						{
																							label: "Facebook F",
																							value: "fab fa-facebook-f",
																						},
																						{
																							label: "Twitter",
																							value: "fab fa-twitter",
																						},
																						{
																							label: "LinkedIn In",
																							value: "fab fa-linkedin-in",
																						},
																						{
																							label: "Instagram",
																							value: "fab fa-instagram",
																						},
																						{
																							label: "YouTube",
																							value: "fab fa-youtube",
																						},
																						{
																							label: "Pinterest",
																							value: "fab fa-pinterest",
																						},
																						{
																							label: "GitHub",
																							value: "fab fa-github",
																						},
																						{
																							label: "Dribbble",
																							value: "fab fa-dribbble",
																						},
																					]}
																					onChange={(
																						value,
																					) => {
																						const newSocial =
																							[
																								...member.social,
																							];
																						newSocial[
																							socialIndex
																						] =
																							{
																								...newSocial[
																									socialIndex
																								],
																								icon: {
																									class: value,
																								},
																							};
																						updateMember(
																							index,
																							{
																								social: newSocial,
																							},
																						);
																					}}
																					style={{
																						flex: 1,
																					}}
																				/>
																			</div>
																			<div
																				style={{
																					display:
																						"flex",
																					gap: "10px",
																					alignItems:
																						"center",
																				}}
																			>
																				<label
																					style={{
																						fontSize:
																							"13px",
																						fontWeight: 600,
																						color: "#1e1e1e",
																						minWidth:
																							"110px",
																					}}
																				>
																					{__(
																						"Link:",
																						"team-testimonial-blocks-pro",
																					)}
																				</label>
																				<TextControl
																					value={
																						social.link ||
																						"#"
																					}
																					onChange={(
																						value,
																					) => {
																						const newSocial =
																							[
																								...member.social,
																							];
																						newSocial[
																							socialIndex
																						] =
																							{
																								...newSocial[
																									socialIndex
																								],
																								link: value,
																							};
																						updateMember(
																							index,
																							{
																								social: newSocial,
																							},
																						);
																					}}
																					placeholder={__(
																						"Enter URL",
																						"team-testimonial-blocks-pro",
																					)}
																					style={{
																						flex: 1,
																					}}
																				/>
																			</div>
																			<div
																				style={{
																					display:
																						"flex",
																					justifyContent:
																						"flex-end",
																					gap: "8px",
																					marginTop:
																						"4px",
																				}}
																			>
																				<Button
																					isDestructive
																					isSmall
																					icon={
																						trash
																					}
																					onClick={() => {
																						removeSocialIcon(
																							index,
																							socialIndex,
																						);
																						setExpandedSocial(
																							{
																								...expandedSocial,
																								[socialKey]: false,
																							},
																						);
																					}}
																				>
																					{__(
																						"X Remove this link",
																						"team-testimonial-blocks-pro",
																					)}
																				</Button>
																			</div>
																		</div>
																	</div>
																);
															},
														)}
													</div>
												)}

											{/* Add New Social Button */}
											<div style={{ marginTop: "12px" }}>
												<Button
													icon={plus}
													onClick={() =>
														addSocialIcon(index)
													}
													style={{
														width: "100%",
														justifyContent:
															"center",
														backgroundColor:
															"#0073aa",
														color: "#ffffff",
														borderColor: "#0073aa",
														padding: "8px 16px",
														fontSize: "13px",
														fontWeight: 500,
														borderRadius: "4px",
														transition:
															"all 0.2s ease",
													}}
													onMouseEnter={(e) => {
														e.currentTarget.style.backgroundColor =
															"#005a87";
														e.currentTarget.style.borderColor =
															"#005a87";
													}}
													onMouseLeave={(e) => {
														e.currentTarget.style.backgroundColor =
															"#0073aa";
														e.currentTarget.style.borderColor =
															"#0073aa";
													}}
												>
													{__(
														"Add new social",
														"team-testimonial-blocks-pro",
													)}
												</Button>
											</div>
										</div>
									)}
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</>
	);
}
