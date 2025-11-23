/**
 * Team Member Block Save Component
 * 
 * SECURITY NOTES:
 * - RichText.Content automatically escapes HTML content (XSS protection)
 * - React/JSX automatically escapes attribute values (href, src, etc.)
 * - WordPress sanitizes block attributes on save via block.json schema
 * - All URLs are validated and sanitized in PHP (security.php)
 * - Never use dangerouslySetInnerHTML - always use RichText.Content
 * 
 * @see includes/security.php for server-side sanitization functions
 */
import { useBlockProps, RichText } from '@wordpress/block-editor';
import classnames from 'classnames';

export default function save( { attributes } ) {
	const {
		memberName,
		memberPosition,
		memberBio,
		memberImage,
		memberEmail,
		memberPhone,
		socialFacebook,
		socialTwitter,
		socialLinkedin,
		socialInstagram,
		styleVariation,
		imageShape,
		backgroundColor,
		textColor,
		alignment,
	} = attributes;

	const blockProps = useBlockProps.save( {
		className: classnames(
			'ttbp-team-member',
			`ttbp-team-member--${ styleVariation }`,
			`ttbp-team-member--image-${ imageShape }`,
			`ttbp-team-member--align-${ alignment }`
		),
		style: {
			backgroundColor: backgroundColor,
			color: textColor,
			textAlign: alignment,
		},
		itemScope: true,
		itemType: 'https://schema.org/Person',
	} );

	const hasSocialLinks = socialFacebook || socialTwitter || socialLinkedin || socialInstagram;
	const hasContact = memberEmail || memberPhone;

	// Style 1: Image on top, content below (Instagram profile style)
	if ( styleVariation === 'style-1' ) {
		return (
			<div { ...blockProps }>
				{ memberImage && (
					<figure className="ttbp-team-member__image">
						<img
							src={ memberImage }
							alt={ memberName || '' }
							itemProp="image"
						/>
					</figure>
				) }
				<div className="ttbp-team-member__content">
					{ memberName && (
						<RichText.Content
							tagName="h3"
							className="ttbp-team-member__name"
							value={ memberName }
							itemProp="name"
						/>
					) }
					{ memberPosition && (
						<RichText.Content
							tagName="p"
							className="ttbp-team-member__position"
							value={ memberPosition }
							itemProp="jobTitle"
						/>
					) }
					{ memberBio && (
						<RichText.Content
							tagName="p"
							className="ttbp-team-member__bio"
							value={ memberBio }
							itemProp="description"
						/>
					) }
					{ hasContact && (
						<div className="ttbp-team-member__contact">
							{ memberEmail && (
								<p>
									<a href={ `mailto:${ memberEmail }` } itemProp="email" aria-label={ `Email: ${ memberEmail }` }>
										{ memberEmail }
									</a>
								</p>
							) }
							{ memberPhone && (
								<p>
									<a href={ `tel:${ memberPhone }` } itemProp="telephone" aria-label={ `Phone: ${ memberPhone }` }>
										{ memberPhone }
									</a>
								</p>
							) }
						</div>
					) }
					{ hasSocialLinks && (
						<nav className="ttbp-team-member__social" aria-label={ 'Social media links' } role="list">
							{ socialFacebook && (
								<a
									href={ socialFacebook }
									target="_blank"
									rel="noopener noreferrer"
									className="ttbp-team-member__social-link ttbp-team-member__social-link--facebook"
									aria-label={ 'Facebook profile' }
									role="listitem"
								>
									Facebook
								</a>
							) }
							{ socialTwitter && (
								<a
									href={ socialTwitter }
									target="_blank"
									rel="noopener noreferrer"
									className="ttbp-team-member__social-link ttbp-team-member__social-link--twitter"
									aria-label={ 'Twitter profile' }
									role="listitem"
								>
									Twitter
								</a>
							) }
							{ socialLinkedin && (
								<a
									href={ socialLinkedin }
									target="_blank"
									rel="noopener noreferrer"
									className="ttbp-team-member__social-link ttbp-team-member__social-link--linkedin"
									aria-label={ 'LinkedIn profile' }
									role="listitem"
								>
									LinkedIn
								</a>
							) }
							{ socialInstagram && (
								<a
									href={ socialInstagram }
									target="_blank"
									rel="noopener noreferrer"
									className="ttbp-team-member__social-link ttbp-team-member__social-link--instagram"
									aria-label={ 'Instagram profile' }
									role="listitem"
								>
									Instagram
								</a>
							) }
						</nav>
					) }
				</div>
			</div>
		);
	}

	// Style 2: Image on left, content on right (horizontal card)
	if ( styleVariation === 'style-2' ) {
		return (
			<div { ...blockProps }>
				<div className="ttbp-team-member__wrapper">
					{ memberImage && (
						<figure className="ttbp-team-member__image">
							<img
								src={ memberImage }
								alt={ memberName || '' }
								itemProp="image"
							/>
						</figure>
					) }
					<div className="ttbp-team-member__content">
						{ memberName && (
							<RichText.Content
								tagName="h3"
								className="ttbp-team-member__name"
								value={ memberName }
								itemProp="name"
							/>
						) }
						{ memberPosition && (
							<RichText.Content
								tagName="p"
								className="ttbp-team-member__position"
								value={ memberPosition }
								itemProp="jobTitle"
							/>
						) }
						{ memberBio && (
							<RichText.Content
								tagName="p"
								className="ttbp-team-member__bio"
								value={ memberBio }
								itemProp="description"
							/>
						) }
						{ hasContact && (
							<div className="ttbp-team-member__contact">
								{ memberEmail && (
									<p>
										<a href={ `mailto:${ memberEmail }` } itemProp="email" aria-label={ `Email: ${ memberEmail }` }>
											{ memberEmail }
										</a>
									</p>
								) }
								{ memberPhone && (
									<p>
										<a href={ `tel:${ memberPhone }` } itemProp="telephone" aria-label={ `Phone: ${ memberPhone }` }>
											{ memberPhone }
										</a>
									</p>
								) }
							</div>
						) }
						{ hasSocialLinks && (
							<nav className="ttbp-team-member__social" aria-label={ 'Social media links' } role="list">
								{ socialFacebook && (
									<a
										href={ socialFacebook }
										target="_blank"
										rel="noopener noreferrer"
										className="ttbp-team-member__social-link ttbp-team-member__social-link--facebook"
										aria-label={ 'Facebook profile' }
										role="listitem"
									>
										Facebook
									</a>
								) }
								{ socialTwitter && (
									<a
										href={ socialTwitter }
										target="_blank"
										rel="noopener noreferrer"
										className="ttbp-team-member__social-link ttbp-team-member__social-link--twitter"
										aria-label={ 'Twitter profile' }
										role="listitem"
									>
										Twitter
									</a>
								) }
								{ socialLinkedin && (
									<a
										href={ socialLinkedin }
										target="_blank"
										rel="noopener noreferrer"
										className="ttbp-team-member__social-link ttbp-team-member__social-link--linkedin"
										aria-label={ 'LinkedIn profile' }
										role="listitem"
									>
										LinkedIn
									</a>
								) }
								{ socialInstagram && (
									<a
										href={ socialInstagram }
										target="_blank"
										rel="noopener noreferrer"
										className="ttbp-team-member__social-link ttbp-team-member__social-link--instagram"
										aria-label={ 'Instagram profile' }
										role="listitem"
									>
										Instagram
									</a>
								) }
							</nav>
						) }
					</div>
				</div>
			</div>
		);
	}

	// Style 3: Card with shadow and hover effect
	if ( styleVariation === 'style-3' ) {
		return (
			<div { ...blockProps }>
				{ memberImage && (
					<figure className="ttbp-team-member__image">
						<img
							src={ memberImage }
							alt={ memberName || '' }
							itemProp="image"
						/>
					</figure>
				) }
				<div className="ttbp-team-member__content">
					{ memberName && (
						<RichText.Content
							tagName="h3"
							className="ttbp-team-member__name"
							value={ memberName }
							itemProp="name"
						/>
					) }
					{ memberPosition && (
						<RichText.Content
							tagName="p"
							className="ttbp-team-member__position"
							value={ memberPosition }
							itemProp="jobTitle"
						/>
					) }
					{ memberBio && (
						<RichText.Content
							tagName="p"
							className="ttbp-team-member__bio"
							value={ memberBio }
							itemProp="description"
						/>
					) }
					{ hasContact && (
						<div className="ttbp-team-member__contact">
							{ memberEmail && (
								<p>
									<a href={ `mailto:${ memberEmail }` } itemProp="email" aria-label={ `Email: ${ memberEmail }` }>
										{ memberEmail }
									</a>
								</p>
							) }
							{ memberPhone && (
								<p>
									<a href={ `tel:${ memberPhone }` } itemProp="telephone" aria-label={ `Phone: ${ memberPhone }` }>
										{ memberPhone }
									</a>
								</p>
							) }
						</div>
					) }
					{ hasSocialLinks && (
						<nav className="ttbp-team-member__social" aria-label={ 'Social media links' } role="list">
							{ socialFacebook && (
								<a
									href={ socialFacebook }
									target="_blank"
									rel="noopener noreferrer"
									className="ttbp-team-member__social-link ttbp-team-member__social-link--facebook"
									aria-label={ 'Facebook profile' }
									role="listitem"
								>
									Facebook
								</a>
							) }
							{ socialTwitter && (
								<a
									href={ socialTwitter }
									target="_blank"
									rel="noopener noreferrer"
									className="ttbp-team-member__social-link ttbp-team-member__social-link--twitter"
									aria-label={ 'Twitter profile' }
									role="listitem"
								>
									Twitter
								</a>
							) }
							{ socialLinkedin && (
								<a
									href={ socialLinkedin }
									target="_blank"
									rel="noopener noreferrer"
									className="ttbp-team-member__social-link ttbp-team-member__social-link--linkedin"
									aria-label={ 'LinkedIn profile' }
									role="listitem"
								>
									LinkedIn
								</a>
							) }
							{ socialInstagram && (
								<a
									href={ socialInstagram }
									target="_blank"
									rel="noopener noreferrer"
									className="ttbp-team-member__social-link ttbp-team-member__social-link--instagram"
									aria-label={ 'Instagram profile' }
									role="listitem"
								>
									Instagram
								</a>
							) }
						</nav>
					) }
				</div>
			</div>
		);
	}

	// Style 4: Minimal design (no borders/shadows)
	if ( styleVariation === 'style-4' ) {
		return (
			<div { ...blockProps }>
				{ memberImage && (
					<figure className="ttbp-team-member__image">
						<img
							src={ memberImage }
							alt={ memberName || '' }
							itemProp="image"
						/>
					</figure>
				) }
				<div className="ttbp-team-member__content">
					{ memberName && (
						<RichText.Content
							tagName="h3"
							className="ttbp-team-member__name"
							value={ memberName }
							itemProp="name"
						/>
					) }
					{ memberPosition && (
						<RichText.Content
							tagName="p"
							className="ttbp-team-member__position"
							value={ memberPosition }
							itemProp="jobTitle"
						/>
					) }
					{ memberBio && (
						<RichText.Content
							tagName="p"
							className="ttbp-team-member__bio"
							value={ memberBio }
							itemProp="description"
						/>
					) }
					{ hasContact && (
						<div className="ttbp-team-member__contact">
							{ memberEmail && (
								<p>
									<a href={ `mailto:${ memberEmail }` } itemProp="email" aria-label={ `Email: ${ memberEmail }` }>
										{ memberEmail }
									</a>
								</p>
							) }
							{ memberPhone && (
								<p>
									<a href={ `tel:${ memberPhone }` } itemProp="telephone" aria-label={ `Phone: ${ memberPhone }` }>
										{ memberPhone }
									</a>
								</p>
							) }
						</div>
					) }
					{ hasSocialLinks && (
						<nav className="ttbp-team-member__social" aria-label={ 'Social media links' } role="list">
							{ socialFacebook && (
								<a
									href={ socialFacebook }
									target="_blank"
									rel="noopener noreferrer"
									className="ttbp-team-member__social-link ttbp-team-member__social-link--facebook"
									aria-label={ 'Facebook profile' }
									role="listitem"
								>
									Facebook
								</a>
							) }
							{ socialTwitter && (
								<a
									href={ socialTwitter }
									target="_blank"
									rel="noopener noreferrer"
									className="ttbp-team-member__social-link ttbp-team-member__social-link--twitter"
									aria-label={ 'Twitter profile' }
									role="listitem"
								>
									Twitter
								</a>
							) }
							{ socialLinkedin && (
								<a
									href={ socialLinkedin }
									target="_blank"
									rel="noopener noreferrer"
									className="ttbp-team-member__social-link ttbp-team-member__social-link--linkedin"
									aria-label={ 'LinkedIn profile' }
									role="listitem"
								>
									LinkedIn
								</a>
							) }
							{ socialInstagram && (
								<a
									href={ socialInstagram }
									target="_blank"
									rel="noopener noreferrer"
									className="ttbp-team-member__social-link ttbp-team-member__social-link--instagram"
									aria-label={ 'Instagram profile' }
									role="listitem"
								>
									Instagram
								</a>
							) }
						</nav>
					) }
				</div>
			</div>
		);
	}

	// Style 5: Overlay style (name/position over image on hover)
	if ( styleVariation === 'style-5' ) {
		return (
			<div { ...blockProps }>
				{ memberImage && (
					<figure className="ttbp-team-member__image">
						<img
							src={ memberImage }
							alt={ memberName || '' }
							itemProp="image"
						/>
						<figcaption className="ttbp-team-member__overlay">
							{ memberName && (
								<RichText.Content
									tagName="h3"
									className="ttbp-team-member__name"
									value={ memberName }
									itemProp="name"
								/>
							) }
							{ memberPosition && (
								<RichText.Content
									tagName="p"
									className="ttbp-team-member__position"
									value={ memberPosition }
									itemProp="jobTitle"
								/>
							) }
							{ hasSocialLinks && (
								<nav className="ttbp-team-member__social" aria-label={ 'Social media links' } role="list">
									{ socialFacebook && (
										<a
											href={ socialFacebook }
											target="_blank"
											rel="noopener noreferrer"
											className="ttbp-team-member__social-link ttbp-team-member__social-link--facebook"
											aria-label={ 'Facebook profile' }
											role="listitem"
										>
											Facebook
										</a>
									) }
									{ socialTwitter && (
										<a
											href={ socialTwitter }
											target="_blank"
											rel="noopener noreferrer"
											className="ttbp-team-member__social-link ttbp-team-member__social-link--twitter"
											aria-label={ 'Twitter profile' }
											role="listitem"
										>
											Twitter
										</a>
									) }
									{ socialLinkedin && (
										<a
											href={ socialLinkedin }
											target="_blank"
											rel="noopener noreferrer"
											className="ttbp-team-member__social-link ttbp-team-member__social-link--linkedin"
											aria-label={ 'LinkedIn profile' }
											role="listitem"
										>
											LinkedIn
										</a>
									) }
									{ socialInstagram && (
										<a
											href={ socialInstagram }
											target="_blank"
											rel="noopener noreferrer"
											className="ttbp-team-member__social-link ttbp-team-member__social-link--instagram"
											aria-label={ 'Instagram profile' }
											role="listitem"
										>
											Instagram
										</a>
									) }
								</nav>
							) }
						</figcaption>
					</figure>
				) }
				<div className="ttbp-team-member__content">
					{ memberName && (
						<RichText.Content
							tagName="h3"
							className="ttbp-team-member__name"
							value={ memberName }
							itemProp="name"
						/>
					) }
					{ memberPosition && (
						<RichText.Content
							tagName="p"
							className="ttbp-team-member__position"
							value={ memberPosition }
							itemProp="jobTitle"
						/>
					) }
					{ memberBio && (
						<RichText.Content
							tagName="p"
							className="ttbp-team-member__bio"
							value={ memberBio }
							itemProp="description"
						/>
					) }
					{ hasContact && (
						<div className="ttbp-team-member__contact">
							{ memberEmail && (
								<p>
									<a href={ `mailto:${ memberEmail }` } itemProp="email" aria-label={ `Email: ${ memberEmail }` }>
										{ memberEmail }
									</a>
								</p>
							) }
							{ memberPhone && (
								<p>
									<a href={ `tel:${ memberPhone }` } itemProp="telephone" aria-label={ `Phone: ${ memberPhone }` }>
										{ memberPhone }
									</a>
								</p>
							) }
						</div>
					) }
				</div>
			</div>
		);
	}

	// Default fallback (style-1)
	return null;
}
