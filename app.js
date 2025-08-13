/* ---------------------------
   CONFIG: the full message
   --------------------------- */
const FULL_MESSAGE = `🎉 Happy Birthday to One of the Coolest Humans I Know! 🎉

I’ve known you for 3 amazing years, and you’ve been a constant source of good vibes, solid advice, and honest feedback. You always try to understand every situation, and somehow make even serious talks feel light.

You’ve got this rare mix of chill vibes and wise energy. Like, one minute we’re laughing over something random, and the next minute you’re dropping life wisdom like a guru. 😂

Thanks for being such a genuine, thoughtful, and fun friend. Wishing you a birthday full of joy, laughter, and all the things you love! 🎂💫`;

/* ---------------------------
   Query DOM
   --------------------------- */
const startBtn   = document.getElementById('startBtn');
const startScreen= document.getElementById('startScreen');
const stage      = document.getElementById('stage');
const popSound   = document.getElementById('popSound');
const bgm        = document.getElementById('bgm');
const messageBox = document.getElementById('messageBox');
const headingEl  = document.getElementById('heading');
const cakeEl     = document.getElementById('cake');
const candlesEl  = document.getElementById('candles');
const knifeEl    = document.getElementById('knife');
const slicePiece = document.getElementById('slicePiece');

/* helpers */
function rand(min,max){return Math.random()*(max-min)+min}
function rndInt(max){return Math.floor(Math.random()*max)}
function wait(ms){return new Promise(res=>setTimeout(res,ms))}

/* create balloons */
function spawnBalloons(count=18){
  for(let i=0;i<count;i++){
    const b = document.createElement('div');
    b.className='balloon';
    b.style.left = rand(5,90)+'vw';
    b.style.background = `linear-gradient(180deg, hsl(${rand(0,360)},90%,70%), hsl(${rand(0,360)},70%,50%))`;
    b.style.width = rand(28,48)+'px';
    b.style.height = (parseFloat(b.style.width)*1.2)+'px';
    b.style.bottom = '-180px';
    b.style.animation = `floatUp ${rand(4.8,7)}s linear forwards`;
    b.style.zIndex = 30;
    document.body.appendChild(b);
    setTimeout(()=>b.remove(), (parseFloat(b.style.animation.match(/[\d\.]+/))||6)*1000 + 600);
  }
}

/* confetti */
function spawnConfettiBurst(count=30){
  for(let i=0;i<count;i++){
    const c = document.createElement('div');
    c.className='confetti';
    c.style.left = rand(0,100)+'vw';
    c.style.background = `hsl(${rand(0,360)},85%,60%)`;
    c.style.width = rand(6,10)+'px';
    c.style.height = rand(8,14)+'px';
    c.style.top = '-10vh';
    c.style.transform = `translateY(0) rotate(${rand(0,360)}deg)`;
    c.style.animation = `confettiFall ${rand(2.6,4.2)}s cubic-bezier(.2,.8,.2,1) forwards`;
    c.style.zIndex = 40;
    document.body.appendChild(c);
    setTimeout(()=>c.remove(), (parseFloat(c.style.animation.match(/[\d\.]+/))||3.2)*1000 + 600);
  }
}

/* candle flicker subtle randomization */
function tinyFlicker(){
  const flames = document.querySelectorAll('.flame');
  flames.forEach((f, i) => {
    f.style.animationDelay = (i * 0.07) + 's';
    f.style.opacity = 0.9 + Math.random()*0.12;
  });
}

/* create smoke puffs above each candle */
function puffSmoke(candle){
  const puffCount = 2 + rndInt(2);
  for(let i=0;i<puffCount;i++){
    const s = document.createElement('div');
    s.className = 'smoke';
    s.style.left = '50%';
    s.style.top = (-10 - rndInt(6)) + 'px';
    s.style.animationDelay = (i * 80) + 'ms';
    candle.appendChild(s);
    setTimeout(()=>s.remove(), 1300);
  }
}

function blowOutCandles(){
  candlesEl.classList.add('blown');
  Array.from(candlesEl.querySelectorAll('.candle')).forEach(puffSmoke);
}

/* knife cut animation */
async function cutCake(){
  knifeEl.classList.add('cutting');
  await wait(900);
  knifeEl.classList.remove('cutting');
}

/* slice lift */
async function liftSlice(){
  slicePiece.classList.add('active');
  await wait(1100);
}

/* 🎉 emoji bursts from left and right */
function spawnEmojiBursts(totalEachSide=14){
  const nowTop = rand(42,68);
  for(let i=0;i<totalEachSide;i++){
    const leftEmoji = document.createElement('div');
    leftEmoji.className = 'emoji from-left';
    leftEmoji.textContent = '🎉';
    leftEmoji.style.top = (nowTop + rand(-8,8)) + 'vh';
    leftEmoji.style.fontSize = rand(18,30)+'px';
    leftEmoji.style.animation = `emojiBurstLeft ${rand(1,1.4)}s ease-out forwards`;
    document.body.appendChild(leftEmoji);

    const rightEmoji = document.createElement('div');
    rightEmoji.className = 'emoji from-right';
    rightEmoji.textContent = '🎉';
    rightEmoji.style.top = (nowTop + rand(-8,8)) + 'vh';
    rightEmoji.style.fontSize = rand(18,30)+'px';
    rightEmoji.style.animation = `emojiBurstRight ${rand(1,1.4)}s ease-out forwards`;
    document.body.appendChild(rightEmoji);

    const lDur = (parseFloat(leftEmoji.style.animation.match(/[\d\.]+/))||1.2)*1000 + 300;
    const rDur = (parseFloat(rightEmoji.style.animation.match(/[\d\.]+/))||1.2)*1000 + 300;
    setTimeout(()=>leftEmoji.remove(), lDur);
    setTimeout(()=>rightEmoji.remove(), rDur);
  }
}

/* typewriter but word-by-word (slow) */
function typeWords(msg, speedMs=260){
  messageBox.textContent=''; messageBox.style.opacity=1; messageBox.style.transform='translateY(0)';
  const words = msg.split(/\s+/);
  let i = 0;
  function next(){
    if(i >= words.length) return;
    messageBox.textContent += (i===0 ? '' : ' ') + words[i];
    i++;
    const last = words[i-1];
    const extra = /[.!?]$/.test(last) ? 450 : (last.length>8 ? 120 : 0);
    setTimeout(next, speedMs + extra);
  }
  next();
}

/* show heading with fade */
function revealHeading(){
  headingEl.style.opacity = 1;
  headingEl.style.transform = 'translateY(0)';
}

/* sequence on click */
startBtn.addEventListener('click', async () => {
  // hide start screen, show stage
  startScreen.style.display = 'none';
  stage.style.display = 'flex';

  // user triggered — play sounds
  try{ popSound.currentTime = 0; await popSound.play(); } catch(e){}
  try{ bgm.volume = 0.25; bgm.currentTime = 0; await bgm.play(); } catch(e){}

  // step 1: balloons and confetti
  spawnBalloons(20);
  spawnConfettiBurst(28);
  setTimeout(()=>{ spawnConfettiBurst(18); spawnBalloons(8); }, 700);
  setTimeout(()=>{ spawnConfettiBurst(16); }, 1400);

  // subtle flame flicker before blowout
  tinyFlicker();

  // show cake bounce
  cakeEl.style.opacity = 1;
  cakeEl.style.transition = 'transform .6s cubic-bezier(.2,.9,.25,1)';
  cakeEl.style.transform = 'translateY(0) scale(1)';
  cakeEl.animate([
    { transform: 'translateY(6px) scale(.98)' },
    { transform: 'translateY(0) scale(1)' }
  ], { duration: 900, iterations: 2, easing: 'ease-out' });

  // 1) After 1.2s: blow out candles
  await wait(1200);
  blowOutCandles();

  // 2) Knife cuts through cake
  await wait(300);
  await cutCake();

  // 3) Lift out a slice
  await wait(120);
  await liftSlice();

  // optional little pop on slice
  try{ popSound.currentTime = 0; popSound.play(); } catch(e){}

  // 4) 🎉 emoji bursts
  spawnEmojiBursts(14);

  // 5) Reveal heading and then message
  await wait(350);
  revealHeading();
  await wait(700);
  typeWords(FULL_MESSAGE, 260);
});