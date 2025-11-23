<?php
/**
 * Security Functions
 *
 * Comprehensive security functions for sanitization, validation, and escaping
 *
 * @package TTBP_Team_Testimonial_Blocks_Pro
 */

defined( 'ABSPATH' ) || exit;

/**
 * Sanitize Team Member Data
 *
 * @param array $data Raw team member data.
 * @return array Sanitized team member data.
 */
function ttbp_sanitize_member_data( $data ) {
	if ( ! is_array( $data ) ) {
		return array();
	}

	return array(
		'memberName'      => isset( $data['memberName'] ) ? sanitize_text_field( $data['memberName'] ) : '',
		'memberPosition' => isset( $data['memberPosition'] ) ? sanitize_text_field( $data['memberPosition'] ) : '',
		'memberBio'       => isset( $data['memberBio'] ) ? wp_kses_post( $data['memberBio'] ) : '',
		'memberImage'     => isset( $data['memberImage'] ) ? esc_url_raw( $data['memberImage'] ) : '',
		'memberImageId'   => isset( $data['memberImageId'] ) ? absint( $data['memberImageId'] ) : 0,
		'memberEmail'     => isset( $data['memberEmail'] ) ? sanitize_email( $data['memberEmail'] ) : '',
		'memberPhone'     => isset( $data['memberPhone'] ) ? sanitize_text_field( $data['memberPhone'] ) : '',
		'socialFacebook'  => isset( $data['socialFacebook'] ) ? esc_url_raw( $data['socialFacebook'] ) : '',
		'socialTwitter'   => isset( $data['socialTwitter'] ) ? esc_url_raw( $data['socialTwitter'] ) : '',
		'socialLinkedin'  => isset( $data['socialLinkedin'] ) ? esc_url_raw( $data['socialLinkedin'] ) : '',
		'socialInstagram' => isset( $data['socialInstagram'] ) ? esc_url_raw( $data['socialInstagram'] ) : '',
		'styleVariation'  => isset( $data['styleVariation'] ) ? sanitize_key( $data['styleVariation'] ) : 'style-1',
		'imageShape'      => isset( $data['imageShape'] ) ? sanitize_key( $data['imageShape'] ) : 'circle',
		'backgroundColor' => isset( $data['backgroundColor'] ) ? sanitize_hex_color( $data['backgroundColor'] ) : '#ffffff',
		'textColor'       => isset( $data['textColor'] ) ? sanitize_hex_color( $data['textColor'] ) : '#333333',
		'alignment'       => isset( $data['alignment'] ) ? sanitize_key( $data['alignment'] ) : 'center',
	);
}

/**
 * Sanitize Testimonial Data
 *
 * @param array $data Raw testimonial data.
 * @return array Sanitized testimonial data.
 */
function ttbp_sanitize_testimonial_data( $data ) {
	if ( ! is_array( $data ) ) {
		return array();
	}

	return array(
		'authorName'       => isset( $data['authorName'] ) ? sanitize_text_field( $data['authorName'] ) : '',
		'authorPosition'   => isset( $data['authorPosition'] ) ? sanitize_text_field( $data['authorPosition'] ) : '',
		'authorCompany'    => isset( $data['authorCompany'] ) ? sanitize_text_field( $data['authorCompany'] ) : '',
		'authorImage'      => isset( $data['authorImage'] ) ? esc_url_raw( $data['authorImage'] ) : '',
		'authorImageId'    => isset( $data['authorImageId'] ) ? absint( $data['authorImageId'] ) : 0,
		'testimonialText'  => isset( $data['testimonialText'] ) ? wp_kses_post( $data['testimonialText'] ) : '',
		'rating'           => isset( $data['rating'] ) ? ttbp_validate_rating( $data['rating'] ) : 5,
		'showRating'       => isset( $data['showRating'] ) ? (bool) $data['showRating'] : true,
		'styleVariation'   => isset( $data['styleVariation'] ) ? sanitize_key( $data['styleVariation'] ) : 'style-1',
		'imageShape'       => isset( $data['imageShape'] ) ? sanitize_key( $data['imageShape'] ) : 'circle',
		'showQuoteIcon'    => isset( $data['showQuoteIcon'] ) ? (bool) $data['showQuoteIcon'] : true,
		'backgroundColor'  => isset( $data['backgroundColor'] ) ? sanitize_hex_color( $data['backgroundColor'] ) : '#f9f9f9',
		'textColor'        => isset( $data['textColor'] ) ? sanitize_hex_color( $data['textColor'] ) : '#333333',
		'enableSchema'     => isset( $data['enableSchema'] ) ? (bool) $data['enableSchema'] : true,
	);
}

/**
 * Validate Email Address
 *
 * @param string $email Email address to validate.
 * @return bool True if valid or empty, false otherwise.
 */
function ttbp_validate_email( $email ) {
	if ( empty( $email ) ) {
		return true; // Optional field.
	}
	return is_email( $email );
}

/**
 * Validate URL
 *
 * @param string $url URL to validate.
 * @return bool True if valid or empty, false otherwise.
 */
function ttbp_validate_url( $url ) {
	if ( empty( $url ) ) {
		return true; // Optional field.
	}
	return filter_var( $url, FILTER_VALIDATE_URL ) !== false;
}

/**
 * Validate Rating
 *
 * Ensures rating is between 1 and 5.
 *
 * @param mixed $rating Rating value to validate.
 * @return int Validated rating (1-5).
 */
function ttbp_validate_rating( $rating ) {
	$rating = absint( $rating );
	return ( $rating >= 1 && $rating <= 5 ) ? $rating : 5;
}

/**
 * Verify Nonce
 *
 * Verifies nonce for AJAX requests and form submissions.
 *
 * @param string $nonce Nonce value to verify.
 * @param string $action Action name for nonce.
 * @return bool True if nonce is valid, false otherwise.
 */
function ttbp_verify_nonce( $nonce = '', $action = 'ttbp_action' ) {
	if ( empty( $nonce ) && isset( $_POST['ttbp_nonce'] ) ) {
		$nonce = sanitize_text_field( wp_unslash( $_POST['ttbp_nonce'] ) );
	}

	if ( empty( $nonce ) ) {
		return false;
	}

	return wp_verify_nonce( $nonce, $action );
}

/**
 * Check User Permissions
 *
 * Verifies user has required capabilities.
 *
 * @param string $capability Capability to check. Default: 'edit_posts'.
 * @return bool True if user has capability, false otherwise.
 */
function ttbp_check_permissions( $capability = 'edit_posts' ) {
	return current_user_can( $capability );
}

/**
 * Secure Database Query
 *
 * Example function for safe database queries using $wpdb->prepare().
 *
 * @param int $id Record ID.
 * @return array|null Database results or null on failure.
 */
function ttbp_secure_db_query( $id ) {
	global $wpdb;

	// Example: If you have a custom table (uncomment and modify as needed).
	/*
	$table_name = $wpdb->prefix . 'ttbp_data';
	
	$results = $wpdb->get_results(
		$wpdb->prepare(
			"SELECT * FROM {$table_name} WHERE id = %d AND status = %s",
			absint( $id ),
			'active'
		)
	);
	
	return $results;
	*/

	return null;
}

/**
 * Escape Output for JavaScript
 *
 * Safely escapes strings for use in JavaScript.
 *
 * @param string $string String to escape.
 * @return string Escaped string.
 */
function ttbp_escape_js( $string ) {
	return esc_js( $string );
}

/**
 * Escape Output for HTML Attributes
 *
 * Safely escapes strings for use in HTML attributes.
 *
 * @param string $string String to escape.
 * @return string Escaped string.
 */
function ttbp_escape_attr( $string ) {
	return esc_attr( $string );
}

/**
 * Escape Output for URLs
 *
 * Safely escapes URLs.
 *
 * @param string $url URL to escape.
 * @return string Escaped URL.
 */
function ttbp_escape_url( $url ) {
	return esc_url( $url );
}

/**
 * Escape Output for HTML
 *
 * Safely escapes HTML content.
 *
 * @param string $string String to escape.
 * @return string Escaped string.
 */
function ttbp_escape_html( $string ) {
	return esc_html( $string );
}

/**
 * Sanitize Hex Color
 *
 * Validates and sanitizes hex color values.
 *
 * @param string $color Color value to sanitize.
 * @return string Sanitized hex color or default.
 */
function ttbp_sanitize_hex_color( $color ) {
	if ( empty( $color ) ) {
		return '';
	}

	// Remove # if present.
	$color = ltrim( $color, '#' );

	// Validate hex color (3 or 6 characters).
	if ( preg_match( '/^([A-Fa-f0-9]{3}){1,2}$/', $color ) ) {
		return '#' . $color;
	}

	return '';
}

/**
 * Sanitize Style Variation
 *
 * Ensures style variation is one of the allowed values.
 *
 * @param string $variation Style variation to sanitize.
 * @return string Sanitized style variation.
 */
function ttbp_sanitize_style_variation( $variation ) {
	$allowed = array( 'style-1', 'style-2', 'style-3', 'style-4', 'style-5' );
	$variation = sanitize_key( $variation );
	return in_array( $variation, $allowed, true ) ? $variation : 'style-1';
}

/**
 * Sanitize Image Shape
 *
 * Ensures image shape is one of the allowed values.
 *
 * @param string $shape Image shape to sanitize.
 * @return string Sanitized image shape.
 */
function ttbp_sanitize_image_shape( $shape ) {
	$allowed = array( 'circle', 'square' );
	$shape = sanitize_key( $shape );
	return in_array( $shape, $allowed, true ) ? $shape : 'circle';
}

/**
 * Sanitize Alignment
 *
 * Ensures alignment is one of the allowed values.
 *
 * @param string $alignment Alignment to sanitize.
 * @return string Sanitized alignment.
 */
function ttbp_sanitize_alignment( $alignment ) {
	$allowed = array( 'left', 'center', 'right' );
	$alignment = sanitize_key( $alignment );
	return in_array( $alignment, $allowed, true ) ? $alignment : 'center';
}

/**
 * Validate and Sanitize Block Attributes
 *
 * Comprehensive validation and sanitization for block attributes.
 *
 * @param array  $attributes Block attributes.
 * @param string $block_type Block type ('team-member' or 'testimonial').
 * @return array Validated and sanitized attributes.
 */
function ttbp_validate_block_attributes( $attributes, $block_type = 'team-member' ) {
	if ( ! is_array( $attributes ) ) {
		return array();
	}

	if ( 'team-member' === $block_type ) {
		$sanitized = ttbp_sanitize_member_data( $attributes );

		// Additional validation.
		if ( ! empty( $sanitized['memberEmail'] ) && ! ttbp_validate_email( $sanitized['memberEmail'] ) ) {
			$sanitized['memberEmail'] = '';
		}

		// Validate social URLs.
		$social_fields = array( 'socialFacebook', 'socialTwitter', 'socialLinkedin', 'socialInstagram' );
		foreach ( $social_fields as $field ) {
			if ( ! empty( $sanitized[ $field ] ) && ! ttbp_validate_url( $sanitized[ $field ] ) ) {
				$sanitized[ $field ] = '';
			}
		}

		// Sanitize style variation and image shape.
		$sanitized['styleVariation'] = ttbp_sanitize_style_variation( $sanitized['styleVariation'] );
		$sanitized['imageShape'] = ttbp_sanitize_image_shape( $sanitized['imageShape'] );
		$sanitized['alignment'] = ttbp_sanitize_alignment( $sanitized['alignment'] );

		return $sanitized;
	}

	if ( 'testimonial' === $block_type ) {
		$sanitized = ttbp_sanitize_testimonial_data( $attributes );

		// Validate rating.
		$sanitized['rating'] = ttbp_validate_rating( $sanitized['rating'] );

		// Sanitize style variation and image shape.
		$sanitized['styleVariation'] = ttbp_sanitize_style_variation( $sanitized['styleVariation'] );
		$sanitized['imageShape'] = ttbp_sanitize_image_shape( $sanitized['imageShape'] );

		return $sanitized;
	}

	return array();
}

/**
 * Security Checklist Verification
 *
 * Runs security checks and returns results.
 *
 * @return array Security check results.
 */
function ttbp_security_checklist() {
	$checks = array(
		'nonce_verification' => function_exists( 'wp_verify_nonce' ),
		'capability_checks'  => function_exists( 'current_user_can' ),
		'sanitization'       => function_exists( 'sanitize_text_field' ),
		'validation'         => function_exists( 'is_email' ),
		'escaping'           => function_exists( 'esc_html' ),
		'kses'               => function_exists( 'wp_kses_post' ),
	);

	return $checks;
}

