import { __ } from '@wordpress/i18n';
import { useBlockProps, InspectorControls, MediaUpload, MediaUploadCheck, AlignmentToolbar, BlockControls, ColorPalette } from '@wordpress/block-editor';
import { PanelBody, TextControl, TextareaControl, SelectControl, Button, RangeControl } from '@wordpress/components';
import { useState } from '@wordpress/element';
import classnames from 'classnames';

export default function Edit( { attributes, setAttributes } ) {
	const {
		memberName,
		memberPosition,
		memberBio,
		memberImage,
		memberImageId,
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

	// Error states
	const [ errors, setErrors ] = useState( {} );
	const [ imageError, setImageError ] = useState( null );

	// Validation functions
	const validateEmail = ( email ) => {
		if ( ! email ) return true; // Empty is valid (optional field)
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return emailRegex.test( email );
	};

	const validateURL = ( url ) => {
		if ( ! url ) return true; // Empty is valid (optional field)
		try {
			new URL( url );
			return true;
		} catch {
			return false;
		}
	};

	const handleNameChange = ( value ) => {
		setAttributes( { memberName: value } );
		if ( ! value.trim() ) {
			setErrors( { ...errors, name: __( 'Name is required', 'team-testimonial-blocks-pro' ) } );
		} else {
			const newErrors = { ...errors };
			delete newErrors.name;
			setErrors( newErrors );
		}
	};

	const handlePositionChange = ( value ) => {
		setAttributes( { memberPosition: value } );
		if ( ! value.trim() ) {
			setErrors( { ...errors, position: __( 'Position/Title is required', 'team-testimonial-blocks-pro' ) } );
		} else {
			const newErrors = { ...errors };
			delete newErrors.position;
			setErrors( newErrors );
		}
	};

	const handleBioChange = ( value ) => {
		if ( value.length <= 200 ) {
			setAttributes( { memberBio: value } );
			const newErrors = { ...errors };
			delete newErrors.bio;
			setErrors( newErrors );
		} else {
			setErrors( { ...errors, bio: __( 'Bio cannot exceed 200 characters', 'team-testimonial-blocks-pro' ) } );
		}
	};

	const handleEmailChange = ( value ) => {
		setAttributes( { memberEmail: value } );
		if ( value && ! validateEmail( value ) ) {
			setErrors( { ...errors, email: __( 'Please enter a valid email address', 'team-testimonial-blocks-pro' ) } );
		} else {
			const newErrors = { ...errors };
			delete newErrors.email;
			setErrors( newErrors );
		}
	};

	const handleSocialLinkChange = ( platform, value ) => {
		const attributeName = `social${ platform.charAt( 0 ).toUpperCase() }${ platform.slice( 1 ) }`;
		setAttributes( { [ attributeName ]: value } );
		
		if ( value && ! validateURL( value ) ) {
			setErrors( { ...errors, [ `social${ platform }` ]: __( 'Please enter a valid URL', 'team-testimonial-blocks-pro' ) } );
		} else {
			const newErrors = { ...errors };
			delete newErrors[ `social${ platform }` ];
			setErrors( newErrors );
		}
	};

	const onSelectImage = ( media ) => {
		if ( media && media.url ) {
			setAttributes( {
				memberImage: media.url,
				memberImageId: media.id,
			} );
			setImageError( null );
		} else {
			setImageError( __( 'Failed to upload image. Please try again.', 'team-testimonial-blocks-pro' ) );
		}
	};

	const onRemoveImage = () => {
		setAttributes( {
			memberImage: '',
			memberImageId: 0,
		} );
		setImageError( null );
	};

	const resetColors = () => {
		setAttributes( {
			backgroundColor: '#ffffff',
			textColor: '#333333',
		} );
	};

	const blockProps = useBlockProps( {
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
	} );

	const styleOptions = [
		{ label: __( 'Style 1: Image Top', 'team-testimonial-blocks-pro' ), value: 'style-1' },
		{ label: __( 'Style 2: Horizontal Card', 'team-testimonial-blocks-pro' ), value: 'style-2' },
		{ label: __( 'Style 3: Card with Shadow', 'team-testimonial-blocks-pro' ), value: 'style-3' },
		{ label: __( 'Style 4: Minimal Design', 'team-testimonial-blocks-pro' ), value: 'style-4' },
		{ label: __( 'Style 5: Overlay Style', 'team-testimonial-blocks-pro' ), value: 'style-5' },
	];

	const imageShapeOptions = [
		{ label: __( 'Circle', 'team-testimonial-blocks-pro' ), value: 'circle' },
		{ label: __( 'Square', 'team-testimonial-blocks-pro' ), value: 'square' },
	];

	const alignmentOptions = [
		{ label: __( 'Left', 'team-testimonial-blocks-pro' ), value: 'left' },
		{ label: __( 'Center', 'team-testimonial-blocks-pro' ), value: 'center' },
		{ label: __( 'Right', 'team-testimonial-blocks-pro' ), value: 'right' },
	];

	const colorPaletteColors = [
		{ name: __( 'White', 'team-testimonial-blocks-pro' ), color: '#ffffff' },
		{ name: __( 'Light Gray', 'team-testimonial-blocks-pro' ), color: '#f5f5f5' },
		{ name: __( 'Dark Gray', 'team-testimonial-blocks-pro' ), color: '#333333' },
		{ name: __( 'Black', 'team-testimonial-blocks-pro' ), color: '#000000' },
		{ name: __( 'Blue', 'team-testimonial-blocks-pro' ), color: '#0073aa' },
	];

	const bioCharCount = memberBio ? memberBio.length : 0;
	const bioMaxChars = 200;

	return (
		<>
			<BlockControls>
				<AlignmentToolbar
					value={ alignment }
					onChange={ ( value ) => setAttributes( { alignment: value || 'center' } ) }
				/>
			</BlockControls>
			<InspectorControls>
				{/* Panel 1: Member Information */}
				<PanelBody title={ __( 'Member Information', 'team-testimonial-blocks-pro' ) } initialOpen={ true }>
					<TextControl
						label={ __( 'Member Name', 'team-testimonial-blocks-pro' ) }
						value={ memberName }
						onChange={ handleNameChange }
						help={ errors.name || __( 'Required field', 'team-testimonial-blocks-pro' ) }
						className={ errors.name ? 'components-text-control__input--error' : '' }
					/>
					{ errors.name && (
						<div style={ { color: '#d63638', fontSize: '12px', marginTop: '-8px', marginBottom: '8px' } }>
							{ errors.name }
						</div>
					) }
					<TextControl
						label={ __( 'Position/Title', 'team-testimonial-blocks-pro' ) }
						value={ memberPosition }
						onChange={ handlePositionChange }
						help={ errors.position || __( 'Required field', 'team-testimonial-blocks-pro' ) }
						className={ errors.position ? 'components-text-control__input--error' : '' }
					/>
					{ errors.position && (
						<div style={ { color: '#d63638', fontSize: '12px', marginTop: '-8px', marginBottom: '8px' } }>
							{ errors.position }
						</div>
					) }
					<TextareaControl
						label={ __( 'Bio', 'team-testimonial-blocks-pro' ) }
						value={ memberBio }
						onChange={ handleBioChange }
						rows={ 4 }
						help={ errors.bio || `${ bioCharCount } / ${ bioMaxChars } ${ __( 'characters', 'team-testimonial-blocks-pro' ) }` }
						className={ errors.bio ? 'components-textarea-control__input--error' : '' }
					/>
					{ errors.bio && (
						<div style={ { color: '#d63638', fontSize: '12px', marginTop: '-8px', marginBottom: '8px' } }>
							{ errors.bio }
						</div>
					) }
					<TextControl
						label={ __( 'Email', 'team-testimonial-blocks-pro' ) }
						value={ memberEmail }
						onChange={ handleEmailChange }
						type="email"
						help={ errors.email || __( 'Optional - with email validation', 'team-testimonial-blocks-pro' ) }
						className={ errors.email ? 'components-text-control__input--error' : '' }
					/>
					{ errors.email && (
						<div style={ { color: '#d63638', fontSize: '12px', marginTop: '-8px', marginBottom: '8px' } }>
							{ errors.email }
						</div>
					) }
					<TextControl
						label={ __( 'Phone', 'team-testimonial-blocks-pro' ) }
						value={ memberPhone }
						onChange={ ( value ) => setAttributes( { memberPhone: value } ) }
						type="tel"
						help={ __( 'Optional', 'team-testimonial-blocks-pro' ) }
					/>
				</PanelBody>

				{/* Panel 2: Profile Image */}
				<PanelBody title={ __( 'Profile Image', 'team-testimonial-blocks-pro' ) }>
					<MediaUploadCheck>
						<MediaUpload
							onSelect={ onSelectImage }
							allowedTypes={ [ 'image' ] }
							value={ memberImageId }
							render={ ( { open } ) => (
								<div>
									{ memberImage ? (
										<>
											<img 
												src={ memberImage } 
												alt={ memberName || __( 'Team member', 'team-testimonial-blocks-pro' ) } 
												style={ { maxWidth: '100%', marginBottom: '10px', display: 'block' } } 
											/>
											<Button onClick={ open } isSecondary style={ { marginRight: '5px' } }>
												{ __( 'Replace Image', 'team-testimonial-blocks-pro' ) }
											</Button>
											<Button onClick={ onRemoveImage } isDestructive>
												{ __( 'Remove Image', 'team-testimonial-blocks-pro' ) }
											</Button>
										</>
									) : (
										<Button onClick={ open } isPrimary>
											{ __( 'Select Image', 'team-testimonial-blocks-pro' ) }
										</Button>
									) }
								</div>
							) }
						/>
					</MediaUploadCheck>
					{ imageError && (
						<div style={ { color: '#d63638', fontSize: '12px', marginTop: '10px' } }>
							{ imageError }
						</div>
					) }
					<p style={ { fontSize: '12px', color: '#757575', marginTop: '10px', marginBottom: '0' } }>
						{ __( 'Recommended size: 400x400px', 'team-testimonial-blocks-pro' ) }
					</p>
				</PanelBody>

				{/* Panel 3: Social Media Links */}
				<PanelBody title={ __( 'Social Media Links', 'team-testimonial-blocks-pro' ) }>
					<TextControl
						label={ __( 'Facebook URL', 'team-testimonial-blocks-pro' ) }
						value={ socialFacebook }
						onChange={ ( value ) => handleSocialLinkChange( 'facebook', value ) }
						type="url"
						placeholder="https://facebook.com/username"
						help={ errors.socialfacebook || __( 'Leave empty to hide icon', 'team-testimonial-blocks-pro' ) }
						className={ errors.socialfacebook ? 'components-text-control__input--error' : '' }
					/>
					{ errors.socialfacebook && (
						<div style={ { color: '#d63638', fontSize: '12px', marginTop: '-8px', marginBottom: '8px' } }>
							{ errors.socialfacebook }
						</div>
					) }
					<TextControl
						label={ __( 'Twitter URL', 'team-testimonial-blocks-pro' ) }
						value={ socialTwitter }
						onChange={ ( value ) => handleSocialLinkChange( 'twitter', value ) }
						type="url"
						placeholder="https://twitter.com/username"
						help={ errors.socialtwitter || __( 'Leave empty to hide icon', 'team-testimonial-blocks-pro' ) }
						className={ errors.socialtwitter ? 'components-text-control__input--error' : '' }
					/>
					{ errors.socialtwitter && (
						<div style={ { color: '#d63638', fontSize: '12px', marginTop: '-8px', marginBottom: '8px' } }>
							{ errors.socialtwitter }
						</div>
					) }
					<TextControl
						label={ __( 'LinkedIn URL', 'team-testimonial-blocks-pro' ) }
						value={ socialLinkedin }
						onChange={ ( value ) => handleSocialLinkChange( 'linkedin', value ) }
						type="url"
						placeholder="https://linkedin.com/in/username"
						help={ errors.sociallinkedin || __( 'Leave empty to hide icon', 'team-testimonial-blocks-pro' ) }
						className={ errors.sociallinkedin ? 'components-text-control__input--error' : '' }
					/>
					{ errors.sociallinkedin && (
						<div style={ { color: '#d63638', fontSize: '12px', marginTop: '-8px', marginBottom: '8px' } }>
							{ errors.sociallinkedin }
						</div>
					) }
					<TextControl
						label={ __( 'Instagram URL', 'team-testimonial-blocks-pro' ) }
						value={ socialInstagram }
						onChange={ ( value ) => handleSocialLinkChange( 'instagram', value ) }
						type="url"
						placeholder="https://instagram.com/username"
						help={ errors.socialinstagram || __( 'Leave empty to hide icon', 'team-testimonial-blocks-pro' ) }
						className={ errors.socialinstagram ? 'components-text-control__input--error' : '' }
					/>
					{ errors.socialinstagram && (
						<div style={ { color: '#d63638', fontSize: '12px', marginTop: '-8px', marginBottom: '8px' } }>
							{ errors.socialinstagram }
						</div>
					) }
					<p style={ { fontSize: '12px', color: '#757575', marginTop: '10px', marginBottom: '0' } }>
						{ __( 'Leave empty to hide icon', 'team-testimonial-blocks-pro' ) }
					</p>
				</PanelBody>

				{/* Panel 4: Style Settings */}
				<PanelBody title={ __( 'Style Settings', 'team-testimonial-blocks-pro' ) }>
					<SelectControl
						label={ __( 'Style Variation', 'team-testimonial-blocks-pro' ) }
						value={ styleVariation }
						options={ styleOptions }
						onChange={ ( value ) => setAttributes( { styleVariation: value } ) }
					/>
					<SelectControl
						label={ __( 'Image Shape', 'team-testimonial-blocks-pro' ) }
						value={ imageShape }
						options={ imageShapeOptions }
						onChange={ ( value ) => setAttributes( { imageShape: value } ) }
					/>
					<SelectControl
						label={ __( 'Text Alignment', 'team-testimonial-blocks-pro' ) }
						value={ alignment }
						options={ alignmentOptions }
						onChange={ ( value ) => setAttributes( { alignment: value || 'center' } ) }
					/>
				</PanelBody>

				{/* Panel 5: Colors */}
				<PanelBody title={ __( 'Colors', 'team-testimonial-blocks-pro' ) }>
					<div style={ { marginBottom: '20px' } }>
						<label style={ { display: 'block', marginBottom: '8px', fontWeight: 600 } }>
							{ __( 'Background Color', 'team-testimonial-blocks-pro' ) }
						</label>
						<ColorPalette
							colors={ colorPaletteColors }
							value={ backgroundColor }
							onChange={ ( value ) => setAttributes( { backgroundColor: value } ) }
						/>
						<TextControl
							label={ __( 'Custom Background Color', 'team-testimonial-blocks-pro' ) }
							value={ backgroundColor }
							onChange={ ( value ) => setAttributes( { backgroundColor: value } ) }
							placeholder="#ffffff"
							style={ { marginTop: '10px' } }
						/>
					</div>
					<div style={ { marginBottom: '20px' } }>
						<label style={ { display: 'block', marginBottom: '8px', fontWeight: 600 } }>
							{ __( 'Text Color', 'team-testimonial-blocks-pro' ) }
						</label>
						<ColorPalette
							colors={ colorPaletteColors }
							value={ textColor }
							onChange={ ( value ) => setAttributes( { textColor: value } ) }
						/>
						<TextControl
							label={ __( 'Custom Text Color', 'team-testimonial-blocks-pro' ) }
							value={ textColor }
							onChange={ ( value ) => setAttributes( { textColor: value } ) }
							placeholder="#333333"
							style={ { marginTop: '10px' } }
						/>
					</div>
					<Button onClick={ resetColors } isSecondary>
						{ __( 'Reset to Default Colors', 'team-testimonial-blocks-pro' ) }
					</Button>
				</PanelBody>
			</InspectorControls>

			{/* Editor Preview */}
			<div { ...blockProps }>
				{ memberImage ? (
					<figure className="ttbp-team-member__image">
						<img
							src={ memberImage }
							alt={ memberName || __( 'Team member', 'team-testimonial-blocks-pro' ) }
						/>
					</figure>
				) : (
					<figure className="ttbp-team-member__image" style={ { 
						backgroundColor: '#f0f0f0', 
						display: 'flex', 
						alignItems: 'center', 
						justifyContent: 'center',
						minHeight: '200px',
						border: '2px dashed #ccc'
					} }>
						<span style={ { color: '#999', fontSize: '14px' } }>
							{ __( 'No image selected', 'team-testimonial-blocks-pro' ) }
						</span>
					</figure>
				) }
				<div className="ttbp-team-member__content">
					<TextControl
						label={ __( 'Name', 'team-testimonial-blocks-pro' ) }
						value={ memberName }
						onChange={ handleNameChange }
						placeholder={ __( 'Team member name', 'team-testimonial-blocks-pro' ) }
						style={ { 
							fontSize: '1.5em', 
							fontWeight: 600, 
							marginBottom: '10px',
							border: errors.name ? '1px solid #d63638' : 'none',
							padding: '5px'
						} }
					/>
					{ errors.name && (
						<div style={ { color: '#d63638', fontSize: '12px', marginTop: '-5px', marginBottom: '10px' } }>
							{ errors.name }
						</div>
					) }
					<TextControl
						label={ __( 'Position', 'team-testimonial-blocks-pro' ) }
						value={ memberPosition }
						onChange={ handlePositionChange }
						placeholder={ __( 'Position/Title', 'team-testimonial-blocks-pro' ) }
						style={ { 
							fontSize: '1em', 
							marginBottom: '15px',
							fontStyle: 'italic',
							border: errors.position ? '1px solid #d63638' : 'none',
							padding: '5px'
						} }
					/>
					{ errors.position && (
						<div style={ { color: '#d63638', fontSize: '12px', marginTop: '-10px', marginBottom: '10px' } }>
							{ errors.position }
						</div>
					) }
					<TextareaControl
						label={ __( 'Bio', 'team-testimonial-blocks-pro' ) }
						value={ memberBio }
						onChange={ handleBioChange }
						placeholder={ __( 'Biography or description', 'team-testimonial-blocks-pro' ) }
						rows={ 3 }
						style={ { 
							marginBottom: '20px',
							border: errors.bio ? '1px solid #d63638' : '1px solid #ddd',
							padding: '5px'
						} }
					/>
					{ errors.bio && (
						<div style={ { color: '#d63638', fontSize: '12px', marginTop: '-15px', marginBottom: '10px' } }>
							{ errors.bio }
						</div>
					) }
					<div style={ { fontSize: '12px', color: '#757575', marginTop: '-15px', marginBottom: '15px' } }>
						{ `${ bioCharCount } / ${ bioMaxChars } ${ __( 'characters', 'team-testimonial-blocks-pro' ) }` }
					</div>
					{ ( memberEmail || memberPhone ) && (
						<div className="ttbp-team-member__contact">
							{ memberEmail && (
								<p>
									<a href={ `mailto:${ memberEmail }` } aria-label={ __( 'Email', 'team-testimonial-blocks-pro' ) + ': ' + memberEmail }>
										{ memberEmail }
									</a>
									{ errors.email && (
										<span style={ { color: '#d63638', fontSize: '12px', marginLeft: '5px' } }>
											{ errors.email }
										</span>
									) }
								</p>
							) }
							{ memberPhone && (
								<p>
									<a href={ `tel:${ memberPhone }` } aria-label={ __( 'Phone', 'team-testimonial-blocks-pro' ) + ': ' + memberPhone }>
										{ memberPhone }
									</a>
								</p>
							) }
						</div>
					) }
					{ ( socialFacebook || socialTwitter || socialLinkedin || socialInstagram ) && (
						<nav className="ttbp-team-member__social" aria-label={ __( 'Social media links', 'team-testimonial-blocks-pro' ) } role="list">
							{ socialFacebook && (
								<a
									href={ socialFacebook }
									target="_blank"
									rel="noopener noreferrer"
									className="ttbp-team-member__social-link ttbp-team-member__social-link--facebook"
									aria-label={ __( 'Facebook profile', 'team-testimonial-blocks-pro' ) }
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
									aria-label={ __( 'Twitter profile', 'team-testimonial-blocks-pro' ) }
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
									aria-label={ __( 'LinkedIn profile', 'team-testimonial-blocks-pro' ) }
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
									aria-label={ __( 'Instagram profile', 'team-testimonial-blocks-pro' ) }
									role="listitem"
								>
									Instagram
								</a>
							) }
						</nav>
					) }
				</div>
			</div>
		</>
	);
}
