const nounInput = document.getElementById('noun');
const verbInput = document.getElementById('verb');
const adjectiveInput = document.getElementById('adjective');
const output = document.getElementById('story-output');

const template =
  'Once upon a time, there was a very <strong>{adjective}</strong> <strong>{noun}</strong> who loved to <strong>{verb}</strong> all day.';

function updateStory() {
  const noun = nounInput.value.trim() || '{noun}';
  const verb = verbInput.value.trim() || '{verb}';
  const adjective = adjectiveInput.value.trim() || '{adjective}';

  const story = template
    .replace(/\{noun\}/g, noun)
    .replace(/\{verb\}/g, verb)
    .replace(/\{adjective\}/g, adjective);

  output.innerHTML = story;
}

nounInput.addEventListener('input', updateStory);
verbInput.addEventListener('input', updateStory);
adjectiveInput.addEventListener('input', updateStory);

