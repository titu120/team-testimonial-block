# Security Documentation

## Overview

This plugin implements comprehensive security measures to protect against common vulnerabilities including XSS, SQL injection, CSRF, and unauthorized access.

## Security Features

### 1. Input Sanitization

All user inputs are sanitized using WordPress core functions:

- **Text Fields**: `sanitize_text_field()` - Removes invalid UTF-8 characters, strips tags, removes line breaks
- **HTML Content**: `wp_kses_post()` - Allows only safe HTML tags and attributes
- **Email Addresses**: `sanitize_email()` - Validates and sanitizes email format
- **URLs**: `esc_url_raw()` - Sanitizes URLs for database storage
- **Hex Colors**: `sanitize_hex_color()` - Validates hex color format
- **Keys**: `sanitize_key()` - Sanitizes string keys (lowercase, alphanumeric, hyphens)

### 2. Input Validation

Validation functions ensure data integrity:

- **Email Validation**: `ttbp_validate_email()` - Uses WordPress `is_email()` function
- **URL Validation**: `ttbp_validate_url()` - Uses PHP `filter_var()` with `FILTER_VALIDATE_URL`
- **Rating Validation**: `ttbp_validate_rating()` - Ensures rating is between 1-5

### 3. Output Escaping

All output is properly escaped:

- **HTML**: `esc_html()` - Escapes HTML entities
- **Attributes**: `esc_attr()` - Escapes HTML attributes
- **URLs**: `esc_url()` - Escapes URLs for display
- **JavaScript**: `esc_js()` - Escapes strings for JavaScript

### 4. React/JSX Security

In the block save components:

- ✅ **RichText.Content** - Automatically escapes HTML (XSS protection)
- ✅ **React/JSX** - Automatically escapes attribute values
- ✅ **No dangerouslySetInnerHTML** - Never used
- ✅ **WordPress Block API** - Handles sanitization automatically

### 5. Nonce Verification

For AJAX requests and form submissions:

```php
if ( ! ttbp_verify_nonce( $_POST['ttbp_nonce'], 'ttbp_action' ) ) {
    wp_die( 'Security check failed' );
}
```

### 6. Capability Checks

User permissions are verified:

```php
if ( ! ttbp_check_permissions( 'edit_posts' ) ) {
    wp_die( 'Insufficient permissions' );
}
```

### 7. SQL Injection Prevention

All database queries use prepared statements:

```php
global $wpdb;
$results = $wpdb->get_results(
    $wpdb->prepare(
        "SELECT * FROM {$wpdb->prefix}table WHERE id = %d",
        absint( $id )
    )
);
```

## Security Checklist

### XSS Prevention
- ✅ Never use `dangerouslySetInnerHTML` in React
- ✅ Always escape output in save.js using `RichText.Content`
- ✅ Sanitize all user inputs with appropriate functions
- ✅ Use `wp_kses_post()` for HTML content
- ✅ Validate and sanitize URLs
- ✅ Use `esc_js()` for JavaScript strings

### SQL Injection Prevention
- ✅ Always use `$wpdb->prepare()` for queries
- ✅ Use `absint()` for integer values
- ✅ Use `%s` for strings, `%d` for integers in prepared statements

### CSRF Protection
- ✅ Use nonces for all form submissions
- ✅ Verify nonces with `wp_verify_nonce()`
- ✅ Include nonce in AJAX requests

### Access Control
- ✅ Check user capabilities with `current_user_can()`
- ✅ Verify user permissions before sensitive operations
- ✅ Use proper capability checks for admin functions

### Data Validation
- ✅ Validate email addresses with `is_email()`
- ✅ Validate URLs with `filter_var()`
- ✅ Validate numeric ranges (e.g., rating 1-5)
- ✅ Sanitize style variations and image shapes

## Functions Reference

### Sanitization Functions

- `ttbp_sanitize_member_data( $data )` - Sanitizes team member block data
- `ttbp_sanitize_testimonial_data( $data )` - Sanitizes testimonial block data
- `ttbp_sanitize_hex_color( $color )` - Validates and sanitizes hex colors
- `ttbp_sanitize_style_variation( $variation )` - Ensures valid style variation
- `ttbp_sanitize_image_shape( $shape )` - Ensures valid image shape
- `ttbp_sanitize_alignment( $alignment )` - Ensures valid alignment

### Validation Functions

- `ttbp_validate_email( $email )` - Validates email format
- `ttbp_validate_url( $url )` - Validates URL format
- `ttbp_validate_rating( $rating )` - Validates rating (1-5)
- `ttbp_validate_block_attributes( $attributes, $block_type )` - Comprehensive validation

### Escaping Functions

- `ttbp_escape_js( $string )` - Escapes for JavaScript
- `ttbp_escape_attr( $string )` - Escapes for HTML attributes
- `ttbp_escape_url( $url )` - Escapes URLs
- `ttbp_escape_html( $string )` - Escapes HTML

### Security Functions

- `ttbp_verify_nonce( $nonce, $action )` - Verifies nonce
- `ttbp_check_permissions( $capability )` - Checks user capabilities
- `ttbp_secure_db_query( $id )` - Example secure database query

## Best Practices

1. **Always sanitize on input** - Sanitize data when it enters the system
2. **Always escape on output** - Escape data when it leaves the system
3. **Validate data format** - Ensure data matches expected format
4. **Use WordPress functions** - Leverage WordPress core security functions
5. **Never trust user input** - Always assume user input is malicious
6. **Keep WordPress updated** - Security functions improve with updates
7. **Follow WordPress Coding Standards** - Ensures consistency and security

## Reporting Security Issues

If you discover a security vulnerability, please report it responsibly:

1. Do not disclose publicly until fixed
2. Contact the plugin maintainer privately
3. Provide detailed information about the vulnerability
4. Allow time for the issue to be addressed

## References

- [WordPress Security Handbook](https://developer.wordpress.org/advanced-administration/security/)
- [WordPress Data Validation](https://developer.wordpress.org/plugins/security/data-validation/)
- [WordPress Data Sanitization](https://developer.wordpress.org/plugins/security/securing-output/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)

