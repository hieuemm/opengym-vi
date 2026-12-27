# opengym-vi

A lighter, Vietnamese edition of [openGym](https://github.com/DuarteSantos8/openGym) by Duarte Santos, made for personal, non-commercial use. It is not the official openGym app and is not supported by its author.

- **Based on:** openGym 1.4.7, commit `1160bc003c7f568482331a089dcba18e6a472036` (13 December 2026).
- **Modified:** 27 December 2026.
- **License:** GNU AGPL v3.0, as openGym itself. See [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md).
- **Branches:** `source` holds this source code. `main` holds the built site that GitHub Pages serves.

## What was changed

- `frontend/src/lite/`: new. Entry point, and the bridge that keeps the data with a host app when the site is shown in an iframe.
- `VITE_LITE=1`: a static build without a server. No sign-in, sync server, AI Coach, community, integrations, watch, health, gym check-in, form videos or seasonal themes. Their code is still here.
- The lite build also leaves out the monthly challenges, levels, week/month/year recaps, calculators, skill ladders, the report, the tour, themes, accent colours and page layout (`src/lite/keep.js`), lists the exercises with Vietnamese names first, and wears the host app's colours (`src/lite/lite.css`).
- The machine picker shows a picture, both names and what you do on each machine (`src/lite/machines.jsx`).
- Starts in Vietnamese, with the light theme and a light opening screen (`frontend/index.html`) in place of the logo on black.
- Vietnamese names, descriptions and instructions for 300 exercises (`catalogue/i18n/vi.json`), and a wording fix in `frontend/src/locales/vi.js`.
- The CI pipelines of the original project were removed.

## Exercise media

The stills and animations are © Aliaksandr Makatserchyk, Gym visual, [gymvisual.com](https://gymvisual.com/). They are the unmodified 180 px files, kept here under the terms for non-commercial forks in [NOTICE.md](NOTICE.md). They may not be reused elsewhere.

## Build

```
cd frontend
npm ci
VITE_LITE=1 npx vite build
node ../scripts/catalogue/stage-media.mjs dist
```

`VITE_HOST_ORIGINS` (comma separated) names the sites that may host the app and keep its data.

---

# Tiếng Việt

Bản rút gọn, Việt hoá từ openGym của Duarte Santos, dùng cá nhân và phi thương mại. Đây không phải app openGym chính thức. Mã nguồn nằm ở nhánh `source`, theo giấy phép AGPL v3.0.
