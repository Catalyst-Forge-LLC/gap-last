// Write the four lines one at a time. Without this file all four are already on the page.
const button = document.querySelector('.stage .write');
if (button) {
	const lines = [...document.querySelectorAll('.stage .chalk')];
	let written = 2;
	const show = () => {
		lines.forEach((line, i) => { line.hidden = i >= written; });
		button.textContent = written < lines.length ? `Write line ${written + 1}` : 'Start over';
	};
	button.addEventListener('click', () => {
		written = written < lines.length ? written + 1 : 0;
		show();
	});
	button.hidden = false;
	show();
}
