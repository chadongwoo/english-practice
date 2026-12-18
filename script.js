// 상황별 대본입니다. lines는 상대가 차례대로 하는 말이에요.
// 문장을 고치거나 추가하면 대화가 바로 바뀝니다.
const scenarios = {
  cafe: {
    title: "☕ 카페",
    lines: [
      "Hi there! What can I get for you?",
      "Sure. What size would you like?",
      "Is that for here or to go?",
      "Anything else?",
      "That'll be five dollars. Cash or card?",
      "Thank you! Have a nice day.",
    ],
  },
  airport: {
    title: "✈️ 공항",
    lines: [
      "Good morning. May I see your passport, please?",
      "Where are you flying today?",
      "How many bags are you checking in?",
      "Would you like a window seat or an aisle seat?",
      "Here is your boarding pass. Do you have any questions?",
      "All right. Have a great flight!",
    ],
  },
  intro: {
    title: "👋 자기소개",
    lines: [
      "Hi! I'm Alex. What's your name?",
      "Nice to meet you. Where are you from?",
      "What do you do?",
      "What do you like to do in your free time?",
      "That sounds fun! Why are you learning English?",
      "Great talking to you. See you again!",
    ],
  },
  hotel: {
    title: "🏨 호텔",
    lines: [
      "Welcome! Do you have a reservation?",
      "May I have your name, please?",
      "How many nights will you be staying?",
      "Would you like breakfast included?",
      "Here is your room key. Do you need anything else?",
      "Enjoy your stay!",
    ],
  },
  market: {
    title: "🛒 슈퍼마켓",
    lines: [
      "Hello! Can I help you find something?",
      "It's in aisle three. Are you looking for anything else?",
      "Are you ready to check out?",
      "Do you have a membership card?",
      "Would you like a bag?",
      "Your total is twelve dollars. Thank you for shopping with us!",
    ],
  },
};

// 화면에서 자주 쓰는 것들을 찾아둡니다.
const home = document.querySelector("#home");
const chat = document.querySelector("#chat");
const chatTitle = document.querySelector("#chat-title");
const messages = document.querySelector("#messages");
const form = document.querySelector("#form");
const input = document.querySelector("#input");
const send = document.querySelector("#send");
const restart = document.querySelector("#restart");

let current; // 지금 연습 중인 상황
let step; // 상대가 몇 번째 말까지 했는지
let timer; // 상대 답장을 잠깐 기다리는 타이머

// 말풍선 하나를 만들어 붙입니다. who는 "partner" 또는 "me"
function addBubble(text, who) {
  const bubble = document.createElement("div");
  bubble.className = `bubble ${who}`;
  bubble.textContent = text;
  messages.append(bubble);
  messages.scrollTop = messages.scrollHeight;
}

// 입력창을 잠그거나 풉니다.
function setLocked(locked) {
  input.disabled = locked;
  send.disabled = locked;
}

function partnerSpeaks() {
  addBubble(current.lines[step], "partner");
  step += 1;

  // 마지막 말이었다면 대화를 끝냅니다.
  const finished = step === current.lines.length;
  setLocked(finished);
  restart.hidden = !finished;
  form.hidden = finished;
}

function start(scenario) {
  clearTimeout(timer);
  current = scenario;
  step = 0;
  chatTitle.textContent = current.title;
  messages.textContent = "";
  input.value = "";
  home.hidden = true;
  chat.hidden = false;
  partnerSpeaks();
}

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("click", () => start(scenarios[card.dataset.key]));
});

form.addEventListener("submit", (event) => {
  event.preventDefault(); // 페이지가 새로고침되지 않게 막아요

  const text = input.value.trim();
  if (!text || input.disabled) return;

  addBubble(text, "me");
  input.value = "";
  setLocked(true);

  timer = setTimeout(() => {
    partnerSpeaks();
    input.focus();
  }, 600);
});

restart.addEventListener("click", () => start(current));

document.querySelector("#back").addEventListener("click", () => {
  clearTimeout(timer);
  chat.hidden = true;
  home.hidden = false;
});
