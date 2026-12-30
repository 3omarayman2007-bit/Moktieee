const title = document.querySelector('.title');
if (title) {
  const text = 'I Have Something'.split('');
  title.innerHTML = text
    .map((ch) =>
      ch !== ' '
        ? `<span>${ch}</span>`
        : `<span style="margin-right: 20px;">&#8203;</span>`
    )
    .join('');

  const textElements = title.querySelectorAll('span');
  textElements.forEach((element) => {
    const randomDelay = Math.random() * 3;
    element.style.animationDelay = `${randomDelay}s`;
  });
}