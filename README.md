# CyberLearn KZ

**English** · [Қазақша](README.kk.md) · [Русский](README.ru.md)

Practise cybersecurity in English, Kazakh or Russian. Solve 18 CTF challenges or start with the separate 12-activity course. Both work offline after download.

[Categories](https://rahatzanabek.github.io/CyberLearn-KZ/#tracks) · [All challenges](https://rahatzanabek.github.io/CyberLearn-KZ/#tasks) · [Crypto](https://rahatzanabek.github.io/CyberLearn-KZ/#crypto) · [Web](https://rahatzanabek.github.io/CyberLearn-KZ/#web) · [PWN](https://rahatzanabek.github.io/CyberLearn-KZ/#pwn) · [Stego](https://rahatzanabek.github.io/CyberLearn-KZ/#stego) · [Forensics](https://rahatzanabek.github.io/CyberLearn-KZ/#forensics) · [OSINT](https://rahatzanabek.github.io/CyberLearn-KZ/#osint)

## Sandbox and progress transfer

Open **Sandbox** inside any CTF challenge. Edit a working copy, change a parameter and select **Run**. For example, run the stack exercise with five steps to compare both registers. The editor never executes arbitrary code or uploads your samples. **Transfer progress** in the footer copies a list of completed activity IDs to move between versions. Keep this code private.

## Who uses this and why it matters

CyberLearn KZ is designed for students taking their first cybersecurity class. A learner can compare similar portal addresses, read a fictional sign-in log and check which entry in a network table uses plain HTTP. Each task includes a hint and an explanation, so students can work through mistakes on their own. In a multilingual classroom, everyone can work on the same example in their preferred language. Teachers can distribute the folder for use without an internet connection. Learners can return to unfinished exercises in the same browser without creating an account or sharing personal data.

## Quick start

1. Download the ZIP from **Code → Download ZIP** on GitHub and extract it.
2. Open `index.html` in your browser. If you use VS Code with Live Server, open the folder and choose **Open with Live Server** on `index.html`.
3. Select **EN** and open a category. Each has three levels. Enter a short answer or a flag such as `KZ{...}`. Use a hint or open the walkthrough to see the reasoning and answer.

No build step or package installation is required to run the course.

## Basics · mini-course

| Lesson | Practice activity | What to look for |
| --- | --- | --- |
| Spot phishing | Portal address | A domain that matches the trusted address exactly |
| Protect your account | Sign-in log | The sequence of failed and successful sign-ins for one user |
| HTTPS and networks | Missing TLS | A row using plain HTTP |
| File permissions | Who can see the report? | The role that allows comments without editing |
| Backup recovery | Before the outage | The most recent verified copy before an incident |
| Photo location data | Hidden coordinates | Metadata fields that reveal location |

The course awards six badges. The examples are fictional and the answers are visible in the source code. Use the exercises for self-study.

## Videos and CTF scores

[Basics](https://rahatzanabek.github.io/CyberLearn-KZ/#topics) · [Video lessons](https://rahatzanabek.github.io/CyberLearn-KZ/#videos) · [CTF leaderboard](https://rahatzanabek.github.io/CyberLearn-KZ/#top) · [About](https://rahatzanabek.github.io/CyberLearn-KZ/#author)

Each Basics topic links a 28-second video, a lesson and a CTF challenge. The videos contain on-screen captions and have a transcript. If a local voice for your language is available, you can turn on narration. You can watch offline with the downloaded folder. Video playback is optional.

Your first correct answer earns 100, 200 or 300 XP depending on the level. You can earn 600 XP and a badge in each category, up to 3,600 XP in total. Repeated answers earn no extra points. You can see your score immediately without a final quiz.

Open **Top** online to compare your score with public results. To join, open the GitHub draft, review it and create the issue unchanged. The link sends GitHub your consent, score and solved challenge IDs. Your GitHub name and the issue will be public. Share again to update your score. The board shows the best open submission per account and gives equal scores the same rank. Closing the issue removes that entry from the board, but the issue stays public. Results are self-reported. Earlier quiz entries appear in a separate archive.

## Progress and privacy

The course saves your language and completed activities in your browser under `cyberlearn-kz-v1`. It does not send answers to a server. To resume, use the same browser profile and address, including the port. Opening local files directly may affect how your browser stores progress.

## Bugs, translations and maintenance

Choose **Give feedback** inside any activity or **Course feedback** at the bottom of the page. Write a short comment and select **Copy for chat** to share it yourself. **Draft on GitHub** sends the comment in a URL to GitHub. Review it before posting publicly. A GitHub account is required to post, but the course runs offline without one.

[**@rahatzanabek**](https://github.com/rahatzanabek) is the project contact. Open **Issues → New issue** in this repository to report a problem. Include the language, activity name, expected result and what you saw. Use fictional examples and leave out private information.

See [CONTRIBUTING.md](CONTRIBUTING.md) for project files and tests. See [challenges.js](challenges.js) for CTF and [content.js](content.js) for Basics.

## Further reading

- [CISA · Secure Our World](https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf)
- [MDN · Transport Layer Security](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security)
- [Google · File sharing permissions](https://support.google.com/drive/answer/7166529)
- [CISA · Backup and recovery](https://www.cisa.gov/sites/default/files/publications/Cyber%20Essentials%20Toolkit%205%2020200818_508.pdf)
- [Apple · Photo location data](https://support.apple.com/guide/personal-safety/manage-location-metadata-in-photos-ips0d7a5df82/web)

[MIT License](LICENSE)
