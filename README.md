# CantoLingo

A self-hosted Cantonese course for daily practice on your phone. It runs as one small
Node server on your own computer, with no dependencies, no accounts and no tracking.

- Made for complete beginners: no Chinese, no Jyutping and no tones needed to start
- 15 units, 57 lessons and 15 unit reviews, from counting to ten to everyday conversation
- 269 words and 298 sentences, each with Jyutping and a rough English sound-alike
- Exercises: new-word cards, pick the meaning, tap what you hear, pick the spelling you
  hear, match pairs, fill the blank, and build sentences in both directions
- Hearts, XP, coins, a daily goal and a streak with streak freezes
- Practice: spaced review of the words you are closest to forgetting, a mistakes session,
  listening-only practice and a six-tone trainer
- Progress stays on your device and on your own server (`data/progress.json`)

## Screenshots

<table>
  <tr>
    <td><img src="docs/screenshots/learn.jpg" width="150" alt="The lesson path for Unit 2, Food and drink: three finished lesson tiles, the next lesson marked Start, and a locked review tile"></td>
    <td><img src="docs/screenshots/new-word.jpg" width="150" alt="A new-word card showing 肚餓 with its Jyutping, a play button and three meanings to choose from"></td>
    <td><img src="docs/screenshots/match.jpg" width="150" alt="A match-the-pairs exercise with Cantonese words on the left and English meanings on the right"></td>
    <td><img src="docs/screenshots/build.jpg" width="150" alt="A sentence built from Cantonese word tiles, marked correct, with its Jyutping and translation"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/listen.jpg" width="150" alt="A listening exercise: a large play button, a Slow button and character tiles without Jyutping"></td>
    <td><img src="docs/screenshots/complete.jpg" width="150" alt="The lesson complete screen with a cheering bun mascot, XP earned, accuracy and time"></td>
    <td><img src="docs/screenshots/practice.jpg" width="150" alt="The Practice tab: daily review, fix your mistakes, listening, and the six tones"></td>
    <td><img src="docs/screenshots/progress.jpg" width="150" alt="The Progress tab: streak, total XP, words learned, lessons finished and a four-week calendar"></td>
  </tr>
</table>

Top row: the lesson path, a new word, matching pairs, building a sentence.
Bottom row: tap what you hear, lesson complete, the Practice tab, the Progress tab.

## Starting from zero

The course assumes you have never studied Chinese and speak English:

- **Unit 1, Start here**, teaches how to read Jyutping (the sounds written in English
  letters) and how to hear the six tones, using the numbers one to ten.
- **Every new word is taught before you are tested on it.** Its card shows the meaning, the
  Jyutping, a sound-alike such as "nay-hoh" for 你好 nei5 hou2, and for compound words
  what each character means on its own (肚餓 is 肚 belly + 餓 hungry).
- **Short explainer screens** appear in the lesson where each new sound or grammar pattern
  first comes up, such as 唔 being a hum, or 咗 marking something done. The unit guide
  collects them.
- **Listening exercises keep the Jyutping visible** until you know every word on screen
  well. Only then do they ask you to recognise the characters by themselves.
- The tone lesson starts with just high against low, and never costs hearts.

Sound-alikes are only a first guide, and you can turn them off in Progress. Always listen
to the audio.

## Run it

You need [Node.js](https://nodejs.org) 18 or newer. There is nothing to install or build.

```
git clone https://github.com/jordanhilado/cantolingo.git
cd cantolingo
node server.js
```

Open http://localhost:3000.

## Use it from your phone

By default the server only answers on the computer it runs on. To reach it from a phone on
the same Wi-Fi or the same [Tailscale](https://tailscale.com) network:

```
node server.js --lan
```

On Windows you can double-click `start.bat`, which does the same. The server prints the
addresses it can be reached at. Open one in your phone's browser, for example
`http://YOUR-COMPUTER-NAME:3000`.

On an iPhone, tap Share, then **Add to Home Screen**. It then opens full screen like an
app, and Safari stops clearing its saved data.

If the page doesn't load, the computer's firewall is the usual cause. Allow Node through
it, or with Tailscale let it forward the port and give you an HTTPS address:

```
tailscale serve --bg 3000
```

Other settings: `PORT=8080` changes the port and `HOST=…` picks the exact address to
listen on.

### Start it when Windows starts

Run once in a terminal, with the real path to this folder:

```
schtasks /Create /TN CantoLingo /SC ONLOGON /TR "C:\path\to\cantolingo\start.bat"
```

## Speech

Out of the box, words are spoken by your device's own Cantonese voice. iPhones, iPads and
Macs have one built in. Many Windows, Linux and Android browsers do not, and there the
app is silent; the Progress tab tells you which case you are in.

On a Mac you can record a clip for every word and sentence for your own use, which sounds
the same on every device you open the app from:

```
node scripts/gen-audio.mjs
```

Recorded clips go in `public/audio/`, which is deliberately not part of this repository.
Apple's macOS licence allows its system voices for personal, non-commercial projects and
does not allow publishing recordings of them. Keep your clips on your own machines.

## Security

This is a personal tool, not a hosted service.

- There are no accounts or passwords. With `--lan`, anyone who can reach the port can use
  the app and overwrite its saved progress. Use it on a network you trust (a tailnet is
  ideal) and don't expose the port to the internet.
- The only thing stored is learning progress: XP, streak, and which words you have seen.
- The server refuses saves that come from other websites, serves files only from
  `public/`, and sends a content security policy that stops the page loading anything
  from elsewhere. Saved progress is validated field by field before the app uses it.

Found a problem? Please open an issue.

## Change or add course content

The whole course is plain text in `public/js/course-data.js`. The format is described at
the top of that file. Sound-alikes are generated from the Jyutping by
`public/js/jyutping.js`. After editing:

```
node scripts/check-course.mjs    # catches Jyutping typos and words used before they are taught
node scripts/gen-audio.mjs       # optional, macOS only: record clips for anything new
```

The course was written for this project and has not been reviewed by a native speaker
yet. Corrections to Jyutping, word choice and translations are very welcome.

## How it is put together

```
server.js                   static files and GET/PUT /api/progress
public/js/course-data.js    the course
public/js/course.js         parses it
public/js/jyutping.js       checks Jyutping and turns it into English sound-alikes
public/js/exercises.js      turns lessons into exercises
public/js/lesson.js         runs one sitting
public/js/app.js            the four tabs
public/js/store.js          progress, hearts, streak, review schedule
public/js/audio.js          speech and sound effects
data/progress.json          your progress (created on first save, not in git)
```

No frameworks, no build step. The sound effects are synthesised in the browser and every
icon and illustration is drawn in code.

## License

[MIT](LICENSE). CantoLingo is an independent hobby project. It is not affiliated with,
endorsed by or connected to any other language-learning app or company.
