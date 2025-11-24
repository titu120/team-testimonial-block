/**
 * Star Rating Component
 * Reusable component for displaying star ratings
 */

const StarIcon = ( { filled = false, color = '#ffc107' } ) => {
	const starColor = filled ? color : '#ddd';
	
	return (
		<svg
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill={ filled ? starColor : 'none' }
			stroke={ starColor }
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			style={{ fill: filled ? starColor : 'none', stroke: starColor }}
		>
			<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
		</svg>
	);
};

export default function StarRating( { rating = 5, showLabel = true, color = '#ffc107' } ) {
	const normalizedRating = Math.max( 1, Math.min( 5, Math.round( rating ) ) );
	const stars = [];

	for ( let i = 1; i <= 5; i++ ) {
		stars.push(
			<span
				key={ i }
				className={ `ttbp-testimonial__star ${ i <= normalizedRating ? 'filled' : '' }` }
			>
				<StarIcon filled={ i <= normalizedRating } color={ color } />
			</span>
		);
	}

	return (
		<div className="ttbp-testimonial__rating" aria-label={ `Rating: ${ normalizedRating } out of 5 stars` }>
			{ stars }
			{ showLabel && (
				<span className="ttbp-testimonial__rating-text" aria-hidden="true">
					{ normalizedRating }/5
				</span>
			) }
		</div>
	);
}

