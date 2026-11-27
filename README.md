# CantoLingo

A self-hosted Cantonese course for daily practice on your phone. It runs as one small
Node server on your own computer, with no dependencies, no accounts and no tracking.

- 14 units, 56 lessons and 14 unit reviews, from 你好 to everyday conversation
- 269 words and 298 sentences, each with Jyutping
- Exercises: new-word cards, pick the meaning, tap what you hear, match pairs, fill the
  blank, and build sentences in both directions
- Hearts, XP, coins, a daily goal and a streak with streak freezes
- Practice: spaced review of the words you are closest to forgetting, a mistakes session,
  listening-only practice and a six-tone trainer
- Progress stays on your device and on your own server (`data/progress.json`)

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
the top of that file. After editing:

```
node scripts/check-course.mjs    # catches typos and words used before they are taught
node scripts/gen-audio.mjs       # optional, macOS only: record clips for anything new
```

The course was written for this project and has not been reviewed by a native speaker
yet. Corrections to Jyutping, word choice and translations are very welcome.

## How it is put together

```
server.js                   static files and GET/PUT /api/progress
public/js/course-data.js    the course
public/js/course.js         parses it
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
