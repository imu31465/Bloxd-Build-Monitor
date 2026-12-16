# Changed — Bundle Modifications Report (Part 080 / 083)

- **Updated at**: `2026-12-17T00:52 JST`
- **Part**: `80 / 83` (**299** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 079](part-079.md) · [Part 081 →](part-081.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (2220 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 798. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18069-L18072` → after: `L17491-L17509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17491-L17509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17491-L17509) · [Before (L18069-L18072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18069-L18072)

```diff
-               failedDownloadPlayerSchematic: {
-                 code: 4052,
-                 text: "The schematic failed to download. The schematic may have been deleted or there was an error in the download process.\nIf you believe this is a bug, please report on discord.",
-                 canReconnect: !1
+               prepaint_near_v1: {
+                 name: "In-game UI drawn early (new client)",
+                 summary: "On the new client, whether drawing the hidden in-game UI once behind the loading screen cuts hitches as the world shows.",
+                 arms: {
+                   near: {
+                     label: "Drawn behind loading screen",
+                     description: "The in-game UI draws once, unseen, behind the loading screen before the world shows."
+                   },
+                   control: {
+                     label: "Drawn as it shows (current)",
+                     description: "The in-game UI first draws as the world shows."
+                   }
+                 },
+                 bucketWeights: {
+                   near: 1,
+                   control: 9
+ ... (3 more added lines; see GitHub link above)
```

#### 799. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18074-L18077` → after: `L17511-L17529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17511-L17529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17511-L17529) · [Before (L18074-L18077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18074-L18077)

```diff
-               schematicNotPublished: {
-                 code: 4053,
-                 text: "The game you're trying to join isn't available to play.",
-                 canReconnect: !1
+               wasm_fill_any_cores_v1: {
+                 name: "Game code kept for returning players (new client)",
+                 summary: "On the new client, whether keeping the game's code in the browser cache on every device cuts load work for returning players.",
+                 arms: {
+                   any_cores: {
+                     label: "Kept on every device",
+                     description: "The game's code is kept in the browser cache on any device with a known, non-cellular link."
+                   },
+                   control: {
+                     label: "On 2 cores or fewer (current)",
+                     description: "The game's code is kept in the browser cache only on devices with 2 cores or fewer."
+                   }
+                 },
+                 bucketWeights: {
+                   any_cores: 1,
+                   control: 1
+ ... (3 more added lines; see GitHub link above)
```

#### 800. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18079-L18082` → after: `L17531-L17551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17531-L17551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17531-L17551) · [Before (L18079-L18082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18079-L18082)

```diff
-               invalidCustomGame: {
-                 code: 4054,
-                 text: "Invalid custom game.\nIf you believe this is a bug, please report on discord.",
-                 canReconnect: !1
+               portrait_game_row_v1: {
+                 name: "Sideways game rows on upright phones",
+                 summary: "Upright phones: whether each home page custom game section shows its 6 games as a sideways row instead of a 3x2 grid.",
+                 arms: {
+                   row: {
+                     label: "Sideways row",
+                     description: "Each section's 6 games sit in one row; the later ones are reached by scrolling right."
+                   },
+                   control: {
+                     label: "3x2 grid (current)",
+                     description: "Each section shows its 6 games in two lines of three."
+                   }
+                 },
+                 bucketWeights: {
+                   row: 1,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 801. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18084-L18087` → after: `L17553-L17571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17553-L17571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17553-L17571) · [Before (L18084-L18087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18084-L18087)

```diff
-               lobbyIsFull: {
-                 code: 4055,
-                 text: "Lobby is full",
-                 canReconnect: !1
+               strip_defer_app_v1: {
+                 name: "App home page work after the Block Pass art",
+                 summary: "On the apps, whether starting party figures, game preloads and the update popup after the Block Pass art speeds up the home page.",
+                 arms: {
+                   after_strip: {
+                     label: "After the art shows",
+                     description: "The party figures, game preloads and update popup start once the Block Pass art has shown."
+                   },
+                   control: {
+                     label: "As the page loads (current)",
+                     description: "The party figures, game preloads and update popup start as the home page loads."
+                   }
+                 },
+                 bucketWeights: {
+                   after_strip: 0,
+                   control: 1
+ ... (3 more added lines; see GitHub link above)
```

#### 802. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18089-L18092` → after: `L17573-L17593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17573-L17593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17573-L17593) · [Before (L18089-L18092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18089-L18092)

```diff
-               customGameUpdated: {
-                 code: 4056,
-                 text: "This custom game has been updated.",
-                 canReconnect: !0
+               inventory_drag_perf_v1: {
+                 name: "Faster inventory dragging",
+                 summary: "On every device, whether redrawing only the inventory slots that change while dragging items makes the inventory lighter.",
+                 arms: {
+                   on: {
+                     label: "Only changed slots",
+                     description: "While dragging, only the slots that change are redrawn; the inventory looks the same."
+                   },
+                   control: {
+                     label: "Every slot (current)",
+                     description: "Every slot is redrawn with each move, as today."
+                   }
+                 },
+                 bucketWeights: {
+                   on: 1,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 803. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18094-L18097` → after: `L17595-L17615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17595-L17615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17595-L17615) · [Before (L18094-L18097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18094-L18097)

```diff
-               customGameNoLongerPlayable: {
-                 code: 4057,
-                 text: "The game has been unpublished and is no longer playable.\nIf you believe this is a bug, please report on discord.",
-                 canReconnect: !1
+               party_home_v1: {
+                 name: "Party UI before the Play With Friends redesign",
+                 summary: "Whether players make and fill more parties, and play longer, with the Play With Friends party UI or the one before it.",
+                 arms: {
+                   old_party: {
+                     label: "Old party UI",
+                     description: "The Party box (code, Join, Create Party) in the sidebar and Social menu; no party strip or Play With Friends."
+                   },
+                   control: {
+                     label: "Play With Friends (current)",
+                     description: "The party strip, Play With Friends button and popup, and today's Party box."
+                   }
+                 },
+                 bucketWeights: {
+                   old_party: 1,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 804. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18099-L18102` → after: `L17617-L17637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17617-L17637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17617-L17637) · [Before (L18099-L18102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18099-L18102)

```diff
-               tooManyRequests: {
-                 code: 4058,
-                 text: "We have received too many requests.\nPlease try rejoining.",
-                 canReconnect: !0
+               ios_jsheap_cut_v1: {
+                 name: "Less JS memory on iOS",
+                 summary: "On iPhones and iPads, whether holding less JavaScript in game (no inlined default icons, no kept home page) cuts crashes.",
+                 arms: {
+                   cut: {
+                     label: "Less JS held",
+                     description: "Icons load from one packed file kept outside JS; the home page's game list is freed in game."
+                   },
+                   control: {
+                     label: "Current",
+                     description: "The default pack's inlined icons load 30 s into a game, as before."
+                   }
+                 },
+                 bucketWeights: {
+                   cut: 50,
+                   control: 50
+ ... (5 more added lines; see GitHub link above)
```

#### 805. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18104-L18107` → after: `L17639-L17658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17639-L17658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17639-L17658) · [Before (L18104-L18107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18104-L18107)

```diff
-               lobbyCantBeCreated: {
-                 code: 4059,
-                 text: "Lobby cannot be created. This is a bug, please report it on discord.",
-                 canReconnect: !0
+               pause_menu_v1: {
+                 name: "Pause menu",
+                 summary: "Whether a pause menu on Escape, a home page hub and reworked menu pages change how much players play.",
+                 arms: {
+                   pause_menu: {
+                     label: "Pause menu",
+                     description: "Escape opens a pause menu with the menu pages behind it, and the reworked Settings, Store and Social pages."
+                   },
+                   control: {
+                     label: "Settings on Escape (current)",
+                     description: "Escape opens Settings with the menu tabs along it, as before."
+                   }
+                 },
+                 bucketWeights: {
+                   pause_menu: 50,
+                   control: 50
+ ... (4 more added lines; see GitHub link above)
```

#### 806. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18109-L18112` → after: `L17660-L17680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17660-L17680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17660-L17680) · [Before (L18109-L18112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18109-L18112)

```diff
-               inactivityCode2: {
-                 code: 4060,
-                 text: "Kicked for inactivity. Code 2",
-                 canReconnect: !1
+               ios_model_reserve_v1: {
+                 name: "Model worker memory reserve on iOS",
+                 summary: "On iPhones and iPads, whether reserving each 3D model worker's memory at its start, not as it grows, cuts crashes.",
+                 arms: {
+                   reserve: {
+                     label: "Reserve up front",
+                     description: "Each 3D model worker takes its memory once at its start; nothing looks different."
+                   },
+                   control: {
+                     label: "Grow as needed (current)",
+                     description: "Each 3D model worker grows its memory as models build, as before."
+                   }
+                 },
+                 bucketWeights: {
+                   reserve: 50,
+                   control: 50
+ ... (5 more added lines; see GitHub link above)
```

#### 807. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18114-L18117` → after: `L17682-L17701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17682-L17701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17682-L17701) · [Before (L18114-L18117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18114-L18117)

```diff
-               inactivityCode3: {
-                 code: 4061,
-                 text: "Kicked for inactivity. Code 3",
-                 canReconnect: !1
+               ios26_webgpu_loss_v1: {
+                 name: "Keep WebGPU after a hidden iOS 26 GPU loss",
+                 summary: "On iOS 26 WebGPU, whether restoring in place after a graphics loss on a hidden page, not reloading on WebGL2, cuts reloads.",
+                 arms: {
+                   fix: {
+                     label: "Restore hidden losses in place",
+                     description: "A graphics loss while the page was hidden restores in place; the game keeps WebGPU."
+                   },
+                   control: {
+                     label: "As before (current)",
+                     description: "A second graphics loss reloads the page onto WebGL2, hidden or not."
+                   }
+                 },
+                 bucketWeights: {
+                   fix: 50,
+                   control: 50
+ ... (4 more added lines; see GitHub link above)
```

#### 808. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18119-L18122` → after: `L17703-L17722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17703-L17722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17703-L17722) · [Before (L18119-L18122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18119-L18122)

```diff
-               missingIp: {
-                 code: 4062,
-                 text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 6.\nPlease report on discord if this repeatedly happens.",
-                 canReconnect: !1
+               ui_scale_curve_v1: {
+                 name: "In-game UI size on big screens",
+                 summary: "On screens over 576px tall, whether a slightly smaller in-game UI (18px at 1080p, not 19px) changes how much players play.",
+                 arms: {
+                   lower: {
+                     label: "Slightly smaller",
+                     description: "The in-game UI grows less with screen height: 18px at 1080p, about 20px at 1440p, 27px at 4K."
+                   },
+                   control: {
+                     label: "Current size",
+                     description: "The in-game UI is today's size: 19px at 1080p, 21.5px at 1440p, 29.5px at 4K."
+                   }
+                 },
+                 bucketWeights: {
+                   lower: 50,
+                   control: 50
+ ... (4 more added lines; see GitHub link above)
```

#### 809. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18124-L18127` → after: `L17724-L17797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17724-L17797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17724-L17797) · [Before (L18124-L18127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18124-L18127)

```diff
-               schematicBanned: {
-                 code: 4063,
-                 text: "The game you're trying to join has been banned.",
-                 canReconnect: !1
+               intel_gen9_indirect_v1: {
+                 name: "Fewer graphics freezes on older Intel Windows PCs",
+                 summary: "On Windows PCs with Intel HD or UHD 500-600 series graphics on WebGPU, whether drawing without indirect draws stops GPU freezes.",
+                 arms: {
+                   gen9_no_indirect: {
+                     label: "No indirect draws",
+                     description: "WebGPU draws everything directly, as on newer Intel Iris Xe PCs."
+                   },
+                   control: {
+                     label: "Indirect draws (current)",
+                     description: "WebGPU draws as it does today."
+                   }
+                 },
+                 bucketWeights: {
+                   gen9_no_indirect: 50,
+                   control: 50
+ ... (58 more added lines; see GitHub link above)
```

#### 810. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18129-L18132` → after: `L17799-L17808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17799-L17808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17799-L17808) · [Before (L18129-L18132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18129-L18132)

```diff
-               adminClosedLobby: {
-                 code: 4064,
-                 text: "Lobby has been closed by Bloxd admin.",
-                 canReconnect: !1
+               crazygames: {
+                 enabled: !0,
+                 showPrivacyPolicy: !1,
+                 adConfig: {
+                   playPrerollOnJoin: !1,
+                   showRewardedAds: !0,
+                   canUseBanners: !0,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 811. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18134-L18137` → after: `L17810-L17819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17810-L17819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17810-L17819) · [Before (L18134-L18137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18134-L18137)

```diff
-               unknownOnAuthError: {
-                 code: 4065,
-                 text: "Unknown error during onAuth. This is a bug, please report on discord.",
-                 canReconnect: !0
+               y8: {
+                 enabled: !1,
+                 showPrivacyPolicy: !1,
+                 adConfig: {
+                   playPrerollOnJoin: !1,
+                   showRewardedAds: !1,
+                   canUseBanners: !0,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 812. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18139-L18142` → after: `L17821-L17830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17821-L17830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17821-L17830) · [Before (L18139-L18142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18139-L18142)

```diff
-               invalidOnJoinArgs2: {
-                 code: 4066,
-                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (2).\n",
-                 canReconnect: !1
+               gamemonetize: {
+                 enabled: !1,
+                 showPrivacyPolicy: !1,
+                 adConfig: {
+                   playPrerollOnJoin: !0,
+                   showRewardedAds: !1,
+                   canUseBanners: !0,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 813. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18144-L18147` → after: `L17832-L17841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17832-L17841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17832-L17841) · [Before (L18144-L18147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18144-L18147)

```diff
-               roomOutOfMemory: {
-                 code: 4067,
-                 text: "Lobby has run out of memory.",
-                 canReconnect: !0
+               gamedistribution: {
+                 enabled: !1,
+                 showPrivacyPolicy: !1,
+                 adConfig: {
+                   playPrerollOnJoin: !1,
+                   showRewardedAds: !1,
+                   canUseBanners: !0,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 814. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18149-L18151` → after: `L17843-L17852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17843-L17852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17843-L17852) · [Before (L18149-L18151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18149-L18151)

```diff
-               webSocketRateLimit: {
-                 code: 4068,
-                 text: "We have received too many requests.\nPlease try rejoining."
+               yandex: {
+                 enabled: !1,
+                 showPrivacyPolicy: !1,
+                 adConfig: {
+                   playPrerollOnJoin: !1,
+                   showRewardedAds: !1,
+                   canUseBanners: !1,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 815. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18153-L18156` → after: `L17854-L17863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17854-L17863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17854-L17863) · [Before (L18153-L18156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18153-L18156)

```diff
-               kickedBeforeJoinFinished: {
-                 code: 4069,
-                 text: "You were kicked from the game.",
-                 canReconnect: !1
+               discord: {
+                 enabled: !0,
+                 showPrivacyPolicy: !0,
+                 adConfig: {
+                   playPrerollOnJoin: !1,
+                   showRewardedAds: !1,
+                   canUseBanners: !1,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 816. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18158-L18161` → after: `L17865-L17874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17865-L17874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17865-L17874) · [Before (L18158-L18161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18158-L18161)

```diff
-               worldCodeTimeout: {
-                 code: 4070,
-                 text: "This world's custom code has an error and stopped responding.",
-                 canReconnect: !0
+               coolmathgames: {
+                 enabled: !0,
+                 showPrivacyPolicy: !1,
+                 adConfig: {
+                   playPrerollOnJoin: !0,
+                   showRewardedAds: !1,
+                   canUseBanners: !1,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 817. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18163-L18166` → after: `L17876-L17885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17876-L17885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17876-L17885) · [Before (L18163-L18166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18163-L18166)

```diff
-               roomWorkerCrashed: {
-                 code: 4071,
-                 text: "This lobby stopped unexpectedly.",
-                 canReconnect: !0
+               mobileIos: {
+                 enabled: !0,
+                 showPrivacyPolicy: !1,
+                 adConfig: {
+                   playPrerollOnJoin: !0,
+                   showRewardedAds: !0,
+                   canUseBanners: !0,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 818. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18168-L18171` → after: `L17887-L17896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17887-L17896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17887-L17896) · [Before (L18168-L18171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18168-L18171)

```diff
-               serverRoomLimitReached: {
-                 code: 4072,
-                 text: "This server has no space for a new lobby. Please try rejoining.",
-                 canReconnect: !0
+               mobileAndroid: {
+                 enabled: !0,
+                 showPrivacyPolicy: !0,
+                 adConfig: {
+                   playPrerollOnJoin: !0,
+                   showRewardedAds: !0,
+                   canUseBanners: !0,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 819. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18173-L18176` → after: `L17898-L17907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17898-L17907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17898-L17907) · [Before (L18173-L18176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18173-L18176)

```diff
-               serverUpdating: {
-                 code: 4073,
-                 text: "Bloxd is updating.",
-                 canReconnect: !0
+               msnPlay: {
+                 enabled: !0,
+                 showPrivacyPolicy: !0,
+                 adConfig: {
+                   playPrerollOnJoin: !1,
+                   showRewardedAds: !0,
+                   canUseBanners: !0,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !1
+                 }
```

#### 820. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18178-L18181` → after: `L17909-L17918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17909-L17918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17909-L17918) · [Before (L18178-L18181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18178-L18181)

```diff
-               wasmClientNotAllowed: {
-                 code: 4074,
-                 text: "This server can't run this version of Bloxd yet. Please try again later.",
-                 canReconnect: !1
+               desktopMicrosoftStore: {
+                 enabled: !0,
+                 showPrivacyPolicy: !0,
+                 adConfig: {
+                   playPrerollOnJoin: !0,
+                   showRewardedAds: !0,
+                   canUseBanners: !0,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 821. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18183-L18186` → after: `L17920-L17935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17920-L17935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17920-L17935) · [Before (L18183-L18186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18183-L18186)

```diff
-               missingLobbyVariation: {
-                 code: 4075,
-                 text: "Pick a mode first, e.g. /play/bedwars_solo",
-                 canReconnect: !1
+               gxGames: {
+                 enabled: !0,
+                 showPrivacyPolicy: !0,
+                 adConfig: {
+                   playPrerollOnJoin: !1,
+                   showRewardedAds: !1,
+                   canUseBanners: !1,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
+               }
+             },
+             eI = {
+               ...kI,
+               minijuegos: {
+                 enabled: !0
```

#### 822. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18188-L18191` → after: `L17937-L17938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17937-L17938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17937-L17938) · [Before (L18188-L18191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18188-L18191)

```diff
-               customGameTakenDown: {
-                 code: 4076,
-                 text: "This game was removed by moderators.",
-                 canReconnect: !1
+               playground123: {
+                 enabled: !0
```

#### 823. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18193-L18196` → after: `L17940-L17941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17940-L17941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17940-L17941) · [Before (L18193-L18196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18193-L18196)

```diff
-               accountPendingDeletion: {
-                 code: 4077,
-                 text: "This account is being deleted.\nRefresh the page to restore it.",
-                 canReconnect: !1
+               nowgg: {
+                 enabled: !0
```

#### 824. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18198-L18201` → after: `L17943-L17944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17943-L17944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17943-L17944) · [Before (L18198-L18201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18198-L18201)

```diff
-               reviewLobbyEmpty: {
-                 code: 4078,
-                 text: "No one is in this lobby to review.",
-                 canReconnect: !1
+               crazyGamesNinetyNineNightsBundle: {
+                 enabled: !0
```

#### 825. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18203-L18206` → after: `L17946-L17947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17946-L17947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17946-L17947) · [Before (L18203-L18206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18203-L18206)

```diff
-               discordActivityGuestUnconfirmed: {
-                 code: 4079,
-                 text: "Couldn't confirm you're in this Discord Activity.\nSign in with Discord, or relaunch the Activity.",
-                 canReconnect: !1
+               viverse: {
+                 enabled: !0
```

#### 826. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18208` → after: `L17949-L18215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17949-L18215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L17949-L18215) · [Before (L18208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18208)

```diff
-             };
+             },
+             PI = rI.W.filter((II => kI[II].enabled)),
+             DI = rI.bb.filter((II => eI[II].enabled)),
+             LI = "siteUsed",
+             XI = "subsiteUsed",
+             HI = "siteUsed";
+ 
+           function qI(II) {
+             return rI.q.includes(II) && kI[II].enabled
+           }
+           const hI = function() {
+               let II = "bloxd";
+               const JI = (0, gI.b)();
+               if (null !== JI) {
+                 EI.currentUrl.removeSearchParam(LI);
+                 const II = "ios" === JI.platform ? "mobileIos" : "mobileAndroid";
+ ... (251 more added lines; see GitHub link above)
```

#### 827. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18210-L18211` → after: `L18217-L18223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18217-L18223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18217-L18223) · [Before (L18210-L18211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18210-L18211)

```diff
-           function dD(DD) {
-             return DD < xD.serverDisconnected.code
+           function DI(II, JI, iI) {
+             Object.defineProperty(II, JI, {
+               value: iI,
+               writable: !0,
+               enumerable: !0,
+               configurable: !0
+             })
```

#### 828. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18213-L18218` → after: `L18225-L18233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18225-L18233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18225-L18233) · [Before (L18213-L18218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18213-L18218)

```diff
-           const uD = atob("I0lW"),
-             pD = new Set;
-           for (const zD in xD) {
-             const DD = xD[zD].code;
-             if (pD.has(DD)) throw new Error(`Duplicate leave code: ${DD}`);
-             pD.add(DD)
+ 
+           function LI() {
+             const II = {};
+             for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
+             for (const rI of iI) {
+               const JI = Object.getOwnPropertyDescriptors(rI);
+               Object.assign(II, JI)
+             }
+             return Object.defineProperties({}, II)
```

#### 829. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18220-L18322` → after: `L18235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18235) · [Before (L18220-L18322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18220-L18322)

```diff
-         }, , , , , , , (DD, JD, FD) => {
-           FD.r(JD), FD.d(JD, {
-             canonicaliseZonesWhenIdle: () => BD,
-             countryTimezones: () => zD,
-             isTimezoneCountryOneOf: () => LD,
-             shouldUseUkPrivacyPolicy: () => SD,
-             ukCountryCodes: () => jD
-           });
-           var kD = FD(879),
-             sD = FD.n(kD),
-             UD = FD(885),
-             xD = FD.n(UD),
-             dD = FD(890),
-             uD = FD.n(dD),
-             pD = FD(892);
-           sD().extend(xD()), sD().extend(uD());
- ... (87 more removed lines; see GitHub link above)
+           const XI = "captureStackTrace" in Error ? Error.captureStackTrace : function() {};
```

#### 830. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18326-L18330` → after: `L18243-L18245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18243-L18245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18243-L18245) · [Before (L18326-L18330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18326-L18330)

```diff
-               return new Intl.DateTimeFormat("en", {
-                 timeZone: DD
-               }).resolvedOptions().timeZone
-             } catch {
-               return null
+               return new Function(""), !0
+             } catch (II) {
+               return !1
```

#### 831. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18332-L18334` → after: `L18247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18247) · [Before (L18332-L18334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18332-L18334)

```diff
-           }
-           const eD = zD,
-             yD = new Map;
+           }));
```

#### 832. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18336-L18338` → after: `L18249-L18255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18249-L18255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18249-L18255) · [Before (L18336-L18338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18336-L18338)

```diff
-           function hD(DD, JD) {
-             let FD = yD.get(JD);
-             return void 0 === FD && (FD = tD(JD), null === FD && console.error(`LocationDetection: "${JD}" (listed for ${DD}) is not a timezone this browser recognises`), yD.set(JD, FD)), FD
+           function qI(II) {
+             if (!1 === HI(II)) return !1;
+             const JI = II.constructor;
+             if (void 0 === JI) return !0;
+             if ("function" !== typeof JI) return !0;
+             const iI = JI.prototype;
+             return !1 !== HI(iI) && !1 !== Object.prototype.hasOwnProperty.call(iI, "isPrototypeOf")
```

#### 833. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18341-L18343` → after: `L18260-L18261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18260-L18261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18260-L18261) · [Before (L18341-L18343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18341-L18343)

```diff
-           function rD(DD, JD) {
-             var FD;
-             return (null !== (FD = eD[DD]) && void 0 !== FD ? FD : []).some((FD => hD(DD, FD) === JD))
+           function ZI(II) {
+             return II.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
```

#### 834. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18346-L18347` → after: `L18264-L18266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18264-L18266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18264-L18266) · [Before (L18346-L18347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18346-L18347)

```diff
-           function GD(DD, JD) {
-             return DD.some((DD => rD(DD, JD)))
+           function KI(II, JI, iI) {
+             const pI = new II._zod.constr(JI ?? II._zod.def);
+             return JI && !iI?.parent || (pI._zod.parent = II), pI
```

#### 835. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18351-L18362` → after: `L18270-L18273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18270-L18273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18270-L18273) · [Before (L18351-L18362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18351-L18362)

```diff
-             const JD = [...new Set([...DD, ...Object.keys(eD)])].flatMap((DD => {
-               var JD;
-               return (null !== (JD = eD[DD]) && void 0 !== JD ? JD : []).map((JD => ({
-                 code: DD,
-                 zone: JD
-               })))
-             }));
-             let FD = 0;
-             const kD = DD => {
-               const sD = Math.min(FD + 8, JD.length);
-               for (; FD < sD && DD.timeRemaining() > 0;) hD(JD[FD].code, JD[FD].zone), FD++;
-               FD < JD.length && (0, pD.d)(kD)
+             const JI = II;
+             if (!JI) return {};
+             if ("string" === typeof JI) return {
+               error: () => JI
```

#### 836. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18364` → after: `L18275-L18282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18275-L18282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18275-L18282) · [Before (L18364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18364)

```diff
-             (0, pD.d)(kD)
+             if (void 0 !== JI?.message) {
+               if (void 0 !== JI?.error) throw new Error("Cannot specify both `message` and `error` params");
+               JI.error = JI.message
+             }
+             return delete JI.message, "string" === typeof JI.error ? {
+               ...JI,
+               error: () => JI.error
+             } : JI
```

#### 837. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18368-L18371` → after: `L18287-L18291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18287-L18291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18287-L18291) · [Before (L18368-L18371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18368-L18371)

```diff
-             const JD = tD(sD().tz.guess());
-             if (null === JD || !GD(DD, JD)) return !1;
-             const FD = Object.keys(eD).find((DD => rD(DD, JD)));
-             return void 0 !== FD && DD.includes(FD)
+             let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+             if (!0 === II.aborted) return !0;
+             for (let iI = JI; iI < II.issues.length; iI++)
+               if (!0 !== II.issues[iI]?.continue) return !0;
+             return !1
```

#### 838. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18373-L18375` → after: `L18293-L18298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18293-L18298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18293-L18298) · [Before (L18373-L18375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18373-L18375)

```diff
-           const SD = () => {
-             const DD = tD(sD().tz.guess());
-             return null !== DD && GD(jD, DD)
+ 
+           function nI(II, JI) {
+             return JI.map((JI => {
+               var iI;
+               return (iI = JI).path ?? (iI.path = []), JI.path.unshift(II), JI
+             }))
```

#### 839. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18377-L18427` → after: `L18300-L18354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18300-L18354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18300-L18354) · [Before (L18377-L18427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18377-L18427)

```diff
-         }, , function(DD) {
-           DD.exports = function() {
-             var DD = 1e3,
-               JD = 6e4,
-               FD = 36e5,
-               kD = "millisecond",
-               sD = "second",
-               UD = "minute",
-               xD = "hour",
-               dD = "day",
-               uD = "week",
-               pD = "month",
-               zD = "quarter",
-               jD = "year",
-               tD = "date",
-               eD = "Invalid Date",
- ... (35 more removed lines; see GitHub link above)
+ 
+           function CI(II) {
+             return "string" === typeof II ? II : II?.message
+           }
+ 
+           function FI(II, JI, iI) {
+             const pI = {
+               ...II,
+               path: II.path ?? []
+             };
+             if (!II.message) {
+               const rI = CI(II.inst?._zod.def?.error?.(II)) ?? CI(JI?.error?.(II)) ?? CI(iI.customError?.(II)) ?? CI(iI.localeError?.(II)) ?? "Invalid input";
+               pI.message = rI
+             }
+             return delete pI.inst, delete pI.continue, JI?.reportInput || delete pI.input, pI
+           }
+ ... (39 more added lines; see GitHub link above)
```

#### 840. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18429-L18441` → after: `L18356-L18388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18356-L18388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18356-L18388) · [Before (L18429-L18441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18429-L18441)

```diff
-                 p: function(DD) {
-                   return {
-                     M: pD,
-                     y: jD,
-                     w: uD,
-                     d: dD,
-                     D: tD,
-                     h: xD,
-                     m: UD,
-                     s: sD,
-                     ms: kD,
-                     Q: zD
-                   } [DD] || String(DD || "").toLowerCase().replace(/s$/, "")
+                 wI = JI._zod.run({
+                   value: iI,
+                   issues: []
+                 }, EI);
+               if (wI instanceof Promise) throw new rI;
+               if (wI.issues.length) {
+                 const JI = new(mI?.Err ?? II)(wI.issues.map((II => FI(II, EI, gI()))));
+                 throw XI(JI, mI?.callee), JI
+               }
+               return wI.value
+             },
+             oI = jI(bI),
+             fI = II => async (JI, iI, pI, rI) => {
+               const mI = pI ? Object.assign(pI, {
+                 async: !0
+               }) : {
+ ... (17 more added lines; see GitHub link above)
```

#### 841. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18443-L18499` → after: `L18390-L18535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18390-L18535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18390-L18535) · [Before (L18443-L18499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18443-L18499)

```diff
-                 u: function(DD) {
-                   return void 0 === DD
-                 }
-               },
-               LD = "en",
-               SD = {};
-             SD[LD] = rD;
-             var fD = "$isDayjsObject",
-               nD = function(DD) {
-                 return DD instanceof CD || !(!DD || !DD[fD])
-               },
-               qD = function DD(JD, FD, kD) {
-                 var sD;
-                 if (!JD) return LD;
-                 if ("string" == typeof JD) {
-                   var UD = JD.toLowerCase();
- ... (41 more removed lines; see GitHub link above)
+                 EI = JI._zod.run({
+                   value: iI,
+                   issues: []
+                 }, mI);
+               if (EI instanceof Promise) throw new rI;
+               return EI.issues.length ? {
+                 success: !1,
+                 error: new(II ?? VI)(EI.issues.map((II => FI(II, mI, gI()))))
+               } : {
+                 success: !0,
+                 data: EI.value
+               }
+             }, SI = tI(bI), TI = II => async (JI, iI, pI) => {
+               const rI = pI ? Object.assign(pI, {
+                 async: !0
+               }) : {
+ ... (130 more added lines; see GitHub link above)
```

#### 842. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18502-L18558` → after: `L18538-L18559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18538-L18559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18538-L18559) · [Before (L18502-L18558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18502-L18558)

```diff
-                     return new Date(JD)
-                   }(DD), this.init()
-                 }, GD.init = function() {
-                   var DD = this.$d;
-                   this.$y = DD.getFullYear(), this.$M = DD.getMonth(), this.$D = DD.getDate(), this.$W = DD.getDay(), this.$H = DD.getHours(), this.$m = DD.getMinutes(), this.$s = DD.getSeconds(), this.$ms = DD.getMilliseconds()
-                 }, GD.$utils = function() {
-                   return cD
-                 }, GD.isValid = function() {
-                   return !(this.$d.toString() === eD)
-                 }, GD.isSame = function(DD, JD) {
-                   var FD = ID(DD);
-                   return this.startOf(JD) <= FD && FD <= this.endOf(JD)
-                 }, GD.isAfter = function(DD, JD) {
-                   return ID(DD) < this.startOf(JD)
-                 }, GD.isBefore = function(DD, JD) {
-                   return this.endOf(JD) < ID(DD)
- ... (41 more removed lines; see GitHub link above)
+                     return pI ? pI.then((() => II)) : II
+                   },
+                   iI = (iI, mI, EI) => {
+                     if (cI(iI)) return iI.aborted = !0, iI;
+                     const gI = JI(mI, pI, EI);
+                     if (gI instanceof Promise) {
+                       if (!1 === EI.async) throw new rI;
+                       return gI.then((JI => II._zod.parse(JI, EI)))
+                     }
+                     return II._zod.parse(gI, EI)
+                   };
+                 II._zod.run = (mI, EI) => {
+                   if (EI.skipChecks) return II._zod.parse(mI, EI);
+                   if ("backward" === EI.direction) {
+                     const JI = II._zod.parse({
+                       value: mI.value,
+ ... (6 more added lines; see GitHub link above)
```

#### 843. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18560-L18707` → after: `L18561-L18583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18561-L18583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18561-L18583) · [Before (L18560-L18707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18560-L18707)

```diff
-                 }, GD.endOf = function(DD) {
-                   return this.startOf(DD, !1)
-                 }, GD.$set = function(DD, JD) {
-                   var FD, uD = cD.p(DD),
-                     zD = "set" + (this.$u ? "UTC" : ""),
-                     eD = (FD = {}, FD[dD] = zD + "Date", FD[tD] = zD + "Date", FD[pD] = zD + "Month", FD[jD] = zD + "FullYear", FD[xD] = zD + "Hours", FD[UD] = zD + "Minutes", FD[sD] = zD + "Seconds", FD[kD] = zD + "Milliseconds", FD)[uD],
-                     yD = uD === dD ? this.$D + (JD - this.$W) : JD;
-                   if (uD === pD || uD === jD) {
-                     var hD = this.clone().set(tD, 1);
-                     hD.$d[eD](yD), hD.init(), this.$d = hD.set(tD, Math.min(this.$D, hD.daysInMonth())).$d
-                   } else eD && this.$d[eD](yD);
-                   return this.init(), this
-                 }, GD.set = function(DD, JD) {
-                   return this.clone().$set(DD, JD)
-                 }, GD.get = function(DD) {
-                   return this[cD.p(DD)]()
- ... (132 more removed lines; see GitHub link above)
+                   const gI = II._zod.parse(mI, EI);
+                   if (gI instanceof Promise) {
+                     if (!1 === EI.async) throw new rI;
+                     return gI.then((II => JI(II, pI, EI)))
+                   }
+                   return JI(gI, pI, EI)
+                 }
+               }
+               PI(II, "~standard", (() => ({
+                 validate: JI => {
+                   try {
+                     const iI = SI(II, JI);
+                     return iI.success ? {
+                       value: iI.data
+                     } : {
+                       issues: iI.error?.issues
+ ... (7 more added lines; see GitHub link above)
```

#### 844. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18709-L18743` → after: `L18585-L18797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18585-L18797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18585-L18797) · [Before (L18709-L18743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18709-L18743)

```diff
-                   return eD ? yD : cD.a(yD)
-                 }, GD.daysInMonth = function() {
-                   return this.endOf(pD).$D
-                 }, GD.$locale = function() {
-                   return SD[this.$L]
-                 }, GD.locale = function(DD, JD) {
-                   if (!DD) return this.$L;
-                   var FD = this.clone(),
-                     kD = qD(DD, JD, !0);
-                   return kD && (FD.$L = kD), FD
-                 }, GD.clone = function() {
-                   return cD.w(this.$d, this)
-                 }, GD.toDate = function() {
-                   return new Date(this.valueOf())
-                 }, GD.toJSON = function() {
-                   return this.isValid() ? this.toISOString() : null
- ... (19 more removed lines; see GitHub link above)
+                 },
+                 vendor: "zod",
+                 version: 1
+               })))
+             })),
+             BI = pI("$ZodString", ((II, JI) => {
+               var iI;
+               zI.init(II, JI), II._zod.pattern = [...II?._zod.bag?.patterns ?? []].pop() ?? (iI = II._zod.bag, new RegExp(`^${iI?`[\\s\\S]{${iI?.minimum??0},${iI?.maximum??""}}`:"[\\s\\S]*"}$`)), II._zod.parse = (iI, pI) => {
+                 if (JI.coerce) try {
+                   iI.value = String(iI.value)
+                 } catch (pI) {}
+                 return "string" === typeof iI.value || iI.issues.push({
+                   expected: "string",
+                   code: "invalid_type",
+                   input: iI.value,
+                   inst: II
+ ... (197 more added lines; see GitHub link above)
```

#### 845. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18745-L18832` → after: `L18799-L18815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18799-L18815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18799-L18815) · [Before (L18745-L18832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18745-L18832)

```diff
-             })), ID.extend = function(DD, JD) {
-               return DD.$i || (DD(JD, CD, ID), DD.$i = !0), ID
-             }, ID.locale = qD, ID.isDayjs = nD, ID.unix = function(DD) {
-               return ID(1e3 * DD)
-             }, ID.en = SD[LD], ID.Ls = SD, ID.p = {}, ID
-           }()
-         }, , , , , , function(DD) {
-           DD.exports = function() {
-             var DD = "minute",
-               JD = /[+-]\d\d(?::?\d\d)?/g,
-               FD = /([+-]|\d\d)/g;
-             return function(kD, sD, UD) {
-               var xD = sD.prototype;
-               UD.utc = function(DD) {
-                 return new sD({
-                   date: DD,
- ... (72 more removed lines; see GitHub link above)
+             }));
+             const iI = 1 === JI.options.length,
+               pI = JI.options[0]._zod.run;
+             II._zod.parse = (rI, mI) => {
+               if (iI) return pI(rI, mI);
+               let EI = !1;
+               const gI = [];
+               for (const II of JI.options) {
+                 const JI = II._zod.run({
+                   value: rI.value,
+                   issues: []
+                 }, mI);
+                 if (JI instanceof Promise) gI.push(JI), EI = !0;
+                 else {
+                   if (0 === JI.issues.length) return JI;
+                   gI.push(JI)
+ ... (1 more added lines; see GitHub link above)
```

#### 846. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18835-L18899` → after: `L18819-L18915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18819-L18915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18819-L18915) · [Before (L18835-L18899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18835-L18899)

```diff
-           }()
-         }, , , , , function(DD) {
-           DD.exports = function() {
-             var DD = {
-                 year: 0,
-                 month: 1,
-                 day: 2,
-                 hour: 3,
-                 minute: 4,
-                 second: 5
-               },
-               JD = {};
-             return function(FD, kD, sD) {
-               var UD, xD = function(DD, FD, kD) {
-                   void 0 === kD && (kD = {});
-                   var sD = new Date(DD),
- ... (49 more removed lines; see GitHub link above)
+           }));
+           const kJ = pI("$ZodDiscriminatedUnion", ((II, JI) => {
+             JI.inclusive = !1, xJ.init(II, JI);
+             const iI = II._zod.parse;
+             PI(II._zod, "propValues", (() => {
+               const II = {};
+               for (const iI of JI.options) {
+                 const pI = iI._zod.propValues;
+                 if (!pI || 0 === Object.keys(pI).length) throw new Error(`Invalid discriminated union option at index "${JI.options.indexOf(iI)}"`);
+                 for (const [JI, iI] of Object.entries(pI)) {
+                   II[JI] || (II[JI] = new Set);
+                   for (const pI of iI) II[JI].add(pI)
+                 }
+               }
+               return II
+             }));
+ ... (81 more added lines; see GitHub link above)
```

#### 847. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18901-L18938` → after: `L18917-L18935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18917-L18935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18917-L18935) · [Before (L18901-L18938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18901-L18938)

```diff
-                 } else FD = this.utcOffset(0, JD);
-                 return FD.$x.$timezone = DD, FD
-               }, uD.offsetName = function(DD) {
-                 var JD = this.$x.$timezone || sD.tz.guess(),
-                   FD = xD(this.valueOf(), JD, {
-                     timeZoneName: DD
-                   }).find((function(DD) {
-                     return "timezonename" === DD.type.toLowerCase()
-                   }));
-                 return FD && FD.value
-               };
-               var pD = uD.startOf;
-               uD.startOf = function(DD, JD) {
-                 if (!this.$x || !this.$x.$timezone) return pD.call(this, DD, JD);
-                 var FD = sD(this.format("YYYY-MM-DD HH:mm:ss:SSS"), {
-                   locale: this.$L
- ... (22 more removed lines; see GitHub link above)
+                   if (wI.issues.length) {
+                     "loose" === JI.mode ? iI.value[EI] = rI[EI] : iI.issues.push({
+                       code: "invalid_key",
+                       origin: "record",
+                       issues: wI.issues.map((II => FI(II, pI, gI()))),
+                       input: EI,
+                       path: [EI],
+                       inst: II
+                     });
+                     continue
+                   }
+                   const MI = JI.valueType._zod.run({
+                     value: rI[EI],
+                     issues: []
+                   }, pI);
+                   MI instanceof Promise ? mI.push(MI.then((II => {
+ ... (3 more added lines; see GitHub link above)
```

#### 848. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18941-L18962` → after: `L18939-L18972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18939-L18972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18939-L18972) · [Before (L18941-L18962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18941-L18962)

```diff
-           }()
-         }, , (DD, JD, FD) => {
-           FD.d(JD, {
-             d: () => sD
-           });
-           const kD = {
-               timeRemaining: () => 1 / 0
-             },
-             sD = function(DD) {
-               var JD;
-               let {
-                 timeoutMs: FD
-               } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-               const sD = globalThis,
-                 UD = null !== (JD = sD.nativeRequestIdleCallback) && void 0 !== JD ? JD : sD.requestIdleCallback,
-                 xD = sD.cancelIdleCallback;
- ... (6 more removed lines; see GitHub link above)
+           }));
+           const PJ = pI("$ZodEnum", ((II, JI) => {
+               zI.init(II, JI);
+               const iI = wI(JI.entries),
+                 pI = new Set(iI);
+               II._zod.values = pI, II._zod.pattern = new RegExp(`^(${iI.filter((II=>hI.has(typeof II))).map((II=>"string"===typeof II?ZI(II):II.toString())).join("|")})$`), II._zod.parse = (JI, rI) => {
+                 const mI = JI.value;
+                 return pI.has(mI) || JI.issues.push({
+                   code: "invalid_value",
+                   values: iI,
+                   input: mI,
+                   inst: II
+                 }), JI
+               }
+             })),
+             DJ = pI("$ZodLiteral", ((II, JI) => {
+ ... (18 more added lines; see GitHub link above)
```

#### 849. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18965-L18969` → after: `L18977-L19111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18977-L19111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L18977-L19111) · [Before (L18965-L18969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18965-L18969)

```diff
-               const dD = setTimeout((() => {
-                 DD(kD)
-               }), 100);
-               return () => {
-                 clearTimeout(dD)
+             }));
+ 
+           function XJ(II, JI) {
+             return II.issues.length && void 0 === JI ? {
+               issues: [],
+               value: void 0
+             } : II
+           }
+           const HJ = pI("$ZodOptional", ((II, JI) => {
+               zI.init(II, JI), II._zod.optin = "optional", II._zod.optout = "optional", PI(II._zod, "values", (() => JI.innerType._zod.values ? new Set([...JI.innerType._zod.values, void 0]) : void 0)), PI(II._zod, "pattern", (() => {
+                 const II = JI.innerType._zod.pattern;
+                 return II ? new RegExp(`^(${kI(II.source)})?$`) : void 0
+               })), II._zod.parse = (II, iI) => {
+                 if ("optional" === JI.innerType._zod.optin) {
+                   const pI = JI.innerType._zod.run(II, iI);
+                   return pI instanceof Promise ? pI.then((JI => XJ(JI, II.value))) : XJ(pI, II.value)
+ ... (119 more added lines; see GitHub link above)
```

#### 850. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18972-L18983` → after: `L19118-L19119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19118-L19119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19118-L19119) · [Before (L18972-L18983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18972-L18983)

```diff
-         }, , , , (DD, JD, FD) => {
-           FD.d(JD, {
-             e: () => zD,
-             f: () => tD,
-             i: () => pD
-           });
-           var kD = FD(898),
-             sD = FD(905),
-             UD = FD(105),
-             xD = FD(913),
-             dD = FD(786);
-           let uD = null;
+           }(FJ = globalThis).__zod_globalRegistry ?? (FJ.__zod_globalRegistry = new NJ);
+           globalThis.__zod_globalRegistry;
```

#### 851. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18985-L18991` → after: `L19121-L19126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19121-L19126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19121-L19126) · [Before (L18985-L18991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18985-L18991)

```diff
-           function pD() {
-             var DD, JD, FD, sD;
-             if ((0, xD.f)()) return !1;
-             if (null !== uD) return uD;
-             if ("intel" !== (0, UD.getGpuVendor)()) return !0;
-             const pD = null !== (DD = null !== (JD = null === (FD = (0, dD.q)()) || void 0 === FD ? void 0 : FD.renderer) && void 0 !== JD ? JD : null === (sD = (0, dD.E)()) || void 0 === sD ? void 0 : sD.renderer) && void 0 !== DD ? DD : "";
-             return eD((0, kD.e)(pD).family)
+           function AJ(II, JI) {
+             return new RI({
+               check: "max_length",
+               ...yI(JI),
+               maximum: II
+             })
```

#### 852. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18994-L18995` → after: `L19129-L19143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19129-L19143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19129-L19143) · [Before (L18994-L18995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18994-L18995)

```diff
-           function zD(DD) {
-             return !(0, xD.f)() && jD(DD)
+           function VJ(II, JI) {
+             return new QI({
+               check: "min_length",
+               ...yI(JI),
+               minimum: II
+             })
+           }
+ 
+           function bJ(II, JI) {
+             return new lI({
+               check: "string_format",
+               format: "regex",
+               ...yI(JI),
+               pattern: II
+             })
```

#### 853. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18999-L19002` → after: `L19174-L19179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19174-L19179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19174-L19179) · [Before (L18999-L19002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L18999-L19002)

```diff
-             if (null === DD || "" === DD.vendor) return null;
-             if ("intel" !== (0, UD.normaliseGpuVendor)(DD.vendor)) return !0;
-             const JD = (0, sD.i)(DD.vendor, DD.architecture);
-             return "other_intel" === JD ? null : eD(JD)
+             return function(II, JI) {
+               return new II({
+                 type: "string",
+                 ...yI(JI)
+               })
+             }(GJ, II)
```

#### 854. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19006` → after: `L19186-L19192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19186-L19192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19186-L19192) · [Before (L19006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19006)

```diff
-             uD = jD(DD)
+             return function(II, JI) {
+               return new II({
+                 type: "number",
+                 checks: [],
+                 ...yI(JI)
+               })
+             }(oJ, II)
```

#### 855. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19010` → after: `L19199-L19204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19199-L19204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19199-L19204) · [Before (L19010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19010)

```diff
-             return "intel_arc" === DD || "intel_xe_lpg_plus" === DD
+             return function(II, JI) {
+               return new II({
+                 type: "boolean",
+                 ...yI(JI)
+               })
+             }(sJ, II)
```

#### 856. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19012-L19022` → after: `L19206-L19208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19206-L19208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19206-L19208) · [Before (L19012-L19022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19012-L19022)

```diff
-         }, , (DD, JD, FD) => {
-           FD.d(JD, {
-             b: () => BD,
-             c: () => uD,
-             d: () => yD,
-             e: () => jD,
-             f: () => zD,
-             g: () => hD
-           });
-           var kD = FD(105),
-             sD = FD(786);
+           const SJ = pI("ZodMiniUnknown", ((II, JI) => {
+             iJ.init(II, JI), WJ.init(II, JI)
+           }));
```

#### 857. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19024-L19038` → after: `L19210-L19215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19210-L19215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19210-L19215) · [Before (L19024-L19038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19024-L19038)

```diff
-           function UD(DD, JD, FD) {
-             switch (DD) {
-               case "windows":
-                 return "intel" === JD ? `windows_intel_${FD()}` : "nvidia" === JD || "amd" === JD ? `windows_${JD}` : "other";
-               case "macos":
-                 return "apple" === JD ? "mac_apple" : "mac_other";
-               case "chrome_os":
-                 return "intel" === JD ? "chromeos_intel" : "chromeos_other";
-               case "android":
-                 return "qualcomm" === JD || "arm" === JD ? `android_${JD}` : "android_other";
-               case "ios":
-                 return "ios";
-               default:
-                 return "other"
-             }
+           function TJ() {
+             return function(II) {
+               return new II({
+                 type: "unknown"
+               })
+             }(SJ)
```

#### 858. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19040-L19090` → after: `L19217-L19219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19217-L19219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19217-L19219) · [Before (L19040-L19090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19040-L19090)

```diff
-           const xD = [
-               [
-                 ["46d0", "46d1", "46d2", "46d3", "46d4"], "intel_xe_lp", "low"
-               ]
-             ],
-             dD = [
-               [
-                 ["01", "04", "0a", "0d", "0f", "16", "22"], "intel_gen7_8", "low"
-               ],
-               [
-                 ["19", "59", "5a", "31", "3e", "87", "9b"], "intel_gen9", "low"
-               ],
-               [
-                 ["45", "4e", "98"], "intel_gen11", "low"
-               ],
-               [
- ... (35 more removed lines; see GitHub link above)
+           const dJ = pI("ZodMiniNever", ((II, JI) => {
+             pJ.init(II, JI), WJ.init(II, JI)
+           }));
```

#### 859. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19093-L19094` → after: `L19222-L19227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19222-L19227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19222-L19227) · [Before (L19093-L19094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19093-L19094)

```diff
-             var JD, FD;
-             return null === (JD = /\(0x(?:0000)?([0-9a-f]{4})\)/i.exec(DD)) || void 0 === JD || null === (FD = JD[1]) || void 0 === FD ? void 0 : FD.toLowerCase()
+             return function(II, JI) {
+               return new II({
+                 type: "never",
+                 ...yI(JI)
+               })
+             }(dJ, II)
```

#### 860. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19096` → after: `L19229-L19231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19229-L19231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19229-L19231) · [Before (L19096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19096)

```diff
-           new Set(["0102", "0106", "010a", "0112", "0116", "0122", "0126"]);
+           const OJ = pI("ZodMiniArray", ((II, JI) => {
+             mJ.init(II, JI), WJ.init(II, JI)
+           }));
```

#### 861. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19098-L19111` → after: `L19233-L19292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19233-L19292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19233-L19292) · [Before (L19098-L19111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19098-L19111)

```diff
-           function jD(DD) {
-             const JD = DD.toLowerCase(),
-               FD = zD(JD),
-               kD = void 0 === FD ? void 0 : tD(FD);
-             if (void 0 !== kD) return kD;
-             for (const [sD, UD, xD] of pD)
-               if (sD.test(JD)) return {
-                 family: UD,
-                 tier: xD
-               };
-             return {
-               family: "other_intel",
-               tier: "unknown"
-             }
+           function YJ(II, JI) {
+             return new OJ({
+               type: "array",
+               element: II,
+               ...yI(JI)
+             })
+           }
+           const RJ = pI("ZodMiniObject", ((II, JI) => {
+             MJ.init(II, JI), WJ.init(II, JI), PI(II, "shape", (() => JI.shape))
+           }));
+ 
+           function QJ(II, JI) {
+             const iI = {
+               type: "object",
+               shape: II ?? {},
+               ...yI(JI)
+ ... (44 more added lines; see GitHub link above)
```

#### 862. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19114-L19124` → after: `L19298-L19304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19298-L19304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19298-L19304) · [Before (L19114-L19124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19114-L19124)

```diff
-           function tD(DD) {
-             for (const [JD, FD, kD] of xD)
-               if (JD.includes(DD)) return {
-                 family: FD,
-                 tier: kD
-               };
-             for (const [JD, FD, kD] of dD)
-               if (JD.includes(DD.slice(0, 2))) return {
-                 family: FD,
-                 tier: kD
-               }
+           function Ii(II, JI, iI) {
+             return new BJ({
+               type: "union",
+               options: JI,
+               discriminator: II,
+               ...yI(iI)
+             })
```

#### 863. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19126` → after: `L19306-L19308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19306-L19308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19306-L19308) · [Before (L19126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19126)

```diff
-           let eD = null;
+           const Ji = pI("ZodMiniRecord", ((II, JI) => {
+             eJ.init(II, JI), WJ.init(II, JI)
+           }));
```

#### 864. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19128-L19135` → after: `L19310-L19316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19310-L19316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19310-L19316) · [Before (L19128-L19135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19128-L19135)

```diff
-           function yD() {
-             var DD;
-             return eD ??= function() {
-               const DD = (0, kD.getOperatingSystem)();
-               if ("windows" !== DD) return rD(DD, (0, kD.getGpuVendor)());
-               const JD = (0, sD.E)();
-               return null === JD ? null : GD(JD)
-             }(), null !== (DD = eD) && void 0 !== DD ? DD : "other"
+           function ii(II, JI, iI) {
+             return new Ji({
+               type: "record",
+               keyType: II,
+               valueType: JI,
+               ...yI(iI)
+             })
```

#### 865. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19138-L19147` → after: `L19319-L19326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19319-L19326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19319-L19326) · [Before (L19138-L19147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19138-L19147)

```diff
-           function hD(DD) {
-             if (null !== eD) return eD;
-             const JD = (0, kD.getOperatingSystem)(),
-               FD = (0, sD.x)();
-             if ("windows" === JD) {
-               const DD = null === FD ? (0, sD.B)() : FD;
-               return DD ? GD(DD) : null
-             }
-             const UD = DD || (null === FD || void 0 === FD ? void 0 : FD.vendor);
-             return UD ? rD(JD, (0, kD.normaliseGpuVendor)(UD)) : null
+           function ri(II, JI, iI) {
+             const pI = KI(II);
+             return pI._zod.values = void 0, new Ji({
+               type: "record",
+               keyType: pI,
+               valueType: JI,
+               ...yI(iI)
+             })
```

#### 866. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19151` → after: `L19333-L19338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19333-L19338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19333-L19338) · [Before (L19151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19151)

```diff
-             return UD(DD, JD, (() => "unknown"))
+             const iI = Array.isArray(II) ? Object.fromEntries(II.map((II => [II, II]))) : II;
+             return new mi({
+               type: "enum",
+               entries: iI,
+               ...yI(JI)
+             })
```

#### 867. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19154-L19155` → after: `L19344-L19349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19344-L19349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19344-L19349) · [Before (L19154-L19155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19154-L19155)

```diff
-           function GD(DD) {
-             return UD("windows", (0, kD.normaliseGpuVendor)(DD.vendor), (() => jD(DD.renderer).tier))
+           function wi(II, JI) {
+             return new gi({
+               type: "literal",
+               values: Array.isArray(II) ? II : [II],
+               ...yI(JI)
+             })
```

#### 868. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19158-L19160` → after: `L19355-L19359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19355-L19359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19355-L19359) · [Before (L19158-L19160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19158-L19160)

```diff
-           function BD(DD, JD) {
-             const FD = DD * JD / 1e6;
-             return FD < 1 ? "under_1" : FD < 2 ? "1_to_2" : FD < 4 ? "2_to_4" : "4_plus"
+           function ui(II) {
+             return new Mi({
+               type: "transform",
+               transform: II
+             })
```

#### 869. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19162-L19279` → after: `L19361-L19363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19361-L19363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19361-L19363) · [Before (L19162-L19279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19162-L19279)

```diff
-         }, , , , , , , (DD, JD, FD) => {
-           FD.d(JD, {
-             c: () => bD,
-             e: () => CD,
-             i: () => LD,
-             m: () => BD,
-             o: () => SD,
-             q: () => ID,
-             u: () => ZD,
-             v: () => TD,
-             y: () => nD
-           });
-           var kD = FD(850),
-             sD = FD(105),
-             UD = FD(786),
-             xD = FD(848),
- ... (102 more removed lines; see GitHub link above)
+           const xi = pI("ZodMiniOptional", ((II, JI) => {
+             HJ.init(II, JI), WJ.init(II, JI)
+           }));
```

#### 870. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19281-L19286` → after: `L19365-L19369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19365-L19369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19365-L19369) · [Before (L19281-L19286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19281-L19286)

```diff
-           function GD(DD, JD) {
-             var FD;
-             return null === (FD = DD.find((DD => {
-               let [FD] = DD;
-               return FD.test(JD)
-             }))) || void 0 === FD ? void 0 : FD[1]
+           function ki(II) {
+             return new xi({
+               type: "optional",
+               innerType: II
+             })
```

#### 871. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19289-L19323` → after: `L19375-L19379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19375-L19379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19375-L19379) · [Before (L19289-L19323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19289-L19323)

```diff
-           function BD(DD, JD) {
-             var FD, kD;
-             if ((0, xD.g)(JD)) return "unknown";
-             if ((0, xD.h)(JD)) return "other";
-             const UD = JD.toLowerCase().trim();
-             var dD;
-             if (/\b(mali|immortalis)\b/.test(UD)) return null !== (dD = GD(pD, UD)) && void 0 !== dD ? dD : "other_arm";
-             const rD = /\badreno\D*(\d)\d\d/.exec(UD);
-             var BD;
-             if (rD) return null !== (BD = zD[rD[1]]) && void 0 !== BD ? BD : "other_qualcomm";
-             if (/powervr|\bimg\b/.test(UD)) return /rogue|\bg[emt]\d{4}/.test(UD) ? "powervr_rogue" : /[bd]-series|\b[bd]x[met]\b/.test(UD) ? "powervr_b_d" : "other_powervr";
-             if (/xclipse/.test(UD)) return "samsung_xclipse";
-             if (/\bapple\b/.test(UD)) return "apple";
-             const LD = null !== (FD = GD(yD, UD)) && void 0 !== FD ? FD : (0, sD.normaliseGpuVendor)(DD),
-               SD = uD.c.test(UD) ? void 0 : function(DD, JD) {
-                 switch (DD) {
- ... (19 more removed lines; see GitHub link above)
+           function Pi(II) {
+             return new ei({
+               type: "nullable",
+               innerType: II
+             })
```

#### 872. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19327-L19330` → after: `L19386-L19395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19386-L19395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19386-L19395) · [Before (L19327-L19330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19327-L19330)

```diff
-             var FD, kD, UD;
-             const xD = (0, sD.normaliseGpuVendor)(DD),
-               dD = JD.toLowerCase().replace(/[^a-z0-9]/g, "");
-             return null !== (FD = null !== (kD = null === (UD = rD[xD]) || void 0 === UD ? void 0 : UD[dD]) && void 0 !== kD ? kD : hD[xD]) && void 0 !== FD ? FD : "other"
+             return new Di({
+               type: "default",
+               innerType: II,
+               get defaultValue() {
+                 return "function" === typeof JI ? JI() : qI(II = JI) ? {
+                   ...II
+                 } : Array.isArray(II) ? [...II] : II;
+                 var II
+               }
+             })
```

#### 873. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19334-L19335` → after: `L19402-L19406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19402-L19406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19402-L19406) · [Before (L19334-L19335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19334-L19335)

```diff
-             const FD = rD[(0, sD.normaliseGpuVendor)(DD)];
-             return void 0 !== FD && Object.values(FD).includes(JD)
+             return new Xi({
+               type: "catch",
+               innerType: II,
+               catchValue: "function" === typeof JI ? JI : () => JI
+             })
```

#### 874. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19337` → after: `L19408-L19410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19408-L19410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19408-L19410) · [Before (L19337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19337)

```diff
-           const fD = "wasmRendererGlFamily";
+           const qi = pI("ZodMiniPipe", ((II, JI) => {
+             yJ.init(II, JI), WJ.init(II, JI)
+           }));
```

#### 875. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19340-L19357` → after: `L19413-L19417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19413-L19417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19413-L19417) · [Before (L19340-L19357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19340-L19357)

```diff
-             const FD = BD(DD, JD);
-             dD.h.getItem(fD) !== FD && dD.h.setItem(fD, FD)
-           }
- 
-           function qD() {
-             var DD;
-             const JD = dD.h.getItem(fD);
-             return null !== (DD = kD.s.find((DD => DD === JD && "_unloaded" !== DD))) && void 0 !== DD ? DD : null
-           }
- 
-           function ID() {
-             const DD = (0, UD.q)();
-             return null === DD ? qD() : BD(DD.vendor, DD.renderer)
-           }
-           let cD = null;
- 
- ... (2 more removed lines; see GitHub link above)
+             return new qi({
+               type: "pipe",
+               in: II,
+               out: JI
+             })
```

#### 876. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19360-L19362` → after: `L19423-L19431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19423-L19431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19423-L19431) · [Before (L19360-L19362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19360-L19362)

```diff
-           function ZD() {
-             var DD;
-             return null !== (DD = cD) && void 0 !== DD ? DD : VD()
+           function yi(II) {
+             return function(II, JI, iI) {
+               return new II({
+                 type: "custom",
+                 check: "custom",
+                 Hx: JI,
+                 ...yI(iI)
+               })
+             }(Ki, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
```

#### 877. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19365-L19368` → after: `L19471-L19473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19471-L19473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19471-L19473) · [Before (L19365-L19368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19365-L19368)

```diff
-           function VD() {
-             var DD;
-             const JD = (0, UD.m)();
-             return null !== (DD = bD()) && void 0 !== DD ? DD : null === JD ? null : LD(JD.vendor, JD.architecture)
+           function eI(II, JI) {
+             let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+             return Object.prototype.hasOwnProperty.call(II.capabilities, JI) && II.capabilities[JI] >= iI
```

#### 878. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19370` → after: `L19475-L19518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19475-L19518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19475-L19518) · [Before (L19370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19370)

```diff
- 
+         }, , , , , , , , (II, JI, iI) => {
+           iI.d(JI, {
+             d: () => EI,
+             g: () => mI,
+             h: () => rI
+           });
+           var pI = iI(880);
+           const rI = pI.I({
+               top: pI.H(),
+               right: pI.H(),
+               bottom: pI.H(),
+               left: pI.H()
+             }),
+             mI = {
+               setOrientation: pI.I({
+                 orientation: pI.q(["portrait", "landscape", "default"])
+ ... (28 more added lines; see GitHub link above)
```

#### 879. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19372-L19378` → after: `L19520-L19523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19520-L19523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19520-L19523) · [Before (L19372-L19378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19372-L19378)

```diff
-             const DD = (0, UD.q)();
-             if (null !== DD) return BD(DD.vendor, DD.renderer);
-             const JD = (0, UD.m)();
-             if (null === JD) return null;
-             if ("" === JD.architecture || (0, UD.i)()) {
-               const DD = qD();
-               return null !== DD && SD(JD.vendor, DD) ? DD : null
+             try {
+               return window.self !== window.top && window.top.location.origin !== window.location.origin
+             } catch {
+               return !0
```

#### 880. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19384-L19406` → after: `L19528-L19532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19528-L19532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19528-L19532) · [Before (L19384-L19406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19384-L19406)

```diff
-             var DD, JD;
-             return function(DD, JD) {
-               if (DD) {
-                 const JD = DD.trim(),
-                   FD = uD.c.test(JD),
-                   kD = function(DD) {
-                     var JD, FD, kD;
-                     const sD = /^angle \((.*)\)$/i.exec(DD);
-                     if (!sD) return DD;
-                     const UD = sD[1].split(", "),
-                       xD = null !== (JD = UD[1]) && void 0 !== JD ? JD : UD[0];
-                     return null !== (FD = null === (kD = /^vulkan [\d.]+ \((.*)\)$/i.exec(xD)) || void 0 === kD ? void 0 : kD[1]) && void 0 !== FD ? FD : xD.replace(/^angle metal renderer:\s*/i, "")
-                   }(JD.replace(uD.c, "")).replace(/\s+(direct3d\d*|d3d\d+|opengl|vulkan|metal)\b.*$/i, ""),
-                   sD = (0, uD.f)(kD),
-                   UD = `${void 0===sD?"":`:${sD}`}${FD?":similar":""}`;
-                 return `${kD.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-UD.length)}${UD}`
- ... (7 more removed lines; see GitHub link above)
+             try {
+               return window.self !== window.top
+             } catch {
+               return !0
+             }
```

#### 881. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19410-L19411` → after: `L19535-L19540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19535-L19540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19535-L19540) · [Before (L19410-L19411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19410-L19411)

```diff
-             c: () => GD,
-             f: () => LD,
+             d: () => pI,
+             g: () => rI
+           })
+         }, , , , (II, JI, iI) => {
+           iI.d(JI, {
+             e: () => rI,
```

#### 882. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19413` → after: `L19542-L19548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19542-L19548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19542-L19548) · [Before (L19413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19413)

```diff
-             h: () => SD
+             k: () => EI,
+             n: () => uI,
+             r: () => xI,
+             t: () => eI,
+             u: () => PI,
+             v: () => wI,
+             y: () => MI
```

#### 883. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19415-L19430` → after: `L19550-L19554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19550-L19554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19550-L19554) · [Before (L19415-L19430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19415-L19430)

```diff
-           var kD = FD(946),
-             sD = FD(953),
-             UD = FD(916),
-             xD = FD(105),
-             dD = FD(938),
-             uD = FD(951);
-           const pD = "iosMemCut",
-             zD = new Set(Object.values(kD.e).flatMap((DD => DD.filter((DD => {
-               let [JD] = DD;
-               return kD.j.includes(JD)
-             })).flatMap((DD => {
-               let [, JD] = DD;
-               return JD
-             }))))),
-             jD = new uD.c(sD.o, "iosLowMemMsaaFlagOnAt"),
-             tD = "undefined" !== typeof window;
+           var pI = iI(411);
+           const rI = "/__dev/lan-address",
+             mI = "phoneHost",
+             EI = "phoneKey",
+             gI = /^[A-Za-z0-9_-]{16,128}$/;
```

#### 884. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19432-L19441` → after: `L19556-L19564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19556-L19564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19556-L19564) · [Before (L19432-L19441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19432-L19441)

```diff
-           function eD() {
-             if ("ios" !== (0, xD.getOperatingSystem)()) return !1;
-             const {
-               screenWidth: DD,
-               screenHeight: JD,
-               devicePixelRatio: FD
-             } = (0, dD.g)();
-             return function(DD, JD, FD) {
-               return zD.has((0, kD.l)(DD, JD, FD))
-             }(DD, JD, FD)
+           function wI(II) {
+             var JI, iI, pI, rI;
+             const wI = new URLSearchParams(II),
+               MI = null !== (JI = null === (iI = wI.get(mI)) || void 0 === iI ? void 0 : iI.trim()) && void 0 !== JI ? JI : "",
+               uI = null !== (pI = null === (rI = wI.get(EI)) || void 0 === rI ? void 0 : rI.trim()) && void 0 !== pI ? pI : "";
+             return xI(MI) && gI.test(uI) ? {
+               host: MI,
+               key: uI
+             } : null
```

#### 885. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19445-L19447` → after: `L19567-L19568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19567-L19568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19567-L19568) · [Before (L19445-L19447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19445-L19447)

```diff
-           function rD() {
-             return tD ? (void 0 === yD && (DD = new URLSearchParams(window.location.search).get(pD), yD = "msaa" === DD || "none" !== DD && null), yD) : null;
-             var DD
+           function MI(II) {
+             return `?${new URLSearchParams({[mI]:II.host,[EI]:II.key}).toString()}`
```

#### 886. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19450-L19451` → after: `L19571-L19580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19571-L19580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19571-L19580) · [Before (L19450-L19451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19450-L19451)

```diff
-           function GD() {
-             return null !== rD()
+           function uI(II) {
+             const JI = II.toLowerCase();
+             return "localhost" === JI || JI.endsWith(".localhost") || "[::1]" === JI || "::1" === JI || "0.0.0.0" === JI || /^127(\.\d{1,3}){3}$/.test(JI)
+           }
+ 
+           function xI(II) {
+             const JI = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(II);
+             if (null === JI) return !1;
+             const [iI, pI, rI, mI] = JI.slice(1).map(Number);
+             return !(Math.max(iI, pI, rI, mI) > 255) && (10 === iI || 172 === iI && pI >= 16 && pI <= 31 || 192 === iI && 168 === pI)
```

#### 887. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19455` → after: `L19584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19584) · [Before (L19455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19455)

```diff
-             return void 0 === hD && (hD = eD() && "msaa_off" === UD.e.ios_lowmem_msaa_v1), hD
+             return "undefined" !== typeof window ? window.location.hostname : null
```

#### 888. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19459-L19460` → after: `L19588-L19590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19588-L19590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19588-L19590) · [Before (L19459-L19460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19459-L19460)

```diff
-             var DD;
-             return !!tD && (null !== (DD = rD()) && void 0 !== DD ? DD : BD() && jD.on())
+             let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pI.c.localDomain,
+               JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kI();
+             return null !== JI && uI(II) && xI(JI) ? JI : II
```

#### 889. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19464` → after: `L19594-L19598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19594-L19598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19594-L19598) · [Before (L19464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19464)

```diff
-             null === rD() && BD() && jD.read(DD)
+             let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pI.c.localDomain,
+               iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kI();
+             const rI = II.lastIndexOf(":"),
+               mI = rI > II.lastIndexOf("]") ? II.slice(0, rI) : II;
+             return uI(mI) ? `${eI(JI,iI)}${II.slice(mI.length)}` : II
```

#### 890. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19466` → after: `L19600-L19625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19600-L19625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19600-L19625) · [Before (L19466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19466)

```diff
-         }, , , (DD, JD, FD) => {
+           const DI = String.raw`(?:25[0-5]|2[0-4]\d|1?\d?\d)`;
+           String.raw`(?:10(?:\.${DI}){3}|172\.(?:1[6-9]|2\d|3[01])(?:\.${DI}){2}|192\.168(?:\.${DI}){2})`
+         }, , , , , , (II, JI, iI) => {
+           iI.d(JI, {
+             e: () => wI
+           });
+           var pI = iI(883),
+             rI = iI(874),
+             mI = iI(32),
+             EI = iI(121);
+           const gI = "appCheck";
+           const wI = function() {
+             if (EI.currentUrl.hasSearchParam(gI)) {
+               const II = "1" === EI.currentUrl.getSearchParam(gI);
+               EI.currentUrl.removeSearchParam(gI), II ? mI.k.setItem(gI, "1") : mI.k.removeItem(gI)
+             }
+ ... (10 more added lines; see GitHub link above)
```

#### 891. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19469` → after: `L19628-L19629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19628-L19629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19628-L19629) · [Before (L19469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19469)

```diff
-             h: () => tD,
+             g: () => MI,
+             j: () => uI,
```

#### 892. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19471` → after: `L19631-L19633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19631-L19633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19631-L19633) · [Before (L19471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19471)

```diff
-             n: () => jD
+             p: () => PI,
+             r: () => DI,
+             v: () => eI
```

#### 893. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19473-L19475` → after: `L19635-L19640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19635-L19640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19635-L19640) · [Before (L19473-L19475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19473-L19475)

```diff
-           var kD = FD(923),
-             sD = FD(27),
-             UD = (FD(121), FD(929));
+           var pI = iI(933);
+           const rI = /vmware|svga3d|virtualbox|parallels|hyper-v|qxl|virgl|virtio|red hat|citrix|bochs|qemu|remote display/i,
+             mI = /microsoft basic render|\bwarp\b/i,
+             EI = /llvmpipe|softpipe|swrast|lavapipe|software rasterizer/i,
+             gI = /swiftshader|\bsoftware\b/i,
+             wI = /^(mozilla|webkit|webkit webgl)?$/i;
```

#### 894. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19478-L19490` → after: `L19643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19643) · [Before (L19478-L19490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19478-L19490)

```diff
-             return function(DD, JD) {
-               const FD = UD.yb[DD].bucketWeights;
-               return (0, kD.d)(FD, JD, DD)
-             }(DD, function(DD) {
-               const JD = `ab_p_${DD}`;
-               let FD = NaN;
-               try {
-                 FD = parseFloat(sD.h.getItem(JD))
-               } catch (kD) {
-                 console.error(`Failed to parse user percentile for "${DD}", defaulting to a random percentile:`, kD)
-               }
-               return (isNaN(FD) || FD < 0 || FD >= 1) && (FD = Math.random()), sD.h.setItem(JD, FD), FD
-             }(DD))
+             return wI.test(II.trim())
```

#### 895. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19499-L19503` → after: `L19647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19647) · [Before (L19499-L19503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19499-L19503)

```diff
-             const JD = UD.yb[DD].bucketWeights;
-             return Object.entries(JD).some((DD => {
-               let [JD, FD] = DD;
-               return "control" !== JD && FD > 0
-             }))
+             return mI.test(II) || EI.test(II) || gI.test(II)
```

#### 896. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19508` → after: `L19651-L19653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19651-L19653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19651-L19653) · [Before (L19508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19508)

```diff
-             return `ab_exposed_${DD}`
+             if (null === II) return "no_webgl";
+             const JI = `${II.vendor} ${II.renderer}`;
+             return rI.test(JI) ? "vm" : II.majorPerformanceCaveat && (uI(JI) || MI(II.renderer)) ? "browser_fallback" : mI.test(JI) ? "no_driver" : EI.test(JI) ? "mesa" : gI.test(JI) ? "other_software" : "none"
```

#### 897. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19512` → after: `L19657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19657) · [Before (L19512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19512)

```diff
-             pD.has(DD) || (pD.add(DD), sD.h.setItem(zD(DD), !0))
+             return "vm" === II || pI.e.includes(II)
```

#### 898. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19515-L19516` → after: `L19664-L19669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19664-L19669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19664-L19669) · [Before (L19515-L19516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19515-L19516)

```diff
-           function tD(DD) {
-             return pD.has(DD) || !0 === sD.h.getItem(zD(DD))
+           function PI(II, JI) {
+             var iI, pI;
+             const rI = {};
+             (null !== (iI = II.antiAliasing) && void 0 !== iI ? iI : JI.antiAliasing) && JI.antiAliasing && (rI.antiAliasing = II.antiAliasing);
+             const mI = null !== (pI = II.pixelScale) && void 0 !== pI ? pI : JI.pixelScale;
+             return mI < eI.pixelScale && mI === JI.pixelScale && (rI.pixelScale = II.pixelScale), rI
```

#### 899. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19518` → after: `L19671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19671) · [Before (L19518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19518)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+ 
```

#### 900. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19520-L19525` → after: `L19673-L19677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19673-L19677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19673-L19677) · [Before (L19520-L19525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19520-L19525)

```diff
-             let kD = 0;
-             for (const UD in DD) kD += DD[UD];
-             let sD = 0;
-             for (const UD in DD)
-               if (sD += DD[UD], DD[UD] > 0 && JD <= sD / kD) return UD;
-             throw new Error(`Failed to determine A/B testing bucket: test key=${FD} user percentile=${JD} bucket weights=${JSON.stringify(DD)}`)
+             const pI = {};
+             var rI, mI;
+             void 0 !== JI.antiAliasing && II.antiAliasing === eI.antiAliasing && (pI.antiAliasing = null !== (rI = JI.antiAliasing) && void 0 !== rI ? rI : iI.antiAliasing);
+             void 0 !== JI.pixelScale && II.pixelScale === eI.pixelScale && (pI.pixelScale = null !== (mI = JI.pixelScale) && void 0 !== mI ? mI : iI.pixelScale);
+             return pI
```

#### 901. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19528-L19530` → after: `L19681-L19701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19681-L19701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19681-L19701) · [Before (L19528-L19530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19528-L19530)

```diff
-             d: () => kD
-           })
-         }, , , , , , (DD, JD, FD) => {
+             A: () => rI,
+             D: () => EI,
+             H: () => PI,
+             I: () => DI,
+             c: () => kI,
+             d: () => xI,
+             e: () => HI,
+             g: () => wI,
+             i: () => MI,
+             k: () => uI,
+             o: () => pI,
+             s: () => gI,
+             u: () => eI,
+             v: () => LI,
+             w: () => XI
+           });
+ ... (5 more added lines; see GitHub link above)
```

#### 902. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19532` → after: `L19703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19703) · [Before (L19532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19532)

```diff
-             return DD in iD
+             return rI.includes(II)
```

#### 903. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19539` → after: `L19736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19736) · [Before (L19539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19539)

```diff
-             I: () => GD,
+             H: () => wI,
```

#### 904. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19542` → after: `L19739-L19740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19739-L19740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19739-L19740) · [Before (L19542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19542)

```diff
-             O: () => SD,
+             N: () => LI,
+             R: () => XI,
```

#### 905. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19544-L19545` → after: `L19742-L19795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19742-L19795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19742-L19795) · [Before (L19544-L19545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19544-L19545)

```diff
-             T: () => nD,
-             V: () => qD,
+             b: () => ZI,
+             e: () => eI,
+             g: () => mI,
+             j: () => PI,
+             m: () => uI,
+             q: () => DI,
+             s: () => gI,
+             u: () => qI,
+             x: () => KI
+           });
+           var pI = iI(937),
+             rI = iI(946);
+           const mI = "_unloaded",
+             EI = [...pI.i, "_unloaded"],
+             gI = ["touchOnly", "mouseOnly", "hybrid", "_unloaded"],
+             wI = ["windows", "macos", "linux", "android", "ios", "chrome_os", "other", "_unloaded"],
+ ... (38 more added lines; see GitHub link above)
```

#### 906. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19548` → after: `L19799-L19801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19799-L19801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19799-L19801) · [Before (L19548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19548)

```diff
-             d: () => UD,
+             bc: () => EI,
+             db: () => xI,
+             dc: () => jI,
```

#### 907. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19554` → after: `L19805-L19806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19805-L19806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19805-L19806) · [Before (L19554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19554)

```diff
-             ib: () => CD,
+             hb: () => MJ,
+             kb: () => nJ,
```

#### 908. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19557-L19558` → after: `L19809-L19812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19809-L19812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19809-L19812) · [Before (L19557-L19558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19557-L19558)

```diff
-             ob: () => TD,
-             p: () => zD,
+             o: () => uI,
+             q: () => KJ,
+             qb: () => ZJ,
+             r: () => yJ,
```

#### 909. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19560-L19563` → after: `L19814-L19818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19814-L19818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19814-L19818) · [Before (L19560-L19563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19560-L19563)

```diff
-             t: () => LD,
-             ub: () => sD,
-             x: () => fD,
-             yb: () => iD
+             tb: () => CJ,
+             v: () => PI,
+             wb: () => cJ,
+             xb: () => xJ,
+             z: () => wI
```

#### 910. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19565-L19591` → after: `L19820-L19930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19820-L19930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19820-L19930) · [Before (L19565-L19591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19565-L19591)

```diff
-           const sD = "firefox_exempt",
-             UD = "unexposed",
-             xD = "saved_fov",
-             dD = "not_new_device",
-             uD = new Set,
-             pD = "not_ios_lowmem",
-             zD = "not_iphone_lowmem",
-             jD = "not_ios_mid_frames",
-             tD = "not_ios_bloxd_web",
-             eD = "not_ipad_safari_bloxd",
-             yD = "not_party_home",
-             hD = "not_ios15_app",
-             rD = "not_ios_model_workers",
-             GD = "not_ios",
-             BD = "not_old_small_ios",
-             LD = "not_ios_safari",
- ... (11 more removed lines; see GitHub link above)
+           var pI = iI(765),
+             rI = iI(933),
+             mI = iI(952);
+           const EI = {
+               clientArm: "QM",
+               clientChoice: "client_choice",
+               killsDecline: "kills_decline",
+               crazyGamesApp: "crazygames_app",
+               diagRule: "diag_rule",
+               diagArm: "diag_arm",
+               diagClaim: "diag_claim",
+               abBucketsDropped: "ab_buckets_dropped"
+             },
+             gI = ["success", "missing", "invalid", "disabled", "updateRequired", "updating", "other"],
+             wI = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
+             MI = ["mobileAndroid", "mobileIos"],
+ ... (95 more added lines; see GitHub link above)
```

#### 911. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19593-L19651` → after: `L19932-L19968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19932-L19968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19932-L19968) · [Before (L19593-L19651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19593-L19651)

```diff
-               bedwars_tutorial_v1: {
-                 name: "Bedwars new-player tutorial",
-                 summary: "Whether brand-new Bedwars players are guided through their first game.",
-                 arms: {
-                   off: {
-                     label: "No tutorial (current)",
-                     description: "New players start with no guidance."
-                   },
-                   on: {
-                     label: "Tutorial",
-                     description: "New players are guided to collect coal, then buy wool in the shop."
-                   }
-                 },
-                 bucketWeights: {
-                   off: 50,
-                   on: 50
- ... (43 more removed lines; see GitHub link above)
+               operatingSystem: "DM",
+               platformType: "xM",
+               gpuVendor: "kM",
+               gpuFamily: "hM",
+               softwareRenderer: "jM",
+               iosDeviceClass: "aM",
+               deviceMemory: "SM",
+               screenResolutionBand: "YM",
+               refreshHzBand: "dM",
+               renderBackend: "eM",
+               webgpuFallbackReason: "VM",
+               antiAliasing: "OM",
+               shaderPackActive: "FM",
+               shaderPackShadows: "fM",
+               gpuClass: "qM"
+             },
+ ... (21 more added lines; see GitHub link above)
```

#### 912. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19653-L19671` → after: `L19970-L20017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19970-L20017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L19970-L20017) · [Before (L19653-L19671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19653-L19671)

```diff
-               containment_breach_thumbnail_v1: {
-                 name: "Containment Breach thumbnail",
-                 summary: "Ended 07-22: which picture Containment Breach's game card showed; the red-eyes picture is now everyone's.",
-                 arms: {
-                   redEyes: {
-                     label: "Red eyes",
-                     description: "The thumbnail picture with red eyes."
-                   },
-                   noRedEyes: {
-                     label: "Original picture",
-                     description: "The thumbnail picture it had before, without red eyes."
-                   }
-                 },
-                 bucketWeights: {
-                   redEyes: 50,
-                   noRedEyes: 50
- ... (3 more removed lines; see GitHub link above)
+               knockbackPotionForceAmt: 700 / 30,
+               playerEyeToHeightRatio: .9,
+               crouchingEyeHeightRatio: .75,
+               sittingEyeHeightRatio: .8,
+               Fx: 32,
+               ironChestPasskeyLength: 4,
+               wrongIronChestPasskeyThiefPunishmentDuration: 3e4,
+               defaultChunkHorizAddDistance: 2,
+               defaultChunkVertAddDistance: 2,
+               maxChunkHorizAddDistance: 10,
+               maxChunkVertAddDistance: 3,
+               xe: !0,
+               clientTicksPerSecond: 30,
+               serverTicksPerSecond: 20,
+               saveInterval: 12e4,
+               ke: 6,
+ ... (32 more added lines; see GitHub link above)
```

#### 913. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19673-L19696` → after: `L20019-L20037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20019-L20037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20019-L20037) · [Before (L19673-L19696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19673-L19696)

```diff
-               skyblock_toll_v1: {
-                 name: "Skyblock hub portal toll",
-                 summary: "Ended 10-30: what brand-new Skyblock players paid to use each gated hub portal; free won and is now everyone's.",
-                 arms: {
-                   toll_5000: {
-                     label: "5,000 coins (old price)",
-                     description: "Each gated hub portal costs 5,000 coins, the old price."
-                   },
-                   toll_250: {
-                     label: "250 coins",
-                     description: "Each gated hub portal costs 250 coins."
-                   },
-                   toll_free: {
-                     label: "Free",
-                     description: "Gated hub portals are free, and the Market visit before them is skipped."
-                   }
- ... (8 more removed lines; see GitHub link above)
+               nonRenameableItems: ["Name Tag", "Book"],
+               ee: 3,
+               maxNumVisibleEntitiesOfSingleType: 100,
+               discordProductionId: rI.i,
+               discordPreprodId: rI.g,
+               googleClientID: "227459723925-s9g283q0q60ja2m18vgsrkaggo5b4i8t.apps.googleusercontent.com",
+               turnstileDisabled: !1 === pI.c.greenlightChecksEnabled,
+               recaptchaDisabled: !1 === pI.c.greenlightChecksEnabled,
+               maxVelocity: 1e3,
+               maxImpulse: 1e3,
+               maxCoord: 4e5,
+               bookshelfBookCount: 6,
+               mailboxBookCount: 10
+             },
+             EI = {
+               serverDisconnected: {
+ ... (3 more added lines; see GitHub link above)
```

#### 914. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19698-L19716` → after: `L20039-L20042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20039-L20042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20039-L20042) · [Before (L19698-L19716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19698-L19716)

```diff
-               webgl_holdback_v1: {
-                 name: "Some devices kept on WebGL",
-                 summary: "Keeps a share of devices on WebGL by default, to compare frame rates with WebGPU.",
-                 arms: {
-                   lite_default: {
-                     label: "WebGPU (current)",
-                     description: "WebGPU is on by default, the usual setting."
-                   },
-                   webgl_default: {
-                     label: "WebGL",
-                     description: "WebGPU is off by default, so the game draws with WebGL; players can still turn it on."
-                   }
-                 },
-                 bucketWeights: {
-                   lite_default: 95,
-                   webgl_default: 5
- ... (3 more removed lines; see GitHub link above)
+               inactivity: {
+                 code: 4001,
+                 text: "Kicked for inactivity.",
+                 canReconnect: !0
```

#### 915. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19718-L19741` → after: `L20044-L20047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20044-L20047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20044-L20047) · [Before (L19718-L19741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19718-L19741)

```diff
-               intel_gen9_lite_v1: {
-                 name: "WebGPU on older Intel Windows PCs",
-                 summary: "On Windows PCs with Intel HD or UHD 500-600 series graphics (about 2015 to 2020), which renderer each client defaults to.",
-                 arms: {
-                   lite_default: {
-                     label: "WebGPU on both clients",
-                     description: "The old JS client and the new wasm client both default to WebGPU."
-                   },
-                   wasm_webgpu_default: {
-                     label: "WebGPU on new client (current)",
-                     description: "The new wasm client defaults to WebGPU; the JS client defaults to WebGL."
-                   },
-                   webgl_default: {
-                     label: "WebGL",
-                     description: "Both clients default to WebGL, kept to compare with WebGPU."
-                   }
- ... (8 more removed lines; see GitHub link above)
+               invalidOnjoinArgs: {
+                 code: 4002,
+                 text: "This is a bug in bloxd.\nLeave reason: Invalid onJoin arguments.\n",
+                 canReconnect: !1
```

#### 916. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19743-L19761` → after: `L20049-L20052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20049-L20052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20049-L20052) · [Before (L19743-L19761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19743-L19761)

```diff
-               gpu_class_webgl_v1: {
-                 name: "WebGPU on GPUs that default to WebGL2",
-                 summary: "On GPUs where the new client defaults to WebGL2, and Windows PCs without full WebGPU, whether some keep WebGPU.",
-                 arms: {
-                   webgpu_default: {
-                     label: "WebGPU",
-                     description: "WebGPU stays the default on these GPUs."
-                   },
-                   webgl_default: {
-                     label: "WebGL2 (current)",
-                     description: "WebGL2 is the default on these GPUs, as it ran faster or failed less there."
-                   }
-                 },
-                 bucketWeights: {
-                   webgpu_default: 10,
-                   webgl_default: 90
- ... (3 more removed lines; see GitHub link above)
+               outdatedVersion: {
+                 code: 4004,
+                 text: "Running outdated client version\nRefresh your page",
+                 canReconnect: !1
```

#### 917. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19763-L19782` → after: `L20054-L20057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20054-L20057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20054-L20057) · [Before (L19763-L19782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19763-L19782)

```diff
-               gpu_class_webgl_v2_bifrost: {
-                 name: "WebGPU on older Mali Android phones",
-                 summary: "On Android phones with Mali-G31 to G76 graphics, whether a few keep WebGPU as the default instead of WebGL2.",
-                 arms: {
-                   bifrost_webgpu: {
-                     label: "WebGPU",
-                     description: "WebGPU stays the default on these phones."
-                   },
-                   bifrost_webgl2: {
-                     label: "WebGL2 (current)",
-                     description: "WebGL2 is the default on these phones, as their WebGPU froze and loaded slower."
-                   }
-                 },
-                 bucketWeights: {
-                   bifrost_webgpu: 5,
-                   bifrost_webgl2: 95
- ... (4 more removed lines; see GitHub link above)
+               wrongLobbyGame: {
+                 code: 4005,
+                 text: "Invalid lobby game. This is a bug, please report it on discord.",
+                 canReconnect: !1
```

#### 918. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19784-L19803` → after: `L20059-L20062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20059-L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20059-L20062) · [Before (L19784-L19803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19784-L19803)

```diff
-               gpu_class_webgl_v3_adreno6_app: {
-                 name: "WebGL2 on Adreno 6 Android app phones",
-                 summary: "Ended 12-12: Adreno 6xx Android app phones keep WebGPU as the default; WebGL2 was not better and stays as a 5% holdback.",
-                 arms: {
-                   adreno6_webgpu: {
-                     label: "WebGPU (current)",
-                     description: "WebGPU stays the default on these phones."
-                   },
-                   adreno6_webgl2: {
-                     label: "WebGL2",
-                     description: "WebGL2 is the default on these phones."
-                   }
-                 },
-                 bucketWeights: {
-                   adreno6_webgpu: 95,
-                   adreno6_webgl2: 5
- ... (4 more removed lines; see GitHub link above)
+               lobbyDoesntExist: {
+                 code: 4006,
+                 text: "Invalid lobby. This is a bug, please report it on discord.",
+                 canReconnect: !1
```

#### 919. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19805-L19824` → after: `L20064-L20067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20064-L20067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20064-L20067) · [Before (L19805-L19824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19805-L19824)

```diff
-               gpu_class_webgl_v4_gen11_low: {
-                 name: "WebGPU on Jasper Lake and Elkhart Lake Windows PCs",
-                 summary: "On Windows PCs with Intel Jasper Lake, Elkhart Lake or Lakefield graphics, whether the game defaults to WebGPU or WebGL2.",
-                 arms: {
-                   gen11_low_webgpu: {
-                     label: "WebGPU",
-                     description: "WebGPU is the default on these PCs."
-                   },
-                   gen11_low_webgl2: {
-                     label: "WebGL2",
-                     description: "WebGL2 stays the default on these PCs."
-                   }
-                 },
-                 bucketWeights: {
-                   gen11_low_webgpu: 100,
-                   gen11_low_webgl2: 0
- ... (4 more removed lines; see GitHub link above)
+               invalidOnJoinArgs3: {
+                 code: 4007,
+                 text: "Broken lobby? This is a bug, pls report on discord.",
+                 canReconnect: !1
```

#### 920. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19826-L19845` → after: `L20069-L20072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20069-L20072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20069-L20072) · [Before (L19826-L19845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19826-L19845)

```diff
-               gpu_class_webgl_v5_n100: {
-                 name: "WebGPU on Intel N100 Windows PCs",
-                 summary: "Rolled back 12-13. On Windows PCs with Intel N100-class graphics (Alder Lake-N, Twin Lake), WebGPU or WebGL2 by default.",
-                 arms: {
-                   n100_webgpu: {
-                     label: "WebGPU",
-                     description: "WebGPU is the default on these PCs."
-                   },
-                   n100_webgl2: {
-                     label: "WebGL2 (current)",
-                     description: "WebGL2 stays the default on these PCs."
-                   }
-                 },
-                 bucketWeights: {
-                   n100_webgpu: 0,
-                   n100_webgl2: 100
- ... (4 more removed lines; see GitHub link above)
+               gameOrPluginKick: {
+                 code: 4008,
+                 text: "",
+                 canReconnect: !1
```

#### 921. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19847-L19866` → after: `L20074-L20077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20074-L20077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20074-L20077) · [Before (L19847-L19866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19847-L19866)

```diff
-               gpu_class_webgl_v6_cros_intel: {
-                 name: "WebGPU on Intel Chromebooks",
-                 summary: "On Chromebooks with Intel graphics newer than gen 9, whether the game defaults to WebGPU or WebGL2.",
-                 arms: {
-                   cros_intel_webgpu: {
-                     label: "WebGPU",
-                     description: "WebGPU is the default on these Chromebooks."
-                   },
-                   cros_intel_webgl2: {
-                     label: "WebGL2 (current)",
-                     description: "WebGL2 stays the default on these Chromebooks."
-                   }
-                 },
-                 bucketWeights: {
-                   cros_intel_webgpu: 50,
-                   cros_intel_webgl2: 50
- ... (4 more removed lines; see GitHub link above)
+               invalidOnJoinArgs7: {
+                 code: 4009,
+                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (7).\n",
+                 canReconnect: !1
```

#### 922. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19868-L19892` → after: `L20079-L20082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20079-L20082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20079-L20082) · [Before (L19868-L19892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19868-L19892)

```diff
-               vega_igpu_webgpu_v1: {
-                 name: "WebGPU on AMD Ryzen integrated graphics",
-                 summary: "On Windows PCs with AMD Ryzen 4000 or 5000 built-in graphics, whether the game uses WebGPU with one of two hang fixes, or WebGL2.",
-                 arms: {
-                   vega_webgpu_pacing: {
-                     label: "WebGPU, fewer frames queued",
-                     description: "WebGPU is the default, with 2 frames queued, each one watched, and no GPU timing."
-                   },
-                   vega_webgpu_no_indirect: {
-                     label: "WebGPU, no indirect draws",
-                     description: "WebGPU is the default, drawing nothing indirectly."
-                   },
-                   vega_webgl2: {
-                     label: "WebGL2 (current)",
-                     description: "WebGL2 stays the default on these PCs."
-                   }
- ... (9 more removed lines; see GitHub link above)
+               loadDbValsError: {
+                 code: 4010,
+                 text: "Error occured loading database values in onAuth. This is a bug, pls report on discord.",
+                 canReconnect: !0
```

#### 923. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19894-L19924` → after: `L20084-L20087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20084-L20087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20084-L20087) · [Before (L19894-L19924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19894-L19924)

```diff
-               hotbar_scale_touch_v1: {
-                 name: "Touch hotbar size for new players",
-                 summary: "How big the touch hotbar is by default for new players.",
-                 arms: {
-                   scale_85: {
-                     label: "Smaller",
-                     description: "The touch hotbar is 85% of today's size by default."
-                   },
-                   scale_110: {
-                     label: "Bigger",
-                     description: "The touch hotbar is 110% of today's size by default on landscape phones."
-                   },
-                   scale_120: {
-                     label: "Biggest",
-                     description: "The touch hotbar is 120% of today's size by default on landscape phones."
-                   },
- ... (15 more removed lines; see GitHub link above)
+               noNameError: {
+                 code: 4011,
+                 text: "Account does not have saved name. Try rejoining. If this keeps happening, pls report on discord.",
+                 canReconnect: !0
```

#### 924. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19926-L19956` → after: `L20089-L20092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20089-L20092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20089-L20092) · [Before (L19926-L19956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19926-L19956)

```diff
-               hotbar_scale_kbm_v1: {
-                 name: "Mouse and keyboard hotbar size for new players",
-                 summary: "How big the hotbar and the bars over it are by default for new mouse and keyboard players.",
-                 arms: {
-                   scale_85: {
-                     label: "Smaller",
-                     description: "The hotbar and its bars are 85% of today's size by default."
-                   },
-                   scale_115: {
-                     label: "Bigger",
-                     description: "The hotbar and its bars are 115% of today's size by default."
-                   },
-                   scale_130: {
-                     label: "Biggest",
-                     description: "The hotbar and its bars are 130% of today's size by default."
-                   },
- ... (15 more removed lines; see GitHub link above)
+               roomDisposedEarlyError: {
+                 code: 4012,
+                 text: "Error: Room was disposed at start of onAuth called. If this happens repeatedly, pls report on discord.",
+                 canReconnect: !0
```

#### 925. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19958-L19976` → after: `L20094-L20097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20094-L20097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20094-L20097) · [Before (L19958-L19976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19958-L19976)

```diff
-               ios_icon_worker_v1: {
-                 name: "Block icon drawing and iOS crashes",
-                 summary: "On Safari and iOS, whether drawing block icons in a background worker makes the page crash more.",
-                 arms: {
-                   worker: {
-                     label: "Background (current)",
-                     description: "Block icons are drawn in a background worker, as everywhere else."
-                   },
-                   page: {
-                     label: "On the page",
-                     description: "Block icons are drawn on the page itself, as older Safari does."
-                   }
-                 },
-                 bucketWeights: {
-                   worker: 50,
-                   page: 50
- ... (3 more removed lines; see GitHub link above)
+               duplicateLobbyNameError: {
+                 code: 4013,
+                 text: "Error: Server created two rooms with same lobby name. If this happens repeatedly, pls report on discord.",
+                 canReconnect: !0
```

#### 926. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19978-L19997` → after: `L20099-L20112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20099-L20112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20099-L20112) · [Before (L19978-L19997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19978-L19997)

```diff
-               first_world_setup_v1: {
-                 name: "First My World setup (round 1)",
-                 summary: "Stopped 11-16: whether a player's first My World starts with picking its gamemode and map; too many left before Play.",
-                 arms: {
-                   setup: {
-                     label: "Setup first",
-                     description: "Players pick their world's gamemode and map before it opens."
-                   },
-                   control: {
-                     label: "Straight in",
-                     description: "Players go straight into a Survival world."
-                   }
-                 },
-                 bucketWeights: {
-                   setup: 0,
-                   control: 1
- ... (4 more removed lines; see GitHub link above)
+               idBanned: {
+                 code: 4014,
+                 text: "",
+                 canReconnect: !1
+               },
+               onJoinError: {
+                 code: 4015,
+                 text: "Error during onJoin. This is a bug, pls report on discord.",
+                 canReconnect: !0
+               },
+               serverShuttingDownError: {
+                 code: 4016,
+                 text: "Error: Server is in the middle of the shutdown process. If this happens repeatedly, pls report on discord.",
+                 canReconnect: !1
```

#### 927. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19999-L20018` → after: `L20114-L20117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20114-L20117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20114-L20117) · [Before (L19999-L20018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L19999-L20018)

```diff
-               first_world_setup_v2: {
-                 name: "First My World setup (round 2)",
-                 summary: "Stopped: whether a player's first My World starts with picking its gamemode, map and basic rules.",
-                 arms: {
-                   setup: {
-                     label: "Setup first",
-                     description: "Players pick gamemode, map, day and night, fall damage and guns before the world opens."
-                   },
-                   control: {
-                     label: "Straight in",
-                     description: "Players go straight into a Survival world."
-                   }
-                 },
-                 bucketWeights: {
-                   setup: 0,
-                   control: 1
- ... (4 more removed lines; see GitHub link above)
+               invalidOnjoinArgs4: {
+                 code: 4017,
+                 text: "Bug in bloxd.\nLeave reason: Invalid onJoin arguments.\n",
+                 canReconnect: !1
```

#### 928. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20020-L20045` → after: `L20119-L20122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20119-L20122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20119-L20122) · [Before (L20020-L20045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20020-L20045)

```diff
-               first_world_setup_v3: {
-                 name: "First My World popup: Play or options first",
-                 summary: "Whether a player's first My World popup leads with Play, options folded away, or with round 2's options first.",
-                 arms: {
-                   setup: {
-                     label: "Play first",
-                     description: "A popup with one big Play and options behind Customize; closing it starts the world too."
-                   },
-                   v2: {
-                     label: "Options first (round 2)",
-                     description: "Round 2's popup: pick gamemode, map and rules, then Play; closing it makes no world."
-                   },
-                   control: {
-                     label: "Straight in",
-                     description: "Players go straight into a Survival world."
-                   }
- ... (10 more removed lines; see GitHub link above)
+               clientLeftDuringAuth: {
+                 code: 4018,
+                 text: "Client left during onAuth.\nThis is a bug, please report on discord.\n",
+                 canReconnect: !0
```

#### 929. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20047-L20066` → after: `L20124-L20127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20124-L20127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20124-L20127) · [Before (L20047-L20066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20047-L20066)

```diff
-               loading_bar_v1: {
-                 name: "Loading screen progress",
-                 summary: "Ended 12-07: how the loading screen shows progress; every player's screen now shows the bar.",
-                 arms: {
-                   ring: {
-                     label: "Logo ring",
-                     description: "A ring around the logo fills as the game loads."
-                   },
-                   bar: {
-                     label: "Progress bar (current)",
-                     description: "A bar fills as the game loads."
-                   }
-                 },
-                 bucketWeights: {
-                   ring: 0,
-                   bar: 1
- ... (4 more removed lines; see GitHub link above)
+               invalidOnJoinArgs5: {
+                 code: 4019,
+                 text: "This is a bug in bloxd.\nIssue: onjoin arguments are invalid.\n",
+                 canReconnect: !1
```

#### 930. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20068-L20088` → after: `L20129-L20132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20129-L20132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20129-L20132) · [Before (L20068-L20088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20068-L20088)

```diff
-               world_social_popup_v1: {
-                 name: "World invite popup",
-                 summary: "Ended 12-14: whether a world's invite popup opens by itself as its owner spawns; it now does for every owner.",
-                 arms: {
-                   off: {
-                     label: "Invite icon only",
-                     description: "The popup opens only when the owner taps the invite icon."
-                   },
-                   auto_open: {
-                     label: "Opens by itself (current)",
-                     description: "The popup opens as the owner spawns in their world."
-                   }
-                 },
-                 bucketWeights: {
-                   off: 0,
-                   auto_open: 1
- ... (5 more removed lines; see GitHub link above)
+               VpnIp: {
+                 code: 4020,
+                 text: "Your network's IP is listed as a proxy or VPN.\nIf you use one, turn it off and refresh the page.\n",
+                 canReconnect: !1
```

#### 931. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20090-L20109` → after: `L20134-L20137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20134-L20137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20134-L20137) · [Before (L20090-L20109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20090-L20109)

```diff
-               intel_gen78_wasm_v1: {
-                 name: "New client on old Intel GPUs",
-                 summary: "On Intel gen 7-8 graphics (about 2012 to 2015): new wasm client vs old JS client; all now get the new one.",
-                 arms: {
-                   wasm_webgl: {
-                     label: "New client",
-                     description: "The game runs on the new wasm client with WebGL2."
-                   },
-                   js_client: {
-                     label: "Old JS client",
-                     description: "The game runs on the old JS client."
-                   }
-                 },
-                 bucketWeights: {
-                   wasm_webgl: 100,
-                   js_client: 0
- ... (4 more removed lines; see GitHub link above)
+               cannotJoinTwice: {
+                 code: 4022,
+                 text: "Your account is already playing.",
+                 canReconnect: !1
```

#### 932. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20111-L20135` → after: `L20139-L20142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20139-L20142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20139-L20142) · [Before (L20111-L20135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20111-L20135)

```diff
-               safari26_lite_v1: {
-                 name: "WebGPU on Safari 26",
-                 summary: "On Safari 26 in the browser (Mac, iPhone; iPads stay on WebGL2), whether the old JS client defaults to WebGPU.",
-                 arms: {
-                   lite_default: {
-                     label: "WebGPU",
-                     description: "WebGPU is the default on Macs and iPhones; iPads keep WebGL2."
-                   },
-                   iphone_lite_default: {
-                     label: "WebGPU on iPhones only",
-                     description: "WebGPU is the default on iPhones only; Macs and iPads get WebGL2."
-                   },
-                   webgl_default: {
-                     label: "WebGL2 (current)",
-                     description: "WebGL2 is the default, the usual setting here."
-                   }
- ... (9 more removed lines; see GitHub link above)
+               banned: {
+                 code: 4023,
+                 text: "",
+                 canReconnect: !1
```

#### 933. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20137-L20162` → after: `L20144-L20147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20144-L20147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20144-L20147) · [Before (L20137-L20162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20137-L20162)

```diff
-               onboarding_popup_v1: {
-                 name: "New-player welcome screen",
-                 summary: "Whether a new player's first home page asks for a name and a look.",
-                 arms: {
-                   one_screen: {
-                     label: "Name and look screen",
-                     description: "New players pick a name and a look on one screen."
-                   },
-                   one_screen_signin: {
-                     label: "Name and look with log in",
-                     description: "As the name and look screen, with an optional log in row for guests in the apps."
-                   },
-                   control: {
-                     label: "No screen (current)",
-                     description: "New players land on the home page with nothing shown, as before."
-                   }
- ... (10 more removed lines; see GitHub link above)
+               wrongLobbyVariation: {
+                 code: 4024,
+                 text: "Invalid lobby variation. This is a bug, please report it on discord.",
+                 canReconnect: !1
```

#### 934. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20164-L20184` → after: `L20149-L20152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20149-L20152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20149-L20152) · [Before (L20164-L20184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20164-L20184)

```diff
-               ios_lowmem_msaa_v1: {
-                 name: "Antialiasing off on low-memory iOS",
-                 summary: "On iPhones and iPads with 3 GB or less, whether antialiasing off by default cuts crashes (only while switched on).",
-                 arms: {
-                   msaa_off: {
-                     label: "Antialiasing off",
-                     description: "Antialiasing is off by default, to save memory; players can turn it on."
-                   },
-                   control: {
-                     label: "Usual default (current)",
-                     description: "Antialiasing keeps its usual default."
-                   }
-                 },
-                 bucketWeights: {
-                   msaa_off: 50,
-                   control: 50
- ... (5 more removed lines; see GitHub link above)
+               loadProxyTypeError: {
+                 code: 4025,
+                 text: "Error occured loading proxy type in onAuth. This is a bug, pls report on discord.",
+                 canReconnect: !0
```

#### 935. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20186-L20216` → after: `L20154-L20177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20154-L20177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20154-L20177) · [Before (L20186-L20216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20186-L20216)

```diff
-               save_prompt_where_v1: {
-                 name: "Where guests are asked to save",
-                 summary: "Where a guest who plays is asked to log in to keep their progress, beyond today's homepage pop-up (not CrazyGames).",
-                 arms: {
-                   in_game: {
-                     label: "Card in the game",
-                     description: "A small corner card at a calm moment after 10 minutes of play."
-                   },
-                   exit_sheet: {
-                     label: "Ask on leaving",
-                     description: "A sheet asks them to save when they press Leave Lobby."
-                   },
-                   hud_chip: {
-                     label: "Save button",
-                     description: "A small Save button in the corner from 5 minutes of play."
-                   },
- ... (15 more removed lines; see GitHub link above)
+               loadRecaptchaError: {
+                 code: 4026,
+                 text: "Error occured loading recaptcha values in onAuth. This is a bug, pls report on discord.",
+                 canReconnect: !1
+               },
+               socialPlayerAttemptJoinError: {
+                 code: 4027,
+                 text: "Error occured during social playerAttemptJoin in onAuth.\nYour account may be playing in another tab or location.\nThis is a bug, pls report on discord.",
+                 canReconnect: !1
+               },
+               socialPlayerAttemptJoinFail: {
+                 code: 4028,
+                 text: "Social playerAttemptJoin failed.\nYour account may be playing in another tab or location.\nThis is a bug, pls report on discord.",
+                 canReconnect: !1
+               },
+               roomDisposedLateError: {
+ ... (8 more added lines; see GitHub link above)
```

#### 936. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20218-L20238` → after: `L20179-L20182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20179-L20182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20179-L20182) · [Before (L20218-L20238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20218-L20238)

```diff
-               save_prompt_look_v1: {
-                 name: "Save prompt wording",
-                 summary: "What the save pop-up says to a guest (not CrazyGames).",
-                 arms: {
-                   value: {
-                     label: "Save your progress",
-                     description: "Says how long they played and that guest progress lives only in this browser."
-                   },
-                   classic: {
-                     label: "Log in (current)",
-                     description: 'Today\'s "Log in to keep your progress".'
-                   }
-                 },
-                 bucketWeights: {
-                   value: 1,
-                   classic: 1
- ... (5 more removed lines; see GitHub link above)
+               failedConnectionArgs2: {
+                 code: 4031,
+                 text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 2.\nPlease report on discord if this repeatedly happens.",
+                 canReconnect: !0
```

#### 937. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20240-L20260` → after: `L20184-L20187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20184-L20187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20184-L20187) · [Before (L20240-L20260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20240-L20260)

```diff
-               app_prompt_ingame_v1: {
-                 name: "Get the app, in the game",
-                 summary: "Phone and tablet browser players on bloxd.io are also asked to get the app inside a game.",
-                 arms: {
-                   in_game: {
-                     label: "Card in the game",
-                     description: "A small corner card at a calm moment after 10 minutes of play."
-                   },
-                   control: {
-                     label: "Homepage only (current)",
-                     description: "Only today's homepage pop-up."
-                   }
-                 },
-                 bucketWeights: {
-                   in_game: 1,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               invalidOnJoinArgs6: {
+                 code: 4032,
+                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (6).\n",
+                 canReconnect: !1
```

#### 938. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20262-L20282` → after: `L20189-L20192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20189-L20192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20189-L20192) · [Before (L20262-L20282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20262-L20282)

```diff
-               daily_drop_ingame_v1: {
-                 name: "Daily chest ready, in the game",
-                 summary: "Players are told in the game when their Lucky Skin Block is ready.",
-                 arms: {
-                   toast: {
-                     label: "Card in the game",
-                     description: "A card at 3 minutes of play, once per chest, opening the Store over the game."
-                   },
-                   control: {
-                     label: "Homepage only (current)",
-                     description: "Only the homepage pointer and the Store."
-                   }
-                 },
-                 bucketWeights: {
-                   toast: 0,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               invalidOnJoinArgs8: {
+                 code: 4033,
+                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (8).\n",
+                 canReconnect: !1
```

#### 939. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20284-L20304` → after: `L20194-L20197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20194-L20197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20194-L20197) · [Before (L20284-L20304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20284-L20304)

```diff
-               ios_iphone_lowmem_v1: {
-                 name: "Lighter memory use on iPhones",
-                 summary: "On iPhone Safari, except models known to have 6 GB, whether using less memory cuts crashes.",
-                 arms: {
-                   lighter: {
-                     label: "Lighter memory",
-                     description: "When memory runs high, the game frees stored sounds and sheds load, such as render distance."
-                   },
-                   control: {
-                     label: "Usual memory (current)",
-                     description: "Memory is used as usual."
-                   }
-                 },
-                 bucketWeights: {
-                   lighter: 0,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               invalidOnJoinArgs9: {
+                 code: 4034,
+                 text: "Bloxd is (probably) updating.\nPlease refresh your page and try again in a few minutes.\nIf this keeps happening, please report on discord.",
+                 canReconnect: !1
```

#### 940. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20306-L20326` → after: `L20199-L20202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20199-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20199-L20202) · [Before (L20306-L20326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20306-L20326)

```diff
-               ios_mid_frames_v1: {
-                 name: "Extra frames on 120 Hz iPhones and iPads",
-                 summary: "On iPhones and iPads with 120 Hz screens, whether drawing an extra frame between the usual ones makes turning smoother.",
-                 arms: {
-                   mid_frames: {
-                     label: "Extra in-between frames",
-                     description: "Between its usual frames the game draws one more, turning the camera by the latest touch."
-                   },
-                   control: {
-                     label: "Usual frames (current)",
-                     description: "The game draws its frames as usual."
-                   }
-                 },
-                 bucketWeights: {
-                   mid_frames: 10,
-                   control: 90
- ... (5 more removed lines; see GitHub link above)
+               kickedDuringOnAuth: {
+                 code: 4035,
+                 text: "You were kicked before joining the game.\nYour account is likely playing in another tab or location.\nPlease report on discord if this keeps happening.",
+                 canReconnect: !1
```

#### 941. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20328-L20353` → after: `L20204-L20207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20204-L20207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20204-L20207) · [Before (L20328-L20353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20328-L20353)

```diff
-               ios_banner_v1: {
-                 name: "Lighter banner ads on iOS",
-                 summary: "On bloxd.io in an iPhone or iPad browser, whether fewer or unloaded banner ads cut crashes.",
-                 arms: {
-                   clear: {
-                     label: "Unload hidden banners",
-                     description: "A banner ad seen for 3 s, then hidden for 30 s, is unloaded instead of kept in the background."
-                   },
-                   nobanner: {
-                     label: "No in-game banners",
-                     description: "No banner ads on the respawn screen, in-game menu or inventory, and hidden ones are unloaded."
-                   },
-                   control: {
-                     label: "Usual banners (current)",
-                     description: "Banner ads show and stay loaded as usual."
-                   }
- ... (10 more removed lines; see GitHub link above)
+               tooManyRoomsInCreation: {
+                 code: 4036,
+                 text: "Lobby creation failed.\nToo many rooms in creation.\nPlease report on discord if this keeps happening.",
+                 canReconnect: !0
```

#### 942. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20355-L20374` → after: `L20209-L20212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20209-L20212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20209-L20212) · [Before (L20355-L20374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20355-L20374)

```diff
-               auto_pickup_v1: {
-                 bucketWeights: {
-                   on: 10,
-                   off: 90
-                 },
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["game_name_with_variation"],
-                 primaryMetric: "day_play_minutes",
-                 name: "Drops fly to your inventory",
-                 summary: "Whether drops from broken blocks and killed mobs flying straight into the inventory keeps players playing longer.",
-                 arms: {
-                   on: {
-                     label: "Auto pickup",
-                     description: "Drops fly to the player and go into the inventory; full inventory leaves them on the ground."
-                   },
-                   off: {
- ... (4 more removed lines; see GitHub link above)
+               pluginOnPlayerAuthFailed: {
+                 code: 4037,
+                 text: "You were kicked before joining the game.\nThis is likely a bug in game-plugin code.\nPlease report on discord if this keeps happening.",
+                 canReconnect: !1
```

#### 943. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20376-L20395` → after: `L20214-L20217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20214-L20217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20214-L20217) · [Before (L20376-L20395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20376-L20395)

```diff
-               safari27_lite_v1: {
-                 name: "WebGPU on iPadOS 27",
-                 summary: "On iPads on iPadOS 27 in the browser, whether the old JS client defaults to WebGPU.",
-                 arms: {
-                   lite_default: {
-                     label: "WebGPU",
-                     description: "WebGPU is the default on iPads."
-                   },
-                   webgl_default: {
-                     label: "WebGL2 (current)",
-                     description: "WebGL2 is the default on iPads."
-                   }
-                 },
-                 bucketWeights: {
-                   lite_default: 10,
-                   webgl_default: 90
- ... (4 more removed lines; see GitHub link above)
+               gameOnPlayerAuthFailed: {
+                 code: 4038,
+                 text: "You were kicked before joining the game.\nThis is likely a bug in game code.\nPlease report on discord if this keeps happening.",
+                 canReconnect: !1
```

#### 944. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20397-L20422` → after: `L20219-L20222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20219-L20222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20219-L20222) · [Before (L20397-L20422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20397-L20422)

```diff
-               loading_character_v1: {
-                 bucketWeights: {
-                   immediate: 1,
-                   at_ready: 0,
-                   control: 0
-                 },
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["site_used"],
-                 ccuFromExposure: !0,
-                 primaryMetric: "return_day_1",
-                 name: "Your character on the loading screen",
-                 summary: "Ended 12-03: every player's loading screen shows their character and party from the start.",
-                 arms: {
-                   immediate: {
-                     label: "From the start (current)",
-                     description: "Your character and party stand on the loading screen as soon as it shows."
- ... (10 more removed lines; see GitHub link above)
+               onCreateDbPromisesFail: {
+                 code: 4039,
+                 text: "Lobby creation failed.\nDb promises were rejected.\nPlease report on discord if this keeps happening.",
+                 canReconnect: !0
```

#### 945. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20424-L20444` → after: `L20224-L20232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20224-L20232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20224-L20232) · [Before (L20424-L20444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20424-L20444)

```diff
-               enter_prompt_navy_v1: {
-                 name: "Plain prompt after leaving fullscreen",
-                 summary: "In game on Android and desktop browsers, whether a plain prompt after leaving fullscreen keeps players playing.",
-                 arms: {
-                   navy: {
-                     label: "Plain navy",
-                     description: "After leaving fullscreen, the Enter Bloxd prompt is plain navy with the game hidden behind it."
-                   },
-                   control: {
-                     label: "Blurred game (current)",
-                     description: "After leaving fullscreen, the Enter Bloxd prompt shows the blurred game behind it."
-                   }
-                 },
-                 bucketWeights: {
-                   navy: 1,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               onAuthDbPromisesFail: {
+                 code: 4040,
+                 text: "Player auth failed.\nDb promises were rejected.\nPlease report on discord if this keeps happening.",
+                 canReconnect: !0
+               },
+               unknownOnCreateError: {
+                 code: 4041,
+                 text: "Unknown error during onCreate.\nThis is a bug, please report on discord.",
+                 canReconnect: !0
```

#### 946. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20446-L20466` → after: `L20234-L20237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20234-L20237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20234-L20237) · [Before (L20446-L20466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20446-L20466)

```diff
-               new_player_games_v1: {
-                 name: "Great First Games row for new players",
-                 summary: "New players on bloxd.io and the apps: does a first-week row of the player-made games new players return to bring more back?",
-                 arms: {
-                   row: {
-                     label: "Great First Games row",
-                     description: "A row below Top Games of player-made games new players come back from most."
-                   },
-                   control: {
-                     label: "No row (current)",
-                     description: "The homepage stays as it is."
-                   }
-                 },
-                 bucketWeights: {
-                   row: 0,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               errorGettingGame: {
+                 code: 4042,
+                 text: "Error getting game.\nThis is a bug, please report on discord.",
+                 canReconnect: !1
```

#### 947. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20468-L20492` → after: `L20239-L20242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20239-L20242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20239-L20242) · [Before (L20468-L20492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20468-L20492)

```diff
-               smp2_first_goal_v1: {
-                 name: "SMP first goal",
-                 summary: "For players new to the Bloxd SMP: today's one-step tutorial, a five-step Starter Path card, or the portal first.",
-                 bucketWeights: {
-                   starter_path: 0,
-                   portal_first: 0,
-                   control: 1
-                 },
-                 arms: {
-                   starter_path: {
-                     label: "Starter Path",
-                     description: "A card with five steps, from selling the starter dirt to a first wood pickaxe, then 100 gold."
-                   },
-                   portal_first: {
-                     label: "Portal first",
-                     description: "A card with two steps: jump into the portal, then chop 3 logs."
- ... (9 more removed lines; see GitHub link above)
+               malformedPacket: {
+                 code: 4043,
+                 text: "Malformed packet.\nThis is a bug, please report on discord.",
+                 canReconnect: !1
```

#### 948. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20494-L20513` → after: `L20244-L20247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20244-L20247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20244-L20247) · [Before (L20494-L20513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20494-L20513)

```diff
-               smp2_landing_v1: {
-                 name: "SMP safe first landings",
-                 summary: "For players new to the Bloxd SMP: where the portal drops them on their first three trips.",
-                 bucketWeights: {
-                   safe: 0,
-                   control: 1
-                 },
-                 arms: {
-                   safe: {
-                     label: "Safe landings",
-                     description: "The first three portal trips land in a forest at least 150 blocks from any protected base."
-                   },
-                   control: {
-                     label: "Anywhere (current)",
-                     description: "Each trip lands anywhere 100 to 9,999 blocks out."
-                   }
- ... (4 more removed lines; see GitHub link above)
+               failedConnectionArgs3: {
+                 code: 4044,
+                 text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 3.\nPlease report on discord if this repeatedly happens.",
+                 canReconnect: !1
```

#### 949. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20515-L20534` → after: `L20249-L20252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20249-L20252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20249-L20252) · [Before (L20515-L20534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20515-L20534)

```diff
-               smp2_starter_kit_v1: {
-                 name: "SMP starter kit",
-                 summary: "For players new to the Bloxd SMP: tools and food on their first portal landing.",
-                 bucketWeights: {
-                   kit: 0,
-                   control: 1
-                 },
-                 arms: {
-                   kit: {
-                     label: "Starter kit",
-                     description: "A wood pickaxe, a wood axe and 3 bread on the first landing."
-                   },
-                   control: {
-                     label: "No kit (current)",
-                     description: "Nothing extra."
-                   }
- ... (4 more removed lines; see GitHub link above)
+               invalidOnJoinArgs10: {
+                 code: 4045,
+                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (10).\n",
+                 canReconnect: !1
```

#### 950. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20536-L20555` → after: `L20254-L20257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20254-L20257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20254-L20257) · [Before (L20536-L20555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20536-L20555)

```diff
-               smp2_return_gift_v1: {
-                 name: "SMP come-back gift",
-                 summary: "For players new to the Bloxd SMP: an Iron Pickaxe promised for coming back the next day.",
-                 bucketWeights: {
-                   tomorrow_gift: 0,
-                   control: 1
-                 },
-                 arms: {
-                   tomorrow_gift: {
-                     label: "Come-back gift",
-                     description: "A minute in, a card promises an Iron Pickaxe; a visit at least 12 hours later gives it."
-                   },
-                   control: {
-                     label: "No gift (current)",
-                     description: "Nothing promised."
-                   }
- ... (4 more removed lines; see GitHub link above)
+               invalidOnJoinArgs11: {
+                 code: 4046,
+                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (11).\n",
+                 canReconnect: !1
```

#### 951. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20557-L20577` → after: `L20259-L20262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20259-L20262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20259-L20262) · [Before (L20557-L20577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20557-L20577)

```diff
-               ios_model_workers_v1: {
-                 name: "One model worker on the iPad app",
-                 summary: "On iPads without an M chip in the iOS app, whether building 3D models on one worker, not two, cuts crashes.",
-                 arms: {
-                   one: {
-                     label: "One model worker",
-                     description: "3D models build on one background worker, to save memory."
-                   },
-                   control: {
-                     label: "Two model workers (current)",
-                     description: "3D models build on two background workers, as before."
-                   }
-                 },
-                 bucketWeights: {
-                   one: 50,
-                   control: 50
- ... (5 more removed lines; see GitHub link above)
+               invalidOnJoinArgs12: {
+                 code: 4047,
+                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (12).\n",
+                 canReconnect: !1
```

#### 952. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20579-L20599` → after: `L20264-L20267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20264-L20267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20264-L20267) · [Before (L20579-L20599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20579-L20599)

```diff
-               ios_oldramp_v1: {
-                 name: "First-play ramp on old small iOS",
-                 summary: "Stopped 12-12: whether a first-play ramp on 2-3 GB iOS 16 and older devices cuts crashes; it didn't, so no ramp.",
-                 arms: {
-                   ramp: {
-                     label: "First-play ramp",
-                     description: "After joining, view distance and model loads step up as memory allows."
-                   },
-                   control: {
-                     label: "No ramp (current)",
-                     description: "After joining, everything loads at once, as before."
-                   }
-                 },
-                 bucketWeights: {
-                   ramp: 0,
-                   control: 100
- ... (5 more removed lines; see GitHub link above)
+               failedConnectionArgs4: {
+                 code: 4048,
+                 text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 4.\nPlease report on discord if this repeatedly happens.",
+                 canReconnect: !1
```

#### 953. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20601-L20621` → after: `L20269-L20272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20269-L20272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20269-L20272) · [Before (L20601-L20621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20601-L20621)

```diff
-               gifting_system_v1: {
-                 name: "Gifting system",
-                 summary: "Gift senders: wraps, messages and gift openings, against today's gifts (accounts, split by the server).",
-                 arms: {
-                   gifting: {
-                     label: "Wraps and messages",
-                     description: "Senders pick wraps and messages, and gifts open with a show."
-                   },
-                   control: {
-                     label: "Today's gifts (current)",
-                     description: "Gifts send and arrive as they do today."
-                   }
-                 },
-                 bucketWeights: {
-                   gifting: 1,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               failedConnectionArgs5: {
+                 code: 4049,
+                 text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 5.\nPlease report on discord if this repeatedly happens.",
+                 canReconnect: !1
```

#### 954. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20623-L20642` → after: `L20274-L20277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20274-L20277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20274-L20277) · [Before (L20623-L20642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20623-L20642)

```diff
-               post_match_screen_v1: {
-                 name: "Match results screen",
-                 summary: "After a session-mode match, whether players see a results screen or today's text line.",
-                 arms: {
-                   results: {
-                     label: "Results screen",
-                     description: "Victory or Defeat, the winners, every player's stats with Advanced stats, MVP and SVPs, and Play Again."
-                   },
-                   control: {
-                     label: "Text line (current)",
-                     description: 'The usual "team wins" text over the match.'
-                   }
-                 },
-                 bucketWeights: {
-                   results: 1,
-                   control: 1
- ... (4 more removed lines; see GitHub link above)
+               gameOrPluginOnPlayerAuthRejected: {
+                 code: 4050,
+                 text: "",
+                 canReconnect: !1
```

#### 955. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20644-L20674` → after: `L20279-L20282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20279-L20282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20279-L20282) · [Before (L20644-L20674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20644-L20674)

```diff
-               cg_first_screen_v1: {
-                 name: "CrazyGames first screen",
-                 summary: "What a new CrazyGames player's first home page shows.",
-                 arms: {
-                   control: {
-                     label: "Current page",
-                     description: "Today's home page."
-                   },
-                   hero_bedwars: {
-                     label: "Big Bedwars card",
-                     description: "A big Play now card for Bedwars above Top Games, until they've started 3 games."
-                   },
-                   hero_factory: {
-                     label: "Big Factory card",
-                     description: "A big Play now card for Build a Factory 2 above Top Games, until 3 games."
-                   },
- ... (15 more removed lines; see GitHub link above)
+               failedDownloadPlayerSchematic: {
+                 code: 4052,
+                 text: "The schematic failed to download. The schematic may have been deleted or there was an error in the download process.\nIf you believe this is a bug, please report on discord.",
+                 canReconnect: !1
```

#### 956. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20676-L20701` → after: `L20284-L20287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20284-L20287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20284-L20287) · [Before (L20676-L20701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20676-L20701)

```diff
-               cg_save_progress_v1: {
-                 name: "CrazyGames save your progress",
-                 summary: "Whether CrazyGames guests back from 10+ minutes of play are asked to log in to save their progress.",
-                 arms: {
-                   control: {
-                     label: "Sign-in prompt only (current)",
-                     description: "Only the existing sign-in prompt."
-                   },
-                   home_card: {
-                     label: "Home page card",
-                     description: "A card above Top Games on each return home once they have played 10+ minutes that visit, until closed."
-                   },
-                   popup: {
-                     label: "Popup",
-                     description: "The same ask as a popup, once per device."
-                   }
- ... (10 more removed lines; see GitHub link above)
+               schematicNotPublished: {
+                 code: 4053,
+                 text: "The game you're trying to join isn't available to play.",
+                 canReconnect: !1
```

#### 957. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20703-L20723` → after: `L20289-L20292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20289-L20292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20289-L20292) · [Before (L20703-L20723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20703-L20723)

```diff
-               classic_home_v1: {
-                 name: "Old home page for new players",
-                 summary: "Whether new players do better on the home page from before September's redesign.",
-                 arms: {
-                   control: {
-                     label: "Current page",
-                     description: "Today's home page."
-                   },
-                   classic: {
-                     label: "Old home page",
-                     description: "The narrow friends strip, the header with its button row, a second page of Top Games and 8 games per row."
-                   }
-                 },
-                 bucketWeights: {
-                   control: 1,
-                   classic: 0
- ... (5 more removed lines; see GitHub link above)
+               invalidCustomGame: {
+                 code: 4054,
+                 text: "Invalid custom game.\nIf you believe this is a bug, please report on discord.",
+                 canReconnect: !1
```

#### 958. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20725-L20745` → after: `L20294-L20297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20294-L20297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20294-L20297) · [Before (L20725-L20745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20725-L20745)

```diff
-               mobile_home_v1: {
-                 name: "Mobile home page",
-                 summary: "Whether phones and tablets do better on a home page laid out for them.",
-                 arms: {
-                   new_home: {
-                     label: "Mobile home page",
-                     description: "A home page, nav bar and page chrome laid out for phones and tablets."
-                   },
-                   control: {
-                     label: "Current page",
-                     description: "Today's home page."
-                   }
-                 },
-                 bucketWeights: {
-                   new_home: 50,
-                   control: 50
- ... (5 more removed lines; see GitHub link above)
+               lobbyIsFull: {
+                 code: 4055,
+                 text: "Lobby is full",
+                 canReconnect: !1
```

#### 959. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20747-L20768` → after: `L20299-L20302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20299-L20302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20299-L20302) · [Before (L20747-L20768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20747-L20768)

```diff
-               portrait_fov_v1: {
-                 name: "Wider view when upright",
-                 summary: "Whether upright screens (phones, tablets, tall windows) get a wider default field of view, for players with no view setting saved.",
-                 arms: {
-                   wide: {
-                     label: "Wider view",
-                     description: "Upright screens default to a wider view; sideways play is unchanged."
-                   },
-                   control: {
-                     label: "Current view (current)",
-                     description: "Upright screens keep today's default view setting (120)."
-                   }
-                 },
-                 bucketWeights: {
-                   wide: 1,
-                   control: 1
- ... (6 more removed lines; see GitHub link above)
+               customGameUpdated: {
+                 code: 4056,
+                 text: "This custom game has been updated.",
+                 canReconnect: !0
```

#### 960. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20770-L20810` → after: `L20304-L20307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20304-L20307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20304-L20307) · [Before (L20770-L20810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20770-L20810)

```diff
-               interest_picker_v1: {
-                 name: "Ask new players what they like to play",
-                 summary: "New players on bloxd.io and the apps: does asking what they like to play, and showing those games first, bring more back?",
-                 arms: {
-                   strip_reorder: {
-                     label: "Strip, picks first",
-                     description: "A strip above Top Games asks what they like to play; the picked kinds of game move to the front."
-                   },
-                   strip_ask: {
-                     label: "Strip, nothing moves",
-                     description: "The same strip, but the homepage stays as it is: what asking alone does."
-                   },
-                   strip_row: {
-                     label: "Strip, Picked for you row",
-                     description: "The same strip; the picks fill a Picked for you row above Top Games instead."
-                   },
- ... (25 more removed lines; see GitHub link above)
+               customGameNoLongerPlayable: {
+                 code: 4057,
+                 text: "The game has been unpublished and is no longer playable.\nIf you believe this is a bug, please report on discord.",
+                 canReconnect: !1
```

#### 961. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20812-L20832` → after: `L20309-L20312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20309-L20312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20309-L20312) · [Before (L20812-L20832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20812-L20832)

```diff
-               rotate_prompt_v1: {
-                 name: "Turn your phone prompt",
-                 summary: "How a game that needs a sideways screen asks a phone held upright to turn.",
-                 arms: {
-                   turn_prompt: {
-                     label: "Turning phone",
-                     description: "A phone turning sideways on a loop, with a button to play upright instead."
-                   },
-                   control: {
-                     label: "Rotate Screen (current)",
-                     description: 'Today\'s rotate icon with "Rotate Screen" text and a Hide button.'
-                   }
-                 },
-                 bucketWeights: {
-                   turn_prompt: 90,
-                   control: 10
- ... (5 more removed lines; see GitHub link above)
+               tooManyRequests: {
+                 code: 4058,
+                 text: "We have received too many requests.\nPlease try rejoining.",
+                 canReconnect: !0
```

#### 962. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20834-L20853` → after: `L20314-L20317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20314-L20317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20314-L20317) · [Before (L20834-L20853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20834-L20853)

```diff
-               khr_warm_links_v1: {
-                 name: "Intel Windows WebGL2 shader link pacing",
-                 summary: "Whether compiling shaders one at a time after the world first shows cuts freezes on newer Intel Windows PCs' WebGL2.",
-                 arms: {
-                   capped: {
-                     label: "One at a time",
-                     description: "Shaders compiled after the world first shows go one at a time."
-                   },
-                   control: {
-                     label: "As made",
-                     description: "Shaders compiled after the world first shows all compile as they are made."
-                   }
-                 },
-                 bucketWeights: {
-                   capped: 90,
-                   control: 10
- ... (4 more removed lines; see GitHub link above)
+               lobbyCantBeCreated: {
+                 code: 4059,
+                 text: "Lobby cannot be created. This is a bug, please report it on discord.",
+                 canReconnect: !0
```

#### 963. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20855-L20874` → after: `L20319-L20322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20319-L20322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20319-L20322) · [Before (L20855-L20874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20855-L20874)

```diff
-               khr_warm_gate_v1: {
-                 name: "Intel Windows WebGL2 idle shader warm-up",
-                 summary: "Whether compiling warm-up shaders only while the player is idle cuts freezes in play on Intel Windows PCs' WebGL2.",
-                 arms: {
-                   gate_on: {
-                     label: "While idle",
-                     description: "Warm-up shaders after the world first shows compile only while the player is idle."
-                   },
-                   gate_off: {
-                     label: "Any time",
-                     description: "Warm-up shaders after the world first shows compile one at a time, whatever the player does."
-                   }
-                 },
-                 bucketWeights: {
-                   gate_on: 50,
-                   gate_off: 50
- ... (4 more removed lines; see GitHub link above)
+               inactivityCode2: {
+                 code: 4060,
+                 text: "Kicked for inactivity. Code 2",
+                 canReconnect: !1
```

#### 964. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20876-L20896` → after: `L20324-L20342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20324-L20342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20324-L20342) · [Before (L20876-L20896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20876-L20896)

```diff
-               firefox_check_on_page_v1: {
-                 name: "Firefox browser check on the page",
-                 summary: "In Firefox, whether running the browser check unseen on the page, not in a hidden popup, asks fewer players to click.",
-                 arms: {
-                   on_page: {
-                     label: "Unseen on the page",
-                     description: "The browser check runs on the page, unseen; its popup shows only if Cloudflare asks for a click."
-                   },
-                   control: {
-                     label: "In the hidden popup (current)",
-                     description: "The browser check runs inside the closed popup, which shows if Cloudflare asks for a click."
-                   }
-                 },
-                 bucketWeights: {
-                   on_page: 0,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               inactivityCode3: {
+                 code: 4061,
+                 text: "Kicked for inactivity. Code 3",
+                 canReconnect: !1
+               },
+               missingIp: {
+                 code: 4062,
+                 text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 6.\nPlease report on discord if this repeatedly happens.",
+                 canReconnect: !1
+               },
+               schematicBanned: {
+                 code: 4063,
+                 text: "The game you're trying to join has been banned.",
+                 canReconnect: !1
+               },
+               adminClosedLobby: {
+ ... (3 more added lines; see GitHub link above)
```

#### 965. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20898-L20923` → after: `L20344-L20347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20344-L20347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20344-L20347) · [Before (L20898-L20923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20898-L20923)

```diff
-               login_ask_v1: {
-                 name: "Ask guests with 20+ minutes to log in",
-                 summary: "Whether guests with 20+ minutes of account play are asked on the home page to log in, by a banner or a popup (not CrazyGames).",
-                 arms: {
-                   banner: {
-                     label: "Top banner",
-                     description: "A line at the top of the home page with Log in, until closed."
-                   },
-                   popup: {
-                     label: "Popup",
-                     description: "The login popup, titled Save your progress, once per device."
-                   },
-                   control: {
-                     label: "Sign-in prompt only (current)",
-                     description: "Only the existing sign-in prompt."
-                   }
- ... (10 more removed lines; see GitHub link above)
+               unknownOnAuthError: {
+                 code: 4065,
+                 text: "Unknown error during onAuth. This is a bug, please report on discord.",
+                 canReconnect: !0
```

#### 966. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20925-L20945` → after: `L20349-L20352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20349-L20352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20349-L20352) · [Before (L20925-L20945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20925-L20945)

```diff
-               ios_jsfloor_v1: {
-                 name: "iOS memory budget counts JS",
-                 summary: "On iOS Safari, whether a memory budget that counts the browser's JavaScript memory cuts crashes.",
-                 arms: {
-                   floor: {
-                     label: "Budget counts JS",
-                     description: "Fewer chunks kept from the start, and memory shed sooner, on lower-memory devices."
-                   },
-                   control: {
-                     label: "Usual budget (current)",
-                     description: "The memory budget as before."
-                   }
-                 },
-                 bucketWeights: {
-                   floor: 50,
-                   control: 50
- ... (5 more removed lines; see GitHub link above)
+               invalidOnJoinArgs2: {
+                 code: 4066,
+                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (2).\n",
+                 canReconnect: !1
```

#### 967. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20947-L20967` → after: `L20354-L20357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20354-L20357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20354-L20357) · [Before (L20947-L20967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20947-L20967)

```diff
-               android_prejoin_warm_v1: {
-                 name: "Shader warm-up before joining on Android",
-                 summary: "Android Chrome-engine pages on WebGPU: does preparing first-view shaders before joining load games faster? Load time decides.",
-                 arms: {
-                   on: {
-                     label: "Warm-up before join (current)",
-                     description: "The first view's shaders are prepared at home and while joining."
-                   },
-                   off: {
-                     label: "No warm-up",
-                     description: "The first view's shaders are prepared once the game starts drawing it."
-                   }
-                 },
-                 bucketWeights: {
-                   on: 90,
-                   off: 10
- ... (5 more removed lines; see GitHub link above)
+               roomOutOfMemory: {
+                 code: 4067,
+                 text: "Lobby has run out of memory.",
+                 canReconnect: !0
```

#### 968. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20969-L20993` → after: `L20359-L20361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20359-L20361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20359-L20361) · [Before (L20969-L20993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20969-L20993)

```diff
-               android_held_frames_v1: {
-                 name: "Frozen frames on Android browsers",
-                 summary: "On Android browsers playing the new client, two ways to stop the picture freezing for seconds while the graphics chip catches up.",
-                 arms: {
-                   flush: {
-                     label: "Send frames on at once",
-                     description: "Each finished frame is sent to the graphics chip straight away."
-                   },
-                   pause_compiles: {
-                     label: "Pause shader prep",
-                     description: "Shaders prepared in the background wait while frames are stuck, and go one at a time."
-                   },
-                   control: {
-                     label: "As before (current)",
-                     description: "Frames and background shader prep as before."
-                   }
- ... (9 more removed lines; see GitHub link above)
+               webSocketRateLimit: {
+                 code: 4068,
+                 text: "We have received too many requests.\nPlease try rejoining."
```

#### 969. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20995-L21016` → after: `L20363-L20366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20363-L20366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20363-L20366) · [Before (L20995-L21016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L20995-L21016)

```diff
-               shader_pack_preset_v1: {
-                 name: "Shader pack on by default",
-                 summary: "Whether players who can run shader packs and have none get the Low preset by default.",
-                 arms: {
-                   low: {
-                     label: "Low preset",
-                     description: "The Low shader pack preset is on by default, from their first game."
-                   },
-                   control: {
-                     label: "No pack (current)",
-                     description: "No shader pack: Bloxd as it looks today."
-                   }
-                 },
-                 bucketWeights: {
-                   low: 1,
-                   control: 1
- ... (6 more removed lines; see GitHub link above)
+               kickedBeforeJoinFinished: {
+                 code: 4069,
+                 text: "You were kicked from the game.",
+                 canReconnect: !1
```

#### 970. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21018-L21037` → after: `L20368-L20371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20368-L20371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20368-L20371) · [Before (L21018-L21037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21018-L21037)

```diff
-               containment_breach_tutorial_v1: {
-                 name: "Containment Breach tutorial",
-                 summary: "For players new to Containment Breach: the tutorial first, or straight into a Normal run.",
-                 bucketWeights: {
-                   control: 50,
-                   direct: 50
-                 },
-                 arms: {
-                   control: {
-                     label: "Tutorial (current)",
-                     description: "A first visit starts with the solo tutorial."
-                   },
-                   direct: {
-                     label: "Straight to Normal",
-                     description: "A first visit skips the tutorial and joins a Normal run, with the same starting rewards."
-                   }
- ... (4 more removed lines; see GitHub link above)
+               worldCodeTimeout: {
+                 code: 4070,
+                 text: "This world's custom code has an error and stopped responding.",
+                 canReconnect: !0
```

#### 971. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21039-L21063` → after: `L20373-L20376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20373-L20376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20373-L20376) · [Before (L21039-L21063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21039-L21063)

```diff
-               ios26_app_webgpu_hold_v1: {
-                 name: "WebGL2 in the iOS app on iOS 26",
-                 summary: "In the iOS app on iOS 26, whether holding it off WebGPU, or pausing shader packs alone, cuts freezes.",
-                 arms: {
-                   webgl_hold: {
-                     label: "WebGL2, packs paused",
-                     description: "The game draws with WebGL2; shader packs and the WebGPU setting are paused on the device."
-                   },
-                   webgpu_packs_paused: {
-                     label: "Packs paused",
-                     description: "Shader packs are paused on the device; the WebGPU setting works as before."
-                   },
-                   control: {
-                     label: "As before (current)",
-                     description: "Shader packs and the WebGPU setting work as before."
-                   }
- ... (9 more removed lines; see GitHub link above)
+               roomWorkerCrashed: {
+                 code: 4071,
+                 text: "This lobby stopped unexpectedly.",
+                 canReconnect: !0
```

#### 972. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21065-L21085` → after: `L20378-L20381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20378-L20381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20378-L20381) · [Before (L21065-L21085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21065-L21085)

```diff
-               quality_probe_v1: {
-                 name: "Sharper picture on weak phones",
-                 summary: "On phones with weak graphics chips, whether the new client tries a sharper picture again only where it costs almost no frame rate.",
-                 arms: {
-                   step_up: {
-                     label: "Try sharper when cheap",
-                     description: "After a slowdown lowers the picture's sharpness, it goes back up only where that keeps 98% of the frame rate."
-                   },
-                   control: {
-                     label: "As before (current)",
-                     description: "The picture's sharpness steps down and back up as before."
-                   }
-                 },
-                 bucketWeights: {
-                   step_up: 1,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               serverRoomLimitReached: {
+                 code: 4072,
+                 text: "This server has no space for a new lobby. Please try rejoining.",
+                 canReconnect: !0
```

#### 973. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21087-L21107` → after: `L20383-L20386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20383-L20386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20383-L20386) · [Before (L21087-L21107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21087-L21107)

```diff
-               inventory_character_v1: {
-                 bucketWeights: {
-                   control: 1,
-                   beside: 1
-                 },
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["site_used"],
-                 ccuFromExposure: !0,
-                 primaryMetric: "visit_play_minutes",
-                 name: "Your character in the inventory",
-                 summary: "Whether showing the player's own character, in their skin and armour, beside the inventory makes them play longer.",
-                 arms: {
-                   control: {
-                     label: "Current inventory",
-                     description: "The inventory as today, with no character."
-                   },
- ... (5 more removed lines; see GitHub link above)
+               serverUpdating: {
+                 code: 4073,
+                 text: "Bloxd is updating.",
+                 canReconnect: !0
```

#### 974. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21109-L21129` → after: `L20388-L20391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20388-L20391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20388-L20391) · [Before (L21109-L21129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21109-L21129)

```diff
-               pvr_app_pixels_v1: {
-                 name: "Coarser picture in the Android app on PowerVR",
-                 summary: "In the Android app on PowerVR graphics chips, whether drawing slightly bigger pixels stops the app freezing.",
-                 arms: {
-                   coarser: {
-                     label: "Coarser pixels",
-                     description: "The game draws one pixel size coarser than it would, all session."
-                   },
-                   control: {
-                     label: "As before (current)",
-                     description: "The picture's sharpness steps down and back up as before."
-                   }
-                 },
-                 bucketWeights: {
-                   coarser: 0,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               wasmClientNotAllowed: {
+                 code: 4074,
+                 text: "This server can't run this version of Bloxd yet. Please try again later.",
+                 canReconnect: !1
```

#### 975. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21131-L21151` → after: `L20393-L20396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20393-L20396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20393-L20396) · [Before (L21131-L21151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21131-L21151)

```diff
-               pvr_app_fps_cap_v1: {
-                 name: "30 fps cap in the Android app on PowerVR",
-                 summary: "In the Android app on PowerVR graphics chips, whether capping the game at 30 frames a second stops the app freezing.",
-                 arms: {
-                   cap30: {
-                     label: "30 fps cap",
-                     description: "In a game, the game draws at most 30 frames a second."
-                   },
-                   control: {
-                     label: "No cap (current)",
-                     description: "The game draws as fast as the screen and chip allow."
-                   }
-                 },
-                 bucketWeights: {
-                   cap30: 0,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               missingLobbyVariation: {
+                 code: 4075,
+                 text: "Pick a mode first, e.g. /play/bedwars_solo",
+                 canReconnect: !1
```

#### 976. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21153-L21173` → after: `L20398-L20401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20398-L20401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20398-L20401) · [Before (L21153-L21173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21153-L21173)

```diff
-               ipad_no970_v1: {
-                 name: "No 970-wide in-game banners on iPad",
-                 summary: "On bloxd.io in iPad Safari, whether in-game banners no wider than 728 px cut crashes.",
-                 arms: {
-                   no970: {
-                     label: "No 970-wide in-game banners",
-                     description: "Respawn, in-game menu and inventory banners use 728x90 instead of 970x250 or 970x90."
-                   },
-                   control: {
-                     label: "Usual banners (current)",
-                     description: "In-game banners take the largest size that fits, as today."
-                   }
-                 },
-                 bucketWeights: {
-                   no970: 0,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               customGameTakenDown: {
+                 code: 4076,
+                 text: "This game was removed by moderators.",
+                 canReconnect: !1
```

#### 977. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21175-L21194` → after: `L20403-L20406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20403-L20406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20403-L20406) · [Before (L21175-L21194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21175-L21194)

```diff
-               wasm_boot_after_matchmake_v1: {
-                 name: "Boot frames after matchmaking (wasm)",
-                 summary: "On the new client's play page, whether starting the first frames only once matchmaking answers gets players into games sooner.",
-                 arms: {
-                   after_answer: {
-                     label: "After matchmaking",
-                     description: "The first frames start once matchmaking answers, at most 1.5 s later."
-                   },
-                   control: {
-                     label: "At once (current)",
-                     description: "The first frames start as soon as the client boots."
-                   }
-                 },
-                 bucketWeights: {
-                   after_answer: 20,
-                   control: 80
- ... (4 more removed lines; see GitHub link above)
+               accountPendingDeletion: {
+                 code: 4077,
+                 text: "This account is being deleted.\nRefresh the page to restore it.",
+                 canReconnect: !1
```

#### 978. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21196-L21214` → after: `L20408-L20411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20408-L20411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20408-L20411) · [Before (L21196-L21214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21196-L21214)

```diff
-               cpu_warm_links_v1: {
-                 name: "Shader prep on software-drawn Windows PCs",
-                 summary: "Ended 12-10: Windows PCs drawing the new client without a graphics chip now prepare shaders one at a time, which cut freezes.",
-                 arms: {
-                   capped: {
-                     label: "One at a time (current)",
-                     description: "Shaders prepared after the world first shows go one at a time."
-                   },
-                   uncapped: {
-                     label: "As made",
-                     description: "Shaders prepared after the world first shows all go as they are made."
-                   }
-                 },
-                 bucketWeights: {
-                   capped: 1,
-                   uncapped: 0
- ... (3 more removed lines; see GitHub link above)
+               reviewLobbyEmpty: {
+                 code: 4078,
+                 text: "No one is in this lobby to review.",
+                 canReconnect: !1
```

#### 979. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21216-L21236` → after: `L20413-L20613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20413-L20613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20413-L20613) · [Before (L21216-L21236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21216-L21236)

```diff
-               ios_old_joincut_v1: {
-                 name: "Lighter join on old iOS",
-                 summary: "On iOS 16 and older iPhones and iPads with little memory, whether a join that holds less at once cuts crashes.",
-                 arms: {
-                   cut: {
-                     label: "Lighter join",
-                     description: "Game code downloads as a larger file the page compiles directly, without a decoding step."
-                   },
-                   control: {
-                     label: "Usual join (current)",
-                     description: "The join loads as before."
-                   }
-                 },
-                 bucketWeights: {
-                   cut: 0,
-                   control: 100
- ... (5 more removed lines; see GitHub link above)
+               discordActivityGuestUnconfirmed: {
+                 code: 4079,
+                 text: "Couldn't confirm you're in this Discord Activity.\nSign in with Discord, or relaunch the Activity.",
+                 canReconnect: !1
+               }
+             };
+ 
+           function gI(II) {
+             return II < EI.serverDisconnected.code
+           }
+           const wI = atob("I0lW"),
+             MI = new Set;
+           for (const uI in EI) {
+             const II = EI[uI].code;
+             if (MI.has(II)) throw new Error(`Duplicate leave code: ${II}`);
+             MI.add(II)
+ ... (185 more added lines; see GitHub link above)
```

#### 980. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21238-L21258` → after: `L20615-L20617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20615-L20617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20615-L20617) · [Before (L21238-L21258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21238-L21258)

```diff
-               ios15app_tier_v1: {
-                 name: "Lighter iOS 15 app",
-                 summary: "In the iOS app on iOS 15, whether freeing memory players can't see cuts crashes.",
-                 arms: {
-                   tier: {
-                     label: "Lighter",
-                     description: "Model building, a few images and a timing probe hold less memory; the game looks the same."
-                   },
-                   control: {
-                     label: "As before (current)",
-                     description: "Memory use as before."
-                   }
-                 },
-                 bucketWeights: {
-                   tier: 0,
-                   control: 100
- ... (5 more removed lines; see GitHub link above)
+               XI = function(II, JI, iI) {
+                 var pI = String(II);
+                 return !pI || pI.length >= JI ? II : "" + Array(JI + 1 - pI.length).join(iI) + II
```

#### 981. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21260-L21271` → after: `L20619-L20626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20619-L20626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20619-L20626) · [Before (L21260-L21271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21260-L21271)

```diff
-               store_featured_v1: {
-                 name: "Featured characters in the Store",
-                 summary: "Whether the Store's front page sells more with HyperRank at half width beside featured characters and a mix of characters below.",
-                 arms: {
-                   control: {
-                     label: "Today's Store (current)",
-                     description: "HyperRank across the page, then bundles, then characters dearest first."
-                   },
-                   featured: {
-                     label: "Featured characters",
-                     description: "HyperRank at half width beside a mythic and two legendaries, then bundles, then characters of mixed tiers."
-                   }
+               HI = {
+                 s: XI,
+                 z: function(II) {
+                   var JI = -II.utcOffset(),
+                     iI = Math.abs(JI),
+                     pI = Math.floor(iI / 60),
+                     rI = iI % 60;
+                   return (JI <= 0 ? "+" : "-") + XI(pI, 2, "0") + ":" + XI(rI, 2, "0")
```

#### 982. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21273-L21275` → after: `L20628-L20634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20628-L20634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20628-L20634) · [Before (L21273-L21275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21273-L21275)

```diff
-                 bucketWeights: {
-                   control: 1,
-                   featured: 1
+                 m: function II(JI, iI) {
+                   if (JI.date() < iI.date()) return -II(iI, JI);
+                   var pI = 12 * (iI.year() - JI.year()) + (iI.month() - JI.month()),
+                     rI = JI.clone().add(pI, MI),
+                     mI = iI - rI < 0,
+                     EI = JI.clone().add(pI + (mI ? -1 : 1), MI);
+                   return +(-(pI + (iI - rI) / (mI ? rI - EI : EI - rI)) || 0)
```

#### 983. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21277-L21292` → after: `L20636-L20637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20636-L20637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20636-L20637) · [Before (L21277-L21292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21277-L21292)

```diff
-                 recordCcuAnalytics: !1,
-                 ccuFromExposure: !0,
-                 primaryMetric: "visit_play_minutes"
-               },
-               join_wait_prewarm_v1: {
-                 name: "Unseen warm-up while joining (new client)",
-                 summary: "On the new client, whether drawing unseen warm-up looks while a join waits on the network cuts hitches once the world shows.",
-                 arms: {
-                   join_waits: {
-                     label: "In the join's waits",
-                     description: "The warm-up looks draw over the loading screen while the join waits on the network."
-                   },
-                   control: {
-                     label: "After the first view (current)",
-                     description: "The warm-up looks draw in idle moments after the world first shows."
-                   }
+                 a: function(II) {
+                   return II < 0 ? Math.ceil(II) || 0 : Math.floor(II)
```

#### 984. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21294-L21296` → after: `L20639-L20651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20639-L20651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20639-L20651) · [Before (L21294-L21296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21294-L21296)

```diff
-                 bucketWeights: {
-                   join_waits: 1,
-                   control: 9
+                 p: function(II) {
+                   return {
+                     M: MI,
+                     y: xI,
+                     w: wI,
+                     d: gI,
+                     D: kI,
+                     h: EI,
+                     m: mI,
+                     s: rI,
+                     ms: pI,
+                     Q: uI
+                   } [II] || String(II || "").toLowerCase().replace(/s$/, "")
```

#### 985. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21298-L21299` → after: `L20653-L20655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20653-L20655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20653-L20655) · [Before (L21298-L21299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21298-L21299)

```diff
-                 recordCcuAnalytics: !1,
-                 primaryMetric: "visit_play_minutes"
+                 u: function(II) {
+                   return void 0 === II
+                 }
```

#### 986. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21301-L21319` → after: `L20657-L20662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20657-L20662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20657-L20662) · [Before (L21301-L21319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21301-L21319)

```diff
-               prepaint_near_v1: {
-                 name: "In-game UI drawn early (new client)",
-                 summary: "On the new client, whether drawing the hidden in-game UI once behind the loading screen cuts hitches as the world shows.",
-                 arms: {
-                   near: {
-                     label: "Drawn behind loading screen",
-                     description: "The in-game UI draws once, unseen, behind the loading screen before the world shows."
-                   },
-                   control: {
-                     label: "Drawn as it shows (current)",
-                     description: "The in-game UI first draws as the world shows."
-                   }
-                 },
-                 bucketWeights: {
-                   near: 1,
-                   control: 9
- ... (3 more removed lines; see GitHub link above)
+               qI = "en",
+               hI = {};
+             hI[qI] = LI;
+             var ZI = "$isDayjsObject",
+               KI = function(II) {
+                 return II instanceof CI || !(!II || !II[ZI])
```

#### 987. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21321-L21339` → after: `L20664-L20676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20664-L20676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20664-L20676) · [Before (L21321-L21339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21321-L21339)

```diff
-               wasm_fill_any_cores_v1: {
-                 name: "Game code kept for returning players (new client)",
-                 summary: "On the new client, whether keeping the game's code in the browser cache on every device cuts load work for returning players.",
-                 arms: {
-                   any_cores: {
-                     label: "Kept on every device",
-                     description: "The game's code is kept in the browser cache on any device with a known, non-cellular link."
-                   },
-                   control: {
-                     label: "On 2 cores or fewer (current)",
-                     description: "The game's code is kept in the browser cache only on devices with 2 cores or fewer."
-                   }
-                 },
-                 bucketWeights: {
-                   any_cores: 0,
-                   control: 1
- ... (3 more removed lines; see GitHub link above)
+               yI = function II(JI, iI, pI) {
+                 var rI;
+                 if (!JI) return qI;
+                 if ("string" == typeof JI) {
+                   var mI = JI.toLowerCase();
+                   hI[mI] && (rI = mI), iI && (hI[mI] = iI, rI = mI);
+                   var EI = JI.split("-");
+                   if (!rI && EI.length > 1) return II(EI[0])
+                 } else {
+                   var gI = JI.name;
+                   hI[gI] = JI, rI = gI
+                 }
+                 return !pI && rI && (qI = rI), rI || !pI && qI
```

#### 988. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21341-L21361` → after: `L20678-L20681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20678-L20681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20678-L20681) · [Before (L21341-L21361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21341-L21361)

```diff
-               portrait_game_row_v1: {
-                 name: "Sideways game rows on upright phones",
-                 summary: "Upright phones: whether each home page custom game section shows its 6 games as a sideways row instead of a 3x2 grid.",
-                 arms: {
-                   row: {
-                     label: "Sideways row",
-                     description: "Each section's 6 games sit in one row; the later ones are reached by scrolling right."
-                   },
-                   control: {
-                     label: "3x2 grid (current)",
-                     description: "Each section shows its 6 games in two lines of three."
-                   }
-                 },
-                 bucketWeights: {
-                   row: 1,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               cI = function(II, JI) {
+                 if (KI(II)) return II.clone();
+                 var iI = "object" == typeof JI ? JI : {};
+                 return iI.date = II, iI.args = arguments, new CI(iI)
```

#### 989. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21363-L21373` → after: `L20683-L20768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20683-L20768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20683-L20768) · [Before (L21363-L21373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21363-L21373)

```diff
-               strip_defer_app_v1: {
-                 name: "App home page work after the Block Pass art",
-                 summary: "On the apps, whether starting party figures, game preloads and the update popup after the Block Pass art speeds up the home page.",
-                 arms: {
-                   after_strip: {
-                     label: "After the art shows",
-                     description: "The party figures, game preloads and update popup start once the Block Pass art has shown."
-                   },
-                   control: {
-                     label: "As the page loads (current)",
-                     description: "The party figures, game preloads and update popup start as the home page loads."
+               nI = HI;
+             nI.l = yI, nI.i = KI, nI.w = function(II, JI) {
+               return cI(II, {
+                 locale: JI.$L,
+                 utc: JI.$u,
+                 x: JI.$x,
+                 $offset: JI.$offset
+               })
+             };
+             var CI = function() {
+                 function LI(II) {
+                   this.$L = yI(II.locale, null, !0), this.parse(II), this.$x = this.$x || II.x || {}, this[ZI] = !0
+                 }
+                 var XI = LI.prototype;
+                 return XI.parse = function(II) {
+                   this.$d = function(II) {
+ ... (70 more added lines; see GitHub link above)
```

#### 990. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21375-L21393` → after: `L20770-L20917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20770-L20917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20770-L20917) · [Before (L21375-L21393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21375-L21393)

```diff
-                 },
-                 bucketWeights: {
-                   after_strip: 0,
-                   control: 1
-                 },
-                 recordCcuAnalytics: !1,
-                 primaryMetric: "visit_play_minutes"
-               },
-               inventory_drag_perf_v1: {
-                 name: "Faster inventory dragging",
-                 summary: "On every device, whether redrawing only the inventory slots that change while dragging items makes the inventory lighter.",
-                 arms: {
-                   on: {
-                     label: "Only changed slots",
-                     description: "While dragging, only the slots that change are redrawn; the inventory looks the same."
-                   },
- ... (3 more removed lines; see GitHub link above)
+                 }, XI.endOf = function(II) {
+                   return this.startOf(II, !1)
+                 }, XI.$set = function(II, JI) {
+                   var iI, wI = nI.p(II),
+                     uI = "set" + (this.$u ? "UTC" : ""),
+                     eI = (iI = {}, iI[gI] = uI + "Date", iI[kI] = uI + "Date", iI[MI] = uI + "Month", iI[xI] = uI + "FullYear", iI[EI] = uI + "Hours", iI[mI] = uI + "Minutes", iI[rI] = uI + "Seconds", iI[pI] = uI + "Milliseconds", iI)[wI],
+                     PI = wI === gI ? this.$D + (JI - this.$W) : JI;
+                   if (wI === MI || wI === xI) {
+                     var DI = this.clone().set(kI, 1);
+                     DI.$d[eI](PI), DI.init(), this.$d = DI.set(kI, Math.min(this.$D, DI.daysInMonth())).$d
+                   } else eI && this.$d[eI](PI);
+                   return this.init(), this
+                 }, XI.set = function(II, JI) {
+                   return this.clone().$set(II, JI)
+                 }, XI.get = function(II) {
+                   return this[nI.p(II)]()
+ ... (132 more added lines; see GitHub link above)
```

#### 991. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21395-L21403` → after: `L20919-L21054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20919-L21054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L20919-L21054) · [Before (L21395-L21403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21395-L21403)

```diff
-                 },
-                 bucketWeights: {
-                   on: 1,
-                   control: 1
-                 },
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["site_used"],
-                 ccuFromExposure: !0,
-                 primaryMetric: "visit_play_minutes"
+                   return eI ? PI : nI.a(PI)
+                 }, XI.daysInMonth = function() {
+                   return this.endOf(MI).$D
+                 }, XI.$locale = function() {
+                   return hI[this.$L]
+                 }, XI.locale = function(II, JI) {
+                   if (!II) return this.$L;
+                   var iI = this.clone(),
+                     pI = yI(II, JI, !0);
+                   return pI && (iI.$L = pI), iI
+                 }, XI.clone = function() {
+                   return nI.w(this.$d, this)
+                 }, XI.toDate = function() {
+                   return new Date(this.valueOf())
+                 }, XI.toJSON = function() {
+                   return this.isValid() ? this.toISOString() : null
+ ... (120 more added lines; see GitHub link above)
```

#### 992. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21405-L21420` → after: `L21056-L21078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21056-L21078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21056-L21078) · [Before (L21405-L21420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21405-L21420)

```diff
-               party_home_v1: {
-                 name: "Party UI before the Play With Friends redesign",
-                 summary: "Whether players make and fill more parties, and play longer, with the Play With Friends party UI or the one before it.",
-                 arms: {
-                   old_party: {
-                     label: "Old party UI",
-                     description: "The Party box (code, Join, Create Party) in the sidebar and Social menu; no party strip or Play With Friends."
-                   },
-                   control: {
-                     label: "Play With Friends (current)",
-                     description: "The party strip, Play With Friends button and popup, and today's Party box."
-                   }
-                 },
-                 bucketWeights: {
-                   old_party: 1,
-                   control: 1
+               JI = {};
+             return function(iI, pI, rI) {
+               var mI, EI = function(II, iI, pI) {
+                   void 0 === pI && (pI = {});
+                   var rI = new Date(II),
+                     mI = function(II, iI) {
+                       void 0 === iI && (iI = {});
+                       var pI = iI.timeZoneName || "short",
+                         rI = II + "|" + pI,
+                         mI = JI[rI];
+                       return mI || (mI = new Intl.DateTimeFormat("en-US", {
+                         hour12: !1,
+                         timeZone: II,
+                         year: "numeric",
+                         month: "2-digit",
+                         day: "2-digit",
+ ... (7 more added lines; see GitHub link above)
```

#### 993. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21422-L21437` → after: `L21080-L21086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21080-L21086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21080-L21086) · [Before (L21422-L21437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21422-L21437)

```diff
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["ld"],
-                 extraLabelValues: [yD],
-                 primaryMetric: "visit_play_minutes"
-               },
-               ios_jsheap_cut_v1: {
-                 name: "Less JS memory on iOS",
-                 summary: "On iPhones and iPads, whether holding less JavaScript in game (no inlined default icons, no kept home page) cuts crashes.",
-                 arms: {
-                   cut: {
-                     label: "Less JS held",
-                     description: "Icons load from one packed file kept outside JS; the home page's game list is freed in game."
-                   },
-                   control: {
-                     label: "Current",
-                     description: "The default pack's inlined icons load 30 s into a game, as before."
+                 gI = function(JI, iI) {
+                   for (var pI = EI(JI, iI), mI = [], gI = 0; gI < pI.length; gI += 1) {
+                     var wI = pI[gI],
+                       MI = wI.type,
+                       uI = wI.value,
+                       xI = II[MI];
+                     xI >= 0 && (mI[xI] = parseInt(uI, 10))
```

#### 994. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21440-L21459` → after: `L21094-L21109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21094-L21109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21094-L21109) · [Before (L21440-L21459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21440-L21459)

```diff
-                 bucketWeights: {
-                   cut: 50,
-                   control: 50
-                 },
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["qu"],
-                 extraLabelValues: [fD],
-                 primaryMetric: "visit_play_minutes"
-               },
-               pause_menu_v1: {
-                 name: "Pause menu",
-                 summary: "Whether a pause menu on Escape, a home page hub and reworked menu pages change how much players play.",
-                 arms: {
-                   pause_menu: {
-                     label: "Pause menu",
-                     description: "Escape opens a pause menu with the menu pages behind it, and the reworked Settings, Store and Social pages."
- ... (4 more removed lines; see GitHub link above)
+                 wI = pI.prototype;
+               wI.tz = function(II, JI) {
+                 void 0 === II && (II = mI);
+                 var iI, pI = this.utcOffset(),
+                   EI = this.toDate(),
+                   gI = EI.toLocaleString("en-US", {
+                     timeZone: II
+                   }),
+                   wI = Math.round((EI - new Date(gI)) / 1e3 / 60),
+                   MI = 15 * -Math.round(EI.getTimezoneOffset() / 15) - wI;
+                 if (Number(MI)) {
+                   if (iI = rI(gI, {
+                       locale: this.$L
+                     }).$set("millisecond", this.$ms).utcOffset(MI, !0), JI) {
+                     var uI = iI.utcOffset();
+                     iI = iI.add(pI - uI, "minute")
```

#### 995. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21461-L21468` → after: `L21111-L21440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21111-L21440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21111-L21440) · [Before (L21461-L21468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21461-L21468)

```diff
-                 },
-                 bucketWeights: {
-                   pause_menu: 50,
-                   control: 50
-                 },
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["ld"],
-                 primaryMetric: "visit_play_minutes"
+                 } else iI = this.utcOffset(0, JI);
+                 return iI.$x.$timezone = II, iI
+               }, wI.offsetName = function(II) {
+                 var JI = this.$x.$timezone || rI.tz.guess(),
+                   iI = EI(this.valueOf(), JI, {
+                     timeZoneName: II
+                   }).find((function(II) {
+                     return "timezonename" === II.type.toLowerCase()
+                   }));
+                 return iI && iI.value
+               };
+               var MI = wI.startOf;
+               wI.startOf = function(II, JI) {
+                 if (!this.$x || !this.$x.$timezone) return MI.call(this, II, JI);
+                 var iI = rI(this.format("YYYY-MM-DD HH:mm:ss:SSS"), {
+                   locale: this.$L
+ ... (314 more added lines; see GitHub link above)
```

#### 996. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21470-L21490` → after: `L21442-L21447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21442-L21447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21442-L21447) · [Before (L21470-L21490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21470-L21490)

```diff
-               ios_model_reserve_v1: {
-                 name: "Model worker memory reserve on iOS",
-                 summary: "On iPhones and iPads, whether reserving each 3D model worker's memory at its start, not as it grows, cuts crashes.",
-                 arms: {
-                   reserve: {
-                     label: "Reserve up front",
-                     description: "Each 3D model worker takes its memory once at its start; nothing looks different."
-                   },
-                   control: {
-                     label: "Grow as needed (current)",
-                     description: "Each 3D model worker grows its memory as models build, as before."
-                   }
-                 },
-                 bucketWeights: {
-                   reserve: 50,
-                   control: 50
- ... (5 more removed lines; see GitHub link above)
+               qualcomm: {
+                 adreno4xx: "adreno_3_5",
+                 adreno5xx: "adreno_3_5",
+                 adreno6xx: "adreno_6",
+                 adreno7xx: "adreno_7",
+                 adreno8xx: "adreno_8"
```

#### 997. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21492-L21511` → after: `L21449-L21452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21449-L21452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21449-L21452) · [Before (L21492-L21511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21492-L21511)

```diff
-               ios26_webgpu_loss_v1: {
-                 name: "Keep WebGPU after a hidden iOS 26 GPU loss",
-                 summary: "On iOS 26 WebGPU, whether restoring in place after a graphics loss on a hidden page, not reloading on WebGL2, cuts reloads.",
-                 arms: {
-                   fix: {
-                     label: "Restore hidden losses in place",
-                     description: "A graphics loss while the page was hidden restores in place; the game keeps WebGPU."
-                   },
-                   control: {
-                     label: "As before (current)",
-                     description: "A second graphics loss reloads the page onto WebGL2, hidden or not."
-                   }
-                 },
-                 bucketWeights: {
-                   fix: 50,
-                   control: 50
- ... (4 more removed lines; see GitHub link above)
+               powervr: {
+                 rogue: "powervr_rogue",
+                 bseries: "powervr_b_d",
+                 dseries: "powervr_b_d"
```

#### 998. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21513-L21532` → after: `L21454-L21487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21454-L21487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21454-L21487) · [Before (L21513-L21532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21513-L21532)

```diff
-               ui_scale_curve_v1: {
-                 name: "In-game UI size on big screens",
-                 summary: "On screens over 576px tall, whether a slightly smaller in-game UI (18px at 1080p, not 19px) changes how much players play.",
-                 arms: {
-                   lower: {
-                     label: "Slightly smaller",
-                     description: "The in-game UI grows less with screen height: 18px at 1080p, about 20px at 1440p, 27px at 4K."
-                   },
-                   control: {
-                     label: "Current size",
-                     description: "The in-game UI is today's size: 19px at 1080p, 21.5px at 1440p, 29.5px at 4K."
-                   }
-                 },
-                 bucketWeights: {
-                   lower: 50,
-                   control: 50
- ... (4 more removed lines; see GitHub link above)
+               intel: {
+                 gen7: "intel_gen7_8",
+                 gen8: "intel_gen7_8",
+                 gen9: "intel_gen9",
+                 gen11: "intel_gen11",
+                 gen12lp: "intel_xe_lp",
+                 xelpg: "intel_xe_lpg_plus",
+                 xe2lpg: "intel_xe_lpg_plus",
+                 xe3lpg: "intel_xe_lpg_plus",
+                 xe3lpgxs: "intel_xe_lpg_plus",
+                 gen12hp: "intel_arc",
+                 xe2hpg: "intel_arc"
+               },
+               nvidia: {
+                 fermi: "nvidia_pre_turing",
+                 kepler: "nvidia_pre_turing",
+ ... (18 more added lines; see GitHub link above)
```

#### 999. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21535` → after: `L21590-L21618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21590-L21618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21590-L21618) · [Before (L21535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21535)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+             return qI(JI.vendor, JI.architecture)
+           }
+ 
+           function VI() {
+             var II, JI;
+             return function(II, JI) {
+               if (II) {
+                 const JI = II.trim(),
+                   iI = wI.f.test(JI),
+                   pI = function(II) {
+                     var JI, iI, pI;
+                     const rI = /^angle \((.*)\)$/i.exec(II);
+                     if (!rI) return II;
+                     const mI = rI[1].split(", "),
+                       EI = null !== (JI = mI[1]) && void 0 !== JI ? JI : mI[0];
+                     return null !== (iI = null === (pI = /^vulkan [\d.]+ \((.*)\)$/i.exec(EI)) || void 0 === pI ? void 0 : pI[1]) && void 0 !== iI ? iI : EI.replace(/^angle metal renderer:\s*/i, "")
+ ... (13 more added lines; see GitHub link above)
```

#### 1000. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21538-L21539` → after: `L21622-L21680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21622-L21680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21622-L21680) · [Before (L21538-L21539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21538-L21539)

```diff
-             f: () => pD,
-             g: () => xD
+             d: () => eI,
+             h: () => hI
+           });
+           var pI = iI(1007),
+             rI = iI(1015),
+             mI = iI(853),
+             EI = iI(114),
+             gI = iI(998),
+             wI = iI(1012);
+           const MI = "iosMemCut",
+             uI = new Set(Object.values(pI.e).flatMap((II => II.filter((II => {
+               let [JI] = II;
+               return pI.j.includes(JI)
+             })).flatMap((II => {
+               let [, JI] = II;
+               return JI
+ ... (43 more added lines; see GitHub link above)
```

#### 1001. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21541-L21543` → after: `L21682-L21684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21682-L21684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21682-L21684) · [Before (L21541-L21543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21541-L21543)

```diff
-           var kD = FD(946),
-             sD = FD(105),
-             UD = FD(944);
+           var pI = iI(1007),
+             rI = iI(114),
+             mI = iI(1005);
```

#### 1002. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21547` → after: `L21688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21688) · [Before (L21547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21547)

```diff
-               ...(0, UD.n)(),
+               ...(0, mI.l)(),
```

#### 1003. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21555` → after: `L21696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21696) · [Before (L21555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21555)

```diff
-             return Math.min(DD.screenWidth, DD.screenHeight) >= kD.h ? DD.hardwareConcurrency >= uD ? "ipad_m" : "ipad" : dD.has((0, kD.l)(DD.screenWidth, DD.screenHeight, DD.devicePixelRatio)) ? "iphone_6gb" : "iphone"
+             return Math.min(II.screenWidth, II.screenHeight) >= pI.h ? II.hardwareConcurrency >= wI ? "ipad_m" : "ipad" : gI.has((0, pI.k)(II.screenWidth, II.screenHeight, II.devicePixelRatio)) ? "iphone_6gb" : "iphone"
```

#### 1004. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21561` → after: `L21702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21702) · [Before (L21561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21561)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 1005. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21563` → after: `L21704-L21705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21704-L21705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21704-L21705) · [Before (L21563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21563)

```diff
-             d: () => VD,
+             c: () => NI,
+             g: () => AI,
```

#### 1006. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21565-L21568` → after: `L21707-L21709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21707-L21709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21707-L21709) · [Before (L21565-L21568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21565-L21568)

```diff
-             j: () => TD,
-             n: () => UD,
-             r: () => iD,
-             t: () => CD,
+             l: () => mI,
+             m: () => bI,
+             q: () => CI,
```

#### 1007. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21571-L21572` → after: `L21712-L21713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21712-L21713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21712-L21713) · [Before (L21571-L21572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21571-L21572)

```diff
-           var kD = FD(105),
-             sD = FD(828);
+           var pI = iI(114),
+             rI = iI(904);
```

#### 1008. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21589` → after: `L21730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21730) · [Before (L21589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21589)

```diff
-               topLevel: !(0, sD.e)()
+               topLevel: !(0, rI.g)()
```

#### 1009. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21638` → after: `L21779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21779) · [Before (L21638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21638)

```diff
-             return "windows" === DD ? JD > 1 - pD : "macos" !== DD || (zD(JD, 1) || zD(JD, 2))
+             return "windows" === II ? JI > 1 - MI : "macos" !== II || (uI(JI, 1) || uI(JI, 2))
```

#### 1010. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21663` → after: `L21804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21804) · [Before (L21663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21663)

```diff
-             const kD = "windows" === FD && DD.outerWidth < DD.availWidth ? yD : 0,
+             const pI = "windows" === iI && II.outerWidth < II.availWidth ? PI : 0,
```

#### 1011. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21681` → after: `L21822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21822) · [Before (L21681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21681)

```diff
-             return void 0 === dD || 0 !== uD.length && !uD.includes(dD) ? null !== (sD = null !== (UD = uD.find((DD => 1 === DD || tD(xD / DD)))) && void 0 !== UD ? UD : uD[0]) && void 0 !== sD ? sD : 1 : dD
+             return void 0 === gI || 0 !== wI.length && !wI.includes(gI) ? null !== (rI = null !== (mI = wI.find((II => 1 === II || kI(EI / II)))) && void 0 !== mI ? mI : wI[0]) && void 0 !== rI ? rI : 1 : gI
```

#### 1012. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21735` → after: `L21876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21876) · [Before (L21735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21735)

```diff
-             return null !== (DD = VD()) && void 0 !== DD ? DD : JD.devicePixelRatio / GD(JD, xD(), (0, kD.getOperatingSystem)(), (0, kD.isBlink)())
+             return null !== (II = NI()) && void 0 !== II ? II : JI.devicePixelRatio / XI(JI, EI(), (0, pI.getOperatingSystem)(), (0, pI.isBlink)())
```

#### 1013. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21741` → after: `L21882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21882) · [Before (L21741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21741)

```diff
-             return void 0 !== JD ? DD.devicePixelRatio / JD : GD(DD, xD(), (0, kD.getOperatingSystem)(), (0, kD.isBlink)())
+             return void 0 !== JI ? II.devicePixelRatio / JI : XI(II, EI(), (0, pI.getOperatingSystem)(), (0, pI.isBlink)())
```

#### 1014. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21753` → after: `L21894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21894) · [Before (L21753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21753)

```diff
-             l: () => xD
+             k: () => EI
```

#### 1015. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21771` → after: `L21912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21912) · [Before (L21771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21771)

```diff
-             return `${Math.min(DD,JD)}x${Math.max(DD,JD)}@${FD}`
+             return `${Math.min(II,JI)}x${Math.max(II,JI)}@${iI}`
```

#### 1016. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21775` → after: `L21916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21916) · [Before (L21775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21775)

```diff
-             c: () => sD
+             d: () => rI
```

#### 1017. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21777` → after: `L21918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21918) · [Before (L21777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21777)

```diff
-           var kD = FD(27);
+           var pI = iI(32);
```

#### 1018. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21784` → after: `L21925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21925) · [Before (L21784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21784)

```diff
-               return null !== (DD = this.answer) && void 0 !== DD ? DD : this.lastAnswerOn()
+               return null !== (II = this.answer) && void 0 !== II ? II : this.lastAnswerOn()
```

#### 1019. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21788` → after: `L21929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21929) · [Before (L21788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21788)

```diff
-                 null !== DD && (this.answer = DD, DD ? kD.h.setItem(this.storageKey, Date.now()) : kD.h.removeItem(this.storageKey))
+                 null !== II && (this.answer = II, II ? pI.g.setItem(this.storageKey, Date.now()) : pI.g.removeItem(this.storageKey))
```

#### 1020. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21792` → after: `L21933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21933) · [Before (L21792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21792)

```diff
-               const DD = kD.h.getItem(this.storageKey);
+               const II = pI.g.getItem(this.storageKey);
```

#### 1021. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21796` → after: `L21937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21937) · [Before (L21796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21796)

```diff
-         }, , (DD, JD, FD) => {
+         }, , , (II, JI, iI) => {
```

#### 1022. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21804-L21806` → after: `L21946-L21951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21946-L21951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21946-L21951) · [Before (L21804-L21806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21804-L21806)

```diff
-             K: () => BD,
-             O: () => dD,
-             S: () => tD,
+             L: () => HI,
+             N: () => PI,
+             P: () => DI,
+             T: () => ZI,
+             X: () => qI,
+             bb: () => eI,
```

#### 1023. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21808-L21811` → after: `L21953-L21955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21953-L21955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21953-L21955) · [Before (L21808-L21811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21808-L21811)

```diff
-             e: () => nD,
-             h: () => fD,
-             j: () => qD,
-             m: () => xD,
+             g: () => cI,
+             i: () => yI,
+             l: () => nI,
```

#### 1024. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21814-L21815` → after: `L21958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21958) · [Before (L21814-L21815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21814-L21815)

```diff
-             r: () => uD,
-             t: () => pD,
+             s: () => mI,
```

#### 1025. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21818` → after: `L21961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21961) · [Before (L21818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21818)

```diff
-             x: () => jD
+             z: () => LI
```

#### 1026. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21820` → after: `L21963-L21964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21963-L21964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21963-L21964) · [Before (L21820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21820)

```diff
-           const kD = "ios_lowmem_msaa_v1",
+           const pI = "slot_icon_fill_v1",
+             rI = "ios_lowmem_msaa_v1",
```

#### 1027. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21841` → after: `L21986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21986) · [Before (L21841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21841)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 1028. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21843` → after: `L21988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21988) · [Before (L21843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21843)

```diff
-             c: () => sD
+             e: () => rI
```

#### 1029. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21845` → after: `L21990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21990) · [Before (L21845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21845)

```diff
-           var kD = FD(969);
+           var pI = iI(1024);
```

#### 1030. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21848` → after: `L21993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21993) · [Before (L21848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21848)

```diff
-             return 148 === (0, kD.d)(navigator.userAgent)
+             return 148 === (0, pI.b)(navigator.userAgent)
```

#### 1031. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21850` → after: `L21995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L21995) · [Before (L21850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21850)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+         }, , , , , (II, JI, iI) => {
```

#### 1032. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21860-L21861` → after: `L22005-L22006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22005-L22006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22005-L22006) · [Before (L21860-L21861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21860-L21861)

```diff
-             d: () => sD,
-             h: () => kD
+             b: () => rI,
+             e: () => pI
```

#### 1033. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21863` → after: `L22008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22008) · [Before (L21863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21863)

```diff
-         }, , , , , , , , (DD, JD, FD) => {
+         }, , , , , (II, JI, iI) => {
```

#### 1034. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21866-L21868` → after: `L22011-L22013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22011-L22013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22011-L22013) · [Before (L21866-L21868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21866-L21868)

```diff
-             f: () => yD,
-             i: () => hD,
-             l: () => BD
+             d: () => PI,
+             g: () => DI,
+             i: () => HI
```

#### 1035. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21870-L21872` → after: `L22015-L22017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22015-L22017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22015-L22017) · [Before (L21870-L21872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21870-L21872)

```diff
-           var kD = FD(864),
-             sD = FD(105),
-             UD = FD(27);
+           var pI = iI(952),
+             rI = iI(114),
+             mI = iI(32);
```

#### 1036. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21876` → after: `L22021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22021) · [Before (L21876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21876)

```diff
-             pD = `const kept = []\ntry {\n\twhile (kept.length < ${kD.o}) {\n\t\tkept.push(new WebAssembly.Memory({ initial: 1 }))\n\t}\n} catch {}\npostMessage(kept.length)\nclose()`;
+             MI = `const kept = []\ntry {\n\twhile (kept.length < ${pI.y}) {\n\t\tkept.push(new WebAssembly.Memory({ initial: 1 }))\n\t}\n} catch {}\npostMessage(kept.length)\nclose()`;
```

#### 1037. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21896` → after: `L22041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22041) · [Before (L21896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21896)

```diff
-                   jD = null, DD.terminate(), URL.revokeObjectURL(FD), tD = kD, kD > 0 && (eD = rD(), UD.h.setItem(uD, [kD, ...eD].slice(0, 2))), JD()
+                   xI = null, II.terminate(), URL.revokeObjectURL(iI), kI = pI, pI > 0 && (eI = LI(), mI.g.setItem(wI, [pI, ...eI].slice(0, 2))), JI()
```

#### 1038. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21899` → after: `L22044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22044) · [Before (L21899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21899)

```diff
-                   null === (JD = jD) || void 0 === JD || JD("number" === typeof DD.data ? Math.min(DD.data, kD.o) : 0)
+                   null === (JI = xI) || void 0 === JI || JI("number" === typeof II.data ? Math.min(II.data, pI.y) : 0)
```

#### 1039. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21913` → after: `L22058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22058) · [Before (L21913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21913)

```diff
-             const DD = UD.h.getItem(uD);
+             const II = mI.g.getItem(wI);
```

#### 1040. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21929` → after: `L22074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22074) · [Before (L21929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21929)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 1041. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21934` → after: `L22079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22079) · [Before (L21934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21934)

```diff
-           var kD = FD(27);
+           var pI = iI(32);
```

#### 1042. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21938` → after: `L22083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22083) · [Before (L21938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21938)

```diff
-             return null === kD.h.getItem(sD) || null === kD.h.getItem("pixelScale")
+             return null === pI.g.getItem(rI) || null === pI.g.getItem("pixelScale")
```

#### 1043. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21940` → after: `L22085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22085) · [Before (L21940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21940)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , , , , , , (II, JI, iI) => {
```

#### 1044. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21942-L21943` → after: `L22087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22087) · [Before (L21942-L21943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21942-L21943)

```diff
-             A: () => hD,
-             C: () => ID,
+             B: () => cI,
```

#### 1045. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21946-L21947` → after: `L22090-L22091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22090-L22091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22090-L22091) · [Before (L21946-L21947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21946-L21947)

```diff
-             I: () => nD,
-             L: () => CD,
+             J: () => KI,
+             M: () => CI,
```

#### 1046. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21949-L21950` → after: `L22093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22093) · [Before (L21949-L21950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21949-L21950)

```diff
-             P: () => TD,
-             b: () => cD,
+             S: () => VI,
```

#### 1047. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21953` → after: `L22096-L22098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22096-L22098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22096-L22098) · [Before (L21953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21953)

```diff
-             l: () => YD,
+             i: () => PI,
+             m: () => oI,
+             n: () => yI,
```

#### 1048. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21958-L21964` → after: `L22103-L22109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22103-L22109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22103-L22109) · [Before (L21958-L21964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21958-L21964)

```diff
-           var kD, sD = FD(414),
-             UD = FD(1001),
-             xD = FD(424),
-             dD = FD(105),
-             uD = FD(992),
-             pD = FD(27),
-             zD = FD(773);
+           var pI, rI = iI(453),
+             mI = iI(1058),
+             EI = iI(468),
+             gI = iI(114),
+             wI = iI(1051),
+             MI = iI(32),
+             uI = iI(828);
```

#### 1049. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21970` → after: `L22115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22115) · [Before (L21970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21970)

```diff
-             return `${(0,dD.getBrowserName)()} ${String((0,dD.getBrowserVersion)()).split(".")[0]}`
+             return `${(0,gI.getBrowserName)()} ${String((0,gI.getBrowserVersion)()).split(".")[0]}`
```

#### 1050. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21974` → after: `L22119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22119) · [Before (L21974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21974)

```diff
-             let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pD.h.getItem(sD.tc);
+             let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MI.g.getItem(rI.Oc);
```

#### 1051. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21981` → after: `L22126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22126) · [Before (L21981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21981)

```diff
-                 }, pD.h.setItem(sD.tc, JD)), Date.now() - JD.at < UD.g) return JD
+                 }, MI.g.setItem(rI.Oc, JI)), Date.now() - JI.at < mI.g) return JI
```

#### 1052. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21983` → after: `L22128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22128) · [Before (L21983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21983)

```diff
-             return pD.h.removeItem(sD.tc), GD(["hidden", "visible"]), null
+             return MI.g.removeItem(rI.Oc), XI(["hidden", "visible"]), null
```

#### 1053. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21988-L21989` → after: `L22133-L22134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22133-L22134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22133-L22134) · [Before (L21988-L21989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21988-L21989)

```diff
-             const sD = null !== (FD = pD.h.getItem(tD)) && void 0 !== FD ? FD : {};
-             pD.h.setItem(tD, {
+             const rI = null !== (iI = MI.g.getItem(kI)) && void 0 !== iI ? iI : {};
+             MI.g.setItem(kI, {
```

#### 1054. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21991` → after: `L22136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22136) · [Before (L21991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21991)

```diff
-               [DD]: (null !== (kD = sD[DD]) && void 0 !== kD ? kD : 0) + JD
+               [II]: (null !== (pI = rI[II]) && void 0 !== pI ? pI : 0) + JI
```

#### 1055. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21997` → after: `L22142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22142) · [Before (L21997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L21997)

```diff
-             const FD = null !== (JD = pD.h.getItem(tD)) && void 0 !== JD ? JD : {},
+             const iI = null !== (JI = MI.g.getItem(kI)) && void 0 !== JI ? JI : {},
```

#### 1056. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22000` → after: `L22145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22145) · [Before (L22000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22000)

```diff
-             return Object.keys(kD).length > 0 && (0 === Object.keys(FD).length ? pD.h.removeItem(tD) : pD.h.setItem(tD, FD)), kD
+             return Object.keys(pI).length > 0 && (0 === Object.keys(iI).length ? MI.g.removeItem(kI) : MI.g.setItem(kI, iI)), pI
```

#### 1057. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22005` → after: `L22150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22150) · [Before (L22005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22005)

```diff
-             return null !== (JD = DD.holdStep) && void 0 !== JD ? JD : 1
+             return null !== (JI = II.holdStep) && void 0 !== JI ? JI : 1
```

#### 1058. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22009` → after: `L22154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22154) · [Before (L22009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22009)

```diff
-             return "ios" === (0, dD.getOperatingSystem)() ? JD - DD.at < UD.g : JD - DD.at < UD.i[BD(DD) - 1]
+             return "ios" === (0, gI.getOperatingSystem)() ? JI - II.at < mI.g : JI - II.at < mI.j[HI(II) - 1]
```

#### 1059. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22011` → after: `L22156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22156) · [Before (L22011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22011)

```diff
-           const SD = pD.h.getItem(sD.tc),
+           const hI = MI.g.getItem(rI.Oc),
```

#### 1060. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22013` → after: `L22158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22158) · [Before (L22013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22013)

```diff
-             nD = null === fD ? "none" : null !== (kD = fD.firstPage) && void 0 !== kD ? kD : "visible";
+             KI = null === ZI ? "none" : null !== (pI = ZI.firstPage) && void 0 !== pI ? pI : "visible";
```

#### 1061. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22018` → after: `L22163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22163) · [Before (L22018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22018)

```diff
-             const FD = (0, uD.h)(),
+             const iI = (0, wI.e)(),
```

#### 1062. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22026` → after: `L22171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22171) · [Before (L22026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22026)

```diff
-             const kD = pD.h.setItem(sD.tc, function(DD, JD, FD) {
+             const pI = MI.g.setItem(rI.Oc, function(II, JI, iI) {
```

#### 1063. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22030` → after: `L22175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22175) · [Before (L22030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22030)

```diff
-               const pD = null !== DD && FD - DD.at < xD.l ? (null !== (kD = DD.losses) && void 0 !== kD ? kD : 1) + 1 : 1,
+               const MI = null !== II && iI - II.at < EI.i ? (null !== (pI = II.losses) && void 0 !== pI ? pI : 1) + 1 : 1,
```

#### 1064. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22033` → after: `L22178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22178) · [Before (L22033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22033)

```diff
-                 tD = dD ? UD.i.length : jD ? zD : Math.min(zD + 1, UD.i.length);
+                 kI = gI ? mI.j.length : xI ? uI : Math.min(uI + 1, mI.j.length);
```

#### 1065. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22037` → after: `L22182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22182) · [Before (L22037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22037)

```diff
-                 firstPage: null === DD ? JD : null !== (sD = DD.firstPage) && void 0 !== sD ? sD : "visible",
+                 firstPage: null === II ? JI : null !== (rI = II.firstPage) && void 0 !== rI ? rI : "visible",
```

#### 1066. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22074` → after: `L22219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22219) · [Before (L22074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22074)

```diff
-             return `${DD.vendor}/${DD.architecture}`
+             return `${II.vendor}/${II.architecture}`
```

#### 1067. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22078` → after: `L22223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22223) · [Before (L22078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22078)

```diff
-             const DD = pD.h.getItem(zD.E);
+             const II = MI.g.getItem(uI.R);
```

#### 1068. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22083` → after: `L22228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22228) · [Before (L22083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22083)

```diff
-             const sD = CD.reloaded(JD, FD) && "visible" === qD((0, uD.j)());
+             const rI = CI.reloaded(JI, iI) && "visible" === yI((0, wI.i)());
```

#### 1069. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22087` → after: `L22232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22232) · [Before (L22087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22087)

```diff
-               JD.includes(FD) || pD.h.setItem(zD.E, {
+               JI.includes(iI) || MI.g.setItem(uI.R, {
```

#### 1070. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22104` → after: `L22249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22249) · [Before (L22104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22104)

```diff
-             return null === DD ? null : LD(DD, Date.now()) ? DD : null
+             return null === II ? null : qI(II, Date.now()) ? II : null
```

#### 1071. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22110` → after: `L22255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22255) · [Before (L22110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22110)

```diff
-             return null !== JD && ("ios" !== (0, dD.getOperatingSystem)() || (null !== (DD = JD.losses) && void 0 !== DD ? DD : 1) > 1)
+             return null !== JI && ("ios" !== (0, gI.getOperatingSystem)() || (null !== (II = JI.losses) && void 0 !== II ? II : 1) > 1)
```

#### 1072. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22117` → after: `L22262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22262) · [Before (L22117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22117)

```diff
-               return [JD, null !== (FD = DD[JD]) && void 0 !== FD ? FD : null]
+               return [JI, null !== (iI = II[JI]) && void 0 !== iI ? iI : null]
```

#### 1073. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22128-L22129` → after: `L22273-L22274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22273-L22274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22273-L22274) · [Before (L22128-L22129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22128-L22129)

```diff
-               now: pD.h.getItem(sD.tc),
-               unreported: pD.h.getItem(tD)
+               now: MI.g.getItem(rI.Oc),
+               unreported: MI.g.getItem(kI)
```

#### 1074. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22132` → after: `L22277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22277) · [Before (L22132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22132)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , , , , , , (II, JI, iI) => {
```

#### 1075. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22135-L22137` → after: `L22281-L22282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22281-L22282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22281-L22282) · [Before (L22135-L22137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22135-L22137)

```diff
-             h: () => dD,
-             j: () => pD,
-             l: () => xD
+             i: () => MI,
+             k: () => EI
```

#### 1076. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22160` → after: `L22305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22305) · [Before (L22160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22160)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 1077. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22164-L22165` → after: `L22309-L22310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22309-L22310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22309-L22310) · [Before (L22164-L22165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22164-L22165)

```diff
-             i: () => pD,
-             l: () => jD,
+             j: () => MI,
+             k: () => xI,
```

#### 1078. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22167` → after: `L22312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22312) · [Before (L22167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22167)

```diff
-             p: () => dD
+             q: () => gI
```

#### 1079. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22169-L22170` → after: `L22314-L22315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22314-L22315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22314-L22315) · [Before (L22169-L22170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22169-L22170)

```diff
-           var kD = FD(856),
-             sD = FD(424);
+           var pI = iI(939),
+             rI = iI(468);
```

#### 1080. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22178-L22180` → after: `L22323-L22325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22323-L22325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22323-L22325) · [Before (L22178-L22180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22178-L22180)

```diff
-           const uD = 28 * sD.l,
-             pD = [sD.l, 7 * sD.l, uD];
-           kD.x.filter((DD => "not_ios" !== DD && "_unloaded" !== DD));
+           const wI = 28 * rI.i,
+             MI = [rI.i, 7 * rI.i, wI];
+           pI.u.filter((II => "not_ios" !== II && "_unloaded" !== II));
```

#### 1081. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22187` → after: `L22332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22332) · [Before (L22187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22187)

```diff
-             return `${DD} ${JD}`
+             return `${II} ${JI}`
```

#### 1082. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22189` → after: `L22334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22334) · [Before (L22189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22189)

```diff
-         }, , , , , , , , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 1083. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22191-L22192` → after: `L22336-L22337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22336-L22337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22336-L22337) · [Before (L22191-L22192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22191-L22192)

```diff
-             d: () => tD,
-             e: () => jD
+             c: () => kI,
+             g: () => xI
```

#### 1084. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22194-L22200` → after: `L22339-L22345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22339-L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22339-L22345) · [Before (L22194-L22200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22194-L22200)

```diff
-           var kD = FD(132),
-             sD = FD(1001),
-             UD = FD(414),
-             xD = FD(938),
-             dD = FD(27),
-             uD = FD(987),
-             pD = FD(1015);
+           var pI = iI(139),
+             rI = iI(1058),
+             mI = iI(453),
+             EI = iI(998),
+             gI = iI(32),
+             wI = iI(1042),
+             MI = iI(1069);
```

#### 1085. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22203` → after: `L22348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22348) · [Before (L22203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22203)

```diff
-             const DD = (0, xD.c)();
+             const II = (0, EI.e)();
```

#### 1086. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22210` → after: `L22355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22355) · [Before (L22210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22210)

```diff
-             const JD = (0, uD.A)();
+             const JI = (0, wI.x)();
```

#### 1087. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22227-L22229` → after: `L22372-L22374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22372-L22374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22372-L22374) · [Before (L22227-L22229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22227-L22229)

```diff
-             const FD = (0, kD.b)(DD, (0, sD.l)(JD, (0, uD.h)())),
-               xD = (0, uD.A)();
-             return !(void 0 === FD || null !== xD && xD.at >= FD.at) && (null === xD || !0 === xD.causeSent || void 0 === xD.reason && void 0 === xD.message || (0, pD.d)({
+             const iI = (0, pI.b)(II, (0, rI.k)(JI, (0, wI.i)())),
+               EI = (0, wI.x)();
+             return !(void 0 === iI || null !== EI && EI.at >= iI.at) && (null === EI || !0 === EI.causeSent || void 0 === EI.reason && void 0 === EI.message || (0, MI.c)({
```

#### 1088. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22234` → after: `L22379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22379) · [Before (L22234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22234)

```diff
-             }), dD.h.setItem(UD.tc, FD), !0)
+             }), gI.g.setItem(mI.Oc, iI), !0)
```

#### 1089. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22236` → after: `L22381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22381) · [Before (L22236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22236)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 1090. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22238` → after: `L22383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22383) · [Before (L22238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22238)

```diff
-             d: () => uD,
+             c: () => wI,
```

#### 1091. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22240-L22241` → after: `L22385-L22386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22385-L22386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22385-L22386) · [Before (L22240-L22241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22240-L22241)

```diff
-             h: () => jD,
-             k: () => tD
+             i: () => xI,
+             j: () => kI
```

#### 1092. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22243-L22246` → after: `L22388-L22391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22388-L22391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22388-L22391) · [Before (L22243-L22246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22243-L22246)

```diff
-           var kD = FD(414),
-             sD = FD(1001),
-             UD = FD(27),
-             xD = FD(987);
+           var pI = iI(453),
+             rI = iI(1058),
+             mI = iI(32),
+             EI = iI(1042);
```

#### 1093. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22250-L22251` → after: `L22395-L22396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22395-L22396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22395-L22396) · [Before (L22250-L22251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22250-L22251)

```diff
-             const JD = UD.h.getItem(dD);
-             ("number" !== typeof(null === JD || void 0 === JD ? void 0 : JD.at) || JD.browser !== DD.browser || JD.at <= DD.at) && UD.h.setItem(dD, DD)
+             const JI = mI.g.getItem(gI);
+             ("number" !== typeof(null === JI || void 0 === JI ? void 0 : JI.at) || JI.browser !== II.browser || JI.at <= II.at) && mI.g.setItem(gI, II)
```

#### 1094. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22257` → after: `L22402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22402) · [Before (L22257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22257)

```diff
-               browser: (0, xD.h)(),
+               browser: (0, EI.i)(),
```

#### 1095. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22263` → after: `L22408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22408) · [Before (L22263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22263)

```diff
-               return UD.h.getItem(dD)
+               return mI.g.getItem(gI)
```

#### 1096. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22274` → after: `L22419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L22419) · [Before (L22274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L22274)

```diff
-             const DD = (0, xD.A)(),
+             const II = (0, EI.x)(),
```
