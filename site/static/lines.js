// Lines 3 and 4 start blank. Tap a blank to write it. Without this file all four are on the page.
const open = document.querySelector('.stage .unknown .lines');
if (open) {
	const blanks = [...open.children].map((line, i) => {
		const button = document.createElement('button');
		button.type = 'button';
		button.className = 'write';
		button.textContent = i ? 'Write line 4' : 'Write line 3';
		button.addEventListener('click', () => { line.classList.remove('blank'); button.remove(); });
		line.append(button);
		line.classList.add('blank');
		return [line, button];
	});
	// A new example starts with both lines blank again.
	document.querySelector('.stage').addEventListener('change', () => {
		for (const [line, button] of blanks) { line.append(button); line.classList.add('blank'); }
	});
}
