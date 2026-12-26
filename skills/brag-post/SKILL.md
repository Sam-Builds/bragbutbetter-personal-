---
name: brag-post
description: Make a minimal square (1080x1080) social image post for the current project or a given story, with an image on top fading into a logo, a title, a one-line subtitle and a "read more and register" URL, in a theme the user describes. Use when someone says "/brag-post", "make a post", "make an Instagram post" or "make a poster". For videos use /brag or /brag-slim.
---

# /brag-post

One square image, news-page style: picture, fade, logo, headline, one line, link. Very minimal.

## Input

| Option | Meaning | If missing |
|---|---|---|
| `--theme "..."` | Look and mood, in the user's words | Use `brag-post.theme.md` in the project root; if there is none, ask once |
| `--url` | Where to read more and register | Look in the project (README, package.json, site config). If not found, ask. Never invent one |
| `--title` | Headline | Write it from the project or story |
| `--subtitle` | One line under the headline | Write it |
| `--image` | Picture for the top | See "The picture" |
| `--logo` | Logo file | The project's logo; if none, the product name as text |
| `--bgm` | Also make a video of the post with this music file | Image only. If asked for music without a file, use `brag-post.bgm.mp3` in the project root; if there is none, ask which track |
| `--bgm-length` | Seconds of video | 10 |
| `--bgm-start` | Where in the track to begin, in seconds | 0 |

Anything said in plain language counts the same as a flag. A new theme description replaces the saved one; offer to save it to `brag-post.theme.md`.

## Rules

- The only text on the image: logo, title, subtitle, call to action, URL. No bullets, badges, hashtags or emoji.
- Title: at most 9 words. Subtitle: one line, at most 60 characters.
- Only claim what the project or the user supports. No made-up numbers, quotes or news.
- Do not use another brand's name, logo or look as your own, including the accounts the user cites as inspiration.

## The picture

In this order:
1. The file from `--image`.
2. A real image or screenshot from the project.
3. Original art you draw as inline SVG or CSS in the theme.

Do not download photos the user has no right to use.

## Build

1. Create `brag-output/post-<YYYY-MM-DD-HHmmss>/`.
2. Copy `<skill-dir>/assets/post.html` there, and copy the picture and logo beside it.
3. Fill in the text and picture. Apply the theme through the CSS variables in `:root`, plus the picture's style. Keep the layout.
4. Render: `node <skill-dir>/scripts/render.mjs <folder>/post.html <folder>/post.png`
5. Open `post.png` and check it: nothing clipped, subtitle on one line, text readable over the fade, the picture's subject not hidden. Fix and render again.
6. Write `caption.txt`: two short sentences and the URL.

## Music (only with `--bgm`)

Instagram does not allow your own audio on an image post, so make a video that holds the image still while the music plays. After the PNG passes the check:

`node <skill-dir>/scripts/add-music.mjs <folder>/post.png <music> <folder>/post.mp4 <length> <start>`

Use only music the user has the right to post. Tell them to upload `post.mp4` as a reel or video post; the grid may crop its cover.

Report the file paths. Links in an Instagram caption or image are not clickable, so mention that the link also belongs in the bio if the post is for Instagram.
