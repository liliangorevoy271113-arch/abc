const variants = {
  hair: ['hair-style1', 'hair-style2', 'hair-style3'],
  top: ['top-style1', 'top-style2', 'top-style3'],
  bottom: ['bottom-style1', 'bottom-style2', 'bottom-style3'],
  shoes: ['shoes-style1', 'shoes-style2', 'shoes-style3'],
};

const names = {
  hair: ['שיער ורוד', 'שיער סגול', 'שיער חום'],
  top: ['חולצה צהובה', 'חולצה כחולה', 'חולצה ירוקה'],
  bottom: ['חצאית ורודה', 'חצאית אדומה', 'חצאית כחולה'],
  shoes: ['נעליים שחורות', 'נעליים לבנות', 'נעליים צהובות'],
};

const state = {
  hair: 0,
  top: 0,
  bottom: 0,
  shoes: 0,
};

function changeCloth(category, index) {
  state[category] = index % variants[category].length;
  updateAppearance(category);
  updateScore();
}

function updateAppearance(category) {
  const element = document.getElementById(category);
  element.className = `item ${category} ${variants[category][state[category]]}`;
}

function updateScore() {
  const score = document.getElementById('score');
  score.textContent = `בחרת: ${names.hair[state.hair]}, ${names.top[state.top]}, ${names.bottom[state.bottom]} ו-${names.shoes[state.shoes]}.`; 
}

function resetGame() {
  state.hair = 0;
  state.top = 0;
  state.bottom = 0;
  state.shoes = 0;
  updateAppearance('hair');
  updateAppearance('top');
  updateAppearance('bottom');
  updateAppearance('shoes');
  document.getElementById('score').textContent = 'בחרי פריטים כדי להלביש את הילדה.';
}

window.addEventListener('DOMContentLoaded', () => {
  updateScore();
});
