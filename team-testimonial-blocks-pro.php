<?php
/**
 * Plugin Name: Team & Testimonial Blocks Pro
 * Plugin URI: https://yourwebsite.com
 * Description: Professional team member and testimonial blocks for Gutenberg with multiple style variations and Schema markup
 * Version: 1.0.0
 * Author: Your Name
 * Author URI: https://yourwebsite.com
 * License: GPL v2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: team-testimonial-blocks-pro
 * Domain Path: /languages
 * Requires at least: 6.0
 * Tested up to: 6.4
 * Requires PHP: 7.4
 */

defined( 'ABSPATH' ) || exit;

// Define plugin constants
define( 'TTBP_VERSION', '1.0.0' );
define( 'TTBP_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'TTBP_PLUGIN_URL', plugin_dir_url( __FILE__ ) );
define( 'TTBP_PLUGIN_BASENAME', plugin_basename( __FILE__ ) );

/**
 * Main plugin class
 */
class TTBP_Team_Testimonial_Blocks_Pro {

	/**
	 * Plugin instance
	 *
	 * @var TTBP_Team_Testimonial_Blocks_Pro
	 */
	private static $instance = null;

	/**
	 * Get plugin instance
	 *
	 * @return TTBP_Team_Testimonial_Blocks_Pro
	 */
	public static function get_instance() {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	/**
	 * Constructor
	 */
	private function __construct() {
		$this->init();
	}

	/**
	 * Initialize plugin
	 */
	private function init() {
		// Load text domain
		add_action( 'plugins_loaded', array( $this, 'load_textdomain' ) );

		// Register blocks
		add_action( 'init', array( $this, 'register_blocks' ) );

		// Enqueue assets
		add_action( 'enqueue_block_assets', array( $this, 'enqueue_block_assets' ) );
		add_action( 'enqueue_block_editor_assets', array( $this, 'enqueue_block_editor_assets' ) );
	}

	/**
	 * Load plugin text domain
	 */
	public function load_textdomain() {
		load_plugin_textdomain(
			'team-testimonial-blocks-pro',
			false,
			dirname( TTBP_PLUGIN_BASENAME ) . '/languages'
		);
	}

	/**
	 * Register blocks
	 */
	public function register_blocks() {
		// Load security functions
		require_once TTBP_PLUGIN_DIR . 'includes/security.php';
		
		// Register blocks
		require_once TTBP_PLUGIN_DIR . 'includes/register-blocks.php';
		TTBP_Register_Blocks::init();
	}

	/**
	 * Enqueue block assets (frontend and editor)
	 */
	public function enqueue_block_assets() {
		// Enqueue FontAwesome for social icons
		wp_enqueue_style(
			'ttbp-fontawesome',
			'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
			array(),
			'6.4.0'
		);

		// Enqueue frontend styles
		$style_path = TTBP_PLUGIN_DIR . 'assets/css/style.css';
		if ( file_exists( $style_path ) ) {
			wp_enqueue_style(
				'ttbp-block-styles',
				TTBP_PLUGIN_URL . 'assets/css/style.css',
				array(),
				TTBP_VERSION
			);
		}
	}

	/**
	 * Enqueue block editor assets
	 */
	public function enqueue_block_editor_assets() {
		// Enqueue editor styles
		$editor_style_path = TTBP_PLUGIN_DIR . 'assets/css/editor.css';
		if ( file_exists( $editor_style_path ) ) {
			wp_enqueue_style(
				'ttbp-block-editor-styles',
				TTBP_PLUGIN_URL . 'assets/css/editor.css',
				array( 'wp-edit-blocks' ),
				TTBP_VERSION
			);
		}

		// Enqueue block JavaScript
		$blocks_js_path = TTBP_PLUGIN_DIR . 'assets/js/blocks.js';
		if ( file_exists( $blocks_js_path ) ) {
			wp_enqueue_script(
				'ttbp-blocks',
				TTBP_PLUGIN_URL . 'assets/js/blocks.js',
				array( 'wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components', 'wp-i18n' ),
				TTBP_VERSION,
				true
			);

			// Set script translations
			if ( function_exists( 'wp_set_script_translations' ) ) {
				wp_set_script_translations( 'ttbp-blocks', 'team-testimonial-blocks-pro', TTBP_PLUGIN_DIR . 'languages' );
			}
		}
	}
}

// Initialize plugin
TTBP_Team_Testimonial_Blocks_Pro::get_instance();

