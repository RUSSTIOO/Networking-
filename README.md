# StudyWise

Three available courses and one upcoming course, with a shared local rewards wallet and customization shop.

## Files
- `index.html` — StudyWise hub
- `netwise.html` — NETWISE: Networking Fundamentals
- `compwise.html` — COMPWISE: Computer Maintenance
- `webwise.html` — WEBWISE: HTML & CSS
- PYWISE — Python Programming (coming soon; preview card only)

## Rewards
- Correct answer: +5 coins (once per question)
- Finish a quiz: +10 coins (once per quiz)
- Perfect score: +20 bonus coins (once per quiz)
- Complete a chapter: +30 coins (once per chapter)
- Shop: 18 themes and 25 font styles, including Cooper-inspired chunky display fonts, rounded fonts, modern sans-serifs, elegant serifs, handwritten styles and coding fonts. Google Fonts are loaded online when available; sensible system-font fallbacks remain in place.
- Coins, purchases, equipped choices and course progress are saved in the visitor's browser using local storage.

Rewards are one-time per question, quiz and chapter to prevent repeated retries from generating unlimited coins. Data is local to each browser and is not shared between devices.

## Run / publish
Extract the ZIP, keep the four HTML files together, and open `index.html`. For GitHub Pages, upload the files to the repository root, then choose **Settings → Pages → Deploy from a branch → main → /(root)**.


Existing completed chapters are recognised automatically on the first visit after this update. Each verified completed chapter grants its one-time 30-coin chapter reward. Past individual quiz answers are not stored by the earlier course versions, so those answer/quiz rewards cannot be reconstructed retroactively.


Quiz feedback update: after answering, the correct option is highlighted green; an incorrect selected option is highlighted red; an explanation appears below. True/False choices always appear in True → False order.



## Single-package offline fonts (v9)
All bundled font files are embedded directly inside each HTML page. There is no separate `fonts/` folder to upload or keep beside the pages. Upload the four HTML files to the repository root; `FONT-LICENSES.txt` is included for attribution/reference. The bundled font previews and selected fonts work without external font hosting.


## PYWISE
PYWISE covers the essential textbook topics across four chapters: The Way of the Program; Variables, Expressions and Statements; Mathematical Operations; and Conditional Statements. The course focuses on core definitions, syntax, short examples, and knowledge-check quizzes.


## Student profiles and levels
- Each browser can keep a student display name, profile picture, name colour, name font, and profile border.
- Course logo avatars unlock after all chapter-completion rewards for that course have been earned: NETWISE (5), COMPWISE (5), WEBWISE (6), PYWISE (4).
- XP is separate from coins. Correct answers award 5 XP, quiz completion 15 XP, perfect quizzes 25 XP, and chapter completion 60 XP.
- Levels increase every 250 XP. Profile cosmetics can be purchased with coins.
- Profile and progression data are stored locally in the browser (not synced between devices).


## ISLAMWISE
ISLAMWISE (`islamwise.html`) is the Islamic Education course. It covers Section One, Definition of Faith (Chapter One), in seven lessons: The Meaning of Tawhid; Muhammad (peace be upon him) as the Last of the Prophets; The Purpose of Life and the Reality of This World and the Hereafter; The Reality of Human Beings; Dignity is a Gift from Allah to Humankind; Humanity and the Sources of Sins; and The Traps of Satan. Qur'an verses are marked with a reference note in each lesson and are to be added later.


## Levels, achievements and level-up rewards
- Levels increase every 250 XP and grant rewards automatically.
- Level 2: +250 coins; Level 3: Royal profile border; Level 4: Midnight Aura profile background; Level 5: +500 coins; Level 6: Golden profile border; Level 7: Sunrise profile background.
- Existing users automatically receive every unclaimed reward for levels they have already reached on their next visit.
- Completing every chapter in a course grants its graduate achievement on the student profile, including ISLAMWISE after all 7 chapters.
- Profile backgrounds and borders can be equipped from the profile. Progress and rewards use the existing local-browser save system.

## Achievement cosmetics and seasonal event update
- Completing a full course achievement now unlocks a matching exclusive profile border and profile-card background.
- Earned course achievements can be equipped as small badges displayed on the profile picture.
- Added the limited-time StudyWise Winter Wonderland shop event (December 19, 2026–January 7, 2027), with cartoon Christmas tree and gingerbread themes, a snow-globe background, a gingerbread profile frame, and an original synthesized holiday jingle preview.
- Seasonal purchases remain owned after the event ends. The jingle is generated locally with the browser's Web Audio API; no external music file is used.


## Extra secret codes
- `STUDY100` — 100 coins
- `BOOST250` — 250 coins
- `GENIUS500` — 500 coins
- `STAR750` — 750 coins
- `WINTER500` — 500 coins
- `RICH2000` — 2,000 coins
- Existing `1000` — 1,000 coins; existing `VIS` — Moonlit background.
Each code can be redeemed once per profile.


## Website-wide snowfall effect
A lightweight animated snow-particle overlay now appears across every StudyWise page. It is decorative, does not block clicks or scrolling, adapts to screen size, and respects the device reduced-motion preference.


## Santa’s Mystery Gift
- Added a 500-coin surprise gift to the Winter Wonderland event on all six pages.
- Possible rewards: 500 coins, three exclusive profile backgrounds, a festive profile border, a Santa hat avatar, a Christmas tree avatar, or the Christmas Cheer profile font.
- Duplicate cosmetic rewards automatically refund 250 coins. New profile cosmetics are unlocked and equipped immediately (the font can be equipped from the profile).


## Secret code update
- `ARSH5000` (case-insensitive, once per profile) grants 5,000 coins and unlocks/equips the Arsh5000 profile background. The background image is included as `arsh5000-background.jpeg`.
