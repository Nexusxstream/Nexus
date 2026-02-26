const visualStyles = [
  "Wide establishing shot",
  "Over-the-shoulder composition",
  "Low-angle dramatic framing",
  "Handheld close-up",
  "Aerial reveal",
  "Symmetrical centered shot",
  "Neon backlit silhouette",
  "Slow dolly push-in",
];

const emotionalBeats = [
  "uncertainty turns into determination",
  "fear is masked by humor",
  "a fragile alliance forms",
  "the protagonist faces an impossible choice",
  "an old memory reshapes the mission",
  "hope returns at the brink of collapse",
  "a secret changes everyone's goal",
];

const lighting = [
  "cold moonlight",
  "flickering practical lights",
  "golden-hour warmth",
  "harsh high-contrast shadows",
  "rain-soaked neon reflections",
  "dusty sunset haze",
];

function pick(list, seed) {
  return list[seed % list.length];
}

function sentence(input) {
  return input.charAt(0).toUpperCase() + input.slice(1);
}

function buildScene(index, concept, genre, tone) {
  const base = concept.split(" ").filter(Boolean).slice(0, 16).join(" ");
  const seed = (index + 1) * 7 + concept.length + genre.length + tone.length;

  return {
    title: `Scene ${index + 1}`,
    shot: pick(visualStyles, seed),
    beat: sentence(pick(emotionalBeats, seed + 3)),
    lighting: pick(lighting, seed + 6),
    prompt: `${pick(visualStyles, seed + 4)}, ${pick(lighting, seed + 5)}, ${tone.toLowerCase()} ${genre.toLowerCase()} mood, ${base}.`,
    action: `${sentence(base)} — the moment escalates as ${pick(emotionalBeats, seed + 8)}.`,
  };
}

function generateStoryboard({ concept, genre, tone, shots }) {
  return Array.from({ length: shots }, (_, i) => buildScene(i, concept, genre, tone));
}

function renderStoryboard(items) {
  const root = document.getElementById("storyboard");
  root.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
      <h3>${item.title}</h3>
      <p class="meta"><strong>Shot:</strong> ${item.shot}</p>
      <p class="meta"><strong>Lighting:</strong> ${item.lighting}</p>
      <p>${item.action}</p>
      <p class="meta"><strong>Image prompt:</strong> ${item.prompt}</p>
      <p class="meta"><strong>Emotional beat:</strong> ${item.beat}</p>
    `;

    root.appendChild(card);
  });
}

function initializeShotsSelector() {
  const shotsSelect = document.getElementById("shots");

  for (let sceneCount = 3; sceneCount <= 50; sceneCount += 1) {
    const option = document.createElement("option");
    option.value = String(sceneCount);
    option.textContent = `${sceneCount} scenes`;

    if (sceneCount === 6) {
      option.selected = true;
    }

    shotsSelect.appendChild(option);
  }
}

initializeShotsSelector();

document.getElementById("story-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);

  const requestedShots = Number(form.get("shots") || 6);
  const payload = {
    concept: String(form.get("concept") || "").trim(),
    genre: String(form.get("genre") || "Science Fiction"),
    tone: String(form.get("tone") || "Cinematic"),
    shots: Math.min(50, Math.max(3, Number.isFinite(requestedShots) ? requestedShots : 6)),
  };

  if (!payload.concept) {
    return;
  }

  const storyboard = generateStoryboard(payload);
  renderStoryboard(storyboard);

  document.getElementById("result").classList.remove("hidden");
});
