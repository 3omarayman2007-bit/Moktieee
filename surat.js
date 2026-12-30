(function () {
  var envelope = document.getElementById('envelope');
  var page = document.getElementById('suratPage');
  var letterText = document.getElementById('letterText');

  if (!envelope || !letterText) return;

  var message = [
    '1. Malk, I wanted to write this down to express everything inside my heart for you.',
    '2. From the very first day you entered my life, everything around me changed and took on a whole new meaning.',
    '3. You have a special way of lighting up any room you walk into, filling it with joy and warmth.',
    '4. Your laugh is honestly the most beautiful thing I have ever seen in this entire world.',
    '5. The second I hear your voice laughing, all my worries and the exhaustion of the day vanish instantly.',
    '6. I adore the sparkle in your eyes whenever you talk passionately about the things you love.',
    '7. Being with you feels unbelievably comfortable, like I’m finally home in the safest place on earth.',
    '8. You aren’t just my girlfriend, Malk; you are my best friend and the one who always supports and encourages me.',
    '9. I deeply admire your kind heart, your loyalty, and how genuinely you care for everyone around you.',
    '10. Every single conversation we have, whether it’s deep and serious or full of jokes and laughter, is a memory I keep close to my heart.',
    '11. You understand me without me even having to speak, in a way no one else ever could.',
    '12. Even on my hardest days, just feeling that you have my back gives me the energy and strength to face anything.',
    '13. I catch myself smiling on my own like a kid the moment your name pops up on my phone screen.',
    '14. You taught me what real love actually means—pure, unconditional, and without limits.',
    '15. I love all your little details and quirks that set you apart and make you the one-of-a-kind Malk.',
    '16. No matter how much time we spend together, I never get enough of you, and time just flies by.',
    '17. And when we’re apart, you’re the first thought on my mind when I wake up, and the last thing I think about before I fall asleep.',
    '18. You turn the simplest, most ordinary moments into unforgettable memories.',
    '19. Every day I’m amazed by your beauty even more—the beauty of your soul and personality even before your looks.',
    '20. Thank you for always being patient with me and loving me just as I am.',
    '21. With you, and only you, I never have to pretend or hide anything inside me.',
    '22. Having you in my life makes me want to become a better, more successful person every day just to deserve you.',
    '23. Whenever I remember our moments together, I thank God that we met and that you became mine.',
    '24. Whenever I picture my future, you are the foundation and the very first thing in all my plans.',
    '25. I promise I will always stay by your side and have your back, through the good times and the tough ones.',
    '26. I want to always be the reason behind your happiness, just like you are the reason I smile every single day.',
    '27. Nothing in this world compares to the peace I feel whenever I’m holding your hand.',
    '28. You are truly the greatest blessing God has ever sent into my life, Malk.',
    '29. Words will never be enough to describe how precious you are to my heart.',
    '30. I love you today, tomorrow, and until the very last day of my life.'
  ].join('\n\n');

  var opened = false;

  function open() {
    if (opened) return;
    opened = true;
    if (page) page.classList.add('open');
    envelope.classList.add('open');
    if (window.spawnConfetti) window.spawnConfetti(120);
    typeLetter();
  }

  function typeLetter() {
    var i = 0;
    letterText.style.whiteSpace = 'pre-line';
    letterText.textContent = '';

    function step() {
      if (i < message.length) {
        letterText.textContent += message[i];
        i++;
        setTimeout(step, 12);
      }
    }

    setTimeout(step, 250);
  }

  envelope.addEventListener('click', open);
  envelope.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open();
    }
  });
})();