# Local LLM Lab

I’m learning to run small language models on my computer, check their answers, and build good security habits as I go.

## First session

1. Install and open [Ollama](https://docs.ollama.com/quickstart).
2. Open a terminal and start a small local model. The first run downloads the model.

   ```bash
   ollama run llama3.2:1b
   ```

3. Try this prompt with a fictional notice:

   > Summarise this notice and say what it tells you about Saturday hours. Use only the notice and say “not specified” if a detail is missing. Notice: The library opens at 9 a.m. and closes at 5 p.m. on weekdays. It is closed on Sundays.

4. Compare the answer with the notice. Check whether it got the weekday hours right and left Saturday unspecified. Start a new chat and try again with one change to the wording.

## Security habits

- Use fictional text while learning. Keep passwords, API keys and personal files out of prompts and out of this public repository.
- Choose a local model and keep the Ollama API at its default local address, `127.0.0.1:11434`. GitHub is for sharing the practice notes. The model runs on your computer. [Ollama local FAQ](https://docs.ollama.com/faq)
- Check model output before you act on it or share it. For this exercise, the notice is the source of truth.

## Record what you learned

For each run, jot down the model tag, what you changed in the prompt, one thing the model got right, and any detail it invented or missed. A couple of sentences is enough.

## Next exercise

[Download a Qwen 3B model from Hugging Face](hugging-face.md) and compare its answers with the model from the first session.

## Browser exercises

Download the repository and open `lab/index.html` in a browser. Choose an exercise,
read its source, select an answer and check the explanation. Switching exercises keeps
your progress until you reload the page. The exercises work offline without a model or API key.
