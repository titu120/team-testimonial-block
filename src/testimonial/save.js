/**
 * Testimonial Block Save Component
 * 
 * SECURITY NOTES:
 * - RichText.Content automatically escapes HTML content (XSS protection)
 * - React/JSX automatically escapes attribute values (href, src, etc.)
 * - WordPress sanitizes block attributes on save via block.json schema
 * - All URLs are validated and sanitized in PHP (security.php)
 * - Rating values are validated to be between 1-5
 * - Never use dangerouslySetInnerHTML - always use RichText.Content
 * 
 * @see includes/security.php for server-side sanitization functions
 */
import { useBlockProps, RichText } from '@wordpress/block-editor';
import classnames from 'classnames';

// Star Rating Component for Save
const StarIcon = ( { filled = false, color = '#ffc107' } ) => {
	const starColor = filled ? color : '#ddd';
	
	return (
		<svg
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill={ filled ? starColor : 'none' }
			stroke={ starColor }
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
		</svg>
	);
};

const StarRating = ( { rating = 5, color = '#ffc107' } ) => {
	const normalizedRating = Math.max( 1, Math.min( 5, Math.round( rating ) ) );
	const stars = [];

	for ( let i = 1; i <= 5; i++ ) {
		stars.push(
			<span
				key={ i }
				className={ `ttbp-testimonial__star ${ i <= normalizedRating ? 'filled' : '' }` }
			>
				<StarIcon filled={ i <= normalizedRating } color={ color } />
			</span>
		);
	}

	return (
		<div className="ttbp-testimonial__rating" aria-label={ `Rating: ${ normalizedRating } out of 5 stars` }>
			{ stars }
		</div>
	);
};

export default function save( { attributes } ) {
	const {
		authorName,
		authorPosition,
		authorCompany,
		authorImage = { id: null, url: "", alt: "", title: "" },
		testimonialText,
		rating,
		showRating,
		styleVariation,
		imageShape,
		showQuoteIcon,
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
		enableSchema,
	} = attributes;

	const normalizedRating = Math.max( 1, Math.min( 5, Math.round( rating ) ) );

	// Build border styles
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

	const blockProps = useBlockProps.save( {
		className: classnames(
			'ttbp-testimonial',
			`ttbp-testimonial--${ styleVariation }`,
			`ttbp-testimonial--image-${ imageShape }`
		),
		style: {
			backgroundColor: background?.color || "#f9f9f9",
			borderRadius: border?.radius || "0px",
			padding: `${padding.vertical} ${padding.horizontal}`,
			textAlign: textAlign,
			...borderStyles,
			boxShadow: shadowStyle || "none",
		},
		...( enableSchema ? {
			itemScope: true,
			itemType: 'https://schema.org/Review',
		} : {} ),
	} );

	const authorProps = enableSchema ? {
		itemProp: 'author',
		itemScope: true,
		itemType: 'https://schema.org/Person',
	} : {};

	const ratingProps = enableSchema ? {
		itemProp: 'reviewRating',
		itemScope: true,
		itemType: 'https://schema.org/Rating',
	} : {};

	// Style 1: Classic quote style with large quotation marks
	if ( styleVariation === 'style-1' ) {
		return (
			<div { ...blockProps }>
				<div className="ttbp-testimonial__content">
					{ showQuoteIcon && (
						<div className="ttbp-testimonial__quote-icon" style={{ color: quoteIconColor || "#333333", opacity: 1 }}>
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
					) }
					{ testimonialText && (
						<blockquote 
							className="ttbp-testimonial__quote" 
							{ ...( enableSchema ? { itemProp: 'reviewBody' } : {} ) }
							style={{
								color: testimonialColor,
								fontSize: testimonialTypo?.fontSize || "16px",
								fontWeight: testimonialTypo?.fontWeight || 400,
								lineHeight: testimonialTypo?.lineHeight || "1.6",
								letterSpacing: testimonialTypo?.letterSpacing || "0px",
								textTransform: testimonialTypo?.textTransform || "none",
							}}
						>
							<RichText.Content value={ testimonialText } />
						</blockquote>
					) }
					{ showRating && (
						<div className="ttbp-testimonial__rating-wrapper" { ...ratingProps } style={{ color: ratingColor }}>
							{ enableSchema && (
								<>
									<meta itemProp="ratingValue" content={ normalizedRating } />
									<meta itemProp="bestRating" content="5" />
								</>
							) }
							<StarRating rating={ normalizedRating } color={ ratingColor } />
						</div>
					) }
				</div>
				<div className="ttbp-testimonial__author" { ...authorProps }>
					{ authorImage?.url && (
						<figure className="ttbp-testimonial__author-image">
							<div
								className="author-photo"
								style={{
									borderRadius: imageShape === "square" ? (photoBorder?.radius || "0%") : (photoBorder?.radius || "50%"),
									overflow: "hidden",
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
									src={ authorImage.url }
									alt={ authorImage.alt || authorName || '' }
									{ ...( enableSchema ? { itemProp: 'image' } : {} ) }
									style={{
										width: "100%",
										height: "100%",
										display: "block",
										objectFit: "cover",
										borderRadius: imageShape === "square" ? (photoBorder?.radius || "0%") : (photoBorder?.radius || "50%"),
									}}
								/>
							</div>
						</figure>
					) }
					<div className="ttbp-testimonial__author-info">
						{ isName && authorName && (
							<div 
								className="ttbp-testimonial__author-name" 
								{ ...( enableSchema ? { itemProp: 'name' } : {} ) }
								style={{
									color: authorNameColor,
									fontSize: authorNameTypo?.fontSize || "18px",
									fontWeight: authorNameTypo?.fontWeight || 600,
									lineHeight: authorNameTypo?.lineHeight || "1.2",
									letterSpacing: authorNameTypo?.letterSpacing || "0px",
									textTransform: authorNameTypo?.textTransform || "none",
								}}
							>
								<RichText.Content value={ authorName } />
							</div>
						) }
						{ ( isPosition || isCompany ) && ( authorPosition || authorCompany ) && (
							<div className="ttbp-testimonial__author-meta">
								{ isPosition && authorPosition && (
									<span 
										className="ttbp-testimonial__author-position" 
										{ ...( enableSchema ? { itemProp: 'jobTitle' } : {} ) }
										style={{
											color: authorPositionColor,
											fontSize: authorPositionTypo?.fontSize || "14px",
											fontWeight: authorPositionTypo?.fontWeight || 400,
											lineHeight: authorPositionTypo?.lineHeight || "1.5",
											letterSpacing: authorPositionTypo?.letterSpacing || "0px",
											textTransform: authorPositionTypo?.textTransform || "none",
										}}
									>
										<RichText.Content value={ authorPosition } />
									</span>
								) }
								{ isPosition && isCompany && authorPosition && authorCompany && <span>, </span> }
								{ isCompany && authorCompany && (
									<span 
										className="ttbp-testimonial__author-company" 
										{ ...( enableSchema ? { itemProp: 'worksFor', itemScope: true, itemType: 'https://schema.org/Organization' } : {} ) }
										style={{
											color: authorCompanyColor,
											fontSize: authorCompanyTypo?.fontSize || "14px",
											fontWeight: authorCompanyTypo?.fontWeight || 400,
											lineHeight: authorCompanyTypo?.lineHeight || "1.5",
											letterSpacing: authorCompanyTypo?.letterSpacing || "0px",
											textTransform: authorCompanyTypo?.textTransform || "none",
										}}
									>
										{ enableSchema ? (
											<span itemProp="name">
												<RichText.Content value={ authorCompany } />
											</span>
										) : (
											<RichText.Content value={ authorCompany } />
										) }
									</span>
								) }
							</div>
						) }
						{ isSeparator && (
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
						) }
					</div>
				</div>
			</div>
		);
	}

	// Style 2: Modern card design with shadow
	if ( styleVariation === 'style-2' ) {
		return (
			<div { ...blockProps }>
				<div className="ttbp-testimonial__content">
					{ showQuoteIcon && (
						<div className="ttbp-testimonial__quote-icon">
							<svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
								<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
								<path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
							</svg>
						</div>
					) }
					{ testimonialText && (
						<blockquote 
							className="ttbp-testimonial__quote" 
							{ ...( enableSchema ? { itemProp: 'reviewBody' } : {} ) }
							style={{
								color: testimonialColor,
								fontSize: testimonialTypo?.fontSize || "16px",
								fontWeight: testimonialTypo?.fontWeight || 400,
								lineHeight: testimonialTypo?.lineHeight || "1.6",
								letterSpacing: testimonialTypo?.letterSpacing || "0px",
								textTransform: testimonialTypo?.textTransform || "none",
							}}
						>
							<RichText.Content value={ testimonialText } />
						</blockquote>
					) }
					{ showRating && (
						<div className="ttbp-testimonial__rating-wrapper" { ...ratingProps } style={{ color: ratingColor }}>
							{ enableSchema && (
								<>
									<meta itemProp="ratingValue" content={ normalizedRating } />
									<meta itemProp="bestRating" content="5" />
								</>
							) }
							<StarRating rating={ normalizedRating } color={ ratingColor } />
						</div>
					) }
				</div>
				<div className="ttbp-testimonial__author" { ...authorProps }>
					{ authorImage?.url && (
						<figure className="ttbp-testimonial__author-image">
							<div
								className="author-photo"
								style={{
									borderRadius: imageShape === "square" ? (photoBorder?.radius || "0%") : (photoBorder?.radius || "50%"),
									overflow: "hidden",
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
									src={ authorImage.url }
									alt={ authorImage.alt || authorName || '' }
									{ ...( enableSchema ? { itemProp: 'image' } : {} ) }
									style={{
										width: "100%",
										height: "100%",
										display: "block",
										objectFit: "cover",
										borderRadius: imageShape === "square" ? (photoBorder?.radius || "0%") : (photoBorder?.radius || "50%"),
									}}
								/>
							</div>
						</figure>
					) }
					<div className="ttbp-testimonial__author-info">
						{ isName && authorName && (
							<div 
								className="ttbp-testimonial__author-name" 
								{ ...( enableSchema ? { itemProp: 'name' } : {} ) }
								style={{
									color: authorNameColor,
									fontSize: authorNameTypo?.fontSize || "18px",
									fontWeight: authorNameTypo?.fontWeight || 600,
									lineHeight: authorNameTypo?.lineHeight || "1.2",
									letterSpacing: authorNameTypo?.letterSpacing || "0px",
									textTransform: authorNameTypo?.textTransform || "none",
								}}
							>
								<RichText.Content value={ authorName } />
							</div>
						) }
						{ ( isPosition || isCompany ) && ( authorPosition || authorCompany ) && (
							<div className="ttbp-testimonial__author-meta">
								{ isPosition && authorPosition && (
									<span 
										className="ttbp-testimonial__author-position" 
										{ ...( enableSchema ? { itemProp: 'jobTitle' } : {} ) }
										style={{
											color: authorPositionColor,
											fontSize: authorPositionTypo?.fontSize || "14px",
											fontWeight: authorPositionTypo?.fontWeight || 400,
											lineHeight: authorPositionTypo?.lineHeight || "1.5",
											letterSpacing: authorPositionTypo?.letterSpacing || "0px",
											textTransform: authorPositionTypo?.textTransform || "none",
										}}
									>
										<RichText.Content value={ authorPosition } />
									</span>
								) }
								{ isPosition && isCompany && authorPosition && authorCompany && <span>, </span> }
								{ isCompany && authorCompany && (
									<span 
										className="ttbp-testimonial__author-company" 
										{ ...( enableSchema ? { itemProp: 'worksFor', itemScope: true, itemType: 'https://schema.org/Organization' } : {} ) }
										style={{
											color: authorCompanyColor,
											fontSize: authorCompanyTypo?.fontSize || "14px",
											fontWeight: authorCompanyTypo?.fontWeight || 400,
											lineHeight: authorCompanyTypo?.lineHeight || "1.5",
											letterSpacing: authorCompanyTypo?.letterSpacing || "0px",
											textTransform: authorCompanyTypo?.textTransform || "none",
										}}
									>
										{ enableSchema ? (
											<span itemProp="name">
												<RichText.Content value={ authorCompany } />
											</span>
										) : (
											<RichText.Content value={ authorCompany } />
										) }
									</span>
								) }
							</div>
						) }
						{ isSeparator && (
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
						) }
					</div>
				</div>
			</div>
		);
	}

	// Style 3: Minimal design (text-focused)
	if ( styleVariation === 'style-3' ) {
		return (
			<div { ...blockProps }>
				<div className="ttbp-testimonial__content">
					{ testimonialText && (
						<blockquote 
							className="ttbp-testimonial__quote" 
							{ ...( enableSchema ? { itemProp: 'reviewBody' } : {} ) }
							style={{
								color: testimonialColor,
								fontSize: testimonialTypo?.fontSize || "16px",
								fontWeight: testimonialTypo?.fontWeight || 400,
								lineHeight: testimonialTypo?.lineHeight || "1.6",
								letterSpacing: testimonialTypo?.letterSpacing || "0px",
								textTransform: testimonialTypo?.textTransform || "none",
							}}
						>
							<RichText.Content value={ testimonialText } />
						</blockquote>
					) }
					{ showRating && (
						<div className="ttbp-testimonial__rating-wrapper" { ...ratingProps } style={{ color: ratingColor }}>
							{ enableSchema && (
								<>
									<meta itemProp="ratingValue" content={ normalizedRating } />
									<meta itemProp="bestRating" content="5" />
								</>
							) }
							<StarRating rating={ normalizedRating } color={ ratingColor } />
						</div>
					) }
				</div>
				<div className="ttbp-testimonial__author" { ...authorProps }>
					{ authorImage?.url && (
						<figure className="ttbp-testimonial__author-image">
							<div
								className="author-photo"
								style={{
									borderRadius: imageShape === "square" ? (photoBorder?.radius || "0%") : (photoBorder?.radius || "50%"),
									overflow: "hidden",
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
									src={ authorImage.url }
									alt={ authorImage.alt || authorName || '' }
									{ ...( enableSchema ? { itemProp: 'image' } : {} ) }
									style={{
										width: "100%",
										height: "100%",
										display: "block",
										objectFit: "cover",
										borderRadius: imageShape === "square" ? (photoBorder?.radius || "0%") : (photoBorder?.radius || "50%"),
									}}
								/>
							</div>
						</figure>
					) }
					<div className="ttbp-testimonial__author-info">
						{ isName && authorName && (
							<div 
								className="ttbp-testimonial__author-name" 
								{ ...( enableSchema ? { itemProp: 'name' } : {} ) }
								style={{
									color: authorNameColor,
									fontSize: authorNameTypo?.fontSize || "18px",
									fontWeight: authorNameTypo?.fontWeight || 600,
									lineHeight: authorNameTypo?.lineHeight || "1.2",
									letterSpacing: authorNameTypo?.letterSpacing || "0px",
									textTransform: authorNameTypo?.textTransform || "none",
								}}
							>
								<RichText.Content value={ authorName } />
							</div>
						) }
						{ ( isPosition || isCompany ) && ( authorPosition || authorCompany ) && (
							<div className="ttbp-testimonial__author-meta">
								{ isPosition && authorPosition && (
									<span 
										className="ttbp-testimonial__author-position" 
										{ ...( enableSchema ? { itemProp: 'jobTitle' } : {} ) }
										style={{
											color: authorPositionColor,
											fontSize: authorPositionTypo?.fontSize || "14px",
											fontWeight: authorPositionTypo?.fontWeight || 400,
											lineHeight: authorPositionTypo?.lineHeight || "1.5",
											letterSpacing: authorPositionTypo?.letterSpacing || "0px",
											textTransform: authorPositionTypo?.textTransform || "none",
										}}
									>
										<RichText.Content value={ authorPosition } />
									</span>
								) }
								{ isPosition && isCompany && authorPosition && authorCompany && <span>, </span> }
								{ isCompany && authorCompany && (
									<span 
										className="ttbp-testimonial__author-company" 
										{ ...( enableSchema ? { itemProp: 'worksFor', itemScope: true, itemType: 'https://schema.org/Organization' } : {} ) }
										style={{
											color: authorCompanyColor,
											fontSize: authorCompanyTypo?.fontSize || "14px",
											fontWeight: authorCompanyTypo?.fontWeight || 400,
											lineHeight: authorCompanyTypo?.lineHeight || "1.5",
											letterSpacing: authorCompanyTypo?.letterSpacing || "0px",
											textTransform: authorCompanyTypo?.textTransform || "none",
										}}
									>
										{ enableSchema ? (
											<span itemProp="name">
												<RichText.Content value={ authorCompany } />
											</span>
										) : (
											<RichText.Content value={ authorCompany } />
										) }
									</span>
								) }
							</div>
						) }
						{ isSeparator && (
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
						) }
					</div>
				</div>
			</div>
		);
	}

	// Style 4: Image on left, content on right
	if ( styleVariation === 'style-4' ) {
		return (
			<div { ...blockProps }>
				<div className="ttbp-testimonial__wrapper">
					{ authorImage?.url && (
						<figure className="ttbp-testimonial__author-image">
							<div
								className="author-photo"
								style={{
									borderRadius: imageShape === "square" ? (photoBorder?.radius || "0%") : (photoBorder?.radius || "50%"),
									overflow: "hidden",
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
									src={ authorImage.url }
									alt={ authorImage.alt || authorName || '' }
									{ ...( enableSchema ? { itemProp: 'image' } : {} ) }
									style={{
										width: "100%",
										height: "100%",
										display: "block",
										objectFit: "cover",
										borderRadius: imageShape === "square" ? (photoBorder?.radius || "0%") : (photoBorder?.radius || "50%"),
									}}
								/>
							</div>
						</figure>
					) }
					<div className="ttbp-testimonial__content">
						{ showQuoteIcon && (
							<div className="ttbp-testimonial__quote-icon">
								<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
									<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
									<path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
								</svg>
							</div>
						) }
						{ testimonialText && (
							<blockquote className="ttbp-testimonial__quote" { ...( enableSchema ? { itemProp: 'reviewBody' } : {} ) }>
								<RichText.Content value={ testimonialText } />
							</blockquote>
						) }
						{ showRating && (
							<div className="ttbp-testimonial__rating-wrapper" { ...ratingProps }>
								{ enableSchema && (
									<>
										<meta itemProp="ratingValue" content={ normalizedRating } />
										<meta itemProp="bestRating" content="5" />
									</>
								) }
								<StarRating rating={ normalizedRating } color={ ratingColor } />
							</div>
						) }
						<div className="ttbp-testimonial__author" { ...authorProps }>
							{ isName && authorName && (
								<div 
									className="ttbp-testimonial__author-name" 
									{ ...( enableSchema ? { itemProp: 'name' } : {} ) }
									style={{
										color: authorNameColor,
										fontSize: authorNameTypo?.fontSize || "18px",
										fontWeight: authorNameTypo?.fontWeight || 600,
										lineHeight: authorNameTypo?.lineHeight || "1.2",
										letterSpacing: authorNameTypo?.letterSpacing || "0px",
										textTransform: authorNameTypo?.textTransform || "none",
									}}
								>
									<RichText.Content value={ authorName } />
								</div>
							) }
							{ ( isPosition || isCompany ) && ( authorPosition || authorCompany ) && (
								<div className="ttbp-testimonial__author-meta">
									{ isPosition && authorPosition && (
										<span 
											className="ttbp-testimonial__author-position" 
											{ ...( enableSchema ? { itemProp: 'jobTitle' } : {} ) }
											style={{
												color: authorPositionColor,
												fontSize: authorPositionTypo?.fontSize || "14px",
												fontWeight: authorPositionTypo?.fontWeight || 400,
												lineHeight: authorPositionTypo?.lineHeight || "1.5",
												letterSpacing: authorPositionTypo?.letterSpacing || "0px",
												textTransform: authorPositionTypo?.textTransform || "none",
											}}
										>
											<RichText.Content value={ authorPosition } />
										</span>
									) }
									{ isPosition && isCompany && authorPosition && authorCompany && <span>, </span> }
									{ isCompany && authorCompany && (
										<span 
											className="ttbp-testimonial__author-company" 
											{ ...( enableSchema ? { itemProp: 'worksFor', itemScope: true, itemType: 'https://schema.org/Organization' } : {} ) }
											style={{
												color: authorCompanyColor,
												fontSize: authorCompanyTypo?.fontSize || "14px",
												fontWeight: authorCompanyTypo?.fontWeight || 400,
												lineHeight: authorCompanyTypo?.lineHeight || "1.5",
												letterSpacing: authorCompanyTypo?.letterSpacing || "0px",
												textTransform: authorCompanyTypo?.textTransform || "none",
											}}
										>
											{ enableSchema ? (
												<span itemProp="name">
													<RichText.Content value={ authorCompany } />
												</span>
											) : (
												<RichText.Content value={ authorCompany } />
											) }
										</span>
									) }
								</div>
							) }
							{ isSeparator && (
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
							) }
						</div>
					</div>
				</div>
			</div>
		);
	}

	// Style 5: Centered with author below
	if ( styleVariation === 'style-5' ) {
		return (
			<div { ...blockProps }>
				<div className="ttbp-testimonial__content">
					{ showQuoteIcon && (
						<div className="ttbp-testimonial__quote-icon">
							<svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
								<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
								<path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
							</svg>
						</div>
					) }
					{ testimonialText && (
						<blockquote 
							className="ttbp-testimonial__quote" 
							{ ...( enableSchema ? { itemProp: 'reviewBody' } : {} ) }
							style={{
								color: testimonialColor,
								fontSize: testimonialTypo?.fontSize || "16px",
								fontWeight: testimonialTypo?.fontWeight || 400,
								lineHeight: testimonialTypo?.lineHeight || "1.6",
								letterSpacing: testimonialTypo?.letterSpacing || "0px",
								textTransform: testimonialTypo?.textTransform || "none",
							}}
						>
							<RichText.Content value={ testimonialText } />
						</blockquote>
					) }
					{ showRating && (
						<div className="ttbp-testimonial__rating-wrapper" { ...ratingProps } style={{ color: ratingColor }}>
							{ enableSchema && (
								<>
									<meta itemProp="ratingValue" content={ normalizedRating } />
									<meta itemProp="bestRating" content="5" />
								</>
							) }
							<StarRating rating={ normalizedRating } color={ ratingColor } />
						</div>
					) }
				</div>
				<div className="ttbp-testimonial__author" { ...authorProps }>
					{ authorImage?.url && (
						<figure className="ttbp-testimonial__author-image">
							<div
								className="author-photo"
								style={{
									borderRadius: imageShape === "square" ? (photoBorder?.radius || "0%") : (photoBorder?.radius || "50%"),
									overflow: "hidden",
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
									src={ authorImage.url }
									alt={ authorImage.alt || authorName || '' }
									{ ...( enableSchema ? { itemProp: 'image' } : {} ) }
									style={{
										width: "100%",
										height: "100%",
										display: "block",
										objectFit: "cover",
										borderRadius: imageShape === "square" ? (photoBorder?.radius || "0%") : (photoBorder?.radius || "50%"),
									}}
								/>
							</div>
						</figure>
					) }
					<div className="ttbp-testimonial__author-info">
						{ isName && authorName && (
							<div 
								className="ttbp-testimonial__author-name" 
								{ ...( enableSchema ? { itemProp: 'name' } : {} ) }
								style={{
									color: authorNameColor,
									fontSize: authorNameTypo?.fontSize || "18px",
									fontWeight: authorNameTypo?.fontWeight || 600,
									lineHeight: authorNameTypo?.lineHeight || "1.2",
									letterSpacing: authorNameTypo?.letterSpacing || "0px",
									textTransform: authorNameTypo?.textTransform || "none",
								}}
							>
								<RichText.Content value={ authorName } />
							</div>
						) }
						{ ( isPosition || isCompany ) && ( authorPosition || authorCompany ) && (
							<div className="ttbp-testimonial__author-meta">
								{ isPosition && authorPosition && (
									<span 
										className="ttbp-testimonial__author-position" 
										{ ...( enableSchema ? { itemProp: 'jobTitle' } : {} ) }
										style={{
											color: authorPositionColor,
											fontSize: authorPositionTypo?.fontSize || "14px",
											fontWeight: authorPositionTypo?.fontWeight || 400,
											lineHeight: authorPositionTypo?.lineHeight || "1.5",
											letterSpacing: authorPositionTypo?.letterSpacing || "0px",
											textTransform: authorPositionTypo?.textTransform || "none",
										}}
									>
										<RichText.Content value={ authorPosition } />
									</span>
								) }
								{ isPosition && isCompany && authorPosition && authorCompany && <span>, </span> }
								{ isCompany && authorCompany && (
									<span 
										className="ttbp-testimonial__author-company" 
										{ ...( enableSchema ? { itemProp: 'worksFor', itemScope: true, itemType: 'https://schema.org/Organization' } : {} ) }
										style={{
											color: authorCompanyColor,
											fontSize: authorCompanyTypo?.fontSize || "14px",
											fontWeight: authorCompanyTypo?.fontWeight || 400,
											lineHeight: authorCompanyTypo?.lineHeight || "1.5",
											letterSpacing: authorCompanyTypo?.letterSpacing || "0px",
											textTransform: authorCompanyTypo?.textTransform || "none",
										}}
									>
										{ enableSchema ? (
											<span itemProp="name">
												<RichText.Content value={ authorCompany } />
											</span>
										) : (
											<RichText.Content value={ authorCompany } />
										) }
									</span>
								) }
							</div>
						) }
						{ isSeparator && (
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
						) }
					</div>
				</div>
			</div>
		);
	}

	// Default fallback
	return null;
}
