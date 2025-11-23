import { __ } from '@wordpress/i18n';
import { useBlockProps, InspectorControls, MediaUpload, MediaUploadCheck, AlignmentToolbar, BlockControls, ColorPalette } from '@wordpress/block-editor';
import { PanelBody, TextControl, TextareaControl, SelectControl, Button, RangeControl, ToggleControl } from '@wordpress/components';
import { useState } from '@wordpress/element';
import classnames from 'classnames';
import StarRating from './star-rating';

export default function Edit( { attributes, setAttributes } ) {
	const {
		authorName,
		authorPosition,
		authorCompany,
		authorImage,
		authorImageId,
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

	const [ errors, setErrors ] = useState( {} );
	const [ imageError, setImageError ] = useState( null );

	const testimonialMaxChars = 500;
	const testimonialCharCount = testimonialText ? testimonialText.length : 0;

	const handleTestimonialChange = ( value ) => {
		if ( value.length <= testimonialMaxChars ) {
			setAttributes( { testimonialText: value } );
			const newErrors = { ...errors };
			delete newErrors.testimonial;
			setErrors( newErrors );
		} else {
			setErrors( { ...errors, testimonial: __( 'Testimonial cannot exceed 500 characters', 'team-testimonial-blocks-pro' ) } );
		}
	};

	const handleRatingChange = ( value ) => {
		const normalizedValue = Math.max( 1, Math.min( 5, value ) );
		setAttributes( { rating: normalizedValue } );
	};

	const onSelectImage = ( media ) => {
		if ( media && media.url ) {
			setAttributes( {
				authorImage: media.url,
				authorImageId: media.id,
			} );
			setImageError( null );
		} else {
			setImageError( __( 'Failed to upload image. Please try again.', 'team-testimonial-blocks-pro' ) );
		}
	};

	const onRemoveImage = () => {
		setAttributes( {
			authorImage: '',
			authorImageId: 0,
		} );
		setImageError( null );
	};

	const blockProps = useBlockProps( {
		className: classnames(
			'ttbp-testimonial',
			`ttbp-testimonial--${ styleVariation }`,
			`ttbp-testimonial--image-${ imageShape }`
		),
		style: {
			backgroundColor: backgroundColor,
			color: textColor,
		},
	} );

	const styleOptions = [
		{ label: __( 'Style 1: Classic Quote', 'team-testimonial-blocks-pro' ), value: 'style-1' },
		{ label: __( 'Style 2: Modern Card', 'team-testimonial-blocks-pro' ), value: 'style-2' },
		{ label: __( 'Style 3: Minimal Design', 'team-testimonial-blocks-pro' ), value: 'style-3' },
		{ label: __( 'Style 4: Image Left', 'team-testimonial-blocks-pro' ), value: 'style-4' },
		{ label: __( 'Style 5: Centered', 'team-testimonial-blocks-pro' ), value: 'style-5' },
	];

	const imageShapeOptions = [
		{ label: __( 'Circle', 'team-testimonial-blocks-pro' ), value: 'circle' },
		{ label: __( 'Square', 'team-testimonial-blocks-pro' ), value: 'square' },
	];

	const colorPaletteColors = [
		{ name: __( 'Light Gray', 'team-testimonial-blocks-pro' ), color: '#f9f9f9' },
		{ name: __( 'White', 'team-testimonial-blocks-pro' ), color: '#ffffff' },
		{ name: __( 'Dark Gray', 'team-testimonial-blocks-pro' ), color: '#333333' },
		{ name: __( 'Black', 'team-testimonial-blocks-pro' ), color: '#000000' },
		{ name: __( 'Blue', 'team-testimonial-blocks-pro' ), color: '#0073aa' },
	];

	return (
		<>
			<BlockControls>
				<AlignmentToolbar
					value={ null }
					onChange={ () => {} }
				/>
			</BlockControls>
			<InspectorControls>
				{/* Panel 1: Testimonial Content */}
				<PanelBody title={ __( 'Testimonial Content', 'team-testimonial-blocks-pro' ) } initialOpen={ true }>
					<TextareaControl
						label={ __( 'Testimonial Text', 'team-testimonial-blocks-pro' ) }
						value={ testimonialText }
						onChange={ handleTestimonialChange }
						rows={ 5 }
						help={ errors.testimonial || `${ testimonialCharCount } / ${ testimonialMaxChars } ${ __( 'characters', 'team-testimonial-blocks-pro' ) }` }
						className={ errors.testimonial ? 'components-textarea-control__input--error' : '' }
					/>
					{ errors.testimonial && (
						<div style={ { color: '#d63638', fontSize: '12px', marginTop: '-8px', marginBottom: '8px' } }>
							{ errors.testimonial }
						</div>
					) }
					<div style={ { fontSize: '12px', color: '#757575', marginTop: '5px' } }>
						{ `${ testimonialCharCount } / ${ testimonialMaxChars } ${ __( 'characters', 'team-testimonial-blocks-pro' ) }` }
					</div>
				</PanelBody>

				{/* Panel 2: Author Information */}
				<PanelBody title={ __( 'Author Information', 'team-testimonial-blocks-pro' ) }>
					<TextControl
						label={ __( 'Author Name', 'team-testimonial-blocks-pro' ) }
						value={ authorName }
						onChange={ ( value ) => setAttributes( { authorName: value } ) }
					/>
					<TextControl
						label={ __( 'Position/Title', 'team-testimonial-blocks-pro' ) }
						value={ authorPosition }
						onChange={ ( value ) => setAttributes( { authorPosition: value } ) }
					/>
					<TextControl
						label={ __( 'Company', 'team-testimonial-blocks-pro' ) }
						value={ authorCompany }
						onChange={ ( value ) => setAttributes( { authorCompany: value } ) }
					/>
				</PanelBody>

				{/* Panel 3: Author Image */}
				<PanelBody title={ __( 'Author Image', 'team-testimonial-blocks-pro' ) }>
					<MediaUploadCheck>
						<MediaUpload
							onSelect={ onSelectImage }
							allowedTypes={ [ 'image' ] }
							value={ authorImageId }
							render={ ( { open } ) => (
								<div>
									{ authorImage ? (
										<>
											<img 
												src={ authorImage } 
												alt={ authorName || __( 'Author', 'team-testimonial-blocks-pro' ) } 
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
					<SelectControl
						label={ __( 'Image Shape', 'team-testimonial-blocks-pro' ) }
						value={ imageShape }
						options={ imageShapeOptions }
						onChange={ ( value ) => setAttributes( { imageShape: value } ) }
					/>
				</PanelBody>

				{/* Panel 4: Rating */}
				<PanelBody title={ __( 'Rating', 'team-testimonial-blocks-pro' ) }>
					<ToggleControl
						label={ __( 'Show Rating', 'team-testimonial-blocks-pro' ) }
						checked={ showRating }
						onChange={ ( value ) => setAttributes( { showRating: value } ) }
					/>
					{ showRating && (
						<>
							<RangeControl
								label={ __( 'Rating', 'team-testimonial-blocks-pro' ) }
								value={ rating }
								onChange={ handleRatingChange }
								min={ 1 }
								max={ 5 }
								step={ 1 }
								help={ __( 'Select rating from 1 to 5 stars', 'team-testimonial-blocks-pro' ) }
							/>
							<div style={ { marginTop: '10px' } }>
								<StarRating rating={ rating } showLabel={ true } />
							</div>
						</>
					) }
				</PanelBody>

				{/* Panel 5: Style Settings */}
				<PanelBody title={ __( 'Style Settings', 'team-testimonial-blocks-pro' ) }>
					<SelectControl
						label={ __( 'Style Variation', 'team-testimonial-blocks-pro' ) }
						value={ styleVariation }
						options={ styleOptions }
						onChange={ ( value ) => setAttributes( { styleVariation: value } ) }
					/>
					<ToggleControl
						label={ __( 'Show Quote Icon', 'team-testimonial-blocks-pro' ) }
						checked={ showQuoteIcon }
						onChange={ ( value ) => setAttributes( { showQuoteIcon: value } ) }
					/>
				</PanelBody>

				{/* Panel 6: Colors */}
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
							placeholder="#f9f9f9"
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
				</PanelBody>

				{/* Panel 7: Schema Settings */}
				<PanelBody title={ __( 'Schema Markup', 'team-testimonial-blocks-pro' ) }>
					<ToggleControl
						label={ __( 'Enable Schema Markup', 'team-testimonial-blocks-pro' ) }
						checked={ enableSchema }
						onChange={ ( value ) => setAttributes( { enableSchema: value } ) }
						help={ __( 'Add structured data for better SEO', 'team-testimonial-blocks-pro' ) }
					/>
				</PanelBody>
			</InspectorControls>

			{/* Editor Preview */}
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
					<TextareaControl
						value={ testimonialText }
						onChange={ handleTestimonialChange }
						placeholder={ __( 'Enter testimonial text...', 'team-testimonial-blocks-pro' ) }
						rows={ 4 }
						style={ { 
							width: '100%',
							border: errors.testimonial ? '1px solid #d63638' : '1px solid #ddd',
							padding: '10px',
							fontSize: '1.1em',
							lineHeight: '1.8',
							fontStyle: 'italic',
							marginBottom: '15px'
						} }
					/>
					{ showRating && (
						<StarRating rating={ rating } showLabel={ false } />
					) }
				</div>
				<div className="ttbp-testimonial__author">
					{ authorImage ? (
						<figure className="ttbp-testimonial__author-image">
							<img
								src={ authorImage }
								alt={ authorName || __( 'Author', 'team-testimonial-blocks-pro' ) }
							/>
						</figure>
					) : (
						<figure className="ttbp-testimonial__author-image" style={ { 
							backgroundColor: '#f0f0f0', 
							display: 'flex', 
							alignItems: 'center', 
							justifyContent: 'center',
							border: '2px dashed #ccc'
						} }>
							<span style={ { color: '#999', fontSize: '12px' } }>
								{ __( 'No image', 'team-testimonial-blocks-pro' ) }
							</span>
						</figure>
					) }
					<div className="ttbp-testimonial__author-info">
						<TextControl
							value={ authorName }
							onChange={ ( value ) => setAttributes( { authorName: value } ) }
							placeholder={ __( 'Author name', 'team-testimonial-blocks-pro' ) }
							style={ { 
								fontWeight: 600,
								fontSize: '1.1em',
								marginBottom: '5px',
								border: 'none',
								padding: '5px'
							} }
						/>
						{ ( authorPosition || authorCompany ) && (
							<div className="ttbp-testimonial__author-meta">
								{ authorPosition && (
									<TextControl
										value={ authorPosition }
										onChange={ ( value ) => setAttributes( { authorPosition: value } ) }
										placeholder={ __( 'Position', 'team-testimonial-blocks-pro' ) }
										style={ { 
											display: 'inline-block',
											fontSize: '0.9em',
											border: 'none',
											padding: '2px 5px'
										} }
									/>
								) }
								{ authorPosition && authorCompany && <span>, </span> }
								{ authorCompany && (
									<TextControl
										value={ authorCompany }
										onChange={ ( value ) => setAttributes( { authorCompany: value } ) }
										placeholder={ __( 'Company', 'team-testimonial-blocks-pro' ) }
										style={ { 
											display: 'inline-block',
											fontSize: '0.9em',
											border: 'none',
											padding: '2px 5px'
										} }
									/>
								) }
							</div>
						) }
					</div>
				</div>
			</div>
		</>
	);
}
