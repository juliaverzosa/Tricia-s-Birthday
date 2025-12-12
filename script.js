// ---------- Index page logic ----------
document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('bday-form');
  const feedback = document.getElementById('feedback');

  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const val = (document.getElementById('bday').value || '').trim();
      const normalized = val.replace(/[^0-9]/g,'');
      if(normalized === '1213'){
        feedback.style.color = '#0b6f2f';
        feedback.textContent = 'Yay! Redirecting to your surprise...';
        setTimeout(()=> window.location.href = 'surprise.html', 700);
      } else {
        feedback.style.color = '#b02a37';
        feedback.textContent = "Hmm, that doesn't look right — try MM/DD (e.g. 12/13).";
      }
    });
  }

  // ---------- Surprise page logic ----------
const bgMusic = document.getElementById('bg-music');
if(bgMusic){
  bgMusic.volume = 1.0;
  // Play on user interaction if autoplay blocked
  const playMusic = () => {
    bgMusic.play().catch(()=>{});
    document.removeEventListener('click', playMusic);
  };
  document.addEventListener('click', playMusic);
}

  // Start balloons, confetti, sparkles
  setInterval(createBalloon, 600);
  requestAnimationFrame(runConfettiContinuous);
  setInterval(createSparkle, 200);
});


// ---------- Simple carousel ----------
const photos = [
  'assets/images/tr0.jpeg','assets/images/tr01.jpeg','assets/images/tr02.jpeg',
  'assets/images/tr03.jpeg','assets/images/tr04.jpeg','assets/images/tr1.jpeg',
  'assets/images/tr2.jpg','assets/images/tr3.jpg','assets/images/tr4.jpg',
  'assets/images/tr5.jpg','assets/images/tr6.jpg','assets/images/tr7.jpg',
  'assets/images/tr8.jpg','assets/images/tr9.jpeg','assets/images/tr10.jpg',
  'assets/images/tr11.jpeg','assets/images/tr12.jpeg','assets/images/tr13.jpeg',
  'assets/images/tr14.jpeg','assets/images/tr15.jpg','assets/images/tr16.jpg',
  'assets/images/tr17.jpg','assets/images/tr18.jpg','assets/images/tr19.jpg',
  'assets/images/tr20.jpg','assets/images/tr21.jpg','assets/images/tr22.jpg'
];
let photoIndex = 0;
const photoEl = document.getElementById('photo');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
if(photoEl){
  function showPhoto(i){
    photoIndex = (i + photos.length) % photos.length;
    photoEl.src = photos[photoIndex];
  }
  if(prev) prev.addEventListener('click', ()=> showPhoto(photoIndex - 1));
  if(next) next.addEventListener('click', ()=> showPhoto(photoIndex + 1));
}


// ---------- BALLOONS ----------
const balloonColors = ["c1","c2","c3","c4","c5","c6"];
function createBalloon(){
  const balloon = document.createElement('div');
  balloon.classList.add('balloon');
  balloon.classList.add(balloonColors[Math.floor(Math.random()*balloonColors.length)]);
  balloon.style.left = Math.random()*100+'vw';
  balloon.style.animationDuration = (10 + Math.random()*4)+'s';

  // Balloon click = pop
  balloon.addEventListener('click', ()=>{
    const popSound = document.getElementById('pop-sound');
    if(popSound){
      popSound.currentTime = 0;
      popSound.play();
    }

    // Add pop animation
    balloon.classList.add('pop');

    // Remove balloon from DOM after pop animation
    balloon.addEventListener('animationend', ()=> balloon.remove());
  });

  document.body.appendChild(balloon);

  // Auto-remove balloon after 15s
  setTimeout(()=> balloon.remove(), 15000);
}


// ---------- CONFETTI ----------
const confettiColors = ['#ffffff','#b3e5fc','#81d4fa','#4fc3f7','#29b6f6','#03a9f4'];
function runConfettiPiece(){
  const el = document.createElement('div');
  el.classList.add('confetti');
  el.style.left = Math.random()*100+'vw';
  const size = 4 + Math.random()*8;
  el.style.width = el.style.height = size+'px';
  el.style.background = confettiColors[Math.floor(Math.random()*confettiColors.length)];
  el.style.opacity = 0.4 + Math.random()*0.8;

  document.body.appendChild(el);

  const duration = 3500 + Math.random()*2000;
  el.animate([
    { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
    { transform: `translateY(${window.innerHeight+200}px) rotate(${Math.random()*720}deg)`, opacity: 0.3 }
  ], { duration, easing: 'linear' });

  setTimeout(()=> el.remove(), duration+100);
}
function runConfettiContinuous(){
  runConfettiPiece();
  requestAnimationFrame(runConfettiContinuous);
}


// ---------- SPARKLES ----------
function createSparkle(){
  const sparkle = document.createElement('div');
  sparkle.classList.add('sparkle');
  sparkle.style.left = Math.random()*100+'vw';
  sparkle.style.top = Math.random()*100+'vh';
  sparkle.style.animationDuration = (1.5 + Math.random()*2)+'s';
  document.body.appendChild(sparkle);
  setTimeout(()=> sparkle.remove(), 3000);
}
