# Privacy policy

_Last updated: 26 December 2026_

MonstarX Studio runs AI models on your own computer. It is made by Saad Kamal and Monstar Lab Pte Ltd ([monstarx.com](https://monstarx.com)), with the project's contributors. In this policy, "we" means them.

**We collect no data about you.** The app has no account, no analytics, no advertising and no tracking. It sends nothing about you, your computer, your models or your chats to us or to anyone working with us.

This policy covers every copy of the app: from GitHub, from the Mac App Store and from the Microsoft Store.

## What stays on your computer

Studio saves chat history and settings in its data folder on your computer and downloads models to the folder you choose. Models run on your computer, so what you write to them and what they reply stays there, unless you use one of the network features below. Removing the app's data folder deletes it all; your models stay in the models folder until you delete them.

When you let a model work as an agent, it reads and changes files in the folder you choose. What it reads becomes part of the chat: it stays on your computer with a local model, and goes where the model runs with any other. Studio keeps a record of each agent chat and, for 30 days, copies of the files it changed so you can undo the changes. Deleting the chat deletes both. Undoing moves what it replaces to the Trash, or the Recycle Bin on Windows, where it stays until you empty it.

## What the app connects to

The app connects to other computers only for the following, and only when you use them.

- **OpenRouter**, when you connect your own OpenRouter API key in a build that supports it. Studio verifies the key with OpenRouter and requests the list of models available to your account. Sending a message in an OpenRouter chat or comparison sends the prompt, the relevant history and any attached text or supported images to OpenRouter and its inference provider. In a comparison each model receives its own earlier replies. Choosing **Review with other model** copies the selected answer into an editable draft. It is shared with the other model only when you send that draft. Opening the picker or connecting a key does not send a conversation. OpenRouter handles provider routing and billing under your account settings. Studio encrypts the saved key using your operating system. **OpenRouter → Disconnect** removes that key from this installation. [OpenRouter privacy policy](https://openrouter.ai/privacy) · [Provider data handling](https://openrouter.ai/docs/guides/privacy/data-collection)
- **Hugging Face** ([huggingface.co](https://huggingface.co)), when you download a model from the list or first use a 5, 10 or 15 GB preset with a model that has a companion draft model, which is then downloaded too. Smaller batches need no extra download. Chat text stays on your computer during this download. Like any download, the request shows Hugging Face your IP address and which file you download. [Hugging Face's privacy policy](https://huggingface.co/privacy) covers what they do with it.
- **GitHub** ([github.com](https://github.com)), to check for new versions and download them, in copies of the app downloaded from GitHub. The check sends nothing about you or your models, and you can turn it off in Settings. Copies from the Mac App Store and the Microsoft Store are updated by their store and make no such check. [GitHub's privacy statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement) covers these requests.
- **Programs on your computer**, through the local API. While a model is loaded, the app answers programs on this computer at `127.0.0.1`. Other computers cannot reach it.
- **Other computers on your network**, when you turn on sharing. Computers that have the access key you give them can then use the loaded model; their requests are answered and not saved. While sharing is on, the app announces itself on your local network so those computers can find it, with your computer's name.
- **A model on another computer**, when you connect to one. Your messages and attached files then go to that computer to be answered. If it runs MonstarX Studio, it also learns your computer's name, so its owner can see who is connected.

- **Connectors**, when you add them in Settings for agents to use. Studio connects to each one that is turned on when an agent starts work, and when you check it in Settings. A connector receives what the agent sends it, which can include text from your files and chats. The agent asks you before it uses a connector's tool, and shows you what it is about to send. You can allow a tool for the rest of a chat. Its provider's privacy policy covers what happens there. Studio encrypts the keys and sign-ins using your operating system.
- **Whatever a command connects to**, when an agent runs one that uses the internet and you allow it.

## Reporting a reply

If you report a reply, the app writes an email for you to read and edit in your own email app. It reaches us only if you send it. We use a report only to look into the problem and to answer you, and we delete it once it is dealt with.

## Children

The app is not meant for children under 13, and it collects nothing from anyone.

## Changes

If this policy changes, the new version is published here, with its date at the top.

## Contact

For questions about privacy, write to [support@monstarx.com](mailto:support@monstarx.com), or [open an issue on GitHub](https://github.com/saadkamal/monstarx-studio/issues/new).
