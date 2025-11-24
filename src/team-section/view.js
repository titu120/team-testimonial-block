/**
 * Team Section Block View Script
 * Handles hover effects for social icons
 */

document.addEventListener('DOMContentLoaded', function() {
	const socialLinks = document.querySelectorAll('.ttbp-social-icon-link[data-hover-color]');
	
	socialLinks.forEach(link => {
		const hoverColor = link.getAttribute('data-hover-color');
		const originalColor = link.getAttribute('data-original-color');
		
		if (hoverColor && hoverColor !== originalColor) {
			link.addEventListener('mouseenter', function() {
				this.style.color = hoverColor;
			});
			
			link.addEventListener('mouseleave', function() {
				this.style.color = originalColor;
			});
		}
	});
});

