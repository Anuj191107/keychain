const arcadeGames = [
  {id:"tetris",name:"Tetris",emoji:"🧩",type:"classic",time:"5–15 MIN",players:"1 PLAYER",desc:"Stack falling blocks, clear lines and keep the board from filling up."},
  {id:"pacman",name:"Maze Munch",emoji:"👾",type:"classic",time:"5–15 MIN",players:"1 PLAYER",desc:"A classic maze chase: collect dots, dodge ghosts and grab power pellets."},
  {id:"snake",name:"Snake",emoji:"🐍",type:"quick",time:"2–5 MIN",players:"1 PLAYER",desc:"Eat, grow and avoid your own tail. The old-school classic."},
  {id:"memory",name:"Memory Match",emoji:"🃏",type:"quick",time:"2–5 MIN",players:"1 PLAYER",desc:"Flip the cards and find every matching pair."},
  {id:"chicken",name:"Chicken Crossing",emoji:"🐔",type:"long",time:"5–15 MIN",players:"1–5 PASS & PLAY",desc:"Cross busy lanes, dodge traffic and see who gets furthest."},
  {id:"reaction",name:"Reaction Rush",emoji:"⚡",type:"quick",time:"1–3 MIN",players:"1–5 PASS & PLAY",desc:"Wait for the signal, then tap as quickly as you can."},
  {id:"breakout",name:"Brick Breaker",emoji:"🧱",type:"quick",time:"3–8 MIN",players:"1 PLAYER",desc:"Keep the ball alive and clear the colourful wall."},
  {id:"2048",name:"2048",emoji:"🔢",type:"quick",time:"3–10 MIN",players:"1 PLAYER",desc:"Slide matching numbers together and build the biggest tile."}
];
const partyGames = [
  {id:"snakes",name:"Snakes & Ladders",emoji:"🎲",time:"10–20 MIN",players:"2–5 PLAYERS",desc:"Roll the dice, climb ladders, avoid snakes and race to 100."},
  {id:"ludo",name:"Ludo",emoji:"🔴",time:"15–30 MIN",players:"2–4 PLAYERS",desc:"Bring all four tokens home. A custom local board for your group."},
  {id:"chess",name:"Chess",emoji:"♟️",time:"10–30 MIN",players:"2 PLAYERS",desc:"The timeless strategy game. Take turns on one device."},
  {id:"chicken",name:"Chicken Crossing",emoji:"🐔",time:"5–15 MIN",players:"2–5 PLAYERS",desc:"Take turns crossing the road. Furthest safe crossing wins."},
  {id:"memory-party",name:"Memory Face-off",emoji:"🧠",time:"5–10 MIN",players:"2–5 PLAYERS",desc:"Take turns finding pairs. Most matches wins."},
  {id:"reaction-party",name:"Reaction Relay",emoji:"🚦",time:"2–5 MIN",players:"2–5 PLAYERS",desc:"A quick-fire reaction tournament. Fastest player takes the round."}
];
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
let currentGame = null;

function card(game, party=false) {
  return `<article class="game-card" data-type="${game.type||"party"}"><div class="game-art"><span class="art-emoji">${game.emoji}</span></div><div class="game-card-body"><span class="card-meta">${game.time}</span><h3>${game.name}</h3><p>${game.desc}</p><div class="card-bottom"><span class="player-tag">${game.players}</span><button class="play-button" data-play="${game.id}" data-party="${party}">PLAY ↗</button></div></div></article>`;
}
function renderGames(filter="all") {
  $("#arcade-grid").innerHTML = arcadeGames.filter(g=>filter==="all"||g.type===filter).map(g=>card(g)).join("");
  $("#party-grid").innerHTML = partyGames.map(g=>card(g,true)).join("");
}
function showView(view) {
  $$(".view-section").forEach(s=>s.classList.toggle("active",s.id===`view-${view}`));
  $$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  $("#hero").style.display = view==="arcade" ? "grid" : "none";
  window.scrollTo({top:0,behavior:"smooth"});
}
$$("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
$("[data-home]").addEventListener("click",e=>{e.preventDefault();showView("arcade")});
$$("[data-filter]").forEach(b=>b.addEventListener("click",()=>{$$("[data-filter]").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");renderGames(b.dataset.filter)}));
document.addEventListener("click",e=>{
  const btn=e.target.closest("[data-play]");
  if(btn) openGame(btn.dataset.play,btn.dataset.party==="true");
});
function openGame(id,party=false) {
  currentGame={id,party};
  $("#game-modal").hidden=false;
  document.body.style.overflow="hidden";
  $("#game-stage").innerHTML="";
  $("#game-title").textContent=({tetris:"Tetris",pacman:"Maze Munch",snake:"Snake",memory:"Memory Match",chicken:"Chicken Crossing",reaction:"Reaction Rush",breakout:"Brick Breaker","2048":"2048",snakes:"Snakes & Ladders",ludo:"Ludo",chess:"Chess","memory-party":"Memory Face-off","reaction-party":"Reaction Relay"})[id]||id;
  $("#game-kicker").textContent=party?"PARTY TABLE":"ARCADE CABINET";
  $("#game-instructions").textContent="Use the controls shown in the game. On phones, tap the on-screen controls. Scores and game progress stay on this device.";
  $("#game-status").textContent="Ready when you are.";
  GameHub.start(id,party);
}
function closeGame(){GameHub.stop();$("#game-modal").hidden=true;document.body.style.overflow=""}
$("#close-game").addEventListener("click",closeGame);
$("#game-modal").addEventListener("click",e=>{if(e.target.id==="game-modal")closeGame()});
$("#restart-game").addEventListener("click",()=>{if(currentGame)openGame(currentGame.id,currentGame.party)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#game-modal").hidden)closeGame()});
renderGames();

if("serviceWorker" in navigator && location.protocol!=="file:") {
  window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
}
let deferredPrompt;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("#install-app").hidden=false});
$("#install-app").addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();deferredPrompt=null;$("#install-app").hidden=true});
