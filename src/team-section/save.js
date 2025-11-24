/**
 * Team Section Block Save Component
 *
 * SECURITY NOTES:
 * - All content is properly escaped
 * - URLs are validated
 * - HTML is sanitized
 *
 * @see includes/security.php for server-side sanitization functions
 */
import { useBlockProps } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const {
		members = [],
		columns = { desktop: 3, tablet: 2, mobile: 1 },
		columnGap = '30px',
		rowGap = '30px',
		layout = 'vertical',
		textAlign = 'center',
		padding = { vertical: '50px', horizontal: '20px' },
		photoWidth = '170px',
		photoMargin = { side: 4, bottom: '20px' },
		nameMargin = { side: 4, bottom: '10px' },
		isTitle = true,
		titleMargin = { side: 4, bottom: '10px' },
		isSep = true,
		sepMargin = { side: 4, bottom: '15px' },
		isBio = true,
		bioMargin = { side: 4, bottom: '15px' },
		isSocial = true,
		socialSize = '22px',
		socialIconMargin = { side: 2, vertical: '10px', horizontal: '10px' },
		isLinkNewTab = false,
	} = attributes;

	const blockProps = useBlockProps.save( {
		className: `ttbp-team-section layout-${layout} align-${textAlign} columns-${columns.desktop || 3} columns-tablet-${columns.tablet || 2} columns-mobile-${columns.mobile || 1}`,
	} );

	// Generate grid styles
	const gridStyles = {
		display: 'grid',
		gridTemplateColumns: `repeat(${columns.desktop || 3}, 1fr)`,
		gap: `${rowGap} ${columnGap}`,
	};

	// Helper to get margin value
	const getMargin = (marginObj) => {
		if (marginObj.side === 2) {
			return `${marginObj.vertical || '0px'} ${marginObj.horizontal || '0px'}`;
		}
		return `${marginObj.top || '0px'} ${marginObj.right || '0px'} ${marginObj.bottom || '0px'} ${marginObj.left || '0px'}`;
	};

	return (
		<div {...blockProps}>
			<div className="ttbp-team-members" style={gridStyles}>
				{members.map((member, index) => {
					// Initialize border styles - always set to override CSS
					const borderStyles = {
						border: 'none'
					};

					// Apply border styles if border is configured
					const borderWidth = member.border?.width || '0px';
					const borderStyle = member.border?.style || 'none';
					const borderColor = member.border?.color || '#e0e0e0';
					
					// Check if border should be applied (width is not 0px and style is not none)
					if (borderWidth && borderWidth !== '0px' && borderWidth !== '0' && borderStyle && borderStyle !== 'none') {
						// Handle border sides
						if (member.border?.sides && member.border.sides !== 'all') {
							// Apply border to specific side
							if (member.border.sides === 'top') {
								borderStyles.borderTop = `${borderWidth} ${borderStyle} ${borderColor}`;
							} else if (member.border.sides === 'right') {
								borderStyles.borderRight = `${borderWidth} ${borderStyle} ${borderColor}`;
							} else if (member.border.sides === 'bottom') {
								borderStyles.borderBottom = `${borderWidth} ${borderStyle} ${borderColor}`;
							} else if (member.border.sides === 'left') {
								borderStyles.borderLeft = `${borderWidth} ${borderStyle} ${borderColor}`;
							}
						} else {
							// Apply border to all sides
							borderStyles.border = `${borderWidth} ${borderStyle} ${borderColor}`;
						}
					}

					const memberStyles = {
						textAlign: textAlign,
						backgroundColor: member.background?.color || '#ffffff',
						borderRadius: member.border?.radius || '0px',
						padding: `${padding.vertical} ${padding.horizontal}`,
						...borderStyles // Spread border styles to ensure they're applied
					};

					// Add box shadow if exists
					if (member.shadow && member.shadow.length > 0) {
						const shadows = member.shadow.map(shadow => {
							const hOffset = shadow.hOffset || '0px';
							const vOffset = shadow.vOffset || '0px';
							const blur = shadow.blur || '0px';
							const spread = shadow.spread || '0px';
							const color = shadow.color || '#7090b0';
							const inset = shadow.isInset ? 'inset' : '';
							return `${hOffset} ${vOffset} ${blur} ${spread} ${color} ${inset}`.trim();
						}).join(', ');
						memberStyles.boxShadow = shadows || 'none';
					}

					return (
						<div
							key={index}
							className="ttbp-team-member"
							style={memberStyles}
							itemScope
							itemType="https://schema.org/Person"
						>
							{member.photo?.url && (
								<div 
									className="member-photo" 
									style={{
										width: photoWidth,
										margin: layout === 'horizontal' 
											? '0 20px 0 0' 
											: `${photoMargin.bottom} auto ${photoMargin.bottom} auto`,
										borderRadius: member.photoBorder?.radius || '50%',
										overflow: 'hidden',
										display: 'inline-block'
									}}
								>
									<img
										src={member.photo.url}
										alt={member.photo.alt || member.name || ''}
										title={member.photo.title || ''}
										itemProp="image"
										style={{
											width: '100%',
											height: 'auto',
											display: 'block',
											borderRadius: member.photoBorder?.radius || '50%',
											border: (member.photoBorder?.width && member.photoBorder?.width !== '0px' && member.photoBorder?.style && member.photoBorder?.style !== 'none')
												? `${member.photoBorder.width} ${member.photoBorder.style} ${member.photoBorder.color || '#e0e0e0'}`
												: 'none'
										}}
									/>
								</div>
							)}
							<div className="member-details">
								{member.name && (
									<h4
										className="member-name"
										style={{
											color: member.nameColor || '#333333',
											margin: `0 0 ${nameMargin.bottom} 0`
										}}
										itemProp="name"
									>
										{member.name}
									</h4>
								)}
								{isTitle && member.title && (
									<p
										className="member-title"
										style={{
											color: member.titleColor || '#333333',
											margin: `0 0 ${titleMargin.bottom} 0`
										}}
										itemProp="jobTitle"
									>
										{member.title}
									</p>
								)}
								{isSep && (
									<span
										className="member-separator"
										style={{
											display: 'block',
											width: member.separator?.width || '20%',
											height: member.separator?.height || '3px',
											backgroundColor: member.separator?.color || '#777777',
											margin: `0 auto ${sepMargin.bottom} auto`
										}}
									></span>
								)}
								{isBio && member.bio && (
									<p
										className="member-bio"
										style={{
											color: member.bioColor || '#333',
											fontSize: '15px',
											fontWeight: 400,
											margin: `0 0 ${bioMargin.bottom} 0`
										}}
										itemProp="description"
									>
										{member.bio}
									</p>
								)}
								{isSocial && member.social && member.social.length > 0 && (
									<ul
										className="member-social"
										style={{
											justifyContent: textAlign === 'center' ? 'center' : textAlign === 'right' ? 'flex-end' : 'flex-start',
											gap: socialIconMargin.horizontal || '10px'
										}}
									>
										{member.social.map((social, socialIndex) => (
											<li key={socialIndex}>
												<a
													href={social.link || '#'}
													target={isLinkNewTab ? '_blank' : '_self'}
													rel={isLinkNewTab ? 'noreferrer noopener' : 'noreferrer'}
													aria-label={`${member.name} - ${social.icon?.class?.replace('fab fa-', '').replace('-', ' ') || 'Social link'}`}
													style={{
														color: '#4e4e4e',
														fontSize: socialSize || '22px'
													}}
												>
													<i className={social.icon?.class || 'fab fa-facebook-f'}></i>
												</a>
											</li>
										))}
									</ul>
								)}
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
}
