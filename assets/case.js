const video = document.querySelector("#case-video");
const timeline = document.querySelector("#case-timeline");
const buttons = Array.from(timeline.querySelectorAll("button"));
const schematic = document.querySelector("#case-schematic");
const readings = [
  document.querySelector("#case-human"),
  document.querySelector("#case-c0"),
  document.querySelector("#case-c2"),
];
const occlusionNotes = [
  "Occlusion hides the interaction that prompts the lead SUV to swerve.",
  "Attributes the SUV’s swerve to a parked vehicle without visual support.",
  "Occlusion blocks direct detection. The lead SUV executes an evasive swerve.",
];
const criticalNotes = [
  "The cyclist reappears late and the conflict becomes critical.",
  "Calls the collision unavoidable, leaving a gap in the causal chain.",
  "Anticipates late cyclist exposure. The collision occurs after the reaction window has passed.",
];
const phases = [
  [
    "A cyclist approaches the interaction zone from the roadside.",
    "The cyclist approaches the interaction zone.",
    "A cyclist is near the right side.",
    "A cyclist is near the road boundary.",
  ],
  ["The lead SUV obscures the cyclist.", ...occlusionNotes],
  ["The lead SUV swerves as the cyclist emerges from occlusion.", ...occlusionNotes],
  ["The cyclist reappears in the path of the ego vehicle.", ...criticalNotes],
  ["The ego vehicle and cyclist reach the critical conflict.", ...criticalNotes],
];
let currentPhase = 0;

function showMilestone() {
  const active = buttons.findLastIndex(button => Number(button.dataset.time) <= video.currentTime + 0.025);
  if (active === currentPhase || active < 0) return;
  currentPhase = active;
  const [alt, ...notes] = phases[active];
  schematic.src = `assets/fig10-schematic-${active}.png?v=manuscript`;
  schematic.alt = alt;
  readings.forEach((field, index) => {
    field.textContent = notes[index];
  });
  buttons.forEach((button, index) => {
    button.setAttribute("aria-pressed", String(index === active));
  });
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    video.pause();
    video.currentTime = Number(button.dataset.time) + 0.05;
    showMilestone();
  });
}

video.addEventListener("timeupdate", showMilestone);
video.addEventListener("seeked", showMilestone);
timeline.hidden = false;
