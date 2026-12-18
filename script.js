// 상황 카드 3개와 안내 문구 자리를 찾아둡니다.
const cards = document.querySelectorAll(".card");
const message = document.querySelector("#message");

// 카드를 하나씩 살펴보며 "클릭하면 할 일"을 정해줍니다.
cards.forEach((card) => {
  card.addEventListener("click", () => {
    // 이전에 고른 카드의 표시를 모두 지웁니다.
    cards.forEach((other) => {
      other.classList.remove("selected");
      other.setAttribute("aria-pressed", "false");
    });

    // 지금 누른 카드만 선택 표시를 합니다.
    card.classList.add("selected");
    card.setAttribute("aria-pressed", "true");

    message.textContent = `'${card.dataset.name}' 상황을 골랐어요. 대화 연습은 다음 단계에서 만들어요!`;
  });
});
