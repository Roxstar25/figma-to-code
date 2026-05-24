// Add subtle entrance animation to bars on load
document.querySelectorAll('.chart__bar').forEach((bar, i) => {
  bar.style.opacity = '0';
  bar.style.transform = 'scaleY(0)';
  bar.style.transformOrigin = 'bottom';
  setTimeout(() => {
    bar.style.transition = 'opacity 400ms ease, transform 400ms cubic-bezier(0.4, 0, 0.2, 1)';
    bar.style.opacity = '1';
    bar.style.transform = 'scaleY(1)';
  }, 100 + i * 80);
});
