/*
	Lightbox: click an <a class="lightbox" href="big-image"> to view the image enlarged.
	Links that share a data-group can be browsed with the arrows (or ← / → keys).
	A link with data-type="video" (href to an .mp4) opens as a video with controls.
	Close with the × button, a click on the dark background, or Esc.
	If the link's <figure> contains a <div class="lightbox-translation" hidden>,
	its content is shown in a panel next to the enlarged image.
*/
(function() {

	var links = Array.prototype.slice.call(document.querySelectorAll('a.lightbox'));
	if (!links.length) return;

	// Build the overlay once.
	var box = document.createElement('div');
	box.className = 'lightbox-overlay';
	box.setAttribute('role', 'dialog');
	box.setAttribute('aria-modal', 'true');
	box.setAttribute('aria-label', 'Enlarged image');
	box.innerHTML =
		'<figure class="lightbox-figure">' +
			'<img class="lightbox-img" alt="" />' +
			'<video class="lightbox-video" controls playsinline loop></video>' +
			'<figcaption class="lightbox-caption"></figcaption>' +
		'</figure>' +
		'<aside class="lightbox-panel" aria-label="English translation"></aside>' +
		'<button type="button" class="lightbox-close" aria-label="Close">&times;</button>' +
		'<button type="button" class="lightbox-prev" aria-label="Previous image">&#8249;</button>' +
		'<button type="button" class="lightbox-next" aria-label="Next image">&#8250;</button>';
	document.body.appendChild(box);

	var img = box.querySelector('.lightbox-img'),
		video = box.querySelector('.lightbox-video'),
		caption = box.querySelector('.lightbox-caption'),
		panel = box.querySelector('.lightbox-panel'),
		btnClose = box.querySelector('.lightbox-close'),
		btnPrev = box.querySelector('.lightbox-prev'),
		btnNext = box.querySelector('.lightbox-next'),
		group = [], index = 0, lastFocus = null;

	function show(i) {
		index = (i + group.length) % group.length;
		var link = group[index],
			thumb = link.querySelector('img'),
			fig = link.closest('figure'),
			cap = fig ? fig.querySelector('figcaption') : null;
		var isVideo = link.getAttribute('data-type') === 'video';
		box.classList.toggle('is-video', isVideo);
		if (isVideo) {
			img.removeAttribute('src');
			video.src = link.getAttribute('href');
			video.setAttribute('aria-label', link.getAttribute('aria-label') || '');
			video.muted = false;
			var p = video.play();
			if (p && p.catch) p.catch(function() {});
		} else {
			video.pause();
			video.removeAttribute('src');
			img.src = link.getAttribute('href');
			img.alt = thumb ? thumb.alt : '';
		}
		caption.textContent = cap ? cap.textContent : '';
		var tr = fig ? fig.querySelector('.lightbox-translation') : null;
		panel.innerHTML = tr ? '<h4>English translation</h4>' + tr.innerHTML : '';
		panel.scrollTop = 0;
		box.scrollTop = 0;
		box.classList.toggle('has-panel', !!tr);
		var multi = group.length > 1;
		btnPrev.style.display = multi ? '' : 'none';
		btnNext.style.display = multi ? '' : 'none';
	}

	function open(link) {
		var name = link.getAttribute('data-group');
		group = name ? links.filter(function(l) { return l.getAttribute('data-group') === name; }) : [link];
		lastFocus = link;
		show(group.indexOf(link));
		box.classList.add('is-open');
		document.documentElement.classList.add('lightbox-lock');
		btnClose.focus();
	}

	function close() {
		box.classList.remove('is-open');
		document.documentElement.classList.remove('lightbox-lock');
		img.removeAttribute('src');
		video.pause();
		video.removeAttribute('src');
		video.load();
		if (lastFocus) lastFocus.focus();
	}

	links.forEach(function(link) {
		link.addEventListener('click', function(e) {
			e.preventDefault();
			open(link);
		});
	});

	btnClose.addEventListener('click', close);
	btnPrev.addEventListener('click', function() { show(index - 1); });
	btnNext.addEventListener('click', function() { show(index + 1); });

	// Click on the dark background (not on the image or buttons) closes it.
	box.addEventListener('click', function(e) {
		if (e.target === box || e.target.classList.contains('lightbox-figure')) close();
	});

	document.addEventListener('keydown', function(e) {
		if (!box.classList.contains('is-open')) return;
		if (e.key === 'Escape') close();
		else if (e.key === 'ArrowLeft' && group.length > 1) show(index - 1);
		else if (e.key === 'ArrowRight' && group.length > 1) show(index + 1);
	});

})();
