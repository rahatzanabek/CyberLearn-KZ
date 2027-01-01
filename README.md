# CyberLearn KZ

**English** · [Қазақша](README.kk.md) · [Русский](README.ru.md)

CyberLearn KZ is a free, offline course for practising everyday cybersecurity skills in Kazakh, Russian and English.

[**Start the course**](https://rahatzanabek.github.io/CyberLearn-KZ/) · [Try lesson 4](https://rahatzanabek.github.io/CyberLearn-KZ/#lesson-4)

## Who uses this and why it matters

CyberLearn KZ is designed for students taking their first cybersecurity class. A learner can compare similar portal addresses, read a fictional sign-in log and check which entry in a network table uses plain HTTP. Each task includes a hint and an explanation, so students can work through mistakes on their own. In a multilingual classroom, everyone can work on the same example in their preferred language. Teachers can distribute the folder for use without an internet connection. Learners can return to unfinished exercises in the same browser without creating an account or sharing personal data.

## Quick start

1. Download the ZIP from **Code → Download ZIP** on GitHub and extract it.
2. Open `index.html` in your browser. If you use VS Code with Live Server, open the folder and choose **Open with Live Server** on `index.html`.
3. Select **EN** at the top and choose **Start course**. After the first three lessons, try **CTF practice**. Enter each flag in the format `KZ{...}`, including the braces.

No build step or package installation is required to run the course.

## Course outline

| Lesson | Practice activity | What to look for |
| --- | --- | --- |
| Spot phishing | Portal address | A domain that matches the trusted address exactly |
| Protect your account | Sign-in log | The sequence of failed and successful sign-ins for one user |
| HTTPS and networks | Missing TLS | A row using plain HTTP |
| File permissions | Who can see the report? | The role that allows comments without editing |
| Backup recovery | Before the outage | The most recent verified copy before an incident |
| Photo location data | Hidden coordinates | Metadata fields that reveal location |

The course awards six badges. The examples are fictional and the answers are visible in the source code. Use the exercises for self-study.

## Watch, practise and compare

[Topics](https://rahatzanabek.github.io/CyberLearn-KZ/#topics) · [Video lessons](https://rahatzanabek.github.io/CyberLearn-KZ/#videos) · [Final quiz and rankings](https://rahatzanabek.github.io/CyberLearn-KZ/#top) · [About](https://rahatzanabek.github.io/CyberLearn-KZ/#author)

Each topic links a 28-second video, a lesson and a CTF challenge. The videos contain on-screen captions and have a transcript. If a local voice for your language is available, you can turn on narration. You can watch offline with the downloaded folder. Video playback is optional.

After 12/12, answer six new questions and revisit the videos for missed topics. The best score and watched videos stay in the same browser. Only the rankings need an internet connection to read public GitHub issues. Joining is optional. Opening a draft sends the score and consent text to GitHub in a URL. Review it and post it unchanged to display your GitHub username and score publicly. Refresh the rankings. Close the issue to hide that entry from the table. The issue itself remains public. Self-reported scores are for practice, with one best score per account and shared ranks for ties.

## Progress and privacy

The course saves your language and completed activities in your browser under `cyberlearn-kz-v1`. It does not send answers to a server. To resume, use the same browser profile and address, including the port. Opening local files directly may affect how your browser stores progress.

## Bugs, translations and maintenance

Choose **Give feedback** inside any activity or **Course feedback** at the bottom of the page. Write a short comment and select **Copy for chat** to share it yourself. **Draft on GitHub** sends the comment in a URL to GitHub. Review it before posting publicly. A GitHub account is required to post, but the course runs offline without one.

[**@rahatzanabek**](https://github.com/rahatzanabek) is the project contact. Open **Issues → New issue** in this repository to report a problem. Include the language, activity name, expected result and what you saw. Use fictional examples and leave out private information.

See [CONTRIBUTING.md](CONTRIBUTING.md) for project files and tests. The interface and exercises are in [content.js](content.js).

## Further reading

- [CISA · Secure Our World](https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf)
- [MDN · Transport Layer Security](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security)
- [Google · File sharing permissions](https://support.google.com/drive/answer/7166529)
- [CISA · Backup and recovery](https://www.cisa.gov/sites/default/files/publications/Cyber%20Essentials%20Toolkit%205%2020200818_508.pdf)
- [Apple · Photo location data](https://support.apple.com/guide/personal-safety/manage-location-metadata-in-photos-ips0d7a5df82/web)

[MIT License](LICENSE)
