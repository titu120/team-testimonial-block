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
const StarIcon = ( { filled = false } ) => {
	const color = filled ? '#ffc107' : '#ddd';
	
	return (
		<svg
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill={ filled ? color : 'none' }
			stroke={ color }
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
		</svg>
	);
};

const StarRating = ( { rating = 5 } ) => {
	const normalizedRating = Math.max( 1, Math.min( 5, Math.round( rating ) ) );
	const stars = [];

	for ( let i = 1; i <= 5; i++ ) {
		stars.push(
			<span
				key={ i }
				className={ `ttbp-testimonial__star ${ i <= normalizedRating ? 'filled' : '' }` }
			>
				<StarIcon filled={ i <= normalizedRating } />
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
		authorImage,
		testimonialText,
		rating,
		showRating,
		styleVariation,
		imageShape,
		showQuoteIcon,
		backgroundColor,
		textColor,
		enableSchema,
	} = attributes;

	const normalizedRating = Math.max( 1, Math.min( 5, Math.round( rating ) ) );

	const blockProps = useBlockProps.save( {
		className: classnames(
			'ttbp-testimonial',
			`ttbp-testimonial--${ styleVariation }`,
			`ttbp-testimonial--image-${ imageShape }`
		),
		style: {
			backgroundColor: backgroundColor,
			color: textColor,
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
						<div className="ttbp-testimonial__quote-icon">
							<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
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
							<StarRating rating={ normalizedRating } />
						</div>
					) }
				</div>
				<div className="ttbp-testimonial__author" { ...authorProps }>
					{ authorImage && (
						<figure className="ttbp-testimonial__author-image">
							<img
								src={ authorImage }
								alt={ authorName || '' }
								{ ...( enableSchema ? { itemProp: 'image' } : {} ) }
							/>
						</figure>
					) }
					<div className="ttbp-testimonial__author-info">
						{ authorName && (
							<div className="ttbp-testimonial__author-name" { ...( enableSchema ? { itemProp: 'name' } : {} ) }>
								<RichText.Content value={ authorName } />
							</div>
						) }
						{ ( authorPosition || authorCompany ) && (
							<div className="ttbp-testimonial__author-meta">
								{ authorPosition && (
									<span className="ttbp-testimonial__author-position" { ...( enableSchema ? { itemProp: 'jobTitle' } : {} ) }>
										<RichText.Content value={ authorPosition } />
									</span>
								) }
								{ authorPosition && authorCompany && <span>, </span> }
								{ authorCompany && (
									<span className="ttbp-testimonial__author-company" { ...( enableSchema ? { itemProp: 'worksFor', itemScope: true, itemType: 'https://schema.org/Organization' } : {} ) }>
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
							<StarRating rating={ normalizedRating } />
						</div>
					) }
				</div>
				<div className="ttbp-testimonial__author" { ...authorProps }>
					{ authorImage && (
						<figure className="ttbp-testimonial__author-image">
							<img
								src={ authorImage }
								alt={ authorName || '' }
								{ ...( enableSchema ? { itemProp: 'image' } : {} ) }
							/>
						</figure>
					) }
					<div className="ttbp-testimonial__author-info">
						{ authorName && (
							<div className="ttbp-testimonial__author-name" { ...( enableSchema ? { itemProp: 'name' } : {} ) }>
								<RichText.Content value={ authorName } />
							</div>
						) }
						{ ( authorPosition || authorCompany ) && (
							<div className="ttbp-testimonial__author-meta">
								{ authorPosition && (
									<span className="ttbp-testimonial__author-position" { ...( enableSchema ? { itemProp: 'jobTitle' } : {} ) }>
										<RichText.Content value={ authorPosition } />
									</span>
								) }
								{ authorPosition && authorCompany && <span>, </span> }
								{ authorCompany && (
									<span className="ttbp-testimonial__author-company" { ...( enableSchema ? { itemProp: 'worksFor', itemScope: true, itemType: 'https://schema.org/Organization' } : {} ) }>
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
							<StarRating rating={ normalizedRating } />
						</div>
					) }
				</div>
				<div className="ttbp-testimonial__author" { ...authorProps }>
					{ authorImage && (
						<figure className="ttbp-testimonial__author-image">
							<img
								src={ authorImage }
								alt={ authorName || '' }
								{ ...( enableSchema ? { itemProp: 'image' } : {} ) }
							/>
						</figure>
					) }
					<div className="ttbp-testimonial__author-info">
						{ authorName && (
							<div className="ttbp-testimonial__author-name" { ...( enableSchema ? { itemProp: 'name' } : {} ) }>
								<RichText.Content value={ authorName } />
							</div>
						) }
						{ ( authorPosition || authorCompany ) && (
							<div className="ttbp-testimonial__author-meta">
								{ authorPosition && (
									<span className="ttbp-testimonial__author-position" { ...( enableSchema ? { itemProp: 'jobTitle' } : {} ) }>
										<RichText.Content value={ authorPosition } />
									</span>
								) }
								{ authorPosition && authorCompany && <span>, </span> }
								{ authorCompany && (
									<span className="ttbp-testimonial__author-company" { ...( enableSchema ? { itemProp: 'worksFor', itemScope: true, itemType: 'https://schema.org/Organization' } : {} ) }>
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
					{ authorImage && (
						<figure className="ttbp-testimonial__author-image">
							<img
								src={ authorImage }
								alt={ authorName || '' }
								{ ...( enableSchema ? { itemProp: 'image' } : {} ) }
							/>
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
								<StarRating rating={ normalizedRating } />
							</div>
						) }
						<div className="ttbp-testimonial__author" { ...authorProps }>
							{ authorName && (
								<div className="ttbp-testimonial__author-name" { ...( enableSchema ? { itemProp: 'name' } : {} ) }>
									<RichText.Content value={ authorName } />
								</div>
							) }
							{ ( authorPosition || authorCompany ) && (
								<div className="ttbp-testimonial__author-meta">
									{ authorPosition && (
										<span className="ttbp-testimonial__author-position" { ...( enableSchema ? { itemProp: 'jobTitle' } : {} ) }>
											<RichText.Content value={ authorPosition } />
										</span>
									) }
									{ authorPosition && authorCompany && <span>, </span> }
									{ authorCompany && (
										<span className="ttbp-testimonial__author-company" { ...( enableSchema ? { itemProp: 'worksFor', itemScope: true, itemType: 'https://schema.org/Organization' } : {} ) }>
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
							<StarRating rating={ normalizedRating } />
						</div>
					) }
				</div>
				<div className="ttbp-testimonial__author" { ...authorProps }>
					{ authorImage && (
						<figure className="ttbp-testimonial__author-image">
							<img
								src={ authorImage }
								alt={ authorName || '' }
								{ ...( enableSchema ? { itemProp: 'image' } : {} ) }
							/>
						</figure>
					) }
					<div className="ttbp-testimonial__author-info">
						{ authorName && (
							<div className="ttbp-testimonial__author-name" { ...( enableSchema ? { itemProp: 'name' } : {} ) }>
								<RichText.Content value={ authorName } />
							</div>
						) }
						{ ( authorPosition || authorCompany ) && (
							<div className="ttbp-testimonial__author-meta">
								{ authorPosition && (
									<span className="ttbp-testimonial__author-position" { ...( enableSchema ? { itemProp: 'jobTitle' } : {} ) }>
										<RichText.Content value={ authorPosition } />
									</span>
								) }
								{ authorPosition && authorCompany && <span>, </span> }
								{ authorCompany && (
									<span className="ttbp-testimonial__author-company" { ...( enableSchema ? { itemProp: 'worksFor', itemScope: true, itemType: 'https://schema.org/Organization' } : {} ) }>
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
					</div>
				</div>
			</div>
		);
	}

	// Default fallback
	return null;
}
