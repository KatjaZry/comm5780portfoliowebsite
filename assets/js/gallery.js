/*
	Scroll gallery: a horizontal strip of photos/videos (.scroll-gallery).
	The ‹ › buttons scroll the strip; they hide when there is nothing more to scroll.
*/
(function() {

	var galleries = document.querySelectorAll('.scroll-gallery');

	Array.prototype.forEach.call(galleries, function(gallery) {

		var track = gallery.querySelector('.scroll-gallery-track'),
			prev = gallery.querySelector('.scroll-gallery-btn.prev'),
			next = gallery.querySelector('.scroll-gallery-btn.next');

		if (!track) return;

		function step() { return Math.max(track.clientWidth * 0.8, 200); }

		function update() {
			var max = track.scrollWidth - track.clientWidth - 2;
			if (prev) prev.hidden = track.scrollLeft <= 2;
			if (next) next.hidden = track.scrollLeft >= max;
		}

		if (prev) prev.addEventListener('click', function() { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
		if (next) next.addEventListener('click', function() { track.scrollBy({ left: step(), behavior: 'smooth' }); });

		track.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);
		window.addEventListener('load', update);
		Array.prototype.forEach.call(track.querySelectorAll('img, video'), function(m) {
			m.addEventListener(m.tagName === 'IMG' ? 'load' : 'loadedmetadata', update);
		});
		update();

	});

})();
