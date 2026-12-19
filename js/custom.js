/*global jQuery:false */
jQuery(document).ready(function($) {
"use strict";

	// Scroll to top
	$(window).scroll(function() {
		if ($(this).scrollTop() > 100) {
			$('.scrollup').fadeIn();
		} else {
			$('.scrollup').fadeOut();
		}
	});
	$('.scrollup').click(function() {
		$("html, body").animate({ scrollTop: 0 }, 600);
		return false;
	});

	// Main slider (apenas na Home)
	if ($('#main-slider').length && $.fn.flexslider) {
		$('#main-slider').flexslider({
			namespace: "flex-",
			selector: ".slides > li",
			animation: "fade",
			easing: "swing",
			direction: "horizontal",
			reverse: false,
			animationLoop: true,
			smoothHeight: false,
			startAt: 0,
			slideshow: true,
			slideshowSpeed: 7000,
			animationSpeed: 600,
			initDelay: 0,
			randomize: false,
			pauseOnAction: true,
			pauseOnHover: false,
			useCSS: true,
			touch: true,
			video: false,
			controlNav: true,
			directionNav: true,
			prevText: "Anterior",
			nextText: "Próximo",
			keyboard: true
		});
	}
});
