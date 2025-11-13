const reasons = [
  '🌷 Her voice sounds like a melody!',
  '🍓 She makes everyone smile effortlessly!',
  '🐾 She’s just naturally the definition of imut!',
  '🧁 She’s sweeter than cupcakes!',
  '🌈 She brightens even the dullest day!',
  '💫 Every little thing she does is magical!',
  '🌻 Her aura is pure sunshine energy!',
  '🩷 She’s the main character in the cutest way!'
];

document.getElementById('add-btn').addEventListener('click', () => {
  const container = document.getElementById('reasons-container');
  const div = document.createElement('div');
  div.className = 'reason';
  div.textContent = reasons[Math.floor(Math.random() * reasons.length)];
  container.appendChild(div);

  div.animate(
    [
      { transform: 'scale(0.5)', opacity: 0 },
      { transform: 'scale(1)', opacity: 1 }
    ],
    { duration: 400, easing: 'ease-out' }
  );
});
