// ----- Preloader Logic -----
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => { // Add a small delay for a smoother effect
    preloader.classList.add('hidden');
  }, 1000);
});


// ----- Confetti Animation -----
// ----- Confetti Animation -----
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let W = window.innerWidth, H = window.innerHeight;
canvas.width = W; canvas.height = H;

const confettiCount = 120;
const confettiColors = ['#ff6f91', '#ffe985', '#e0aaff', '#b3ffae', '#ffb347'];
let confetti = [];

function randomConfetti() {
  return {
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 8 + 4,
    d: Math.random() * confettiCount,
    color: confettiColors[Math.floor(Math.random()*confettiColors.length)],
    tilt: Math.floor(Math.random() * 12) - 6,
    tiltAngle: 0,
    tiltAngleInc: (Math.random() * 0.07) + .05
  };
}
for(let i=0;i<confettiCount;i++) confetti.push(randomConfetti());
function drawConfetti() {
  ctx.clearRect(0,0,W,H);
  for(let i=0; i<confetti.length; i++) {
    let c = confetti[i];
    ctx.beginPath();
    ctx.lineWidth = c.r;
    ctx.strokeStyle = c.color;
    ctx.moveTo(c.x + c.tilt + c.r/2, c.y);
    ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.r/2);
    ctx.stroke();
  }
  updateConfetti();
}
function updateConfetti() {
  for(let i=0;i<confetti.length;i++){
    let c = confetti[i];
    c.y += (Math.cos(c.d) + 3 + c.r/2)/2;
    c.x += Math.sin(0.01*c.d);
    c.tiltAngle += c.tiltAngleInc;
    c.tilt = Math.sin(c.tiltAngle- (i%5)) * 8;
    // Reset confetti if out of screen
    if(c.y > H){
      confetti[i]=randomConfetti();
      confetti[i].y=0;
    }
  }
}
setInterval(drawConfetti, 25);
window.addEventListener('resize',()=>{
  W=window.innerWidth; H=window.innerHeight;
  canvas.width=W; canvas.height=H;
});

// ----- Balloon Animation -----
function makeBalloons() {
  let balloonArea = document.querySelector('.balloon-area');
  for(let i=1;i<=5;i++){
    let b = document.createElement('div');
    b.className = 'balloon';
    balloonArea.appendChild(b);
  }
}
makeBalloons();

// ----- Firebase Setup -----
const firebaseConfig = {
  apiKey: "PASTE-YOUR-API-KEY-HERE",
  authDomain: "PASTE-YOUR-AUTHDOMAIN-HERE",
  projectId: "PASTE-YOUR-PROJECTID-HERE",
  storageBucket: "PASTE-YOUR-STORAGEBUCKET-HERE",
  messagingSenderId: "PASTE-YOUR-MESSAGINGSENDERID-HERE",
  appId: "PASTE-YOUR-APPID-HERE"
};
// 1. Go to https://console.firebase.google.com/
// 2. Create a project
// 3. Add a web app, copy config above!

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// ----- RSVP Form Logic -----
document.getElementById('rsvp-form').addEventListener('submit', async function(e){
  e.preventDefault();
  let name = document.getElementById('name').value.trim();
  let phone = document.getElementById('phone').value.trim();
  let msg = document.getElementById('msg').value.trim();

  if(name.length<2 || phone.length<6){
    document.getElementById('status').textContent = "Please fill in your details!";
    return;
  }

  document.getElementById('status').textContent = "Sending...";
  try {
    await db.collection('rsvp').add({
      name: name,
      phone: phone,
      msg: msg,
      time: new Date().toISOString()
    });
    document.getElementById('status').textContent = "🎊 RSVP Received! See you at the party!";
    document.getElementById('rsvp-form').reset();
  } catch(err){
    document.getElementById('status').textContent = "Error! Please try again.";
  }
});