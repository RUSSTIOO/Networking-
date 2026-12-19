# StudyWise — RPG interface and progression upgrade

## Included project
- `index.html` — StudyWise hub / dashboard
- `netwise.html`, `compwise.html`, `webwise.html`, `pywise.html`, `islamwise.html` — original course pages and lesson content
- `avatar.html` — new avatar studio using the supplied illustrated Kurdish outfit assets
- `achievements.html` — new achievements page that derives course milestones from existing progress
- `studywise-upgrade.js` / `studywise-upgrade.css` — shared navigation, responsive presentation, saved theme/font application, dashboard summary, achievements and avatar studio
- `studywise-fonts.css` — bundled font-face definitions extracted from the original pages
- `assets/avatars/` — supplied illustrated traditional Kurdish outfit artwork
- `FONT-LICENSES.txt` — original font licence and attribution material

## Existing data compatibility
The original storage keys `studywise_rewards_v1` and `studywise_profile_v1` are retained. The upgrade reads the existing reward claims and course progress keys; it does not clear or replace the stored profile, XP, coins, purchases or course progress. The existing course quiz and chapter reward logic remains in the original course pages. The original theme/font shop remains available and the shared navigation opens it from the new pages.

## Avatar artwork and current scope
The supplied package contains eight full-character illustrated outfit PNGs: four men's Kurdish outfits and four women's Kurdish dresses. All eight are available without a coin charge and the selected outfit persists in `studywise_rewards_v1` as `avatarLook`. The artwork is displayed at a consistent aspect ratio and the wardrobe filters by character style.

This source package does not contain separate head/body/hair/face/accessory layers or independent garment artwork. Therefore this delivery does **not** claim independent face, eye, hair, skin-tone, accessory or clothing-layer editing; the supplied complete-character illustrations are switched as whole outfits. Additional Islamic clothing, paid cosmetics and new avatar art are also not fabricated from generic CSS shapes.

## Verification performed
- Checked that all original course pages remain present and their existing HTML/course scripts were retained.
- Checked all eight supplied avatar PNGs are present and readable.
- Checked the new shared JavaScript with Node's syntax checker.
- Checked each HTML page references the shared CSS and JavaScript, and that all referenced local avatar image paths exist.
- Reviewed the original README and reward implementation to preserve the existing reward rules and storage keys.

## Remaining limitations
- Browser-based end-to-end testing of quiz completion, purchasing, responsive rendering and avatar alignment was not available in this build environment. These behaviours should be tested in a browser before public deployment.
- Avatar customization currently selects complete illustrated Kurdish outfits, not independent modular character layers.
- Achievements are calculated and displayed from available existing progress/claim records; achievement reward payouts are informational only in this version. The original course rewards and level rewards remain handled by the existing progression code.
- Progress is still stored locally in each browser, as in the supplied project; it is not synced across devices.
