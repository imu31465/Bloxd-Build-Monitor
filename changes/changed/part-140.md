# Changed — Bundle Modifications Report (Part 140 / 145)

- **Updated at**: `2026-12-17T02:47 JST`
- **Part**: `140 / 145` (**455** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 139](part-139.md) · [Part 141 →](part-141.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (kqlyxh.90a31328 → awn0ps.888c7eee · continued)

- **File**: `bundles/bloxd.io/main.js` (2290 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 24. `bundles/bloxd.io/main.js` (Changed code · before: `L319-L322` → after: `L319-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L319-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L319-L322) · [Before (L319-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L319-L322)

```diff
-               useProfanityFilter: null === (fI = EI.g.getItem("UseProfanityFilter")) || void 0 === fI || fI,
-               showChat: null === (sI = EI.g.getItem("showChat")) || void 0 === sI || sI,
-               showNewItemIndicator: null === (tI = EI.g.getItem("showNewItemIndicator")) || void 0 === tI || tI,
-               showFriendOnlineToasts: null === (SI = EI.g.getItem("showFriendOnlineToasts")) || void 0 === SI || SI,
+               useProfanityFilter: null === (xw = jw.h.getItem("UseProfanityFilter")) || void 0 === xw || xw,
+               showChat: null === (Gw = jw.h.getItem("showChat")) || void 0 === Gw || Gw,
+               showNewItemIndicator: null === (vw = jw.h.getItem("showNewItemIndicator")) || void 0 === vw || vw,
+               showFriendOnlineToasts: null === (Cw = jw.h.getItem("showFriendOnlineToasts")) || void 0 === Cw || Cw,
```

#### 25. `bundles/bloxd.io/main.js` (Changed code · before: `L325-L326` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L325-L326) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L325-L326)

```diff
-                 const JI = EI.g.getItem("friendRequestNotifications");
-                 return null !== (II = yI.d.find((II => II === JI))) && void 0 !== II ? II : "toastAndTray"
+                 const Pw = jw.h.getItem("friendRequestNotifications");
+                 return null !== (ww = lw.d.find((ww => ww === Pw))) && void 0 !== ww ? ww : "toastAndTray"
```

#### 26. `bundles/bloxd.io/main.js` (Changed code · before: `L328-L346` → after: `L328-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L328-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L328-L346) · [Before (L328-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L328-L346)

```diff
-               touchscreenSensitivity: null !== (TI = EI.g.getItem("touchscreenSensitivity")) && void 0 !== TI ? TI : 150,
-               mouseSensitivity: null !== (dI = EI.g.getItem("mouseSensitivity")) && void 0 !== dI ? dI : 15,
-               showCoordinates: null !== (aI = EI.g.getItem("showCoordinates")) && void 0 !== aI && aI,
-               showChunkCoordinates: null !== (OI = EI.g.getItem("showChunkCoordinates")) && void 0 !== OI && OI,
-               showFPS: null !== (YI = EI.g.getItem("showFPS")) && void 0 !== YI && YI,
-               disableBunnyHopping: null !== (RI = EI.g.getItem("disableBunnyHopping")) && void 0 !== RI && RI,
-               disableTexAtlas: null !== (QI = EI.g.getItem("disableTexAtlas")) && void 0 !== QI && QI,
-               disableFullscreen: null !== (UI = EI.g.getItem("disableFullscreen")) && void 0 !== UI && UI,
-               ezBridging: null === (lI = EI.g.getItem("ezBridging")) || void 0 === lI || lI,
-               ezTowering: null === (vI = EI.g.getItem("ezTowering")) || void 0 === vI || vI,
-               crouchIsToggle: null !== (zI = EI.g.getItem("crouchIsToggle")) && void 0 !== zI && zI,
-               vibration: null === (BI = EI.g.getItem("vibration")) || void 0 === BI || BI,
-               hideUiIsToggle: null !== (IJ = EI.g.getItem("hideUiIsToggle")) && void 0 !== IJ && IJ,
-               enableLighting: null !== (JJ = EI.g.getItem("enableLighting")) && void 0 !== JJ && JJ,
-               showFog: null !== (iJ = EI.g.getItem("showFog")) && void 0 !== iJ && iJ,
-               fogChunkDistance: null !== (pJ = EI.g.getItem("fogChunkDistance")) && void 0 !== pJ ? pJ : 2,
- ... (3 more removed lines; see GitHub link above)
+               touchscreenSensitivity: null !== (yw = jw.h.getItem("touchscreenSensitivity")) && void 0 !== yw ? yw : 150,
+               mouseSensitivity: null !== (Rw = jw.h.getItem("mouseSensitivity")) && void 0 !== Rw ? Rw : 15,
+               showCoordinates: null !== (Ow = jw.h.getItem("showCoordinates")) && void 0 !== Ow && Ow,
+               showChunkCoordinates: null !== (Tw = jw.h.getItem("showChunkCoordinates")) && void 0 !== Tw && Tw,
+               showFPS: null !== (Jw = jw.h.getItem("showFPS")) && void 0 !== Jw && Jw,
+               disableBunnyHopping: null !== (Vw = jw.h.getItem("disableBunnyHopping")) && void 0 !== Vw && Vw,
+               disableTexAtlas: null !== (rw = jw.h.getItem("disableTexAtlas")) && void 0 !== rw && rw,
+               disableFullscreen: null !== (Iw = jw.h.getItem("disableFullscreen")) && void 0 !== Iw && Iw,
+               ezBridging: null === (Xw = jw.h.getItem("ezBridging")) || void 0 === Xw || Xw,
+               ezTowering: null === (Nw = jw.h.getItem("ezTowering")) || void 0 === Nw || Nw,
+               crouchIsToggle: null !== (bw = jw.h.getItem("crouchIsToggle")) && void 0 !== bw && bw,
+               vibration: null === (wP = jw.h.getItem("vibration")) || void 0 === wP || wP,
+               hideUiIsToggle: null !== (PP = jw.h.getItem("hideUiIsToggle")) && void 0 !== PP && PP,
+               enableLighting: null !== (UP = jw.h.getItem("enableLighting")) && void 0 !== UP && UP,
+               showFog: null !== (FP = jw.h.getItem("showFog")) && void 0 !== FP && FP,
+               fogChunkDistance: null !== (DP = jw.h.getItem("fogChunkDistance")) && void 0 !== DP ? DP : 2,
+ ... (3 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/main.js` (Changed code · before: `L350-L361` → after: `L350-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L350-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L350-L361) · [Before (L350-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L350-L361)

```diff
-               useWebGpu: null !== (gJ = EI.g.getItem(rI.Nc)) && void 0 !== gJ ? gJ : cJ,
-               pixelScale: null !== (wJ = EI.g.getItem("pixelScale")) && void 0 !== wJ ? wJ : (0, kI.getDeviceDefaultPixelScale)(),
-               pixelSmoothing: null === (MJ = EI.g.getItem("pixelSmoothing")) || void 0 === MJ || MJ,
-               uiSize: null !== (uJ = EI.g.getItem("uiSize")) && void 0 !== uJ ? uJ : 1,
-               showChunkBorders: null !== (xJ = EI.g.getItem("showChunkBorders")) && void 0 !== xJ && xJ,
-               showWeaponRaycasts: null !== (kJ = EI.g.getItem("showWeaponRaycasts")) && void 0 !== kJ && kJ,
-               hideNametags: null !== (eJ = EI.g.getItem("hideNametags")) && void 0 !== eJ && eJ,
-               chunkFadeIn: null === (PJ = EI.g.getItem("chunkFadeIn")) || void 0 === PJ || PJ,
-               enableClipping: null !== (DJ = EI.g.getItem("enableClipping")) && void 0 !== DJ && DJ,
-               clipDurationSeconds: null !== (LJ = EI.g.getItem("clipDurationSeconds")) && void 0 !== LJ ? LJ : cI.g,
-               showSoundDirections: null !== (XJ = EI.g.getItem("showSoundDirections")) && void 0 !== XJ && XJ,
-               showTeamSymbols: null !== (HJ = EI.g.getItem("showTeamSymbols")) && void 0 !== HJ && HJ,
+               useWebGpu: null !== (oP = jw.h.getItem(Dw.Bc)) && void 0 !== oP ? oP : HP,
+               pixelScale: null !== (LP = jw.h.getItem("pixelScale")) && void 0 !== LP ? LP : (0, ew.getDeviceDefaultPixelScale)(),
+               pixelSmoothing: null === (KP = jw.h.getItem("pixelSmoothing")) || void 0 === KP || KP,
+               uiSize: null !== (tP = jw.h.getItem("uiSize")) && void 0 !== tP ? tP : 1,
+               showChunkBorders: null !== (eP = jw.h.getItem("showChunkBorders")) && void 0 !== eP && eP,
+               showWeaponRaycasts: null !== (QP = jw.h.getItem("showWeaponRaycasts")) && void 0 !== QP && QP,
+               hideNametags: null !== (hP = jw.h.getItem("hideNametags")) && void 0 !== hP && hP,
+               chunkFadeIn: null === (EP = jw.h.getItem("chunkFadeIn")) || void 0 === EP || EP,
+               enableClipping: null !== (ZP = jw.h.getItem("enableClipping")) && void 0 !== ZP && ZP,
+               clipDurationSeconds: null !== (gP = jw.h.getItem("clipDurationSeconds")) && void 0 !== gP ? gP : dw.h,
+               showSoundDirections: null !== (WP = jw.h.getItem("showSoundDirections")) && void 0 !== WP && WP,
+               showTeamSymbols: null !== (nP = jw.h.getItem("showTeamSymbols")) && void 0 !== nP && nP,
```

#### 28. `bundles/bloxd.io/main.js` (Changed code · before: `L363` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L363) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L363)

```diff
-                 const II = EI.g.getItem(WI);
+                 const ww = jw.h.getItem(Yw);
```

#### 29. `bundles/bloxd.io/main.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L374)

```diff
-                     return [iI, null !== (JI = EI.g.getItem(iI)) && void 0 !== JI ? JI : pI]
+                     return [Uw, null !== (Pw = jw.h.getItem(Uw)) && void 0 !== Pw ? Pw : Fw]
```

#### 30. `bundles/bloxd.io/main.js` (Changed code · before: `L376` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L376) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L376)

```diff
-                 return JI.cameraFOVPortrait = (0, AI.h)(), rI.Vb.includes(JI.joystickMode) || (console.warn("Dropping stored joystick mode", JI.joystickMode), EI.g.removeItem("joystickMode"), JI.joystickMode = II.joystickMode), JI
+                 return Pw.cameraFOVPortrait = (0, fw.k)(), Dw.Lb.includes(Pw.joystickMode) || (console.warn("Dropping stored joystick mode", Pw.joystickMode), jw.h.removeItem("joystickMode"), Pw.joystickMode = ww.joystickMode), Pw
```

#### 31. `bundles/bloxd.io/main.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L384)

```diff
-             const iI = null !== (JI = EI.g.getItem(LI.e)) && void 0 !== JI ? JI : (0, eI.h)();
+             const Uw = null !== (Pw = jw.h.getItem(Zw.c)) && void 0 !== Pw ? Pw : (0, Qw.i)();
```

#### 32. `bundles/bloxd.io/main.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L394) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L394)

```diff
-             return null !== EI.g.getItem(LI.e)
+             return null !== jw.h.getItem(Zw.c)
```

#### 33. `bundles/bloxd.io/main.js` (Changed code · before: `L400` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L400) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L400)

```diff
-               for (const JI in II) pI.p.Mx(`appManagerUpdated|${JI}`, II[JI])
+               for (const Pw in ww) Fw.l.Kt(`appManagerUpdated|${Pw}`, ww[Pw])
```

#### 34. `bundles/bloxd.io/main.js` (Changed code · before: `L414` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L414) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L414)

```diff
-               for (const rI in II)(0, mI.yd)(CJ[rI], II[rI]) || (JI[rI] = II[rI], iI = !0);
+               for (const Dw in ww)(0, uw.rd)(MP[Dw], ww[Dw]) || (Pw[Dw] = ww[Dw], Uw = !0);
```

#### 35. `bundles/bloxd.io/main.js` (Changed code · before: `L421` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L421) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L421)

```diff
-                 EI.g.setItem("UseProfanityFilter", II.useProfanityFilter), EI.g.setItem("showChat", II.showChat), EI.g.setItem("showNewItemIndicator", II.showNewItemIndicator), EI.g.setItem("showFriendOnlineToasts", II.showFriendOnlineToasts), EI.g.setItem("friendRequestNotificat … [truncated]
+                 jw.h.setItem("UseProfanityFilter", ww.useProfanityFilter), jw.h.setItem("showChat", ww.showChat), jw.h.setItem("showNewItemIndicator", ww.showNewItemIndicator), jw.h.setItem("showFriendOnlineToasts", ww.showFriendOnlineToasts), jw.h.setItem("friendRequestNotificat … [truncated]
```

#### 36. `bundles/bloxd.io/main.js` (Changed code · before: `L425-L427` → after: `L425-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L425-L427) · [Before (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L425-L427)

```diff
-                       rI = (0, AI.o)();
-                     for (const mI of Object.keys(iI)) II[mI] !== JI[mI] && "cameraFOVPortrait" !== mI && (II[mI] === iI[mI] ? EI.g.removeItem(mI) : EI.g.setItem(mI, II[mI]));
-                     (0, AI.p)(II, JI, pI, rI)
+                       Dw = (0, fw.p)();
+                     for (const uw of Object.keys(Uw)) ww[uw] !== Pw[uw] && "cameraFOVPortrait" !== uw && (ww[uw] === Uw[uw] ? jw.h.removeItem(uw) : jw.h.setItem(uw, ww[uw]));
+                     (0, fw.s)(ww, Pw, Fw, Dw)
```

#### 37. `bundles/bloxd.io/main.js` (Changed code · before: `L431` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L431) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L431)

```diff
-               void 0 !== JI.soundVolume && EI.g.setItem("soundVol", JI.soundVolume), void 0 !== JI.musicVolume && EI.g.setItem("musicVol", JI.musicVolume), void 0 !== JI.showDistantNametags && EI.g.setItem("showDistantNametags", JI.showDistantNametags), void 0 !== JI.showDebugOve … [truncated]
+               void 0 !== Pw.soundVolume && jw.h.setItem("soundVol", Pw.soundVolume), void 0 !== Pw.musicVolume && jw.h.setItem("musicVol", Pw.musicVolume), void 0 !== Pw.showDistantNametags && jw.h.setItem("showDistantNametags", Pw.showDistantNametags), void 0 !== Pw.showDebugOve … [truncated]
```

#### 38. `bundles/bloxd.io/main.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L453)

```diff
-               return NJ() ? CJ.clientEscMenuOptions.antiAliasing : null !== (JI = (0, eI.c)(II)) && void 0 !== JI ? JI : (0, eI.h)()
+               return fP() ? MP.clientEscMenuOptions.antiAliasing : null !== (Pw = (0, Qw.d)(ww)) && void 0 !== Pw ? Pw : (0, Qw.i)()
```

#### 39. `bundles/bloxd.io/main.js` (Changed code · before: `L456` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L456) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L456)

```diff
-               (0, eI.f)(II);
+               (0, Qw.h)(ww);
```

#### 40. `bundles/bloxd.io/main.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L458)

```diff
-               if (NJ() || (iI = null !== JI && void 0 !== JI ? JI : (0, eI.h)()), iI !== CJ.clientEscMenuOptions.antiAliasing) {
+               if (fP() || (Uw = null !== Pw && void 0 !== Pw ? Pw : (0, Qw.i)()), Uw !== MP.clientEscMenuOptions.antiAliasing) {
```

#### 41. `bundles/bloxd.io/main.js` (Changed code · before: `L488` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L488) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L488)

```diff
-               let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, XI.n)(),
+               let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, gw.o)(),
```

#### 42. `bundles/bloxd.io/main.js` (Changed code · before: `L491-L492` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L491-L492) · [Before (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L491-L492)

```diff
-               const pI = (0, XI.B)(II, JI, iI);
-               return (0, XI.H)() && !0 === EI.g.getItem(rI.Nc) && (EI.g.removeItem(rI.Nc), (0, qI.d)()), pI
+               const Fw = (0, gw.C)(ww, Pw, Uw);
+               return (0, gw.H)() && !0 === jw.h.getItem(Dw.Bc) && (jw.h.removeItem(Dw.Bc), (0, nw.c)()), Fw
```

#### 43. `bundles/bloxd.io/main.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L495) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L495)

```diff
-               (0, HI.c)(II) && (0, XI.H)() && nJ && CJ.clientEscMenuOptions.useWebGpu && (yJ = ZJ(), this.setEscMenuOptionsUnstored({
+               (0, Ww.e)(ww) && (0, gw.H)() && qP && MP.clientEscMenuOptions.useWebGpu && (dP = AP(), this.setEscMenuOptionsUnstored({
```

#### 44. `bundles/bloxd.io/main.js` (Changed code · before: `L500` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L500) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L500)

```diff
-               return (0, XI.O)() || null !== KJ() || (0, DI.b)() || (0, PI.e)()
+               return (0, gw.Q)() || null !== lP() || (0, Ew.c)() || (0, hw.c)()
```

#### 45. `bundles/bloxd.io/main.js` (Changed code · before: `L506` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L506) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L506)

```diff
-               return nJ ? yJ : null
+               return qP ? dP : null
```

#### 46. `bundles/bloxd.io/main.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L509)

```diff
-               !0 === EI.g.getItem(hI.O) && (0, kI.hasUsableWebGpuAdapter)()
+               !0 === jw.h.getItem(sw.T) && (0, ew.hasUsableWebGpuAdapter)()
```

#### 47. `bundles/bloxd.io/main.js` (Changed code · before: `L556-L559` → after: `L556-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L556-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L556-L559) · [Before (L556-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L556-L559)

```diff
-             i: () => mI,
-             m: () => uI,
-             p: () => MI,
-             r: () => xI
+             h: () => uw,
+             j: () => Kw,
+             l: () => Lw,
+             o: () => tw
```

#### 48. `bundles/bloxd.io/main.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L561)

```diff
-           var pI = iI(28),
+           var Fw = Uw(33),
```

#### 49. `bundles/bloxd.io/main.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L571)

```diff
-               super(...arguments), this.YL = !1, this.RL = [], this.lL = {}
+               super(...arguments), this.eZ = !1, this.sZ = [], this.HZ = {}
```

#### 50. `bundles/bloxd.io/main.js` (Changed code · before: `L575` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L575) · [Before (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L575)

```diff
-               this.YL || !iI ? this.emit(II, JI) : this.RL.push({
+               this.eZ || !Uw ? this.emit(ww, Pw) : this.sZ.push({
```

#### 51. `bundles/bloxd.io/main.js` (Changed code · before: `L582-L583` → after: `L582-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L582-L583) · [Before (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L582-L583)

```diff
-               const pI = this.EX(II, JI);
-               return this.on(II, pI), this.lL[II] = (null !== (iI = this.lL[II]) && void 0 !== iI ? iI : 0) + 1, {
+               const Fw = this.VZ(ww, Pw);
+               return this.on(ww, Fw), this.HZ[ww] = (null !== (Uw = this.HZ[ww]) && void 0 !== Uw ? Uw : 0) + 1, {
```

#### 52. `bundles/bloxd.io/main.js` (Changed code · before: `L592` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L592) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L592)

```diff
-               const iI = this.EX(II, JI);
+               const Uw = this.VZ(ww, Pw);
```

#### 53. `bundles/bloxd.io/main.js` (Changed code · before: `L601-L602` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L601-L602) · [Before (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L601-L602)

```diff
-                 iI = this.lL[JI];
-               iI > 1 ? this.lL[JI] = iI - 1 : 1 === iI && delete this.lL[JI]
+                 Uw = this.HZ[Pw];
+               Uw > 1 ? this.HZ[Pw] = Uw - 1 : 1 === Uw && delete this.HZ[Pw]
```

#### 54. `bundles/bloxd.io/main.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L609) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L609)

```diff
-                   console.error(`Error in PubSub listener for event ${II}:`, pI)
+                   console.error(`Error in PubSub listener for event ${ww}:`, Fw)
```

#### 55. `bundles/bloxd.io/main.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L614)

```diff
-               this.YL = II, II && (this.RL.forEach((II => {
+               this.eZ = ww, ww && (this.sZ.forEach((ww => {
```

#### 56. `bundles/bloxd.io/main.js` (Changed code · before: `L619-L620` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L619-L620) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L619-L620)

```diff
-                 this.Mx(JI, iI)
-               })), this.RL = [])
+                 this.Kt(Pw, Uw)
+               })), this.sZ = [])
```

#### 57. `bundles/bloxd.io/main.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L623) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L623)

```diff
-               this.RL = []
+               this.sZ = []
```

#### 58. `bundles/bloxd.io/main.js` (Changed code · before: `L629` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L629) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L629)

```diff
-             MI.BX(!0)
+             Lw.wW(!0)
```

#### 59. `bundles/bloxd.io/main.js` (Changed code · before: `L638` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L638) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L638)

```diff
-         }, , , , , , , , , II => {
+         }, , , , , , , , ww => {
```

#### 60. `bundles/bloxd.io/main.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L645)

```diff
-             this.Hx = II, this.context = JI, this.once = iI || !1
+             this.gt = ww, this.context = Pw, this.once = Uw || !1
```

#### 61. `bundles/bloxd.io/main.js` (Changed code · before: `L651-L652` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L651-L652) · [Before (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L651-L652)

```diff
-               wI = iI ? iI + JI : JI;
-             return II._events[wI] ? II._events[wI].Hx ? II._events[wI] = [II._events[wI], gI] : II._events[wI].push(gI) : (II._events[wI] = gI, II._eventsCount++), II
+               ow = Uw ? Uw + Pw : Pw;
+             return ww._events[ow] ? ww._events[ow].gt ? ww._events[ow] = [ww._events[ow], pw] : ww._events[ow].push(pw) : (ww._events[ow] = pw, ww._eventsCount++), ww
```

#### 62. `bundles/bloxd.io/main.js` (Changed code · before: `L656` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L656) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L656)

```diff
-             0 === --II._eventsCount ? II._events = new pI : delete II._events[JI]
+             0 === --ww._eventsCount ? ww._events = new Fw : delete ww._events[Pw]
```

#### 63. `bundles/bloxd.io/main.js` (Changed code · before: `L668` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L668) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L668)

```diff
-             var JI = iI ? iI + II : II,
+             var Pw = Uw ? Uw + ww : ww,
```

#### 64. `bundles/bloxd.io/main.js` (Changed code · before: `L671-L672` → after: `L671-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L671-L672) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L671-L672)

```diff
-             if (pI.Hx) return [pI.Hx];
-             for (var rI = 0, mI = pI.length, EI = new Array(mI); rI < mI; rI++) EI[rI] = pI[rI].Hx;
+             if (Fw.gt) return [Fw.gt];
+             for (var Dw = 0, uw = Fw.length, jw = new Array(uw); Dw < uw; Dw++) jw[Dw] = Fw[Dw].gt;
```

#### 65. `bundles/bloxd.io/main.js` (Changed code · before: `L675` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L675) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L675)

```diff
-             var JI = iI ? iI + II : II,
+             var Pw = Uw ? Uw + ww : ww,
```

#### 66. `bundles/bloxd.io/main.js` (Changed code · before: `L677` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L677) · [Before (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L677)

```diff
-             return pI ? pI.Hx ? 1 : pI.length : 0
+             return Fw ? Fw.gt ? 1 : Fw.length : 0
```

#### 67. `bundles/bloxd.io/main.js` (Changed code · before: `L679` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L679) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L679)

```diff
-             var gI = iI ? iI + II : II;
+             var pw = Uw ? Uw + ww : ww;
```

#### 68. `bundles/bloxd.io/main.js` (Changed code · before: `L683-L684` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L683-L684) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L683-L684)

```diff
-             if (uI.Hx) {
-               switch (uI.once && this.removeListener(II, uI.Hx, void 0, !0), xI) {
+             if (Kw.gt) {
+               switch (Kw.once && this.removeListener(ww, Kw.gt, void 0, !0), tw) {
```

#### 69. `bundles/bloxd.io/main.js` (Changed code · before: `L686` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L686) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L686)

```diff
-                   return uI.Hx.call(uI.context), !0;
+                   return Kw.gt.call(Kw.context), !0;
```

#### 70. `bundles/bloxd.io/main.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L688)

```diff
-                   return uI.Hx.call(uI.context, JI), !0;
+                   return Kw.gt.call(Kw.context, Pw), !0;
```

#### 71. `bundles/bloxd.io/main.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L690)

```diff
-                   return uI.Hx.call(uI.context, JI, pI), !0;
+                   return Kw.gt.call(Kw.context, Pw, Fw), !0;
```

#### 72. `bundles/bloxd.io/main.js` (Changed code · before: `L692` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L692) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L692)

```diff
-                   return uI.Hx.call(uI.context, JI, pI, rI), !0;
+                   return Kw.gt.call(Kw.context, Pw, Fw, Dw), !0;
```

#### 73. `bundles/bloxd.io/main.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L694)

```diff
-                   return uI.Hx.call(uI.context, JI, pI, rI, mI), !0;
+                   return Kw.gt.call(Kw.context, Pw, Fw, Dw, uw), !0;
```

#### 74. `bundles/bloxd.io/main.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L696) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L696)

```diff
-                   return uI.Hx.call(uI.context, JI, pI, rI, mI, EI), !0
+                   return Kw.gt.call(Kw.context, Pw, Fw, Dw, uw, jw), !0
```

#### 75. `bundles/bloxd.io/main.js` (Changed code · before: `L699` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L699) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L699)

```diff
-               uI.Hx.apply(uI.context, wI)
+               Kw.gt.apply(Kw.context, ow)
```

#### 76. `bundles/bloxd.io/main.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L702) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L702)

```diff
-               for (MI = 0; MI < eI; MI++) switch (uI[MI].once && this.removeListener(II, uI[MI].Hx, void 0, !0), xI) {
+               for (Lw = 0; Lw < Qw; Lw++) switch (Kw[Lw].once && this.removeListener(ww, Kw[Lw].gt, void 0, !0), tw) {
```

#### 77. `bundles/bloxd.io/main.js` (Changed code · before: `L704` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L704) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L704)

```diff
-                   uI[MI].Hx.call(uI[MI].context);
+                   Kw[Lw].gt.call(Kw[Lw].context);
```

#### 78. `bundles/bloxd.io/main.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L707)

```diff
-                   uI[MI].Hx.call(uI[MI].context, JI);
+                   Kw[Lw].gt.call(Kw[Lw].context, Pw);
```

#### 79. `bundles/bloxd.io/main.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L710)

```diff
-                   uI[MI].Hx.call(uI[MI].context, JI, pI);
+                   Kw[Lw].gt.call(Kw[Lw].context, Pw, Fw);
```

#### 80. `bundles/bloxd.io/main.js` (Changed code · before: `L713` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L713) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L713)

```diff
-                   uI[MI].Hx.call(uI[MI].context, JI, pI, rI);
+                   Kw[Lw].gt.call(Kw[Lw].context, Pw, Fw, Dw);
```

#### 81. `bundles/bloxd.io/main.js` (Changed code · before: `L718` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L718) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L718)

```diff
-                   uI[MI].Hx.apply(uI[MI].context, wI)
+                   Kw[Lw].gt.apply(Kw[Lw].context, ow)
```

#### 82. `bundles/bloxd.io/main.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L727) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L727)

```diff
-             var mI = iI ? iI + II : II;
+             var uw = Uw ? Uw + ww : ww;
```

#### 83. `bundles/bloxd.io/main.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L731) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L731)

```diff
-             if (gI.Hx) gI.Hx !== JI || rI && !gI.once || pI && gI.context !== pI || EI(this, mI);
+             if (pw.gt) pw.gt !== Pw || Dw && !pw.once || Fw && pw.context !== Fw || jw(this, uw);
```

#### 84. `bundles/bloxd.io/main.js` (Changed code · before: `L733-L734` → after: `L733-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L733-L734) · [Before (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L733-L734)

```diff
-               for (var wI = 0, MI = [], uI = gI.length; wI < uI; wI++)(gI[wI].Hx !== JI || rI && !gI[wI].once || pI && gI[wI].context !== pI) && MI.push(gI[wI]);
-               MI.length ? this._events[mI] = 1 === MI.length ? MI[0] : MI : EI(this, mI)
+               for (var ow = 0, Lw = [], Kw = pw.length; ow < Kw; ow++)(pw[ow].gt !== Pw || Dw && !pw[ow].once || Fw && pw[ow].context !== Fw) && Lw.push(pw[ow]);
+               Lw.length ? this._events[uw] = 1 === Lw.length ? Lw[0] : Lw : jw(this, uw)
```

#### 85. `bundles/bloxd.io/main.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L737) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L737)

```diff
-           }, gI.prototype.Xk = function(II) {
+           }, pw.prototype.Ke = function(ww) {
```

#### 86. `bundles/bloxd.io/main.js` (Changed code · before: `L739` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L739) · [Before (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L739)

```diff
-             return II ? (JI = iI ? iI + II : II, this._events[JI] && EI(this, JI)) : (this._events = new pI, this._eventsCount = 0), this
+             return ww ? (Pw = Uw ? Uw + ww : ww, this._events[Pw] && jw(this, Pw)) : (this._events = new Fw, this._eventsCount = 0), this
```

#### 87. `bundles/bloxd.io/main.js` (Changed code · before: `L741` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L741) · [Before (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L741)

```diff
-         }, , , , (II, JI, iI) => {
+         }, , , (ww, Pw, Uw) => {
```

#### 88. `bundles/bloxd.io/main.js` (Changed code · before: `L745` → after: `L744-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L744-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L744-L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L745)

```diff
-             g: () => ZI,
+             e: () => lw,
+             h: () => aw,
```

#### 89. `bundles/bloxd.io/main.js` (Changed code · before: `L748-L749` → after: `L748-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L748-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L748-L749) · [Before (L748-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L748-L749)

```diff
-             l: () => nI,
-             s: () => HI
+             n: () => Hw,
+             t: () => Ww
```

#### 90. `bundles/bloxd.io/main.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L751)

```diff
-           var pI = iI(40),
+           var Fw = Uw(39),
```

#### 91. `bundles/bloxd.io/main.js` (Changed code · before: `L753` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L753) · [Before (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L753)

```diff
-             mI = iI(42),
+             uw = Uw(47),
```

#### 92. `bundles/bloxd.io/main.js` (Changed code · before: `L755-L756` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L755-L756) · [Before (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L755-L756)

```diff
-             gI = iI(51),
-             wI = iI(55);
+             pw = Uw(55),
+             ow = Uw(63);
```

#### 93. `bundles/bloxd.io/main.js` (Changed code · before: `L807` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L807) · [Before (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L807)

```diff
-                   JI.push(`${iI}:${pI.join("/")}`)
+                   Pw.push(`${Uw}:${Fw.join("/")}`)
```

#### 94. `bundles/bloxd.io/main.js` (Changed code · before: `L811` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L811) · [Before (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L811)

```diff
-               null === JI || JI.length > 3e3 ? console.warn("Key bindings not kept after reload: " + (null === JI ? "a key name the bindings cookie can't hold" : `${JI.length} characters, over 3000`)) : "" === JI ? this.cookies.removeItem(MI, {
+               null === Pw || Pw.length > 3e3 ? console.warn("Key bindings not kept after reload: " + (null === Pw ? "a key name the bindings cookie can't hold" : `${Pw.length} characters, over 3000`)) : "" === Pw ? this.cookies.removeItem(Lw, {
```

#### 95. `bundles/bloxd.io/main.js` (Changed code · before: `L821` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L821) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L821)

```diff
-               return `bloxd-${II}`
+               return `bloxd-${ww}`
```

#### 96. `bundles/bloxd.io/main.js` (Changed code · before: `L849` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L849) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L849)

```diff
-                   ...iI ? XI : LI,
+                   ...Uw ? gw : Zw,
```

#### 97. `bundles/bloxd.io/main.js` (Changed code · before: `L861` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L861) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L861)

```diff
-                 return console.error("Caught error", iI, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (JI = this._cachedVals[II]) && void 0 !== JI ? JI : null
+                 return console.error("Caught error", Uw, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (Pw = this._cachedVals[ww]) && void 0 !== Pw ? Pw : null
```

#### 98. `bundles/bloxd.io/main.js` (Changed code · before: `L870` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L870) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L870)

```diff
-                 EI().remove(II, JI ? XI : LI)
+                 jw().remove(ww, Pw ? gw : Zw)
```

#### 99. `bundles/bloxd.io/main.js` (Changed code · before: `L903` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L903) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L903)

```diff
-                 return console.error("Caught error", rI, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
+                 return console.error("Caught error", Dw, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
```

#### 100. `bundles/bloxd.io/main.js` (Changed code · before: `L935` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L935) · [Before (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L935)

```diff
-                 return console.error("Caught error", iI, "when attempting to read from sessionStorage."), null !== (JI = this._cachedVals[II]) && void 0 !== JI ? JI : null
+                 return console.error("Caught error", Uw, "when attempting to read from sessionStorage."), null !== (Pw = this._cachedVals[ww]) && void 0 !== Pw ? Pw : null
```

#### 101. `bundles/bloxd.io/main.js` (Changed code · before: `L962` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L962) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L962)

```diff
-                 return null !== (pI = this._cachedVals[II]) && void 0 !== pI ? pI : null
+                 return null !== (Fw = this._cachedVals[ww]) && void 0 !== Fw ? Fw : null
```

#### 102. `bundles/bloxd.io/main.js` (Changed code · before: `L984` → after: `L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L984) · [Before (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L984)

```diff
-                   for (let pI, rI, mI = 0, EI = 0; rI = II.charAt(EI++); ~rI && (pI = mI % 4 ? 64 * pI + rI : rI, mI++ % 4) ? JI += String.fromCharCode(255 & pI >> (-2 * mI & 6)) : 0) rI = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(rI);
+                   for (let Fw, Dw, uw = 0, jw = 0; Dw = ww.charAt(jw++); ~Dw && (Fw = uw % 4 ? 64 * Fw + Dw : Dw, uw++ % 4) ? Pw += String.fromCharCode(255 & Fw >> (-2 * uw & 6)) : 0) Dw = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Dw);
```

#### 103. `bundles/bloxd.io/main.js` (Changed code · before: `L991` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L991) · [Before (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L991)

```diff
-               return EI ? rI = EI : (rI = CI.FZAkcO(rI), II[mI] = rI), rI
+               return jw ? Dw = jw : (Dw = qw.FZAkcO(Dw), ww[uw] = Dw), Dw
```

#### 104. `bundles/bloxd.io/main.js` (Changed code · before: `L1026` → after: `L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1026) · [Before (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1026)

```diff
-                 mI && (MI = (0, gI.e)(MI), xI && (xI = (0, gI.e)(xI)));
+                 uw && (Lw = (0, pw.f)(Lw), tw && (tw = (0, pw.f)(tw)));
```

#### 105. `bundles/bloxd.io/main.js` (Changed code · before: `L1038` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1038) · [Before (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1038)

```diff
-         }, , , , , , , , (II, JI, iI) => {
+         }, , , (ww, Pw, Uw) => {
```

#### 106. `bundles/bloxd.io/main.js` (Changed code · before: `L1170` → after: `L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1170) · [Before (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1170)

```diff
-                 return II instanceof this ? II : mI.resolve(new this(rI), II)
+                 return ww instanceof this ? ww : uw.resolve(new this(Dw), ww)
```

#### 107. `bundles/bloxd.io/main.js` (Changed code · before: `L1219` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1219) · [Before (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1219)

```diff
-                 return this.state !== wI ? xI(iI, this.state === gI ? II : JI, this.outcome) : this.queue.push(new uI(iI, II, JI)), iI
+                 return this.state !== ow ? tw(Uw, this.state === pw ? ww : Pw, this.outcome) : this.queue.push(new Kw(Uw, ww, Pw)), Uw
```

#### 108. `bundles/bloxd.io/main.js` (Changed code · before: `L1592` → after: `L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1592) · [Before (L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1592)

```diff
-                       return II ? JI : VI(JI)
+                       return ww ? Pw : Bw(Pw)
```

#### 109. `bundles/bloxd.io/main.js` (Changed code · before: `L1868` → after: `L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1868) · [Before (L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1868)

```diff
-                   II instanceof ArrayBuffer ? (pI = II, rI += iJ) : (pI = II.buffer, "[object Int8Array]" === iI ? rI += rJ : "[object Uint8Array]" === iI ? rI += mJ : "[object Uint8ClampedArray]" === iI ? rI += EJ : "[object Int16Array]" === iI ? rI += gJ : "[object Uint16Array] … [truncated]
+                   ww instanceof ArrayBuffer ? (Fw = ww, Dw += FP) : (Fw = ww.buffer, "[object Int8Array]" === Uw ? Dw += uP : "[object Uint8Array]" === Uw ? Dw += jP : "[object Uint8ClampedArray]" === Uw ? Dw += pP : "[object Int16Array]" === Uw ? Dw += oP : "[object Uint16Array] … [truncated]
```

#### 110. `bundles/bloxd.io/main.js` (Changed code · before: `L1892` → after: `L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1892) · [Before (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1892)

```diff
-                   case iJ:
+                   case FP:
```

#### 111. `bundles/bloxd.io/main.js` (Changed code · before: `L1894` → after: `L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1894) · [Before (L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1894)

```diff
-                   case pJ:
+                   case DP:
```

#### 112. `bundles/bloxd.io/main.js` (Changed code · before: `L1898` → after: `L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1898) · [Before (L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1898)

```diff
-                   case rJ:
+                   case uP:
```

#### 113. `bundles/bloxd.io/main.js` (Changed code · before: `L1900` → after: `L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1900) · [Before (L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1900)

```diff
-                   case mJ:
+                   case jP:
```

#### 114. `bundles/bloxd.io/main.js` (Changed code · before: `L1902` → after: `L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1902) · [Before (L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1902)

```diff
-                   case EJ:
+                   case pP:
```

#### 115. `bundles/bloxd.io/main.js` (Changed code · before: `L1904` → after: `L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1904) · [Before (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1904)

```diff
-                   case gJ:
+                   case oP:
```

#### 116. `bundles/bloxd.io/main.js` (Changed code · before: `L1906` → after: `L1906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1906) · [Before (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1906)

```diff
-                   case MJ:
+                   case KP:
```

#### 117. `bundles/bloxd.io/main.js` (Changed code · before: `L1908` → after: `L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1908) · [Before (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1908)

```diff
-                   case wJ:
+                   case LP:
```

#### 118. `bundles/bloxd.io/main.js` (Changed code · before: `L1910` → after: `L1910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1910) · [Before (L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1910)

```diff
-                   case uJ:
+                   case tP:
```

#### 119. `bundles/bloxd.io/main.js` (Changed code · before: `L1912` → after: `L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1912) · [Before (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1912)

```diff
-                   case xJ:
+                   case eP:
```

#### 120. `bundles/bloxd.io/main.js` (Changed code · before: `L1914` → after: `L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1914) · [Before (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1914)

```diff
-                   case kJ:
+                   case QP:
```

#### 121. `bundles/bloxd.io/main.js` (Changed code · before: `L1952` → after: `L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1952) · [Before (L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1952)

```diff
-                 return iI.iH = qJ, rI
+                 return Uw.DW = sP, Dw
```

#### 122. `bundles/bloxd.io/main.js` (Changed code · before: `L1974` → after: `L1974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1974) · [Before (L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1974)

```diff
-                         pI && (pI = rI.iH.deserialize(pI)), JI(pI)
+                         Fw && (Fw = Dw.DW.deserialize(Fw)), Pw(Fw)
```

#### 123. `bundles/bloxd.io/main.js` (Changed code · before: `L1994` → after: `L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1994) · [Before (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1994)

```diff
-                             if (MI && (MI = rI.iH.deserialize(MI)), void 0 !== (MI = II(MI, wI.key, gI + 1))) return void JI(MI)
+                             if (Lw && (Lw = Dw.DW.deserialize(Lw)), void 0 !== (Lw = ww(Lw, ow.key, pw + 1))) return void Pw(Lw)
```

#### 124. `bundles/bloxd.io/main.js` (Changed code · before: `L2014` → after: `L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L2014) · [Before (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L2014)

```diff
-                     wI.iH.serialize(JI, (function(JI, MI) {
+                     ow.DW.serialize(Pw, (function(Pw, Lw) {
```

#### 125. `bundles/bloxd.io/main.js` (Changed code · before: `L2225` → after: `L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L2225) · [Before (L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L2225)

```diff
-                 return iI.keyPrefix = fJ(II, JI._defaultConfig), tJ() ? (JI._dbInfo = iI, iI.iH = qJ, MI.resolve()) : MI.reject()
+                 return Uw.keyPrefix = GP(ww, Pw._defaultConfig), CP() ? (Pw._dbInfo = Uw, Uw.DW = sP, Lw.resolve()) : Lw.reject()
```

#### 126. `bundles/bloxd.io/main.js` (Changed code · before: `L2245` → after: `L2245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L2245) · [Before (L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L2245)

```diff
-                   return pI && (pI = JI.iH.deserialize(pI)), pI
+                   return Fw && (Fw = Pw.DW.deserialize(Fw)), Fw
```

#### 127. `bundles/bloxd.io/main.js` (Changed code · before: `L2257` → after: `L2257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L2257) · [Before (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L2257)

```diff
-                         if (MI && (MI = JI.iH.deserialize(MI)), void 0 !== (MI = II(MI, wI.substring(rI), EI++))) return MI
+                         if (Lw && (Lw = Pw.DW.deserialize(Lw)), void 0 !== (Lw = ww(Lw, ow.substring(Dw), jw++))) return Lw
```

#### 128. `bundles/bloxd.io/main.js` (Changed code · before: `L2315` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L2315) · [Before (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L2315)

```diff
-                     EI.iH.serialize(JI, (function(JI, pI) {
+                     jw.DW.serialize(Pw, (function(Pw, Fw) {
```

#### 129. `bundles/bloxd.io/main.js` (Changed code · before: `L2535` → after: `L2535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L2535) · [Before (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L2535)

```diff
-         }, , (II, JI, iI) => {
+         }, , , , , , , , (ww, Pw, Uw) => {
```

#### 130. `bundles/bloxd.io/main.js` (Changed code · before: `L2604` → after: `L2604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L2604) · [Before (L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L2604)

```diff
-         }, , , , , , , , , (II, JI, iI) => {
+         }, , , , , , , , (ww, Pw, Uw) => {
```

#### 131. `bundles/bloxd.io/main.js` (Changed code · before: `L2607` → after: `L2607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L2607) · [Before (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L2607)

```diff
-             e: () => wI
+             f: () => ow
```

#### 132. `bundles/bloxd.io/main.js` (Changed code · before: `L2679` → after: `L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L2679) · [Before (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L2679)

```diff
-             return iI ? rI : II
+             return Uw ? Dw : ww
```

#### 133. `bundles/bloxd.io/main.js` (Changed code · before: `L2681` → after: `L2681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L2681) · [Before (L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L2681)

```diff
-         }, , , , (II, JI, iI) => {
+         }, , , , , , , , (ww, Pw, Uw) => {
```

#### 134. `bundles/bloxd.io/main.js` (Changed code · before: `L2685-L2686` → after: `L2685-L2686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2685-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L2685-L2686) · [Before (L2685-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L2685-L2686)

```diff
-             i: () => mI,
-             l: () => pI
+             g: () => uw,
+             h: () => Fw
```

#### 135. `bundles/bloxd.io/main.js` (Changed code · before: `L2880` → after: `L2880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L2880) · [Before (L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L2880)

```diff
-         }, , , , , , , , (II, JI, iI) => {
+         }, , , , , , , , , (ww, Pw, Uw) => {
```

#### 136. `bundles/bloxd.io/main.js` (Changed code · before: `L2882` → after: `L2882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L2882) · [Before (L2882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L2882)

```diff
-             c: () => rI
+             b: () => Dw
```

#### 137. `bundles/bloxd.io/main.js` (Changed code · before: `L2884` → after: `L2884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L2884) · [Before (L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L2884)

```diff
-           var pI = iI(32);
+           var Fw = Uw(36);
```

#### 138. `bundles/bloxd.io/main.js` (Changed code · before: `L2888` → after: `L2888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L2888) · [Before (L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L2888)

```diff
-             return null !== (II = pI.g.getItem("soundVol")) && void 0 !== II ? II : .5
+             return null !== (ww = Fw.h.getItem("soundVol")) && void 0 !== ww ? ww : .5
```

#### 139. `bundles/bloxd.io/main.js` (Changed code · before: `L2890-L2893` → after: `L2890-L2893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2890-L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L2890-L2893) · [Before (L2890-L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L2890-L2893)

```diff
-         }, , , (II, JI, iI) => {
-           II.exports = iI(72)
-         }, , , , , , (II, JI, iI) => {
-           var pI = iI(80),
+         }, , , , (ww, Pw, Uw) => {
+           ww.exports = Uw(81)
+         }, , , , , (ww, Pw, Uw) => {
+           var Fw = Uw(89),
```

#### 140. `bundles/bloxd.io/main.js` (Changed code · before: `L3004-L3005` → after: `L3004-L3005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3004-L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3004-L3005) · [Before (L3004-L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3004-L3005)

```diff
-                   case rI:
-                   case mI:
+                   case Dw:
+                   case uw:
```

#### 141. `bundles/bloxd.io/main.js` (Changed code · before: `L3026` → after: `L3026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3026) · [Before (L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3026)

```diff
-                   return null === II || "object" !== typeof II ? null : "function" === typeof(II = kI && II[kI] || II["@@iterator"]) ? II : null
+                   return null === ww || "object" !== typeof ww ? null : "function" === typeof(ww = ew && ww[ew] || ww["@@iterator"]) ? ww : null
```

#### 142. `bundles/bloxd.io/main.js` (Changed code · before: `L3220-L3224` → after: `L3220-L3224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3220-L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3220-L3224) · [Before (L3220-L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3220-L3224)

```diff
-           }(), II.exports = iI(96)
-         }, , , , , , , , (II, JI, iI) => {
-           var pI = iI(66),
-             rI = iI(80),
-             mI = iI(100);
+           }(), ww.exports = Uw(104)
+         }, , , , , , , (ww, Pw, Uw) => {
+           var Fw = Uw(76),
+             Dw = Uw(89),
+             uw = Uw(113);
```

#### 143. `bundles/bloxd.io/main.js` (Changed code · before: `L3311` → after: `L3311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3311) · [Before (L3311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3311)

```diff
-             }(JI) && (null === iI ? II.removeAttribute(JI) : II.setAttribute(JI, "" + iI)) : rI.mustUseProperty ? II[rI.propertyName] = null === iI ? 3 !== rI.type && "" : iI : (JI = rI.attributeName, pI = rI.attributeNamespace, null === iI ? II.removeAttribute(JI) : (iI = 3 ===  … [truncated]
+             }(Pw) && (null === Uw ? ww.removeAttribute(Pw) : ww.setAttribute(Pw, "" + Uw)) : Dw.mustUseProperty ? ww[Dw.propertyName] = null === Uw ? 3 !== Dw.type && "" : Uw : (Pw = Dw.attributeName, Fw = Dw.attributeNamespace, null === Uw ? ww.removeAttribute(Pw) : (Uw = 3 ===  … [truncated]
```

#### 144. `bundles/bloxd.io/main.js` (Changed code · before: `L3352` → after: `L3352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3352) · [Before (L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3352)

```diff
-             return null === II || "object" !== typeof II ? null : "function" === typeof(II = dI && II[dI] || II["@@iterator"]) ? II : null
+             return null === ww || "object" !== typeof ww ? null : "function" === typeof(ww = Rw && ww[Rw] || ww["@@iterator"]) ? ww : null
```

#### 145. `bundles/bloxd.io/main.js` (Changed code · before: `L3450` → after: `L3450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3450) · [Before (L3450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3450)

```diff
-               case cI:
+               case dw:
```

#### 146. `bundles/bloxd.io/main.js` (Changed code · before: `L3452` → after: `L3452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3452) · [Before (L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3452)

```diff
-               case yI:
+               case lw:
```

#### 147. `bundles/bloxd.io/main.js` (Changed code · before: `L3454` → after: `L3454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3454) · [Before (L3454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3454)

```diff
-               case CI:
+               case qw:
```

#### 148. `bundles/bloxd.io/main.js` (Changed code · before: `L3456` → after: `L3456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3456) · [Before (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3456)

```diff
-               case nI:
+               case Hw:
```

#### 149. `bundles/bloxd.io/main.js` (Changed code · before: `L3458` → after: `L3458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3458) · [Before (L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3458)

```diff
-               case VI:
+               case Bw:
```

#### 150. `bundles/bloxd.io/main.js` (Changed code · before: `L3460` → after: `L3460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3460) · [Before (L3460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3460)

```diff
-               case bI:
+               case zw:
```

#### 151. `bundles/bloxd.io/main.js` (Changed code · before: `L3464` → after: `L3464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3464) · [Before (L3464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3464)

```diff
-               case NI:
+               case mw:
```

#### 152. `bundles/bloxd.io/main.js` (Changed code · before: `L3466` → after: `L3466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3466) · [Before (L3466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3466)

```diff
-               case FI:
+               case Mw:
```

#### 153. `bundles/bloxd.io/main.js` (Changed code · before: `L3468` → after: `L3468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3468) · [Before (L3468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3468)

```diff
-               case AI:
+               case fw:
```

#### 154. `bundles/bloxd.io/main.js` (Changed code · before: `L3471` → after: `L3471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3471) · [Before (L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3471)

```diff
-               case WI:
+               case Yw:
```

#### 155. `bundles/bloxd.io/main.js` (Changed code · before: `L3473` → after: `L3473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3473) · [Before (L3473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3473)

```diff
-               case jI:
+               case iw:
```

#### 156. `bundles/bloxd.io/main.js` (Changed code · before: `L3475` → after: `L3475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3475) · [Before (L3475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3475)

```diff
-               case GI:
+               case Sw:
```

#### 157. `bundles/bloxd.io/main.js` (Changed code · before: `L3559` → after: `L3559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3559) · [Before (L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3559)

```diff
-               checked: null != iI ? iI : II._wrapperState.initialChecked
+               checked: null != Uw ? Uw : ww._wrapperState.initialChecked
```

#### 158. `bundles/bloxd.io/main.js` (Changed code · before: `L3859` → after: `L3859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3859) · [Before (L3859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3859)

```diff
-             II: switch (JI) {
+             ww: switch (Pw) {
```

#### 159. `bundles/bloxd.io/main.js` (Changed code · before: `L3925` → after: `L3925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3925) · [Before (L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3925)

```diff
-             return 3 === JI.tag ? iI : null
+             return 3 === Pw.tag ? Uw : null
```

#### 160. `bundles/bloxd.io/main.js` (Changed code · before: `L3997` → after: `L3997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3997) · [Before (L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3997)

```diff
-                 return iI.stateNode.current === iI ? II : JI
+                 return Uw.stateNode.current === Uw ? ww : Pw
```

#### 161. `bundles/bloxd.io/main.js` (Changed code · before: `L4209` → after: `L4209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L4209) · [Before (L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L4209)

```diff
-             return 0 !== (II = -1073741825 & II.pendingLanes) ? II : 1073741824 & II ? 1073741824 : 0
+             return 0 !== (ww = -1073741825 & ww.pendingLanes) ? ww : 1073741824 & ww ? 1073741824 : 0
```

#### 162. `bundles/bloxd.io/main.js` (Changed code · before: `L4333` → after: `L4333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L4333) · [Before (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L4333)

```diff
-             return xp = rI.slice(II, 1 < JI ? 1 - JI : void 0)
+             return LF = Dw.slice(ww, 1 < Pw ? 1 - Pw : void 0)
```

#### 163. `bundles/bloxd.io/main.js` (Changed code · before: `L4338` → after: `L4338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L4338) · [Before (L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L4338)

```diff
-             return "charCode" in II ? 0 === (II = II.charCode) && 13 === JI && (II = 13) : II = JI, 10 === II && (II = 13), 32 <= II || 13 === II ? II : 0
+             return "charCode" in ww ? 0 === (ww = ww.charCode) && 13 === Pw && (ww = 13) : ww = Pw, 10 === ww && (ww = 13), 32 <= ww || 13 === ww ? ww : 0
```

#### 164. `bundles/bloxd.io/main.js` (Changed code · before: `L4352` → after: `L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L4352) · [Before (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L4352)

```diff
-               return this.isDefaultPrevented = (null != rI.defaultPrevented ? rI.defaultPrevented : !1 === rI.returnValue) ? Pp : Dp, this.isPropagationStopped = Dp, this
+               return this.isDefaultPrevented = (null != Dw.defaultPrevented ? Dw.defaultPrevented : !1 === Dw.returnValue) ? eF : QF, this.isPropagationStopped = QF, this
```

#### 165. `bundles/bloxd.io/main.js` (Changed code · before: `L4712` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L4712) · [Before (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L4712)

```diff
-               II: {
+               ww: {
```

#### 166. `bundles/bloxd.io/main.js` (Changed code · before: `L4754` → after: `L4754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L4754) · [Before (L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L4754)

```diff
-             var pI = iI.window === iI ? iI.document : 9 === iI.nodeType ? iI : iI.ownerDocument;
+             var Fw = Uw.window === Uw ? Uw.document : 9 === Uw.nodeType ? Uw : Uw.ownerDocument;
```

#### 167. `bundles/bloxd.io/main.js` (Changed code · before: `L4792` → after: `L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L4792) · [Before (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L4792)

```diff
-               II: {
+               ww: {
```

#### 168. `bundles/bloxd.io/main.js` (Changed code · before: `L4858` → after: `L4858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L4858) · [Before (L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L4858)

```diff
-             if (0 === (1 & JI) && 0 === (2 & JI) && null !== pI) II: for (;;) {
+             if (0 === (1 & Pw) && 0 === (2 & Pw) && null !== Fw) ww: for (;;) {
```

#### 169. `bundles/bloxd.io/main.js` (Changed code · before: `L4892` → after: `L4892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L4892) · [Before (L4892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L4892)

```diff
-               II: {
+               ww: {
```

#### 170. `bundles/bloxd.io/main.js` (Changed code · before: `L4942-L4944` → after: `L4942-L4944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4942-L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L4942-L4944) · [Before (L4942-L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L4942-L4944)

```diff
-                     case ji:
-                     case oi:
-                     case fi:
+                     case SU:
+                     case iU:
+                     case kU:
```

#### 171. `bundles/bloxd.io/main.js` (Changed code · before: `L4947` → after: `L4947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L4947) · [Before (L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L4947)

```diff
-                     case si:
+                     case xU:
```

#### 172. `bundles/bloxd.io/main.js` (Changed code · before: `L4987-L4988` → after: `L4987-L4988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4987-L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L4987-L4988) · [Before (L4987-L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L4987-L4988)

```diff
-                 if (wI = "mouseout" === II || "pointerout" === II, (!(gI = "mouseover" === II || "pointerover" === II) || 0 !== (16 & JI) || !(MI = iI.relatedTarget || iI.fromElement) || !Pm(MI) && !MI[km]) && (wI || gI) && (gI = rI.window === rI ? rI : (gI = rI.ownerDocument) ?  … [truncated]
-                   if (uI = np, DI = "onMouseLeave", kI = "onMouseEnter", PI = "mouse", "pointerout" !== II && "pointerover" !== II || (uI = Sp, DI = "onPointerLeave", kI = "onPointerEnter", PI = "pointer"), xI = null == wI ? gI : Lm(wI), eI = null == MI ? gI : Lm(MI), (gI = new u … [truncated]
+                 if (ow = "mouseout" === ww || "pointerout" === ww, (!(pw = "mouseover" === ww || "pointerover" === ww) || 0 !== (16 & Pw) || !(Lw = Uw.relatedTarget || Uw.fromElement) || !eu(Lw) && !Lw[Ku]) && (ow || pw) && (pw = Dw.window === Dw ? Dw : (pw = Dw.ownerDocument) ?  … [truncated]
+                   if (Kw = lF, Ew = "onMouseLeave", ew = "onMouseEnter", hw = "mouse", "pointerout" !== ww && "pointerover" !== ww || (Kw = GF, Ew = "onPointerLeave", ew = "onPointerEnter", hw = "pointer"), tw = null == ow ? pw : hu(ow), Qw = null == Lw ? pw : hu(Lw), (pw = new K … [truncated]
```

#### 173. `bundles/bloxd.io/main.js` (Changed code · before: `L5034` → after: `L5034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5034) · [Before (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5034)

```diff
-                 if (Rp) II: {
+                 if (cF) ww: {
```

#### 174. `bundles/bloxd.io/main.js` (Changed code · before: `L5052` → after: `L5052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5052) · [Before (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5052)

```diff
-                 }), HI ? qI.data = HI : null !== (HI = Ir(iI)) && (qI.data = HI))), (HI = Up ? function(II, JI) {
+                 }), Ww ? nw.data = Ww : null !== (Ww = NF(Uw)) && (nw.data = Ww))), (Ww = JF ? function(ww, Pw) {
```

#### 175. `bundles/bloxd.io/main.js` (Changed code · before: `L5290` → after: `L5290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5290) · [Before (L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5290)

```diff
-             Bm = void 0 !== dm ? dm : function() {},
+             Iu = void 0 !== Cu ? Cu : function() {},
```

#### 176. `bundles/bloxd.io/main.js` (Changed code · before: `L5295` → after: `L5295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5295) · [Before (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5295)

```diff
-             rE = 1e4 > pE ? am : function() {
+             Pj = 1e4 > wj ? yu : function() {
```

#### 177. `bundles/bloxd.io/main.js` (Changed code · before: `L5301` → after: `L5301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5301) · [Before (L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5301)

```diff
-               case Ym:
+               case Ou:
```

#### 178. `bundles/bloxd.io/main.js` (Changed code · before: `L5303` → after: `L5303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5303) · [Before (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5303)

```diff
-               case Rm:
+               case cu:
```

#### 179. `bundles/bloxd.io/main.js` (Changed code · before: `L5305` → after: `L5305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5305) · [Before (L5305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5305)

```diff
-               case Qm:
+               case Tu:
```

#### 180. `bundles/bloxd.io/main.js` (Changed code · before: `L5307` → after: `L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5307) · [Before (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5307)

```diff
-               case Um:
+               case Ju:
```

#### 181. `bundles/bloxd.io/main.js` (Changed code · before: `L5309` → after: `L5309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5309) · [Before (L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5309)

```diff
-               case lm:
+               case Vu:
```

#### 182. `bundles/bloxd.io/main.js` (Changed code · before: `L5462` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5462) · [Before (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5462)

```diff
-               null === iI ? JI.next = JI : (JI.next = iI.next, iI.next = JI), II.pending = JI
+               null === Uw ? Pw.next = Pw : (Pw.next = Uw.next, Uw.next = Pw), ww.pending = Pw
```

#### 183. `bundles/bloxd.io/main.js` (Changed code · before: `L5482` → after: `L5482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5482) · [Before (L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5482)

```diff
-                   null === mI ? rI = mI = EI : mI = mI.next = EI, iI = iI.next
+                   null === uw ? Dw = uw = jw : uw = uw.next = jw, Uw = Uw.next
```

#### 184. `bundles/bloxd.io/main.js` (Changed code · before: `L5484` → after: `L5484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5484) · [Before (L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5484)

```diff
-                 null === mI ? rI = mI = JI : mI = mI.next = JI
+                 null === uw ? Dw = uw = Pw : uw = uw.next = Pw
```

#### 185. `bundles/bloxd.io/main.js` (Changed code · before: `L5494` → after: `L5494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5494) · [Before (L5494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5494)

```diff
-             null === (II = iI.lastBaseUpdate) ? iI.firstBaseUpdate = JI : II.next = JI, iI.lastBaseUpdate = JI
+             null === (ww = Uw.lastBaseUpdate) ? Uw.firstBaseUpdate = Pw : ww.next = Pw, Uw.lastBaseUpdate = Pw
```

#### 186. `bundles/bloxd.io/main.js` (Changed code · before: `L5507` → after: `L5507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5507) · [Before (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5507)

```diff
-               MI.next = null, null === gI ? EI = uI : gI.next = uI, gI = MI;
+               Lw.next = null, null === pw ? jw = Kw : pw.next = Kw, pw = Lw;
```

#### 187. `bundles/bloxd.io/main.js` (Changed code · before: `L5511` → after: `L5511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5511) · [Before (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5511)

```diff
-                 kI !== gI && (null === kI ? xI.firstBaseUpdate = uI : kI.next = uI, xI.lastBaseUpdate = MI)
+                 ew !== pw && (null === ew ? tw.firstBaseUpdate = Kw : ew.next = Kw, tw.lastBaseUpdate = Lw)
```

#### 188. `bundles/bloxd.io/main.js` (Changed code · before: `L5527` → after: `L5527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5527) · [Before (L5527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5527)

```diff
-                   II: {
+                   ww: {
```

#### 189. `bundles/bloxd.io/main.js` (Changed code · before: `L5580` → after: `L5580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5580) · [Before (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5580)

```diff
-             iI = null === (iI = iI(pI, JI = II.memoizedState)) || void 0 === iI ? JI : rI({}, JI, iI), II.memoizedState = iI, 0 === II.lanes && (II.updateQueue.baseState = iI)
+             Uw = null === (Uw = Uw(Fw, Pw = ww.memoizedState)) || void 0 === Uw ? Pw : Dw({}, Pw, Uw), ww.memoizedState = Uw, 0 === ww.lanes && (ww.updateQueue.baseState = Uw)
```

#### 190. `bundles/bloxd.io/main.js` (Changed code · before: `L5617` → after: `L5617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5617) · [Before (L5617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5617)

```diff
-             return "object" === typeof mI && null !== mI ? mI = ZE(mI) : (rI = Am(JI) ? Fm : nm.current, mI = (pI = null !== (pI = JI.contextTypes) && void 0 !== pI) ? Nm(II, rI) : cm), JI = new JI(iI, mI), II.memoizedState = null !== JI.state && void 0 !== JI.state ? JI.state :  … [truncated]
+             return "object" === typeof uw && null !== uw ? uw = Wj(uw) : (Dw = Mu(Pw) ? Hu : lu.current, uw = (Fw = null !== (Fw = Pw.contextTypes) && void 0 !== Fw) ? qu(ww, Dw) : Au), Pw = new Pw(Uw, uw), ww.memoizedState = null !== Pw.state && void 0 !== Pw.state ? Pw.state :  … [truncated]
```

#### 191. `bundles/bloxd.io/main.js` (Changed code · before: `L5628` → after: `L5628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5628) · [Before (L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5628)

```diff
-             "object" === typeof mI && null !== mI ? rI.context = ZE(mI) : (mI = Am(JI) ? Fm : nm.current, rI.context = Nm(II, mI)), NE(II, iI, rI, pI), rI.state = II.memoizedState, "function" === typeof(mI = JI.getDerivedStateFromProps) && (bE(II, JI, mI, iI), rI.state = II.memoi … [truncated]
+             "object" === typeof uw && null !== uw ? Dw.context = Wj(uw) : (uw = Mu(Pw) ? Hu : lu.current, Dw.context = qu(ww, uw)), Hj(ww, Uw, Dw, Fw), Dw.state = ww.memoizedState, "function" === typeof(uw = Pw.getDerivedStateFromProps) && (mj(ww, Pw, uw, Uw), Dw.state = ww.memoi … [truncated]
```

#### 192. `bundles/bloxd.io/main.js` (Changed code · before: `L5680` → after: `L5680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5680) · [Before (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5680)

```diff
-               return JI.index = pI, II ? null !== (pI = JI.alternate) ? (pI = pI.index) < iI ? (JI.flags = 2, iI) : pI : (JI.flags = 2, iI) : iI
+               return Pw.index = Fw, ww ? null !== (Fw = Pw.alternate) ? (Fw = Fw.index) < Uw ? (Pw.flags = 2, Uw) : Fw : (Pw.flags = 2, Uw) : Uw
```

#### 193. `bundles/bloxd.io/main.js` (Changed code · before: `L5707` → after: `L5707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5707) · [Before (L5707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5707)

```diff
-                   case KI:
+                   case Aw:
```

#### 194. `bundles/bloxd.io/main.js` (Changed code · before: `L5709` → after: `L5709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5709) · [Before (L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5709)

```diff
-                   case yI:
+                   case lw:
```

#### 195. `bundles/bloxd.io/main.js` (Changed code · before: `L5723` → after: `L5723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5723) · [Before (L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5723)

```diff
-                   case KI:
+                   case Aw:
```

#### 196. `bundles/bloxd.io/main.js` (Changed code · before: `L5725` → after: `L5725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5725) · [Before (L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5725)

```diff
-                   case yI:
+                   case lw:
```

#### 197. `bundles/bloxd.io/main.js` (Changed code · before: `L5738-L5741` → after: `L5738-L5741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5738-L5741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5738-L5741) · [Before (L5738-L5741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5738-L5741)

```diff
-                   case KI:
-                     return II = II.get(null === pI.key ? iI : pI.key) || null, pI.type === cI ? xI(JI, II, pI.props.children, rI, pI.key) : MI(JI, II, pI, rI);
-                   case yI:
-                     return uI(JI, II = II.get(null === pI.key ? iI : pI.key) || null, pI, rI)
+                   case Aw:
+                     return ww = ww.get(null === Fw.key ? Uw : Fw.key) || null, Fw.type === dw ? tw(Pw, ww, Fw.props.children, Dw, Fw.key) : Lw(Pw, ww, Fw, Dw);
+                   case lw:
+                     return Kw(Pw, ww = ww.get(null === Fw.key ? Uw : Fw.key) || null, Fw, Dw)
```

#### 198. `bundles/bloxd.io/main.js` (Changed code · before: `L5757` → after: `L5757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5757) · [Before (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5757)

```diff
-                 II && xI && null === XI.alternate && JI(rI, xI), EI = mI(XI, EI, DI), null === uI ? MI = XI : uI.sibling = XI, uI = XI, xI = LI
+                 ww && tw && null === gw.alternate && Pw(Dw, tw), jw = uw(gw, jw, Ew), null === Kw ? Lw = gw : Kw.sibling = gw, Kw = gw, tw = Zw
```

#### 199. `bundles/bloxd.io/main.js` (Changed code · before: `L5761` → after: `L5761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5761) · [Before (L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5761)

```diff
-                 for (; DI < gI.length; DI++) null !== (xI = kI(rI, gI[DI], wI)) && (EI = mI(xI, EI, DI), null === uI ? MI = xI : uI.sibling = xI, uI = xI);
+                 for (; Ew < pw.length; Ew++) null !== (tw = ew(Dw, pw[Ew], ow)) && (jw = uw(tw, jw, Ew), null === Kw ? Lw = tw : Kw.sibling = tw, Kw = tw);
```

#### 200. `bundles/bloxd.io/main.js` (Changed code · before: `L5764` → after: `L5764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5764) · [Before (L5764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5764)

```diff
-               for (xI = pI(rI, xI); DI < gI.length; DI++) null !== (LI = PI(xI, rI, DI, gI[DI], wI)) && (II && null !== LI.alternate && xI.delete(null === LI.key ? DI : LI.key), EI = mI(LI, EI, DI), null === uI ? MI = LI : uI.sibling = LI, uI = LI);
+               for (tw = Fw(Dw, tw); Ew < pw.length; Ew++) null !== (Zw = hw(tw, Dw, Ew, pw[Ew], ow)) && (ww && null !== Zw.alternate && tw.delete(null === Zw.key ? Ew : Zw.key), jw = uw(Zw, jw, Ew), null === Kw ? Lw = Zw : Kw.sibling = Zw, Kw = Zw);
```

#### 201. `bundles/bloxd.io/main.js` (Changed code · before: `L5781` → after: `L5781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5781) · [Before (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5781)

```diff
-                 II && DI && null === qI.alternate && JI(rI, DI), gI = mI(qI, gI, LI), null === xI ? uI = qI : xI.sibling = qI, xI = qI, DI = XI
+                 ww && Ew && null === nw.alternate && Pw(Dw, Ew), pw = uw(nw, pw, Zw), null === tw ? Kw = nw : tw.sibling = nw, tw = nw, Ew = gw
```

#### 202. `bundles/bloxd.io/main.js` (Changed code · before: `L5785` → after: `L5785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5785) · [Before (L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5785)

```diff
-                 for (; !HI.done; LI++, HI = wI.next()) null !== (HI = kI(rI, HI.value, MI)) && (gI = mI(HI, gI, LI), null === xI ? uI = HI : xI.sibling = HI, xI = HI);
+                 for (; !Ww.done; Zw++, Ww = ow.next()) null !== (Ww = ew(Dw, Ww.value, Lw)) && (pw = uw(Ww, pw, Zw), null === tw ? Kw = Ww : tw.sibling = Ww, tw = Ww);
```

#### 203. `bundles/bloxd.io/main.js` (Changed code · before: `L5788` → after: `L5788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5788) · [Before (L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5788)

```diff
-               for (DI = pI(rI, DI); !HI.done; LI++, HI = wI.next()) null !== (HI = PI(DI, rI, LI, HI.value, MI)) && (II && null !== HI.alternate && DI.delete(null === HI.key ? LI : HI.key), gI = mI(HI, gI, LI), null === xI ? uI = HI : xI.sibling = HI, xI = HI);
+               for (Ew = Fw(Dw, Ew); !Ww.done; Zw++, Ww = ow.next()) null !== (Ww = hw(Ew, Dw, Zw, Ww.value, Lw)) && (ww && null !== Ww.alternate && Ew.delete(null === Ww.key ? Zw : Ww.key), pw = uw(Ww, pw, Zw), null === tw ? Kw = Ww : tw.sibling = Ww, tw = Ww);
```

#### 204. `bundles/bloxd.io/main.js` (Changed code · before: `L5798-L5799` → after: `L5798-L5799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5798-L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5798-L5799) · [Before (L5798-L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5798-L5799)

```diff
-                 case KI:
-                   II: {
+                 case Aw:
+                   ww: {
```

#### 205. `bundles/bloxd.io/main.js` (Changed code · before: `L5819-L5820` → after: `L5819-L5820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5819-L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5819-L5820) · [Before (L5819-L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5819-L5820)

```diff
-                 case yI:
-                   II: {
+                 case lw:
+                   ww: {
```

#### 206. `bundles/bloxd.io/main.js` (Changed code · before: `L5958` → after: `L5958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L5958) · [Before (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L5958)

```diff
-               II: {
+               ww: {
```

#### 207. `bundles/bloxd.io/main.js` (Changed code · before: `L6008` → after: `L6008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6008) · [Before (L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6008)

```diff
-             if (Dg = mI, Lg = JI, JI.memoizedState = null, JI.updateQueue = null, JI.lanes = 0, eg.current = null === II || null === II.memoizedState ? vg : zg, II = iI(pI, rI), hg) {
+             if (Qp = uw, hp = Pw, Pw.memoizedState = null, Pw.updateQueue = null, Pw.lanes = 0, tp.current = null === ww || null === ww.memoizedState ? rp : Ip, ww = Uw(Fw, Dw), Wp) {
```

#### 208. `bundles/bloxd.io/main.js` (Changed code · before: `L6027` → after: `L6027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6027) · [Before (L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6027)

```diff
-             return null === Hg ? Lg.memoizedState = Hg = II : Hg = Hg.next = II, Hg
+             return null === Zp ? hp.memoizedState = Zp = ww : Zp = Zp.next = ww, Zp
```

#### 209. `bundles/bloxd.io/main.js` (Changed code · before: `L6045` → after: `L6045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6045) · [Before (L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6045)

```diff
-               }, null === Hg ? Lg.memoizedState = Hg = II : Hg = Hg.next = II
+               }, null === Zp ? hp.memoizedState = Zp = ww : Zp = Zp.next = ww
```

#### 210. `bundles/bloxd.io/main.js` (Changed code · before: `L6094` → after: `L6094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6094) · [Before (L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6094)

```diff
-               null === wI ? mI = pI : wI.next = gI, hr(pI, JI.memoizedState) || (Jw = !0), JI.memoizedState = pI, JI.baseState = mI, JI.baseQueue = wI, iI.lastRenderedState = pI
+               null === ow ? uw = Fw : ow.next = pw, WD(Fw, Pw.memoizedState) || (bp = !0), Pw.memoizedState = Fw, Pw.baseState = uw, Pw.baseQueue = ow, Uw.lastRenderedState = Fw
```

#### 211. `bundles/bloxd.io/main.js` (Changed code · before: `L6122` → after: `L6122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6122) · [Before (L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6122)

```diff
-             if (null !== rI ? II = rI === pI : (II = II.mutableReadLanes, (II = (Dg & II) === II) && (JI._workInProgressVersionPrimary = pI, xg.push(JI))), II) return iI(JI._source);
+             if (null !== Dw ? ww = Dw === Fw : (ww = ww.mutableReadLanes, (ww = (Qp & ww) === ww) && (Pw._workInProgressVersionPrimary = Fw, Lp.push(Pw))), ww) return Uw(Pw._source);
```

#### 212. `bundles/bloxd.io/main.js` (Changed code · before: `L6204` → after: `L6204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6204) · [Before (L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6204)

```diff
-             }, Lg.updateQueue = JI, JI.lastEffect = II.next = II) : null === (iI = JI.lastEffect) ? JI.lastEffect = II.next = II : (pI = iI.next, iI.next = II, II.next = pI, JI.lastEffect = II), II
+             }, hp.updateQueue = Pw, Pw.lastEffect = ww.next = ww) : null === (Uw = Pw.lastEffect) ? Pw.lastEffect = ww.next = ww : (Fw = Uw.next, Uw.next = ww, ww.next = Fw, Pw.lastEffect = ww), ww
```

#### 213. `bundles/bloxd.io/main.js` (Changed code · before: `L6299` → after: `L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6299) · [Before (L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6299)

```diff
-             if (null === EI ? mI.next = mI : (mI.next = EI.next, EI.next = mI), JI.pending = mI, EI = II.alternate, II === Lg || null !== EI && EI === Lg) hg = qg = !0;
+             if (null === jw ? uw.next = uw : (uw.next = jw.next, jw.next = uw), Pw.pending = uw, jw = ww.alternate, ww === hp || null !== jw && jw === hp) Wp = gp = !0;
```

#### 214. `bundles/bloxd.io/main.js` (Changed code · before: `L6501` → after: `L6501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6501) · [Before (L6501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6501)

```diff
-             return EI = II.child, 0 === (rI & mI) && (rI = EI.memoizedProps, (iI = null !== (iI = iI.compare) ? iI : Kr)(rI, pI) && II.ref === JI.ref) ? nw(II, JI, mI) : (JI.flags |= 1, (II = Lu(EI, pI)).ref = JI.ref, II.return = JI, JI.child = II)
+             return jw = ww.child, 0 === (Dw & uw) && (Dw = jw.memoizedProps, (Uw = null !== (Uw = Uw.compare) ? Uw : sD)(Dw, Fw) && ww.ref === Pw.ref) ? Ao(ww, Pw, uw) : (Pw.flags |= 1, (ww = EK(jw, Fw)).ref = Pw.ref, ww.return = Pw, Pw.child = ww)
```

#### 215. `bundles/bloxd.io/main.js` (Changed code · before: `L6521` → after: `L6521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6521) · [Before (L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6521)

```diff
-                 if (0 === (1073741824 & iI)) return II = null !== mI ? mI.baseLanes | iI : iI, JI.lanes = JI.childLanes = 1073741824, JI.memoizedState = {
+                 if (0 === (1073741824 & Uw)) return ww = null !== uw ? uw.baseLanes | Uw : Uw, Pw.lanes = Pw.childLanes = 1073741824, Pw.memoizedState = {
```

#### 216. `bundles/bloxd.io/main.js` (Changed code · before: `L6538` → after: `L6538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6538) · [Before (L6538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6538)

```diff
-             var mI = Am(iI) ? Fm : nm.current;
+             var uw = Mu(Uw) ? Hu : lu.current;
```

#### 217. `bundles/bloxd.io/main.js` (Changed code · before: `L6554` → after: `L6554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6554) · [Before (L6554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6554)

```diff
-               "object" === typeof MI && null !== MI ? MI = ZE(MI) : MI = Nm(JI, MI = Am(iI) ? Fm : nm.current);
+               "object" === typeof Lw && null !== Lw ? Lw = Wj(Lw) : Lw = qu(Pw, Lw = Mu(Uw) ? Hu : lu.current);
```

#### 218. `bundles/bloxd.io/main.js` (Changed code · before: `L6561` → after: `L6561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6561) · [Before (L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6561)

```diff
-               EI = JI.stateNode, cE(II, JI), gI = JI.memoizedProps, MI = JI.type === JI.elementType ? gI : kE(JI.type, gI), EI.props = MI, xI = JI.pendingProps, kI = EI.context, "object" === typeof(wI = iI.contextType) && null !== wI ? wI = ZE(wI) : wI = Nm(JI, wI = Am(iI) ? Fm : … [truncated]
+               jw = Pw.stateNode, aj(ww, Pw), pw = Pw.memoizedProps, Lw = Pw.type === Pw.elementType ? pw : Lj(Pw.type, pw), jw.props = Lw, tw = Pw.pendingProps, ew = jw.context, "object" === typeof(ow = Uw.contextType) && null !== ow ? ow = Wj(ow) : ow = qu(Pw, ow = Mu(Uw) ? Hu : … [truncated]
```

#### 219. `bundles/bloxd.io/main.js` (Changed code · before: `L6644` → after: `L6644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6644) · [Before (L6644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6644)

```diff
-               ox: null,
+               vt: null,
```

#### 220. `bundles/bloxd.io/main.js` (Changed code · before: `L6650` → after: `L6650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6650) · [Before (L6650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6650)

```diff
-             } : (EI.isBackwards = JI, EI.ox = null, EI.renderingStartTime = 0, EI.last = pI, EI.tail = iI, EI.tailMode = rI, EI.lastEffect = mI)
+             } : (jw.isBackwards = Pw, jw.vt = null, jw.renderingStartTime = 0, jw.last = Fw, jw.tail = Uw, jw.tailMode = Dw, jw.lastEffect = uw)
```

#### 221. `bundles/bloxd.io/main.js` (Changed code · before: `L6659` → after: `L6659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6659) · [Before (L6659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6659)

```diff
-               if (null !== II && 0 !== (64 & II.flags)) II: for (II = JI.child; null !== II;) {
+               if (null !== ww && 0 !== (64 & ww.flags)) ww: for (ww = Pw.child; null !== ww;) {
```

#### 222. `bundles/bloxd.io/main.js` (Changed code · before: `L6808` → after: `L6808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6808) · [Before (L6808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6808)

```diff
-                     switch (MI = 9 === mI.nodeType ? mI : mI.ownerDocument, II === eJ && (II = DJ(iI)), II === eJ ? "script" === iI ? ((II = MI.createElement("div")).innerHTML = "<script><\/script>", II = II.removeChild(II.firstChild)) : "string" === typeof pI.is ? II = MI.create … [truncated]
+                     switch (Lw = 9 === uw.nodeType ? uw : uw.ownerDocument, ww === hP && (ww = ZP(Uw)), ww === hP ? "script" === Uw ? ((ww = Lw.createElement("div")).innerHTML = "<script><\/script>", ww = ww.removeChild(ww.firstChild)) : "string" === typeof Fw.is ? ww = Lw.create … [truncated]
```

#### 223. `bundles/bloxd.io/main.js` (Changed code · before: `L6885` → after: `L6885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6885) · [Before (L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6885)

```diff
-                   iI = UE(QE.current), UE(YE.current), Mg(JI) ? (pI = JI.stateNode, iI = JI.memoizedProps, pI[um] = JI, pI.nodeValue !== iI && (JI.flags |= 4)) : ((pI = (9 === iI.nodeType ? iI : iI.ownerDocument).createTextNode(pI))[um] = JI, JI.stateNode = pI)
+                   Uw = Tj(cj.current), Tj(Rj.current), pp(Pw) ? (Fw = Pw.stateNode, Uw = Pw.memoizedProps, Fw[ou] = Pw, Fw.nodeValue !== Uw && (Pw.flags |= 4)) : ((Fw = (9 === Uw.nodeType ? Uw : Uw.ownerDocument).createTextNode(Fw))[ou] = Pw, Pw.stateNode = Fw)
```

#### 224. `bundles/bloxd.io/main.js` (Changed code · before: `L6896` → after: `L6896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6896) · [Before (L6896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6896)

```diff
-                 if (gI = 0 !== (64 & JI.flags), null === (MI = pI.ox))
+                 if (pw = 0 !== (64 & Pw.flags), null === (Lw = Fw.vt))
```

#### 225. `bundles/bloxd.io/main.js` (Changed code · before: `L6917` → after: `L6917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6917) · [Before (L6917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6917)

```diff
-                   pI.isBackwards ? (MI.sibling = JI.child, JI.child = MI) : (null !== (iI = pI.last) ? iI.sibling = MI : JI.child = MI, pI.last = MI)
+                   Fw.isBackwards ? (Lw.sibling = Pw.child, Pw.child = Lw) : (null !== (Uw = Fw.last) ? Uw.sibling = Lw : Pw.child = Lw, Fw.last = Lw)
```

#### 226. `bundles/bloxd.io/main.js` (Changed code · before: `L6919` → after: `L6919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L6919) · [Before (L6919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L6919)

```diff
-                 return null !== pI.tail ? (iI = pI.tail, pI.ox = iI, pI.tail = iI.sibling, pI.lastEffect = JI.lastEffect, pI.renderingStartTime = rE(), iI.sibling = null, JI = Ig.current, ym(Ig, gI ? 1 & JI | 2 : 1 & JI), iI) : null;
+                 return null !== Fw.tail ? (Uw = Fw.tail, Fw.vt = Uw, Fw.tail = Uw.sibling, Fw.lastEffect = Pw.lastEffect, Fw.renderingStartTime = Pj(), Uw.sibling = null, Pw = Xj.current, au(Xj, pw ? 1 & Pw | 2 : 1 & Pw), Uw) : null;
```

#### 227. `bundles/bloxd.io/main.js` (Changed code · before: `L7069` → after: `L7069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L7069) · [Before (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L7069)

```diff
-                 componentStack: null !== II ? II : ""
+                 componentStack: null !== ww ? ww : ""
```

#### 228. `bundles/bloxd.io/main.js` (Changed code · before: `L7100` → after: `L7100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L7100) · [Before (L7100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L7100)

```diff
-                   JI = (II = JI.stateNode).getSnapshotBeforeUpdate(JI.elementType === JI.type ? iI : kE(JI.type, iI), pI), II.__reactInternalSnapshotBeforeUpdate = JI
+                   Pw = (ww = Pw.stateNode).getSnapshotBeforeUpdate(Pw.elementType === Pw.type ? Uw : Lj(Pw.type, Uw), Fw), ww.__reactInternalSnapshotBeforeUpdate = Pw
```

#### 229. `bundles/bloxd.io/main.js` (Changed code · before: `L7239` → after: `L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L7239) · [Before (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L7239)

```diff
-             II: {
+             ww: {
```

#### 230. `bundles/bloxd.io/main.js` (Changed code · before: `L7258` → after: `L7258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L7258) · [Before (L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L7258)

```diff
-             16 & iI.flags && (hJ(JI, ""), iI.flags &= -17);II: JI: for (iI = II;;) {
+             16 & Uw.flags && (aP(Pw, ""), Uw.flags &= -17);ww: Pw: for (Uw = ww;;) {
```

#### 231. `bundles/bloxd.io/main.js` (Changed code · before: `L7299` → after: `L7299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L7299) · [Before (L7299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L7299)

```diff
-                 II: for (;;) {
+                 ww: for (;;) {
```

#### 232. `bundles/bloxd.io/main.js` (Changed code · before: `L7315` → after: `L7315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L7315) · [Before (L7315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L7315)

```diff
-                 II: for (var gI = II, wI = rI, MI = wI;;)
+                 ww: for (var pw = ww, ow = Dw, Lw = ow;;)
```

#### 233. `bundles/bloxd.io/main.js` (Changed code · before: `L7460` → after: `L7460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L7460) · [Before (L7460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L7460)

```diff
-             return 0 !== (48 & IM) ? rE() : -1 !== AM ? AM : AM = rE()
+             return 0 !== (48 & bo) ? Pj() : -1 !== mL ? mL : mL = Pj()
```

#### 234. `bundles/bloxd.io/main.js` (Changed code · before: `L7517` → after: `L7517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L7517) · [Before (L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L7517)

```diff
-             if (pI = Yi(II, II === JM ? pM : 0), JI = ai, 0 === pI) null !== iI && (iI !== zm && Sm(iI), II.callbackNode = null, II.callbackPriority = 0);
+             if (Fw = cU(ww, ww === wL ? UL : 0), Pw = RU, 0 === Fw) null !== Uw && (Uw !== ru && Gu(Uw), ww.callbackNode = null, ww.callbackPriority = 0);
```

#### 235. `bundles/bloxd.io/main.js` (Changed code · before: `L7557` → after: `L7557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L7557) · [Before (L7557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L7557)

```diff
-             var iI = Yi(II, II === JM ? pM : 0);
+             var Uw = cU(ww, ww === wL ? UL : 0);
```

#### 236. `bundles/bloxd.io/main.js` (Changed code · before: `L7708` → after: `L7708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L7708) · [Before (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L7708)

```diff
-                 II: {
+                 ww: {
```

#### 237. `bundles/bloxd.io/main.js` (Changed code · before: `L7790` → after: `L7790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L7790) · [Before (L7790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L7790)

```diff
-             return zw.current = lg, null === II ? lg : II
+             return Xo.current = Vp, null === ww ? Vp : ww
```

#### 238. `bundles/bloxd.io/main.js` (Changed code · before: `L7830` → after: `L7830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L7830) · [Before (L7830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L7830)

```diff
-                 null !== II && 0 === (2048 & II.flags) && (null === II.firstEffect && (II.firstEffect = JI.firstEffect), null !== JI.lastEffect && (null !== II.lastEffect && (II.lastEffect.nextEffect = JI.firstEffect), II.lastEffect = JI.lastEffect), 1 < JI.flags && (null !== II. … [truncated]
+                 null !== ww && 0 === (2048 & ww.flags) && (null === ww.firstEffect && (ww.firstEffect = Pw.firstEffect), null !== Pw.lastEffect && (null !== ww.lastEffect && (ww.lastEffect.nextEffect = Pw.firstEffect), ww.lastEffect = Pw.lastEffect), 1 < Pw.flags && (null !== ww. … [truncated]
```

#### 239. `bundles/bloxd.io/main.js` (Changed code · before: `L7864` → after: `L7864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L7864) · [Before (L7864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L7864)

```diff
-             if (null !== CM && 0 === (24 & pI) && CM.has(II) && CM.delete(II), II === JM && (iM = JM = null, pM = 0), 1 < iI.flags ? null !== iI.lastEffect ? (iI.lastEffect.nextEffect = iI, pI = iI.firstEffect) : pI = iI : pI = iI.firstEffect, null !== pI) {
+             if (null !== HL && 0 === (24 & Fw) && HL.has(ww) && HL.delete(ww), ww === wL && (PL = wL = null, UL = 0), 1 < Uw.flags ? null !== Uw.lastEffect ? (Uw.lastEffect.nextEffect = Uw, Fw = Uw.firstEffect) : Fw = Uw : Fw = Uw.firstEffect, null !== Fw) {
```

#### 240. `bundles/bloxd.io/main.js` (Changed code · before: `L7870` → after: `L7870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L7870) · [Before (L7870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L7870)

```diff
-                 else II: if (wI = (wI = gI.ownerDocument) && wI.defaultView || window, (uI = wI.getSelection && wI.getSelection()) && 0 !== uI.rangeCount) {
+                 else ww: if (ow = (ow = pw.ownerDocument) && ow.defaultView || window, (Kw = ow.getSelection && ow.getSelection()) && 0 !== Kw.rangeCount) {
```

#### 241. `bundles/bloxd.io/main.js` (Changed code · before: `L7885` → after: `L7885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L7885) · [Before (L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L7885)

```diff
-                   JI: for (;;) {
+                   Pw: for (;;) {
```

#### 242. `bundles/bloxd.io/main.js` (Changed code · before: `L7957` → after: `L7957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L7957) · [Before (L7957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L7957)

```diff
-                 null !== gI && Fr(qI) && (hI = gI.start, void 0 === (ZI = gI.end) && (ZI = hI), "selectionStart" in qI ? (qI.selectionStart = hI, qI.selectionEnd = Math.min(ZI, qI.value.length)) : (ZI = (hI = qI.ownerDocument || document) && hI.defaultView || window).getSelection … [truncated]
+                 null !== pw && HD(nw) && (sw = pw.start, void 0 === (aw = pw.end) && (aw = sw), "selectionStart" in nw ? (nw.selectionStart = sw, nw.selectionEnd = Math.min(aw, nw.value.length)) : (aw = (sw = nw.ownerDocument || document) && sw.defaultView || window).getSelection … [truncated]
```

#### 243. `bundles/bloxd.io/main.js` (Changed code · before: `L8122-L8123` → after: `L8122-L8123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8122-L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8122-L8123) · [Before (L8122-L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8122-L8123)

```diff
-             else II: switch (II) {
-               case cI:
+             else ww: switch (ww) {
+               case dw:
```

#### 244. `bundles/bloxd.io/main.js` (Changed code · before: `L8125` → after: `L8125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8125) · [Before (L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8125)

```diff
-               case fI:
+               case xw:
```

#### 245. `bundles/bloxd.io/main.js` (Changed code · before: `L8128` → after: `L8128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8128) · [Before (L8128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8128)

```diff
-               case nI:
+               case Hw:
```

#### 246. `bundles/bloxd.io/main.js` (Changed code · before: `L8131` → after: `L8131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8131) · [Before (L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8131)

```diff
-               case CI:
+               case qw:
```

#### 247. `bundles/bloxd.io/main.js` (Changed code · before: `L8133` → after: `L8133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8133) · [Before (L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8133)

```diff
-               case VI:
+               case Bw:
```

#### 248. `bundles/bloxd.io/main.js` (Changed code · before: `L8135` → after: `L8135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8135) · [Before (L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8135)

```diff
-               case bI:
+               case zw:
```

#### 249. `bundles/bloxd.io/main.js` (Changed code · before: `L8137` → after: `L8137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8137) · [Before (L8137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8137)

```diff
-               case sI:
+               case Gw:
```

#### 250. `bundles/bloxd.io/main.js` (Changed code · before: `L8139` → after: `L8139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8139) · [Before (L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8139)

```diff
-               case tI:
+               case vw:
```

#### 251. `bundles/bloxd.io/main.js` (Changed code · before: `L8143` → after: `L8143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8143) · [Before (L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8143)

```diff
-                   case FI:
+                   case Mw:
```

#### 252. `bundles/bloxd.io/main.js` (Changed code · before: `L8146` → after: `L8146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8146) · [Before (L8146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8146)

```diff
-                   case NI:
+                   case mw:
```

#### 253. `bundles/bloxd.io/main.js` (Changed code · before: `L8149` → after: `L8149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8149) · [Before (L8149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8149)

```diff
-                   case AI:
+                   case fw:
```

#### 254. `bundles/bloxd.io/main.js` (Changed code · before: `L8152` → after: `L8152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8152) · [Before (L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8152)

```diff
-                   case WI:
+                   case Yw:
```

#### 255. `bundles/bloxd.io/main.js` (Changed code · before: `L8155` → after: `L8155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8155) · [Before (L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8155)

```diff
-                   case GI:
+                   case Sw:
```

#### 256. `bundles/bloxd.io/main.js` (Changed code · before: `L8158` → after: `L8158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8158) · [Before (L8158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8158)

```diff
-                   case jI:
+                   case iw:
```

#### 257. `bundles/bloxd.io/main.js` (Changed code · before: `L8162` → after: `L8162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8162) · [Before (L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8162)

```diff
-                 throw Error(EI(130, null == II ? II : typeof II, ""))
+                 throw Error(jw(130, null == ww ? ww : typeof ww, ""))
```

#### 258. `bundles/bloxd.io/main.js` (Changed code · before: `L8195-L8196` → after: `L8195-L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8195-L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8195-L8196) · [Before (L8195-L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8195-L8196)

```diff
-             II: if (iI) {
-               JI: {
+             ww: if (Uw) {
+               Pw: {
```

#### 259. `bundles/bloxd.io/main.js` (Changed code · before: `L8223` → after: `L8223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8223) · [Before (L8223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8223)

```diff
-             return null === JI.context ? JI.context = iI : JI.pendingContext = iI, (JI = nE(mI, gI)).payload = {
+             return null === Pw.context ? Pw.context = Uw : Pw.pendingContext = Uw, (Pw = Aj(uw, pw)).payload = {
```

#### 260. `bundles/bloxd.io/main.js` (Changed code · before: `L8235` → after: `L8235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8235) · [Before (L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8235)

```diff
-               II.retryLane = 0 !== iI && iI < JI ? iI : JI
+               ww.retryLane = 0 !== Uw && Uw < Pw ? Uw : Pw
```

#### 261. `bundles/bloxd.io/main.js` (Changed code · before: `L8337` → after: `L8337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8337) · [Before (L8337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8337)

```diff
-                       if (null !== (rI = JI.memoizedState) && (rI.ox = null, rI.tail = null, rI.lastEffect = null), ym(Ig, Ig.current), pI) break;
+                       if (null !== (Dw = Pw.memoizedState) && (Dw.vt = null, Dw.tail = null, Dw.lastEffect = null), au(Xj, Xj.current), Fw) break;
```

#### 262. `bundles/bloxd.io/main.js` (Changed code · before: `L8362` → after: `L8362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8362) · [Before (L8362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8362)

```diff
-                 II: {
+                 ww: {
```

#### 263. `bundles/bloxd.io/main.js` (Changed code · before: `L8388` → after: `L8388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8388) · [Before (L8388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8388)

```diff
-                 return pI = JI.type, rI = JI.pendingProps, ww(II, JI, pI, rI = JI.elementType === pI ? rI : kE(pI, rI), iI);
+                 return Fw = Pw.type, Dw = Pw.pendingProps, jo(ww, Pw, Fw, Dw = Pw.elementType === Fw ? Dw : Lj(Fw, Dw), Uw);
```

#### 264. `bundles/bloxd.io/main.js` (Changed code · before: `L8390` → after: `L8390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8390) · [Before (L8390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8390)

```diff
-                 return pI = JI.type, rI = JI.pendingProps, Mw(II, JI, pI, rI = JI.elementType === pI ? rI : kE(pI, rI), iI);
+                 return Fw = Pw.type, Dw = Pw.pendingProps, po(ww, Pw, Fw, Dw = Pw.elementType === Fw ? Dw : Lj(Fw, Dw), Uw);
```

#### 265. `bundles/bloxd.io/main.js` (Changed code · before: `L8412` → after: `L8412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8412) · [Before (L8412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8412)

```diff
-                 return pI = JI.type, rI = JI.pendingProps, pw(II, JI, pI, rI = JI.elementType === pI ? rI : kE(pI, rI), iI);
+                 return Fw = Pw.type, Dw = Pw.pendingProps, Po(ww, Pw, Fw, Dw = Pw.elementType === Fw ? Dw : Lj(Fw, Dw), Uw);
```

#### 266. `bundles/bloxd.io/main.js` (Changed code · before: `L8419` → after: `L8419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8419) · [Before (L8419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8419)

```diff
-                 II: {
+                 ww: {
```

#### 267. `bundles/bloxd.io/main.js` (Changed code · before: `L8470` → after: `L8470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8470) · [Before (L8470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8470)

```diff
-                 return pI = JI.type, rI = JI.pendingProps, rI = JI.elementType === pI ? rI : kE(pI, rI), null !== II && (II.alternate = null, JI.alternate = null, JI.flags |= 2), JI.tag = 1, Am(pI) ? (II = !0, Gm(JI)) : II = !1, hE(JI, iI), jE(JI, pI, rI), fE(JI, pI, rI, iI), uw( … [truncated]
+                 return Fw = Pw.type, Dw = Pw.pendingProps, Dw = Pw.elementType === Fw ? Dw : Lj(Fw, Dw), null !== ww && (ww.alternate = null, Pw.alternate = null, Pw.flags |= 2), Pw.tag = 1, Mu(Fw) ? (ww = !0, zu(Pw)) : ww = !1, gj(Pw, Uw), zj(Pw, Fw, Dw), Sj(Pw, Fw, Dw, Uw), oo( … [truncated]
```

#### 268. `bundles/bloxd.io/main.js` (Changed code · before: `L8627-L8629` → after: `L8627-L8629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8627-L8629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8627-L8629) · [Before (L8627-L8629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8627-L8629)

```diff
-         }, , , , (II, JI, iI) => {
-           II.exports = iI(106)
-         }, , , , , , (II, JI) => {
+         }, , , , , , , , , (ww, Pw, Uw) => {
+           ww.exports = Uw(118)
+         }, , , , , (ww, Pw) => {
```

#### 269. `bundles/bloxd.io/main.js` (Changed code · before: `L8706` → after: `L8706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8706) · [Before (L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8706)

```diff
-             II: for (;;) {
+             ww: for (;;) {
```

#### 270. `bundles/bloxd.io/main.js` (Changed code · before: `L8724` → after: `L8724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8724) · [Before (L8724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8724)

```diff
-                 II: for (var pI = 0, rI = II.length; pI < rI;) {
+                 ww: for (var Fw = 0, Dw = ww.length; Fw < Dw;) {
```

#### 271. `bundles/bloxd.io/main.js` (Changed code · before: `L8743` → after: `L8743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8743) · [Before (L8743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8743)

```diff
-             return 0 !== iI ? iI : II.id - JI.id
+             return 0 !== Uw ? Uw : ww.id - Pw.id
```

#### 272. `bundles/bloxd.io/main.js` (Changed code · before: `L8783` → after: `L8783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8783) · [Before (L8783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8783)

```diff
-                   iI = JI.unstable_now(), "function" === typeof gI ? AI.callback = gI : AI === yI(CI) && cI(CI), jI(iI)
+                   Uw = Pw.unstable_now(), "function" === typeof pw ? fw.callback = pw : fw === lw(qw) && dw(qw), iw(Uw)
```

#### 273. `bundles/bloxd.io/main.js` (Changed code · before: `L8843` → after: `L8843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8843) · [Before (L8843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8843)

```diff
-             switch ("object" === typeof EI && null !== EI ? EI = "number" === typeof(EI = EI.delay) && 0 < EI ? gI + EI : gI : EI = gI, II) {
+             switch ("object" === typeof jw && null !== jw ? jw = "number" === typeof(jw = jw.delay) && 0 < jw ? pw + jw : pw : jw = pw, ww) {
```

#### 274. `bundles/bloxd.io/main.js` (Changed code · before: `L8879` → after: `L8879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8879) · [Before (L8879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8879)

```diff
-         }, , , , , , , , (II, JI, iI) => {
+         }, , , , , , , , , (ww, Pw, Uw) => {
```

#### 275. `bundles/bloxd.io/main.js` (Changed code · before: `L8920-L8923` → after: `L8920-L8923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8920-L8923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8920-L8923) · [Before (L8920-L8923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8920-L8923)

```diff
-           var pI = iI(937),
-             rI = iI(939),
-             mI = iI(955),
-             EI = iI(117),
+           var Fw = Uw(934),
+             Dw = Uw(941),
+             uw = Uw(958),
+             jw = Uw(135),
```

#### 276. `bundles/bloxd.io/main.js` (Changed code · before: `L8925-L8935` → after: `L8925-L8935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8925-L8935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8925-L8935) · [Before (L8925-L8935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8925-L8935)

```diff
-             wI = iI(121),
-             MI = iI(822),
-             uI = iI(828),
-             xI = iI(32),
-             kI = iI(850),
-             eI = iI(870),
-             PI = iI(914),
-             DI = iI(921),
-             LI = iI(926),
-             XI = iI(841);
-           eI.subsiteUsed && !eI.subsiteUsedData[eI.subsiteUsed].enabled && console.error(`Selected subsiteUsed ${eI.subsiteUsed} but it is not enabled`);
+             ow = Uw(142),
+             Lw = Uw(833),
+             Kw = Uw(836),
+             tw = Uw(36),
+             ew = Uw(842),
+             Qw = Uw(868),
+             hw = Uw(909),
+             Ew = Uw(917),
+             Zw = Uw(922),
+             gw = Uw(840);
+           Qw.subsiteUsed && !Qw.subsiteUsedData[Qw.subsiteUsed].enabled && console.error(`Selected subsiteUsed ${Qw.subsiteUsed} but it is not enabled`);
```

#### 277. `bundles/bloxd.io/main.js` (Changed code · before: `L8943` → after: `L8943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8943) · [Before (L8943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8943)

```diff
-             return [`Browser: ${ZI()}`, `Version: ${KI()}`, `Platform: ${navigator.platform}`, `Platform Type: ${NI()}`, `Input Type: ${(0,MI.b)()}`].join(II)
+             return [`Browser: ${aw()}`, `Version: ${Aw()}`, `Platform: ${navigator.platform}`, `Platform Type: ${mw()}`, `Input Type: ${(0,Lw.d)()}`].join(ww)
```

#### 278. `bundles/bloxd.io/main.js` (Changed code · before: `L8971` → after: `L8971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8971) · [Before (L8971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8971)

```diff
-             return qI().getPlatformType() || ("touchOnly" === (0, MI.b)() ? "tablet" : "desktop")
+             return nw().getPlatformType() || ("touchOnly" === (0, Lw.d)() ? "tablet" : "desktop")
```

#### 279. `bundles/bloxd.io/main.js` (Changed code · before: `L8975` → after: `L8975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8975) · [Before (L8975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8975)

```diff
-             const II = null !== DI.b && void 0 !== DI.b ? DI.b : FI();
+             const ww = null !== Ew.e && void 0 !== Ew.e ? Ew.e : Mw();
```

#### 280. `bundles/bloxd.io/main.js` (Changed code · before: `L8984` → after: `L8984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8984) · [Before (L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8984)

```diff
-             return (0, pI.m)(NI())
+             return (0, Fw.i)(mw())
```

#### 281. `bundles/bloxd.io/main.js` (Changed code · before: `L8989` → after: `L8989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L8989) · [Before (L8989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L8989)

```diff
-             return "macos" === II && navigator.maxTouchPoints > 1 ? "ios" : "linux" !== II || "Linux armv81" !== navigator.platform && "touchOnly" !== (0, MI.b)() ? rI.H.includes(II) ? II : "other" : "android"
+             return "macos" === ww && navigator.maxTouchPoints > 1 ? "ios" : "linux" !== ww || "Linux armv81" !== navigator.platform && "touchOnly" !== (0, Lw.d)() ? Dw.F.includes(ww) ? ww : "other" : "android"
```

#### 282. `bundles/bloxd.io/main.js` (Changed code · before: `L9002` → after: `L9002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9002) · [Before (L9002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9002)

```diff
-             return rI.S.includes(II) ? II : "other"
+             return Dw.S.includes(ww) ? ww : "other"
```

#### 283. `bundles/bloxd.io/main.js` (Changed code · before: `L9007` → after: `L9007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9007) · [Before (L9007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9007)

```diff
-             return !tI() && ("mobile" === II || "tablet" === II || "touchOnly" === (0, MI.b)() || wI.currentUrl.hasSearchParam("mobile"))
+             return !vw() && ("mobile" === ww || "tablet" === ww || "touchOnly" === (0, Lw.d)() || ow.currentUrl.hasSearchParam("mobile"))
```

#### 284. `bundles/bloxd.io/main.js` (Changed code · before: `L9019` → after: `L9019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9019) · [Before (L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9019)

```diff
-             return (0, rI.x)(eI.siteUsed)
+             return (0, Dw.w)(Qw.siteUsed)
```

#### 285. `bundles/bloxd.io/main.js` (Changed code · before: `L9023` → after: `L9023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9023) · [Before (L9023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9023)

```diff
-             return GI() || "mouseOnly" !== (0, MI.b)() || navigator.maxTouchPoints > 0
+             return Sw() || "mouseOnly" !== (0, Lw.d)() || navigator.maxTouchPoints > 0
```

#### 286. `bundles/bloxd.io/main.js` (Changed code · before: `L9035` → after: `L9035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9035) · [Before (L9035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9035)

```diff
-             dI = TI && (!eI.isIframed || null !== DI.b),
+             Rw = yw && (!Qw.isIframed || null !== Ew.e),
```

#### 287. `bundles/bloxd.io/main.js` (Changed code · before: `L9043-L9044` → after: `L9043-L9044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9043-L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9043-L9044) · [Before (L9043-L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9043-L9044)

```diff
-               useRecaptcha: !mI.g.recaptchaDisabled && !(0, eI.isDiscordClient)(),
-               useTurnstile: !mI.g.turnstileDisabled && !(0, eI.isDiscordClient)() && "mobileIos" !== eI.siteUsed && !PI.e,
+               useRecaptcha: !uw.h.recaptchaDisabled && !(0, Qw.isDiscordClient)(),
+               useTurnstile: !uw.h.turnstileDisabled && !(0, Qw.isDiscordClient)() && "mobileIos" !== Qw.siteUsed && !hw.c,
```

#### 288. `bundles/bloxd.io/main.js` (Changed code · before: `L9097-L9098` → after: `L9097-L9098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9097-L9098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9097-L9098) · [Before (L9097-L9098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9097-L9098)

```diff
-               const II = (0, XI.t)();
-               return void 0 === II ? "not_probed" : (0, LI.e)(II)
+               const ww = (0, gw.z)();
+               return void 0 === ww ? "not_probed" : (0, Zw.b)(ww)
```

#### 289. `bundles/bloxd.io/main.js` (Changed code · before: `L9100` → after: `L9100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9100) · [Before (L9100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9100)

```diff
-             return iJ ??= (0, LI.e)((0, XI.x)()), iJ
+             return FP ??= (0, Zw.b)((0, gw.H)()), FP
```

#### 290. `bundles/bloxd.io/main.js` (Changed code · before: `L9129` → after: `L9129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9129) · [Before (L9129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9129)

```diff
-             const pI = null !== (II = null !== (JI = RI) && void 0 !== JI ? JI : null === (iI = (0, XI.x)()) || void 0 === iI ? void 0 : iI.vendor) && void 0 !== II ? II : null;
+             const Fw = null !== (ww = null !== (Pw = Vw) && void 0 !== Pw ? Pw : null === (Uw = (0, gw.H)()) || void 0 === Uw ? void 0 : Uw.vendor) && void 0 !== ww ? ww : null;
```

#### 291. `bundles/bloxd.io/main.js` (Changed code · before: `L9136` → after: `L9136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9136) · [Before (L9136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9136)

```diff
-               const pI = null !== (II = null !== (JI = RI) && void 0 !== JI ? JI : null === (iI = (0, XI.t)()) || void 0 === iI ? void 0 : iI.vendor) && void 0 !== II ? II : null;
+               const Fw = null !== (ww = null !== (Pw = Vw) && void 0 !== Pw ? Pw : null === (Uw = (0, gw.z)()) || void 0 === Uw ? void 0 : Uw.vendor) && void 0 !== ww ? ww : null;
```

#### 292. `bundles/bloxd.io/main.js` (Changed code · before: `L9168` → after: `L9168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9168) · [Before (L9168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9168)

```diff
-               const pI = await (0, uI.A)(iI);
+               const Fw = await (0, Kw.E)(Uw);
```

#### 293. `bundles/bloxd.io/main.js` (Changed code · before: `L9172-L9173` → after: `L9172-L9173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9172-L9173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9172-L9173) · [Before (L9172-L9173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9172-L9173)

```diff
-               } = pI, mI = (0, uI.f)(rI);
-               return xI.g.setItem(uI.O, mI), (0, kI.c)(mI), xI.g.setItem(uI.K, (0, uI.q)(rI)), xI.g.setItem(uI.C, (0, uI.j)(null !== (II = rI.info) && void 0 !== II ? II : {}, null !== (JI = bI()) && void 0 !== JI ? JI : "other")), "usable"
+               } = Fw, uw = (0, Kw.g)(Dw);
+               return tw.h.setItem(Kw.T, uw), (0, ew.e)(uw), tw.h.setItem(Kw.Q, (0, Kw.q)(Dw)), tw.h.setItem(Kw.J, (0, Kw.i)(null !== (ww = Dw.info) && void 0 !== ww ? ww : {}, null !== (Pw = zw()) && void 0 !== Pw ? Pw : "other")), "usable"
```

#### 294. `bundles/bloxd.io/main.js` (Changed code · before: `L9187` → after: `L9187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9187) · [Before (L9187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9187)

```diff
-                     for (let pI, rI, mI = 0, EI = 0; rI = II.charAt(EI++); ~rI && (pI = mI % 4 ? 64 * pI + rI : rI, mI++ % 4) ? JI += String.fromCharCode(255 & pI >> (-2 * mI & 6)) : 0) rI = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(rI);
+                     for (let Fw, Dw, uw = 0, jw = 0; Dw = ww.charAt(jw++); ~Dw && (Fw = uw % 4 ? 64 * Fw + Dw : Dw, uw++ % 4) ? Pw += String.fromCharCode(255 & Fw >> (-2 * uw & 6)) : 0) Dw = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Dw);
```

#### 295. `bundles/bloxd.io/main.js` (Changed code · before: `L9194` → after: `L9194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9194) · [Before (L9194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9194)

```diff
-                 return EI ? rI = EI : (rI = LJ.kGdYVv(rI), II[mI] = rI), rI
+                 return jw ? Dw = jw : (Dw = gP.kGdYVv(Dw), ww[uw] = Dw), Dw
```

#### 296. `bundles/bloxd.io/main.js` (Changed code · before: `L9215` → after: `L9215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9215) · [Before (L9215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9215)

```diff
-                 II = null !== (JI = II) && void 0 !== JI ? JI : "";
+                 ww = null !== (Pw = ww) && void 0 !== Pw ? Pw : "";
```

#### 297. `bundles/bloxd.io/main.js` (Changed code · before: `L9219` → after: `L9219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9219) · [Before (L9219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9219)

```diff
-                   iI += (null !== (pI = II[rI]) && void 0 !== pI ? pI : rI.toString()).charCodeAt(0).toString(32)
+                   Uw += (null !== (Fw = ww[Dw]) && void 0 !== Fw ? Fw : Dw.toString()).charCodeAt(0).toString(32)
```

#### 298. `bundles/bloxd.io/main.js` (Changed code · before: `L9223` → after: `L9223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9223) · [Before (L9223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9223)

```diff
-               qJ = iI(958).shouldUseUkPrivacyPolicy;
+               sP = Uw(960).shouldUseUkPrivacyPolicy;
```

#### 299. `bundles/bloxd.io/main.js` (Changed code · before: `L9226` → after: `L9226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9226) · [Before (L9226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9226)

```diff
-         }, , , function(II) {
+         }, , , , , , , , function(ww) {
```

#### 300. `bundles/bloxd.io/main.js` (Changed code · before: `L9508` → after: `L9508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9508) · [Before (L9508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9508)

```diff
-               var pI, rI = (pI = iI(91)) && pI.__esModule ? pI : {
+               var Fw, Dw = (Fw = Uw(91)) && Fw.__esModule ? Fw : {
```

#### 301. `bundles/bloxd.io/main.js` (Changed code · before: `L9560` → after: `L9560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9560) · [Before (L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9560)

```diff
-                 return II && II.__esModule ? II : {
+                 return ww && ww.__esModule ? ww : {
```

#### 302. `bundles/bloxd.io/main.js` (Changed code · before: `L9626` → after: `L9626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9626) · [Before (L9626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9626)

```diff
-                 }, JI.DH = function() {
+                 }, Pw.jW = function() {
```

#### 303. `bundles/bloxd.io/main.js` (Changed code · before: `L9629` → after: `L9629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9629) · [Before (L9629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9629)

```diff
-                   return II ? String(this.DH().name).toLowerCase() || "" : this.DH().name || ""
+                   return ww ? String(this.jW().name).toLowerCase() || "" : this.jW().name || ""
```

#### 304. `bundles/bloxd.io/main.js` (Changed code · before: `L9709` → after: `L9709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L9709) · [Before (L9709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L9709)

```diff
-               var pI, rI = (pI = iI(17)) && pI.__esModule ? pI : {
+               var Fw, Dw = (Fw = Uw(17)) && Fw.__esModule ? Fw : {
```

#### 305. `bundles/bloxd.io/main.js` (Changed code · before: `L10109` → after: `L10109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10109) · [Before (L10109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10109)

```diff
-               var pI, rI = (pI = iI(17)) && pI.__esModule ? pI : {
+               var Fw, Dw = (Fw = Uw(17)) && Fw.__esModule ? Fw : {
```

#### 306. `bundles/bloxd.io/main.js` (Changed code · before: `L10250` → after: `L10250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10250) · [Before (L10250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10250)

```diff
-               var pI, rI = (pI = iI(17)) && pI.__esModule ? pI : {
+               var Fw, Dw = (Fw = Uw(17)) && Fw.__esModule ? Fw : {
```

#### 307. `bundles/bloxd.io/main.js` (Changed code · before: `L10450` → after: `L10450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10450) · [Before (L10450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10450)

```diff
-               var pI, rI = (pI = iI(17)) && pI.__esModule ? pI : {
+               var Fw, Dw = (Fw = Uw(17)) && Fw.__esModule ? Fw : {
```

#### 308. `bundles/bloxd.io/main.js` (Changed code · before: `L10521` → after: `L10521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10521) · [Before (L10521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10521)

```diff
-         }, , , , (II, JI, iI) => {
+         }, , , , , , , (ww, Pw, Uw) => {
```

#### 309. `bundles/bloxd.io/main.js` (Changed code · before: `L10526` → after: `L10526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10526) · [Before (L10526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10526)

```diff
-           var pI = iI(128);
+           var Fw = Uw(148);
```

#### 310. `bundles/bloxd.io/main.js` (Changed code · before: `L10563` → after: `L10563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10563) · [Before (L10563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10563)

```diff
-                 gI = pI.pathname + (EI ? `?${EI}` : "") + pI.hash;
+                 pw = Fw.pathname + (jw ? `?${jw}` : "") + Fw.hash;
```

#### 311. `bundles/bloxd.io/main.js` (Changed code · before: `L10580` → after: `L10580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10580) · [Before (L10580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10580)

```diff
-                     for (let pI, rI, mI = 0, EI = 0; rI = II.charAt(EI++); ~rI && (pI = mI % 4 ? 64 * pI + rI : rI, mI++ % 4) ? JI += String.fromCharCode(255 & pI >> (-2 * mI & 6)) : 0) rI = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(rI);
+                     for (let Fw, Dw, uw = 0, jw = 0; Dw = ww.charAt(jw++); ~Dw && (Fw = uw % 4 ? 64 * Fw + Dw : Dw, uw++ % 4) ? Pw += String.fromCharCode(255 & Fw >> (-2 * uw & 6)) : 0) Dw = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Dw);
```

#### 312. `bundles/bloxd.io/main.js` (Changed code · before: `L10587` → after: `L10587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10587) · [Before (L10587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10587)

```diff
-                 return EI ? rI = EI : (rI = gI.TgIWQA(rI), II[mI] = rI), rI
+                 return jw ? Dw = jw : (Dw = pw.TgIWQA(Dw), ww[uw] = Dw), Dw
```

#### 313. `bundles/bloxd.io/main.js` (Changed code · before: `L10599` → after: `L10599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10599) · [Before (L10599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10599)

```diff
-                 "string" === typeof(null === (JI = II.data) || void 0 === JI ? void 0 : JI.type) && "updateSearchParam" === (null === (iI = II.data) || void 0 === iI ? void 0 : iI.type) && (console.log(`Adding search param ${II.data.name} with value ${II.data.value}`), EI.setSear … [truncated]
+                 "string" === typeof(null === (Pw = ww.data) || void 0 === Pw ? void 0 : Pw.type) && "updateSearchParam" === (null === (Uw = ww.data) || void 0 === Uw ? void 0 : Uw.type) && (console.log(`Adding search param ${ww.data.name} with value ${ww.data.value}`), jw.setSear … [truncated]
```

#### 314. `bundles/bloxd.io/main.js` (Changed code · before: `L10626` → after: `L10626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10626) · [Before (L10626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10626)

```diff
-         }, , , , , , , (II, JI, iI) => {
+         }, , , , , , (ww, Pw, Uw) => {
```

#### 315. `bundles/bloxd.io/main.js` (Changed code · before: `L10633` → after: `L10633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10633) · [Before (L10633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10633)

```diff
-             m: () => kI
+             o: () => ew
```

#### 316. `bundles/bloxd.io/main.js` (Changed code · before: `L10635-L10640` → after: `L10635-L10640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10635-L10640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10635-L10640) · [Before (L10635-L10640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10635-L10640)

```diff
-           var pI = iI(134),
-             rI = iI(441),
-             mI = iI(820),
-             EI = iI(468),
-             gI = iI(139),
-             wI = iI(784);
+           var Fw = Uw(157),
+             Dw = Uw(448),
+             uw = Uw(830),
+             jw = Uw(472),
+             pw = Uw(166),
+             ow = Uw(797);
```

#### 317. `bundles/bloxd.io/main.js` (Changed code · before: `L10644` → after: `L10644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10644) · [Before (L10644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10644)

```diff
-             return !(null === (iI = (0, gI.b)(pI.d, II)) || void 0 === iI || !iI.showWorldsInsteadOfCustomLobbies) && (0, rI.s)(JI)
+             return !(null === (Uw = (0, pw.e)(Fw.b, ww)) || void 0 === Uw || !Uw.showWorldsInsteadOfCustomLobbies) && (0, Dw.E)(Pw)
```

#### 318. `bundles/bloxd.io/main.js` (Changed code · before: `L10649-L10650` → after: `L10649-L10650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10649-L10650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10649-L10650) · [Before (L10649-L10650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10649-L10650)

```diff
-             pI = MI(II, JI) ? PI : eI(II);
-             let rI = `/play/${encodeURIComponent(pI)}`;
+             Fw = Lw(ww, Pw) ? hw : Qw(ww);
+             let Dw = `/play/${encodeURIComponent(Fw)}`;
```

#### 319. `bundles/bloxd.io/main.js` (Changed code · before: `L10652` → after: `L10652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10652) · [Before (L10652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10652)

```diff
-             (0, wI.G)(JI) || mI.set("lobby", JI), (0, wI.G)(JI) || (0, wI.G)(iI) || mI.set("vm", iI);
+             (0, ow.C)(Pw) || uw.set("lobby", Pw), (0, ow.C)(Pw) || (0, ow.C)(Uw) || uw.set("vm", Uw);
```

#### 320. `bundles/bloxd.io/main.js` (Changed code · before: `L10654` → after: `L10654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10654) · [Before (L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10654)

```diff
-             return EI && (rI += `?${EI}`), rI
+             return jw && (Dw += `?${jw}`), Dw
```

#### 321. `bundles/bloxd.io/main.js` (Changed code · before: `L10662` → after: `L10662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10662) · [Before (L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10662)

```diff
-             return `${iI.pathname}${""===iI.search?"?":`${iI.search}&`}${xI}=${pI}`
+             return `${Uw.pathname}${""===Uw.search?"?":`${Uw.search}&`}${tw}=${Fw}`
```

#### 322. `bundles/bloxd.io/main.js` (Changed code · before: `L10667` → after: `L10667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10667) · [Before (L10667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10667)

```diff
-             const rI = null === (JI = (0, gI.b)(pI.d, II)) || void 0 === JI ? void 0 : JI.urlGameName;
+             const Dw = null === (Pw = (0, pw.e)(Fw.b, ww)) || void 0 === Pw ? void 0 : Pw.urlGameName;
```

#### 323. `bundles/bloxd.io/main.js` (Changed code · before: `L10669-L10671` → after: `L10669-L10671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10669-L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10669-L10671) · [Before (L10669-L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10669-L10671)

```diff
-             const mI = (0, EI.Xb)(II),
-               wI = null === (iI = (0, gI.b)(pI.d, mI)) || void 0 === iI ? void 0 : iI.urlGameNameWithoutVariation;
-             return wI ? `${wI}${II.slice(mI.length)}` : II
+             const uw = (0, jw.Wb)(ww),
+               ow = null === (Uw = (0, pw.e)(Fw.b, uw)) || void 0 === Uw ? void 0 : Uw.urlGameNameWithoutVariation;
+             return ow ? `${ow}${ww.slice(uw.length)}` : ww
```

#### 324. `bundles/bloxd.io/main.js` (Changed code · before: `L10683` → after: `L10683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10683) · [Before (L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10683)

```diff
-             return (0, rI.v)(iI) ? iI : null !== (JI = function() {
+             return (0, Dw.G)(Uw) ? Uw : null !== (Pw = function() {
```

#### 325. `bundles/bloxd.io/main.js` (Changed code · before: `L10689` → after: `L10689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10689) · [Before (L10689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10689)

```diff
-                 for (const II of Object.keys(pI.d)) LI.set(II.toLowerCase(), II), LI.set(eI(II).toLowerCase(), II)
+                 for (const ww of Object.keys(Fw.b)) Zw.set(ww.toLowerCase(), ww), Zw.set(Qw(ww).toLowerCase(), ww)
```

#### 326. `bundles/bloxd.io/main.js` (Changed code · before: `L10692` → after: `L10692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10692) · [Before (L10692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10692)

```diff
-             }().get(II.toLowerCase())) && void 0 !== JI ? JI : iI
+             }().get(ww.toLowerCase())) && void 0 !== Pw ? Pw : Uw
```

#### 327. `bundles/bloxd.io/main.js` (Changed code · before: `L10694` → after: `L10694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10694) · [Before (L10694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10694)

```diff
-         }, , , , , , (II, JI, iI) => {
+         }, , , , , , , , , (ww, Pw, Uw) => {
```

#### 328. `bundles/bloxd.io/main.js` (Changed code · before: `L10696-L10697` → after: `L10696-L10697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10696-L10697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10696-L10697) · [Before (L10696-L10697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10696-L10697)

```diff
-             d: () => rJ,
-             f: () => gJ,
+             b: () => uP,
+             e: () => oP,
```

#### 329. `bundles/bloxd.io/main.js` (Changed code · before: `L10699-L10700` → after: `L10699-L10700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10699-L10700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10699-L10700) · [Before (L10699-L10700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10699-L10700)

```diff
-             i: () => wJ,
-             m: () => EJ
+             k: () => LP,
+             l: () => pP
```

#### 330. `bundles/bloxd.io/main.js` (Changed code · before: `L10702-L10711` → after: `L10702-L10711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10702-L10711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10702-L10711) · [Before (L10702-L10711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10702-L10711)

```diff
-           var pI = iI(139),
-             rI = iI(145),
-             mI = iI(150);
-           var EI = iI(155),
-             gI = iI(158),
-             wI = iI(165),
-             MI = iI(172),
-             uI = iI(178),
-             xI = iI(180),
-             kI = iI(187);
+           var Fw = Uw(166),
+             Dw = Uw(171),
+             uw = Uw(174);
+           var jw = Uw(182),
+             pw = Uw(191),
+             ow = Uw(200),
+             Lw = Uw(207),
+             Kw = Uw(216),
+             tw = Uw(220),
+             ew = Uw(225);
```

#### 331. `bundles/bloxd.io/main.js` (Changed code · before: `L10727-L10732` → after: `L10727-L10732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10727-L10732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10727-L10732) · [Before (L10727-L10732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10727-L10732)

```diff
-           var PI = iI(205),
-             DI = iI(208),
-             LI = iI(214),
-             XI = iI(218),
-             HI = iI(223),
-             qI = iI(232);
+           var hw = Uw(237),
+             Ew = Uw(245),
+             Zw = Uw(254),
+             gw = Uw(258),
+             Ww = Uw(260),
+             nw = Uw(263);
```

#### 332. `bundles/bloxd.io/main.js` (Changed code · before: `L10748-L10756` → after: `L10748-L10749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10748-L10749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10748-L10749) · [Before (L10748-L10756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10748-L10756)

```diff
-           var ZI = iI(239),
-             KI = iI(244),
-             yI = iI(247),
-             cI = iI(249),
-             nI = iI(254),
-             CI = iI(259),
-             FI = iI(262),
-             NI = iI(264),
-             AI = iI(273),
+           var aw = Uw(269),
+             Aw = Uw(274),
```

#### 333. `bundles/bloxd.io/main.js` (Changed code · before: `L10758-L10759` → after: `L10751-L10753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10751-L10753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10751-L10753) · [Before (L10758-L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10758-L10759)

```diff
-             bI = iI(281),
-             WI = iI(290),
+             dw = Uw(283),
+             Hw = Uw(286),
+             qw = Uw(293),
```

#### 334. `bundles/bloxd.io/main.js` (Changed code · before: `L10761-L10762` → after: `L10755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10755) · [Before (L10761-L10762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10761-L10762)

```diff
-             jI = iI(300),
-             oI = iI(306),
+             mw = Uw(302),
```

#### 335. `bundles/bloxd.io/main.js` (Changed code · before: `L10764-L10765` → after: `L10757-L10761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10757-L10761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10757-L10761) · [Before (L10764-L10765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10764-L10765)

```diff
-             sI = iI(318),
-             tI = iI(326),
+             Bw = Uw(313),
+             zw = Uw(316),
+             Yw = Uw(320),
+             Sw = Uw(327),
+             iw = Uw(329),
```

#### 336. `bundles/bloxd.io/main.js` (Changed code · before: `L10767-L10770` → after: `L10763-L10768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10763-L10768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10763-L10768) · [Before (L10767-L10770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10767-L10770)

```diff
-             TI = iI(343),
-             dI = iI(349),
-             aI = iI(354),
-             OI = iI(363),
+             xw = Uw(336),
+             Gw = Uw(345),
+             vw = Uw(350),
+             Cw = Uw(355),
+             yw = Uw(358),
+             Rw = Uw(361),
```

#### 337. `bundles/bloxd.io/main.js` (Changed code · before: `L10775` → after: `L10773-L10775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10773-L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10773-L10775) · [Before (L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10775)

```diff
-             lI = iI(387);
+             rw = Uw(388),
+             Iw = Uw(397),
+             Xw = Uw(400);
```

#### 338. `bundles/bloxd.io/main.js` (Changed code · before: `L10790-L10793` → after: `L10790-L10793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10790-L10793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10790-L10793) · [Before (L10790-L10793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10790-L10793)

```diff
-           var zI = iI(396),
-             BI = iI(400),
-             IJ = iI(405);
-           var JJ = iI(411);
+           var bw = Uw(404),
+             wP = Uw(411),
+             PP = Uw(414);
+           var UP = Uw(417);
```

#### 339. `bundles/bloxd.io/main.js` (Changed code · before: `L10797-L10798` → after: `L10797-L10798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10797-L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10797-L10798) · [Before (L10797-L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10797-L10798)

```diff
-               parkour: rI.d,
-               fishing: mI.c,
+               parkour: Dw.b,
+               fishing: uw.e,
```

#### 340. `bundles/bloxd.io/main.js` (Changed code · before: `L10826` → after: `L10826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10826) · [Before (L10826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10826)

```diff
-               testGym: wI.d,
+               testGym: ow.e,
```

#### 341. `bundles/bloxd.io/main.js` (Changed code · before: `L10829-L10831` → after: `L10829-L10831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10829-L10831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10829-L10831) · [Before (L10829-L10831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10829-L10831)

```diff
-               backrooms: IJ.c,
-               heroesvbrainrots: QI.d,
-               coreDefenders: UI.e,
+               backrooms: PP.d,
+               heroesvbrainrots: rw.b,
+               coreDefenders: Iw.d,
```

#### 342. `bundles/bloxd.io/main.js` (Changed code · before: `L10850` → after: `L10850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10850) · [Before (L10850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10850)

```diff
-               shooting: MI.b,
+               shooting: Lw.c,
```

#### 343. `bundles/bloxd.io/main.js` (Changed code · before: `L10852` → after: `L10852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10852) · [Before (L10852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10852)

```diff
-                 ...MI.b,
+                 ...Lw.c,
```

#### 344. `bundles/bloxd.io/main.js` (Changed code · before: `L10861` → after: `L10861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10861) · [Before (L10861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10861)

```diff
-                 ...MI.b,
+                 ...Lw.c,
```

#### 345. `bundles/bloxd.io/main.js` (Changed code · before: `L10870` → after: `L10870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10870) · [Before (L10870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10870)

```diff
-                 ...sI.e
+                 ...Gw.b
```

#### 346. `bundles/bloxd.io/main.js` (Changed code · before: `L10873` → after: `L10873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10873) · [Before (L10873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10873)

```diff
-                 ...sI.e,
+                 ...Gw.b,
```

#### 347. `bundles/bloxd.io/main.js` (Changed code · before: `L10877` → after: `L10877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10877) · [Before (L10877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10877)

```diff
-                 ...sI.e,
+                 ...Gw.b,
```

#### 348. `bundles/bloxd.io/main.js` (Changed code · before: `L10881` → after: `L10881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10881) · [Before (L10881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10881)

```diff
-                 ...sI.e,
+                 ...Gw.b,
```

#### 349. `bundles/bloxd.io/main.js` (Changed code · before: `L10885` → after: `L10885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10885) · [Before (L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10885)

```diff
-                 ...sI.e,
+                 ...Gw.b,
```

#### 350. `bundles/bloxd.io/main.js` (Changed code · before: `L10888` → after: `L10888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10888) · [Before (L10888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10888)

```diff
-               eviltower: uI.c,
+               eviltower: Kw.d,
```

#### 351. `bundles/bloxd.io/main.js` (Changed code · before: `L10890` → after: `L10890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10890) · [Before (L10890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10890)

```diff
-               skyblock: kI.c,
+               skyblock: ew.e,
```

#### 352. `bundles/bloxd.io/main.js` (Changed code · before: `L10893` → after: `L10893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10893) · [Before (L10893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10893)

```diff
-                 ...kI.c,
+                 ...ew.e,
```

#### 353. `bundles/bloxd.io/main.js` (Changed code · before: `L10901` → after: `L10901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10901) · [Before (L10901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10901)

```diff
-                 ...kI.c,
+                 ...ew.e,
```

#### 354. `bundles/bloxd.io/main.js` (Changed code · before: `L10906` → after: `L10906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10906) · [Before (L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10906)

```diff
-                 ...kI.c,
+                 ...ew.e,
```

#### 355. `bundles/bloxd.io/main.js` (Changed code · before: `L10911` → after: `L10911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10911) · [Before (L10911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10911)

```diff
-                 ...kI.c,
+                 ...ew.e,
```

#### 356. `bundles/bloxd.io/main.js` (Changed code · before: `L10916` → after: `L10916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10916) · [Before (L10916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10916)

```diff
-                 ...kI.c,
+                 ...ew.e,
```

#### 357. `bundles/bloxd.io/main.js` (Changed code · before: `L10921` → after: `L10921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10921) · [Before (L10921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10921)

```diff
-                 ...kI.c,
+                 ...ew.e,
```

#### 358. `bundles/bloxd.io/main.js` (Changed code · before: `L10926` → after: `L10926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10926) · [Before (L10926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10926)

```diff
-                 ...kI.c,
+                 ...ew.e,
```

#### 359. `bundles/bloxd.io/main.js` (Changed code · before: `L10930-L10935` → after: `L10930-L10935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10930-L10935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10930-L10935) · [Before (L10930-L10935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10930-L10935)

```diff
-               skywars: PI.d,
-               plots: DI.b,
-               pirates: LI.b,
-               rocketSpleef: XI.e,
-               luckyTowers: HI.e,
-               luckyBattlegrounds: qI.b,
+               skywars: hw.c,
+               plots: Ew.d,
+               pirates: Zw.d,
+               rocketSpleef: gw.b,
+               luckyTowers: Ww.d,
+               luckyBattlegrounds: nw.c,
```

#### 360. `bundles/bloxd.io/main.js` (Changed code · before: `L10956-L10957` → after: `L10956-L10957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10956-L10957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10956-L10957) · [Before (L10956-L10957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10956-L10957)

```diff
-               snowballForts: tI.e,
-               carDash: SI.d,
+               snowballForts: vw.d,
+               carDash: Cw.e,
```

#### 361. `bundles/bloxd.io/main.js` (Changed code · before: `L10959` → after: `L10959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10959) · [Before (L10959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10959)

```diff
-               doodle: ZI.e,
+               doodle: aw.d,
```

#### 362. `bundles/bloxd.io/main.js` (Changed code · before: `L10961` → after: `L10961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10961) · [Before (L10961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10961)

```diff
-                 ...ZI.e,
+                 ...aw.d,
```

#### 363. `bundles/bloxd.io/main.js` (Changed code · before: `L10965` → after: `L10965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10965) · [Before (L10965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10965)

```diff
-                 ...ZI.e,
+                 ...aw.d,
```

#### 364. `bundles/bloxd.io/main.js` (Changed code · before: `L10968` → after: `L10968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10968) · [Before (L10968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10968)

```diff
-               greenville: KI.c,
+               greenville: Aw.e,
```

#### 365. `bundles/bloxd.io/main.js` (Changed code · before: `L10970` → after: `L10970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10970) · [Before (L10970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10970)

```diff
-                 ...KI.c,
+                 ...Aw.e,
```

#### 366. `bundles/bloxd.io/main.js` (Changed code · before: `L10974` → after: `L10974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10974) · [Before (L10974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10974)

```diff
-                 ...KI.c,
+                 ...Aw.e,
```

#### 367. `bundles/bloxd.io/main.js` (Changed code · before: `L10979` → after: `L10979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10979) · [Before (L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10979)

```diff
-                 ...yI.e,
+                 ...lw.b,
```

#### 368. `bundles/bloxd.io/main.js` (Changed code · before: `L10990` → after: `L10990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L10990) · [Before (L10990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L10990)

```diff
-                 ...yI.e,
+                 ...lw.b,
```

#### 369. `bundles/bloxd.io/main.js` (Changed code · before: `L11000` → after: `L11000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11000) · [Before (L11000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11000)

```diff
-                 ...yI.e,
+                 ...lw.b,
```

#### 370. `bundles/bloxd.io/main.js` (Changed code · before: `L11010` → after: `L11010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11010) · [Before (L11010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11010)

```diff
-                 ...yI.e,
+                 ...lw.b,
```

#### 371. `bundles/bloxd.io/main.js` (Changed code · before: `L11020` → after: `L11020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11020) · [Before (L11020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11020)

```diff
-                 ...yI.e,
+                 ...lw.b,
```

#### 372. `bundles/bloxd.io/main.js` (Changed code · before: `L11030` → after: `L11030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11030) · [Before (L11030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11030)

```diff
-                 ...yI.e,
+                 ...lw.b,
```

#### 373. `bundles/bloxd.io/main.js` (Changed code · before: `L11044` → after: `L11044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11044) · [Before (L11044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11044)

```diff
-                 ...yI.e,
+                 ...lw.b,
```

#### 374. `bundles/bloxd.io/main.js` (Changed code · before: `L11057` → after: `L11057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11057) · [Before (L11057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11057)

```diff
-               murderMystery: cI.b,
+               murderMystery: dw.c,
```

#### 375. `bundles/bloxd.io/main.js` (Changed code · before: `L11092` → after: `L11092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11092) · [Before (L11092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11092)

```diff
-               hideseek: nI.e,
+               hideseek: Hw.c,
```

#### 376. `bundles/bloxd.io/main.js` (Changed code · before: `L11298` → after: `L11298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11298) · [Before (L11298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11298)

```diff
-                 ...wI.d,
+                 ...ow.e,
```

#### 377. `bundles/bloxd.io/main.js` (Changed code · before: `L11302` → after: `L11302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11302) · [Before (L11302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11302)

```diff
-                 ...wI.d,
+                 ...ow.e,
```

#### 378. `bundles/bloxd.io/main.js` (Changed code · before: `L11306` → after: `L11306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11306) · [Before (L11306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11306)

```diff
-                 ...wI.d,
+                 ...ow.e,
```

#### 379. `bundles/bloxd.io/main.js` (Changed code · before: `L11310` → after: `L11310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11310) · [Before (L11310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11310)

```diff
-                 ...wI.d,
+                 ...ow.e,
```

#### 380. `bundles/bloxd.io/main.js` (Changed code · before: `L11314` → after: `L11314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11314) · [Before (L11314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11314)

```diff
-                 ...wI.d,
+                 ...ow.e,
```

#### 381. `bundles/bloxd.io/main.js` (Changed code · before: `L11318` → after: `L11318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11318) · [Before (L11318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11318)

```diff
-                 ...wI.d,
+                 ...ow.e,
```

#### 382. `bundles/bloxd.io/main.js` (Changed code · before: `L11322` → after: `L11322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11322) · [Before (L11322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11322)

```diff
-                 ...wI.d,
+                 ...ow.e,
```

#### 383. `bundles/bloxd.io/main.js` (Changed code · before: `L11326` → after: `L11326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11326) · [Before (L11326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11326)

```diff
-                 ...wI.d,
+                 ...ow.e,
```

#### 384. `bundles/bloxd.io/main.js` (Changed code · before: `L11330` → after: `L11330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11330) · [Before (L11330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11330)

```diff
-                 ...wI.d,
+                 ...ow.e,
```

#### 385. `bundles/bloxd.io/main.js` (Changed code · before: `L11334` → after: `L11334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11334) · [Before (L11334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11334)

```diff
-                 ...wI.d,
+                 ...ow.e,
```

#### 386. `bundles/bloxd.io/main.js` (Changed code · before: `L11338` → after: `L11338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11338) · [Before (L11338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11338)

```diff
-                 ...wI.d,
+                 ...ow.e,
```

#### 387. `bundles/bloxd.io/main.js` (Changed code · before: `L11342` → after: `L11342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11342) · [Before (L11342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11342)

```diff
-                 ...wI.d,
+                 ...ow.e,
```

#### 388. `bundles/bloxd.io/main.js` (Changed code · before: `L11346` → after: `L11346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11346) · [Before (L11346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11346)

```diff
-                 ...wI.d,
+                 ...ow.e,
```

#### 389. `bundles/bloxd.io/main.js` (Changed code · before: `L11350` → after: `L11350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11350) · [Before (L11350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11350)

```diff
-                 ...wI.d,
+                 ...ow.e,
```

#### 390. `bundles/bloxd.io/main.js` (Changed code · before: `L11354` → after: `L11354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11354) · [Before (L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11354)

```diff
-                 ...wI.d,
+                 ...ow.e,
```

#### 391. `bundles/bloxd.io/main.js` (Changed code · before: `L11357` → after: `L11357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11357) · [Before (L11357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11357)

```diff
-               infection: FI.e,
+               infection: Mw.c,
```

#### 392. `bundles/bloxd.io/main.js` (Changed code · before: `L11370` → after: `L11370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11370) · [Before (L11370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11370)

```diff
-               naturalDisaster: AI.b,
+               naturalDisaster: fw.e,
```

#### 393. `bundles/bloxd.io/main.js` (Changed code · before: `L11372` → after: `L11372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11372) · [Before (L11372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11372)

```diff
-               lastStand: bI.b,
+               lastStand: zw.c,
```

#### 394. `bundles/bloxd.io/main.js` (Changed code · before: `L11392-L11395` → after: `L11392-L11395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11392-L11395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11392-L11395) · [Before (L11392-L11395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11392-L11395)

```diff
-               arcadeMode: EI.c,
-               bridgeBattle: GI.b,
-               tsunami: oI.b,
-               cooking: fI.b,
+               arcadeMode: jw.d,
+               bridgeBattle: Sw.e,
+               tsunami: kw.e,
+               cooking: xw.d,
```

#### 395. `bundles/bloxd.io/main.js` (Changed code · before: `L11397` → after: `L11397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11397) · [Before (L11397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11397)

```diff
-               skyIslands: YI.e,
+               skyIslands: Jw.c,
```

#### 396. `bundles/bloxd.io/main.js` (Changed code · before: `L11399` → after: `L11399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11399) · [Before (L11399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11399)

```diff
-                 ...YI.e,
+                 ...Jw.c,
```

#### 397. `bundles/bloxd.io/main.js` (Changed code · before: `L11405` → after: `L11405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11405) · [Before (L11405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11405)

```diff
-                 ...YI.e,
+                 ...Jw.c,
```

#### 398. `bundles/bloxd.io/main.js` (Changed code · before: `L11411` → after: `L11411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11411) · [Before (L11411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11411)

```diff
-                 ...YI.e,
+                 ...Jw.c,
```

#### 399. `bundles/bloxd.io/main.js` (Changed code · before: `L11420` → after: `L11420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11420) · [Before (L11420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11420)

```diff
-                 ...YI.e,
+                 ...Jw.c,
```

#### 400. `bundles/bloxd.io/main.js` (Changed code · before: `L11428-L11429` → after: `L11428-L11429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11428-L11429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11428-L11429) · [Before (L11428-L11429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11428-L11429)

```diff
-               pvpCiv: zI.b,
-               clutch: aI.b,
+               pvpCiv: bw.e,
+               clutch: Ow.e,
```

#### 401. `bundles/bloxd.io/main.js` (Changed code · before: `L11431` → after: `L11431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11431) · [Before (L11431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11431)

```diff
-                 ...aI.b,
+                 ...Ow.e,
```

#### 402. `bundles/bloxd.io/main.js` (Changed code · before: `L11435` → after: `L11435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11435) · [Before (L11435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11435)

```diff
-                 ...aI.b,
+                 ...Ow.e,
```

#### 403. `bundles/bloxd.io/main.js` (Changed code · before: `L11439` → after: `L11439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11439) · [Before (L11439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11439)

```diff
-                 ...aI.b,
+                 ...Ow.e,
```

#### 404. `bundles/bloxd.io/main.js` (Changed code · before: `L11488` → after: `L11488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11488) · [Before (L11488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11488)

```diff
-             ...gI.d,
+             ...pw.b,
```

#### 405. `bundles/bloxd.io/main.js` (Changed code · before: `L11516` → after: `L11516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11516) · [Before (L11516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11516)

```diff
-             return null !== (JI = (0, pI.b)(rJ, II)) && void 0 !== JI ? JI : null
+             return null !== (Pw = (0, Fw.e)(uP, ww)) && void 0 !== Pw ? Pw : null
```

#### 406. `bundles/bloxd.io/main.js` (Changed code · before: `L11526` → after: `L11526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11526) · [Before (L11526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11526)

```diff
-             return null !== (JI = null === (iI = EJ(II)) || void 0 === iI ? void 0 : iI.shaderPackPolicy) && void 0 !== JI ? JI : "strict"
+             return null !== (Pw = null === (Uw = pP(ww)) || void 0 === Uw ? void 0 : Uw.shaderPackPolicy) && void 0 !== Pw ? Pw : "strict"
```

#### 407. `bundles/bloxd.io/main.js` (Changed code · before: `L11528` → after: `L11528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11528) · [Before (L11528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11528)

```diff
-         }, , , , , (II, JI, iI) => {
+         }, , , , , , , , , (ww, Pw, Uw) => {
```

#### 408. `bundles/bloxd.io/main.js` (Changed code · before: `L11547-L11549` → after: `L11547-L11549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11547-L11549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11547-L11549) · [Before (L11547-L11549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11547-L11549)

```diff
-             b: () => rI,
-             f: () => pI,
-             j: () => mI,
+             e: () => Dw,
+             i: () => Fw,
+             m: () => uw,
```

#### 409. `bundles/bloxd.io/main.js` (Changed code · before: `L11552` → after: `L11552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11552) · [Before (L11552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11552)

```diff
-         }, , , , , , (II, JI, iI) => {
+         }, , , , , (ww, Pw, Uw) => {
```

#### 410. `bundles/bloxd.io/main.js` (Changed code · before: `L11554` → after: `L11554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11554) · [Before (L11554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11554)

```diff
-             d: () => pI
+             b: () => Fw
```

#### 411. `bundles/bloxd.io/main.js` (Changed code · before: `L11577` → after: `L11577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11577) · [Before (L11577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11577)

```diff
-         }, , , , , (II, JI, iI) => {
+         }, , , (ww, Pw, Uw) => {
```

#### 412. `bundles/bloxd.io/main.js` (Changed code · before: `L11579` → after: `L11579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11579) · [Before (L11579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11579)

```diff
-             c: () => pI
+             e: () => Fw
```

#### 413. `bundles/bloxd.io/main.js` (Changed code · before: `L11594` → after: `L11594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11594) · [Before (L11594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11594)

```diff
-         }, , , , , (II, JI, iI) => {
+         }, , , , , , , , (ww, Pw, Uw) => {
```

#### 414. `bundles/bloxd.io/main.js` (Changed code · before: `L11596` → after: `L11596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11596) · [Before (L11596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11596)

```diff
-             c: () => pI
+             d: () => Fw
```

#### 415. `bundles/bloxd.io/main.js` (Changed code · before: `L11613` → after: `L11613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11613) · [Before (L11613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11613)

```diff
-         }, , , (II, JI, iI) => {
+         }, , , , , , , , , (ww, Pw, Uw) => {
```

#### 416. `bundles/bloxd.io/main.js` (Changed code · before: `L11615` → after: `L11615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11615) · [Before (L11615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11615)

```diff
-             d: () => pI
+             b: () => Fw
```

#### 417. `bundles/bloxd.io/main.js` (Changed code · before: `L11637` → after: `L11637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11637) · [Before (L11637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11637)

```diff
-         }, , , , , , , (II, JI, iI) => {
+         }, , , , , , , , , (ww, Pw, Uw) => {
```

#### 418. `bundles/bloxd.io/main.js` (Changed code · before: `L11639` → after: `L11639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11639) · [Before (L11639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11639)

```diff
-             d: () => pI
+             e: () => Fw
```

#### 419. `bundles/bloxd.io/main.js` (Changed code · before: `L11665` → after: `L11665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11665) · [Before (L11665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11665)

```diff
-             b: () => pI
+             c: () => Fw
```

#### 420. `bundles/bloxd.io/main.js` (Changed code · before: `L11693` → after: `L11693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11693) · [Before (L11693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11693)

```diff
-         }, , , , , , (II, JI, iI) => {
+         }, , , , , , , , , (ww, Pw, Uw) => {
```

#### 421. `bundles/bloxd.io/main.js` (Changed code · before: `L11695` → after: `L11695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11695) · [Before (L11695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11695)

```diff
-             c: () => pI
+             d: () => Fw
```

#### 422. `bundles/bloxd.io/main.js` (Changed code · before: `L11717` → after: `L11717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11717) · [Before (L11717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11717)

```diff
-         }, , (II, JI, iI) => {
+         }, , , , (ww, Pw, Uw) => {
```

#### 423. `bundles/bloxd.io/main.js` (Changed code · before: `L11745` → after: `L11745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11745) · [Before (L11745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11745)

```diff
-         }, , , , , , , (II, JI, iI) => {
+         }, , , , , (ww, Pw, Uw) => {
```

#### 424. `bundles/bloxd.io/main.js` (Changed code · before: `L11747` → after: `L11747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11747) · [Before (L11747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11747)

```diff
-             c: () => pI
+             e: () => Fw
```

#### 425. `bundles/bloxd.io/main.js` (Changed code · before: `L11760` → after: `L11760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11760) · [Before (L11760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11760)

```diff
-               dateAdded: iI(196).f
+               dateAdded: Uw(229).f
```

#### 426. `bundles/bloxd.io/main.js` (Changed code · before: `L11764` → after: `L11764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11764) · [Before (L11764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11764)

```diff
-         }, , , , , , , , , (II, JI, iI) => {
+         }, , , , (ww, Pw, Uw) => {
```

#### 427. `bundles/bloxd.io/main.js` (Changed code · before: `L11766` → after: `L11766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11766) · [Before (L11766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11766)

```diff
-             d: () => pI,
+             c: () => Fw,
```

#### 428. `bundles/bloxd.io/main.js` (Changed code · before: `L11772` → after: `L11772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11772) · [Before (L11772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11772)

```diff
-         }, , , , , , , , , (II, JI, iI) => {
+         }, , , , , , , , (ww, Pw, Uw) => {
```

#### 429. `bundles/bloxd.io/main.js` (Changed code · before: `L11774` → after: `L11774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11774) · [Before (L11774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11774)

```diff
-             d: () => pI
+             c: () => Fw
```

#### 430. `bundles/bloxd.io/main.js` (Changed code · before: `L11804` → after: `L11804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11804) · [Before (L11804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11804)

```diff
-         }, , , (II, JI, iI) => {
+         }, , , , , , , , (ww, Pw, Uw) => {
```

#### 431. `bundles/bloxd.io/main.js` (Changed code · before: `L11806` → after: `L11806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11806) · [Before (L11806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11806)

```diff
-             b: () => pI
+             d: () => Fw
```

#### 432. `bundles/bloxd.io/main.js` (Changed code · before: `L11821` → after: `L11821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11821) · [Before (L11821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11821)

```diff
-         }, , , , , , (II, JI, iI) => {
+         }, , , , , , , , , (ww, Pw, Uw) => {
```

#### 433. `bundles/bloxd.io/main.js` (Changed code · before: `L11823` → after: `L11823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11823) · [Before (L11823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11823)

```diff
-             b: () => pI
+             d: () => Fw
```

#### 434. `bundles/bloxd.io/main.js` (Changed code · before: `L11842` → after: `L11842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11842) · [Before (L11842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11842)

```diff
-             e: () => pI
+             b: () => Fw
```

#### 435. `bundles/bloxd.io/main.js` (Changed code · before: `L11865` → after: `L11865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11865) · [Before (L11865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11865)

```diff
-         }, , , , , (II, JI, iI) => {
+         }, , (ww, Pw, Uw) => {
```

#### 436. `bundles/bloxd.io/main.js` (Changed code · before: `L11867` → after: `L11867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11867) · [Before (L11867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11867)

```diff
-             e: () => pI
+             d: () => Fw
```

#### 437. `bundles/bloxd.io/main.js` (Changed code · before: `L11882` → after: `L11882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11882) · [Before (L11882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11882)

```diff
-         }, , , , , , , , , (II, JI, iI) => {
+         }, , , (ww, Pw, Uw) => {
```

#### 438. `bundles/bloxd.io/main.js` (Changed code · before: `L11884` → after: `L11884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11884) · [Before (L11884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11884)

```diff
-             b: () => pI
+             c: () => Fw
```

#### 439. `bundles/bloxd.io/main.js` (Changed code · before: `L11900` → after: `L11900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11900) · [Before (L11900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11900)

```diff
-         }, , , , , , , (II, JI, iI) => {
+         }, , , , , , (ww, Pw, Uw) => {
```

#### 440. `bundles/bloxd.io/main.js` (Changed code · before: `L11902` → after: `L11902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11902) · [Before (L11902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11902)

```diff
-             e: () => pI
+             d: () => Fw
```

#### 441. `bundles/bloxd.io/main.js` (Changed code · before: `L11930` → after: `L11930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11930) · [Before (L11930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11930)

```diff
-             c: () => pI
+             e: () => Fw
```

#### 442. `bundles/bloxd.io/main.js` (Changed code · before: `L11955` → after: `L11955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11955) · [Before (L11955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11955)

```diff
-         }, , , (II, JI, iI) => {
+         }, , , , (ww, Pw, Uw) => {
```

#### 443. `bundles/bloxd.io/main.js` (Changed code · before: `L11957` → after: `L11957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11957) · [Before (L11957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11957)

```diff
-             e: () => pI
+             b: () => Fw
```

#### 444. `bundles/bloxd.io/main.js` (Changed code · before: `L11982` → after: `L11982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11982) · [Before (L11982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11982)

```diff
-         }, , (II, JI, iI) => {
+         }, , , , , (ww, Pw, Uw) => {
```

#### 445. `bundles/bloxd.io/main.js` (Changed code · before: `L11984` → after: `L11984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L11984) · [Before (L11984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11984)

```diff
-             b: () => pI
+             c: () => Fw
```

#### 446. `bundles/bloxd.io/main.js` (Changed code · before: `L12005` → after: `L12005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12005) · [Before (L12005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12005)

```diff
-         }, , , , , (II, JI, iI) => {
+         }, , , (ww, Pw, Uw) => {
```

#### 447. `bundles/bloxd.io/main.js` (Changed code · before: `L12007` → after: `L12007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12007) · [Before (L12007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12007)

```diff
-             e: () => pI
+             c: () => Fw
```

#### 448. `bundles/bloxd.io/main.js` (Changed code · before: `L12021` → after: `L12021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12021) · [Before (L12021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12021)

```diff
-         }, , , , , (II, JI, iI) => {
+         }, , , , , , , (ww, Pw, Uw) => {
```

#### 449. `bundles/bloxd.io/main.js` (Changed code · before: `L12047` → after: `L12047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12047) · [Before (L12047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12047)

```diff
-         }, , , (II, JI, iI) => {
+         }, , , , (ww, Pw, Uw) => {
```

#### 450. `bundles/bloxd.io/main.js` (Changed code · before: `L12049` → after: `L12049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12049) · [Before (L12049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12049)

```diff
-             e: () => pI
+             c: () => Fw
```

#### 451. `bundles/bloxd.io/main.js` (Changed code · before: `L12067` → after: `L12067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12067) · [Before (L12067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12067)

```diff
-         }, , (II, JI, iI) => {
+         }, , , , , (ww, Pw, Uw) => {
```

#### 452. `bundles/bloxd.io/main.js` (Changed code · before: `L12083` → after: `L12083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12083) · [Before (L12083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12083)

```diff
-         }, , , , , , , , , (II, JI, iI) => {
+         }, , , , , , , (ww, Pw, Uw) => {
```

#### 453. `bundles/bloxd.io/main.js` (Changed code · before: `L12085` → after: `L12085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12085) · [Before (L12085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12085)

```diff
-             b: () => pI
+             e: () => Fw
```

#### 454. `bundles/bloxd.io/main.js` (Changed code · before: `L12111` → after: `L12111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12111) · [Before (L12111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12111)

```diff
-         }, , , , , (II, JI, iI) => {
+         }, , , , (ww, Pw, Uw) => {
```

#### 455. `bundles/bloxd.io/main.js` (Changed code · before: `L12131` → after: `L12131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12131) · [Before (L12131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12131)

```diff
-             b: () => pI
+             c: () => Fw
```

#### 456. `bundles/bloxd.io/main.js` (Changed code · before: `L12148` → after: `L12148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12148) · [Before (L12148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12148)

```diff
-         }, , , , , , , , , (II, JI, iI) => {
+         }, , , , (ww, Pw, Uw) => {
```

#### 457. `bundles/bloxd.io/main.js` (Changed code · before: `L12170` → after: `L12170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12170) · [Before (L12170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12170)

```diff
-             b: () => pI
+             e: () => Fw
```

#### 458. `bundles/bloxd.io/main.js` (Changed code · before: `L12186` → after: `L12186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12186) · [Before (L12186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12186)

```diff
-         }, , , (II, JI, iI) => {
+         }, , (ww, Pw, Uw) => {
```

#### 459. `bundles/bloxd.io/main.js` (Changed code · before: `L12208` → after: `L12208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12208) · [Before (L12208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12208)

```diff
-         }, , , , , , (II, JI, iI) => {
+         }, , , , , (ww, Pw, Uw) => {
```

#### 460. `bundles/bloxd.io/main.js` (Changed code · before: `L12210` → after: `L12210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12210) · [Before (L12210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12210)

```diff
-             b: () => pI
+             e: () => Fw
```

#### 461. `bundles/bloxd.io/main.js` (Changed code · before: `L12227` → after: `L12227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12227) · [Before (L12227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12227)

```diff
-         }, , , (II, JI, iI) => {
+         }, , (ww, Pw, Uw) => {
```

#### 462. `bundles/bloxd.io/main.js` (Changed code · before: `L12229` → after: `L12229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12229) · [Before (L12229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12229)

```diff
-             b: () => pI
+             d: () => Fw
```

#### 463. `bundles/bloxd.io/main.js` (Changed code · before: `L12245` → after: `L12245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12245) · [Before (L12245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12245)

```diff
-             e: () => pI
+             b: () => Fw
```

#### 464. `bundles/bloxd.io/main.js` (Changed code · before: `L12263` → after: `L12263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12263) · [Before (L12263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12263)

```diff
-         }, , , , , , , , (II, JI, iI) => {
+         }, , , , , (ww, Pw, Uw) => {
```

#### 465. `bundles/bloxd.io/main.js` (Changed code · before: `L12265` → after: `L12265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12265) · [Before (L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12265)

```diff
-             e: () => pI
+             d: () => Fw
```

#### 466. `bundles/bloxd.io/main.js` (Changed code · before: `L12284` → after: `L12284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12284) · [Before (L12284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12284)

```diff
-         }, , , , , , , , (II, JI, iI) => {
+         }, , , , , (ww, Pw, Uw) => {
```

#### 467. `bundles/bloxd.io/main.js` (Changed code · before: `L12286` → after: `L12286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12286) · [Before (L12286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12286)

```diff
-             d: () => pI
+             e: () => Fw
```

#### 468. `bundles/bloxd.io/main.js` (Changed code · before: `L12300` → after: `L12300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12300) · [Before (L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12300)

```diff
-         }, , , , , , , , , (II, JI, iI) => {
+         }, , , (ww, Pw, Uw) => {
```

#### 469. `bundles/bloxd.io/main.js` (Changed code · before: `L12315` → after: `L12315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12315) · [Before (L12315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12315)

```diff
-         }, , , , , , (II, JI, iI) => {
+         }, , , (ww, Pw, Uw) => {
```

#### 470. `bundles/bloxd.io/main.js` (Changed code · before: `L12333` → after: `L12333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12333) · [Before (L12333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12333)

```diff
-             b: () => pI
+             e: () => Fw
```

#### 471. `bundles/bloxd.io/main.js` (Changed code · before: `L12353` → after: `L12353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12353) · [Before (L12353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12353)

```diff
-         }, , , , , , , , , (II, JI, iI) => {
+         }, , , , , , , , (ww, Pw, Uw) => {
```

#### 472. `bundles/bloxd.io/main.js` (Changed code · before: `L12369` → after: `L12369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12369) · [Before (L12369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12369)

```diff
-         }, , , (II, JI, iI) => {
+         }, , , , , (ww, Pw, Uw) => {
```

#### 473. `bundles/bloxd.io/main.js` (Changed code · before: `L12371` → after: `L12371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12371) · [Before (L12371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12371)

```diff
-             e: () => pI
+             c: () => Fw
```

#### 474. `bundles/bloxd.io/main.js` (Changed code · before: `L12389` → after: `L12389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12389) · [Before (L12389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12389)

```diff
-         }, , , , , , (II, JI, iI) => {
+         }, , , (ww, Pw, Uw) => {
```

#### 475. `bundles/bloxd.io/main.js` (Changed code · before: `L12407` → after: `L12407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12407) · [Before (L12407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12407)

```diff
-         }, , (II, JI, iI) => {
+         }, , , , , , (ww, Pw, Uw) => {
```

#### 476. `bundles/bloxd.io/main.js` (Changed code · before: `L12409` → after: `L12409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12409) · [Before (L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12409)

```diff
-             d: () => pI
+             b: () => Fw
```

#### 477. `bundles/bloxd.io/main.js` (Changed code · before: `L12423` → after: `L12423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12423) · [Before (L12423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12423)

```diff
-         }, , , , , , , , (II, JI, iI) => {
+         }, , , , , , , , , (ww, Pw, Uw) => {
```

#### 478. `bundles/bloxd.io/main.js` (Changed code · before: `L12425` → after: `L12425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L12425) · [Before (L12425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L12425)

```diff
-             e: () => pI
+             d: () => Fw
```
