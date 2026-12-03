# Download a Qwen 3B model from Hugging Face

This example uses [Qwen2.5-3B-Instruct](https://huggingface.co/Qwen/Qwen2.5-3B-Instruct-GGUF), published by Qwen. A GGUF file contains the model data for local runners such as Ollama. The `Q4_K_M` version is compressed and downloads as one file of about 2.1 GB.

## Download in your browser

1. Open the [model’s file list](https://huggingface.co/Qwen/Qwen2.5-3B-Instruct-GGUF/tree/main).
2. Select `qwen2.5-3b-instruct-q4_k_m.gguf` and click **Download**. This public file is available without signing in.
3. Save the file in a folder such as `qwen-lab`, outside your GitHub project folder. Keep the original file name.

## Download from a terminal

If you prefer the terminal, install the [Hugging Face CLI](https://huggingface.co/docs/huggingface_hub/en/guides/cli). Run this from your home folder to download the same file into `qwen-lab`.

```bash
hf download Qwen/Qwen2.5-3B-Instruct-GGUF qwen2.5-3b-instruct-q4_k_m.gguf --local-dir qwen-lab
```

## Optional: try it in Ollama

Create a plain-text file named `Modelfile`, with no extension, in the same folder as the downloaded GGUF. Give it this one line.

```text
FROM ./qwen2.5-3b-instruct-q4_k_m.gguf
```

Open a terminal in that folder and run these commands with Ollama running. Leave some extra disk space for Ollama’s model storage. [Ollama import guide](https://docs.ollama.com/import#importing-a-gguf-model)

```bash
ollama create qwen25-3b-lab -f Modelfile
ollama run qwen25-3b-lab
```

Try the [fictional library exercise](README.md#first-session) again and compare the two models’ answers. Use the publisher’s model page to check the license before sharing or reusing the model weights.
