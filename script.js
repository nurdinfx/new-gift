// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const nameModal = document.getElementById('nameModal');
  const nameInput = document.getElementById('nameInput');
  const startBtn = document.getElementById('startBtn');
  const recipientName = document.getElementById('recipientName');
  const letterRecipient = document.getElementById('letterRecipient');
  const stage = document.querySelector('.stage');
  const gift = document.getElementById('gift');
  const bouquet = document.getElementById('bouquet');
  const flowers = document.getElementById('flowers');
  const letter = document.getElementById('letter');
  const hint = document.getElementById('hint');

  // Check if name is already saved
  const savedName = localStorage.getItem('giftRecipientName');
  if (savedName) {
    recipientName.textContent = savedName;
    letterRecipient.textContent = savedName;
    nameModal.classList.add('hidden');
  }

  // Handle name submission
  startBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    if (name) {
      recipientName.textContent = name;
      letterRecipient.textContent = name;
      localStorage.setItem('giftRecipientName', name);
      nameModal.classList.add('hidden');
    } else {
      nameInput.focus();
      nameInput.style.borderColor = '#e34d83';
      setTimeout(() => {
        nameInput.style.borderColor = '#f6d18a';
      }, 500);
    }
  });

  // Allow Enter key to submit
  nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      startBtn.click();
    }
  });

  // Create flowers with bloom animation
  function makeFlower(x, y, size, delay = 0) {
    const flower = document.createElement('div');
    flower.className = 'flower';
    flower.style.left = `calc(50% + ${x}px)`;
    flower.style.bottom = `${y}px`;
    flower.style.transform = `translateX(-50%) scale(${size})`;
    flower.style.animation = `bloom .8s ${delay}s both`;
    
    // Create petals
    for (let i = 0; i < 10; i++) {
      const petal = document.createElement('i');
      petal.className = 'petal';
      petal.style.transform = `rotate(${i * 36}deg) translateY(-7px)`;
      flower.appendChild(petal);
    }
    
    // Create center
    const center = document.createElement('i');
    center.className = 'center';
    flower.appendChild(center);
    flowers.appendChild(flower);
  }

  // Flower positions (x, y, size, delay)
  const flowerPositions = [
    [-75, 174, .75, 0],
    [-25, 207, .9, .08],
    [27, 205, .9, .15],
    [78, 173, .75, .22],
    [-105, 133, .67, .28],
    [-53, 145, .8, .32],
    [0, 158, .85, .38],
    [55, 145, .8, .44],
    [105, 132, .67, .5],
    [-27, 116, .62, .56],
    [28, 115, .62, .62]
  ];

  flowerPositions.forEach(args => makeFlower(...args));

  // Create ambient hearts
  const ambient = document.getElementById('ambient');
  for (let i = 0; i < 40; i++) {
    const heart = document.createElement('span');
    heart.textContent = Math.random() > .45 ? '♡' : '♥';
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${12 + Math.random() * 24}px`;
    heart.style.animationDuration = `${9 + Math.random() * 13}s`;
    heart.style.animationDelay = `${Math.random() * -20}s`;
    ambient.appendChild(heart);
  }

  // Create sparkles
  const sparkles = document.getElementById('sparkles');
  for (let i = 0; i < 40; i++) {
    const dot = document.createElement('span');
    dot.style.left = `${12 + Math.random() * 76}%`;
    dot.style.top = `${18 + Math.random() * 65}%`;
    dot.style.animationDelay = `${Math.random() * 2}s`;
    sparkles.appendChild(dot);
  }

  // Open gift function
  function openGift() {
    stage.classList.add('open');
    gift.classList.remove('pulse');
    
    // Update hint text
    hint.innerHTML = '🌹 Ubaxyadan adiga ayay kuu yihiin 🌹';
    hint.style.color = '#ffd6df';
    hint.style.fontWeight = '600';
    
    // Show letter after animation
    setTimeout(() => {
      letter.classList.add('show');
      letter.setAttribute('aria-hidden', 'false');
      
      // Trigger text animations
      const messageParagraphs = document.querySelectorAll('.message p');
      messageParagraphs.forEach(p => p.style.animationPlayState = 'running');
    }, 2200);
  }

  // Reset gift function
  function resetGift() {
    letter.classList.remove('show');
    letter.setAttribute('aria-hidden', 'true');
    stage.classList.remove('open');
    gift.classList.add('pulse');
    
    // Reset hint
    hint.innerHTML = '👇 Taabo sanduuqa si aad u furto 👇';
    hint.style.color = '#d7a9bd';
    hint.style.fontWeight = '500';
    
    // Reset message animations
    const messageParagraphs = document.querySelectorAll('.message p');
    messageParagraphs.forEach(p => {
      p.style.animation = 'none';
      setTimeout(() => {
        p.style.animation = '';
      }, 10);
    });
  }

  // Close letter function
  function closeLetter() {
    letter.classList.remove('show');
    letter.setAttribute('aria-hidden', 'true');
  }

  // Event listeners
  gift.addEventListener('click', openGift);
  
  document.getElementById('openAgain').addEventListener('click', resetGift);
  
  document.getElementById('closeLetter').addEventListener('click', closeLetter);
  
  // Close letter when clicking outside
  letter.addEventListener('click', (e) => {
    if (e.target === letter) {
      closeLetter();
    }
  });

  // Keyboard accessibility
  document.addEventListener('keydown', (e) => {
    // Close letter with Escape key
    if (e.key === 'Escape' && letter.classList.contains('show')) {
      closeLetter();
    }
  });

  // Add confetti effect when opening gift (optional enhancement)
  function createConfetti() {
    const colors = ['#ff6d9e', '#ffd6df', '#f6c94f', '#ff8eb5'];
    for (let i = 0; i < 50; i++) {
      const confetti = document.createElement('div');
      confetti.style.position = 'fixed';
      confetti.style.width = '10px';
      confetti.style.height = '10px';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.left = '50%';
      confetti.style.top = '50%';
      confetti.style.borderRadius = '50%';
      confetti.style.pointerEvents = 'none';
      confetti.style.zIndex = '100';
      
      document.body.appendChild(confetti);
      
      const angle = (Math.PI * 2 * i) / 50;
      const velocity = 100 + Math.random() * 100;
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity;
      
      confetti.animate([
        { 
          transform: 'translate(0, 0) scale(1)', 
          opacity: 1 
        },
        { 
          transform: `translate(${tx}px, ${ty}px) scale(0)`, 
          opacity: 0 
        }
      ], {
        duration: 1000 + Math.random() * 1000,
        easing: 'cubic-bezier(0, .9, .57, 1)',
      }).onfinish = () => confetti.remove();
    }
  }

  // Add confetti to open gift
  const originalOpenGift = openGift;
  openGift = function() {
    originalOpenGift();
    createConfetti();
  };
});
