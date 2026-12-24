# Alexander Luo: my portfolio, as a game

Alexander Luo's portfolio, as a small handheld-style adventure. It is one road, in the order it happened: Wuhan, Montréal, McGill, downtown, the Old Port. A timeline slides in at each town. Each internship is a building with a badge to earn.

[![A preview of the game: Wuhan, the offices, ping-pong and the sunset at the Old Port](preview.gif)](https://alexanderluo10890.github.io/pixel-world/preview.mp4)

**[Play it](https://alexanderluo10890.github.io/pixel-world/)** · **[Watch the video with sound](https://alexanderluo10890.github.io/pixel-world/preview.mp4)** (1 minute)

In a hurry? Use "See my work", on the first page and always at the top right. There is also a plain page at `resume.html`.

## Controls

Arrow keys or WASD to walk, Shift to run, Z to talk and look, Enter for the menu. On a phone, tap where you want to go.

## Run it

No build step. Run `python3 -m http.server` and visit http://localhost:8000.

## How it's made

Plain HTML, CSS and JavaScript. All art and music are original and made by code in the browser.

- `js/data.js`: every fact, project and link
- `js/map.js`: the world, tile by tile
- `js/people.js`: every person, drawn pixel by pixel
- `js/mywork.js`: the front page choices and "My work", the short way through
- `js/wuhan.js`: the yard in Wuhan, with its gate, tower, lanterns and dancing aunties
- `js/icons.js`: small pictures for the games and projects, and the campus animals
- `js/sprites.js`, `js/items.js`: buildings and furniture
- `js/rooms.js`: what is inside each building
- `js/badges.js`: the badges and the four projects
- `js/game.js`: walking, story, menus
- `js/games.js`: the first seven mini games
- `js/chess.js`: the chess rules and the computer opponents
- `js/arcade.js`: chess board, violin, cadet drill, languages, and the arcade page
- `js/work.js`: games for the companies, McGill, the river, and the handheld at home
- `js/intro.js`: the opening, the title and the hello
- `js/winter.js`, `js/ending.js`: seasons and light, and the sunset at the end
- `js/songs.js`, `js/audio.js`: the songs, written note by note, and the instruments that play them

Inspired by classic handheld adventures, and by the idea of a life you can walk through at raeganvr.com. Not affiliated with either. Balance, game feel and playtest checks follow the guides in gamedev-skills/awesome-gamedev-agent-skills. The Wuhan song is the Minuet in G by Christian Petzold (1725), which is in the public domain. Fonts are under the SIL Open Font License (see `fonts/`).
