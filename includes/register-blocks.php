<?php
/**
 * Register Blocks
 *
 * @package TTBP_Team_Testimonial_Blocks_Pro
 */

defined( 'ABSPATH' ) || exit;

/**
 * Register Blocks Class
 */
class TTBP_Register_Blocks {

	/**
	 * Initialize block registration
	 */
	public static function init() {
		$blocks = array(
			'team-section',
			'testimonial',
		);

		foreach ( $blocks as $block ) {
			register_block_type( TTBP_PLUGIN_DIR . 'build/' . $block );
		}
	}
}

