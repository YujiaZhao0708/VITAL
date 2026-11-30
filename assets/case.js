const video = document.querySelector("#case-video");
const timeline = document.querySelector("#case-timeline");
const buttons = Array.from(timeline.querySelectorAll("button"));
const schematic = document.querySelector("#case-schematic");
const readings = [
  document.querySelector("#case-human"),
  document.querySelector("#case-c0"),
  document.querySelector("#case-c2"),
];
const phases = [
  [
    "A cyclist approaches the interaction zone from the roadside.",
    "The cyclist approaches the interaction zone.",
    "A cyclist is near the right side.",
    "A cyclist is near the road boundary.",
  ],
  [
    "The lead SUV obscures the cyclist.",
    "The cyclist is occluded.",
    "Attributes the swerve to a parked vehicle without visual support.",
    "Reports the occlusion and the visible swerve.",
  ],
  [
    "The lead SUV swerves while the cyclist is occluded.",
    "The lead SUV swerves during the occlusion.",
    "Attributes the swerve to a parked vehicle without visual support.",
    "Reports the occlusion and the visible swerve.",
  ],
  [
    "The cyclist reappears in the path of the ego vehicle.",
    "The cyclist reappears late and the conflict becomes critical.",
    "Calls the collision unavoidable, leaving a gap in the causal chain.",
    "Links the late exposure to the limited reaction window.",
  ],
  [
    "The ego vehicle and cyclist reach the critical conflict.",
    "The cyclist reappears late and the conflict becomes critical.",
    "Calls the collision unavoidable, leaving a gap in the causal chain.",
    "Links the late exposure to the limited reaction window.",
  ],
];
let currentPhase = 0;

function showMilestone() {
  const active = buttons.findLastIndex(button => Number(button.dataset.time) <= video.currentTime + 0.025);
  if (active === currentPhase || active < 0) return;
  currentPhase = active;
  const [alt, ...notes] = phases[active];
  schematic.src = `assets/fig10-schematic-${active}.png`;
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
