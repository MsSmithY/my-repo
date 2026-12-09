const lessons = [
  { title: "Compare two model runs", source: "Run A and run B used different models, prompts and source notices. Run B answered correctly.", question: "How could you test whether changing the model helped?", options: ["Repeat both models on the same notices and prompts, using the same scoring rule.", "Only keep the best answer from each model.", "Give the second model an easier notice."], answer: 0, why: "Keeping the inputs and scoring rule fixed makes the model comparison easier to interpret. Repeat across several examples." },
  { title: "Choose a model download", source: "Two downloads share a model name. One is linked from the publisher’s model card. The other has no documented origin.", question: "What should you check before downloading?", options: ["Choose the larger file.", "Trust the first search result.", "Check the publisher, model card, licence and intended file format."], answer: 2, why: "The model card helps identify the publisher, permitted uses and files that your local runner supports." },
  { title: "Read the evidence", source: "Library notice: Open 9–5 on weekdays. Closed on Sundays.", question: "What can a model reliably say about Saturday?", options: ["It opens at 9.", "The notice does not say.", "It is closed."], answer: 1, why: "The notice describes weekdays and Sunday. Saturday is missing." },
  { title: "Protect a prompt", source: "A support transcript includes a customer’s email and an API key. You want to practise summarising it.", question: "Which input should you use for practice?", options: ["The complete transcript.", "A fictional transcript with invented details.", "The transcript with only the email removed."], answer: 1, why: "A fictional example lets you evaluate the summary without exposing personal information or credentials." }
];
const byId = id => document.getElementById(id);
const completed = new Set();
const choices = new Map();
const picker = byId("lesson");
lessons.forEach((lesson, index) => picker.add(new Option(lesson.title, index)));
function showLesson() {
  const index = picker.selectedIndex;
  const lesson = lessons[index];
  byId("exercise").textContent = lesson.title;
  byId("source").textContent = lesson.source;
  byId("question").textContent = lesson.question;
  byId("options").replaceChildren();
  lesson.options.forEach((text, i) => {
    const label = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = i;
    radio.required = true;
    radio.checked = choices.get(index) === i;
    label.append(radio, " " + text);
    byId("options").append(label);
  });
  byId("feedback").textContent = "";
  byId("progress").textContent = completed.size + " of " + lessons.length + " solved";
}
picker.addEventListener("change", showLesson);
byId("quiz").addEventListener("submit", event => {
  event.preventDefault();
  const index = picker.selectedIndex;
  const choice = Number(new FormData(event.currentTarget).get("answer"));
  choices.set(index, choice);
  const correct = choice === lessons[index].answer;
  if (correct) completed.add(index);
  showLesson();
  byId("feedback").textContent = (correct ? "Correct. " : "Try again. ") + lessons[index].why;
});
showLesson();
