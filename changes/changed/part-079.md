# Changed — Bundle Modifications Report (Part 079 / 084)

- **Updated at**: `2026-12-24T23:35 JST`
- **Part**: `79 / 84` (**447** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 078](part-078.md) · [Part 080 →](part-080.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/main.js` (2329 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 35. `bundles/bloxd.io/main.js` (Changed code · before: `L391-L392` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L391-L392) · [Before (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L391-L392)

```diff
-                 const VV = fV.j.getItem("hudInfoPosition");
-                 return null === VV || iV.Rb.includes(VV) ? VV : (console.warn("Dropping stored stats position", VV), fV.j.removeItem("hudInfoPosition"), null)
+                 const ii = mi.i.getItem("hudInfoPosition");
+                 return null === ii || Ri.Wb.includes(ii) ? ii : (console.warn("Dropping stored stats position", ii), mi.i.removeItem("hudInfoPosition"), null)
```

#### 36. `bundles/bloxd.io/main.js` (Changed code · before: `L394-L407` → after: `L394-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L394-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L394-L407) · [Before (L394-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L394-L407)

```diff
-               disableBunnyHopping: null !== (nV = fV.j.getItem("disableBunnyHopping")) && void 0 !== nV && nV,
-               disableTexAtlas: null !== (xV = fV.j.getItem("disableTexAtlas")) && void 0 !== xV && xV,
-               disableFullscreen: null !== (sV = fV.j.getItem("disableFullscreen")) && void 0 !== sV && sV,
-               ezBridging: null === (NV = fV.j.getItem("ezBridging")) || void 0 === NV || NV,
-               ezTowering: null === (zV = fV.j.getItem("ezTowering")) || void 0 === zV || zV,
-               crouchIsToggle: null !== (bV = fV.j.getItem("crouchIsToggle")) && void 0 !== bV && bV,
-               vibration: null === (hV = fV.j.getItem("vibration")) || void 0 === hV || hV,
-               hideUiIsToggle: null !== (QV = fV.j.getItem("hideUiIsToggle")) && void 0 !== QV && QV,
-               enableLighting: null !== (VG = fV.j.getItem("enableLighting")) && void 0 !== VG && VG,
-               showFog: null !== (GG = fV.j.getItem("showFog")) && void 0 !== GG && GG,
-               fogChunkDistance: null !== (FG = fV.j.getItem("fogChunkDistance")) && void 0 !== FG ? FG : 2,
-               disableBobbing: null === (kG = fV.j.getItem("disableBobbing")) || void 0 === kG || kG,
-               disableAmbientOcclusion: null !== (iG = fV.j.getItem("disableAmbientOcclusion")) && void 0 !== iG && iG,
-               ambientLightIntensity: null !== (lG = fV.j.getItem("ambientLightIntensity")) && void 0 !== lG ? lG : .5,
+               disableBunnyHopping: null !== (bi = mi.i.getItem("disableBunnyHopping")) && void 0 !== bi && bi,
+               disableTexAtlas: null !== (Ji = mi.i.getItem("disableTexAtlas")) && void 0 !== Ji && Ji,
+               disableFullscreen: null !== (wi = mi.i.getItem("disableFullscreen")) && void 0 !== wi && wi,
+               ezBridging: null === (Bi = mi.i.getItem("ezBridging")) || void 0 === Bi || Bi,
+               ezTowering: null === (Li = mi.i.getItem("ezTowering")) || void 0 === Li || Li,
+               crouchIsToggle: null !== (Ci = mi.i.getItem("crouchIsToggle")) && void 0 !== Ci && Ci,
+               vibration: null === (iu = mi.i.getItem("vibration")) || void 0 === iu || iu,
+               hideUiIsToggle: null !== (uu = mi.i.getItem("hideUiIsToggle")) && void 0 !== uu && uu,
+               enableLighting: null !== (Uu = mi.i.getItem("enableLighting")) && void 0 !== Uu && Uu,
+               showFog: null !== (eu = mi.i.getItem("showFog")) && void 0 !== eu && eu,
+               fogChunkDistance: null !== (Ru = mi.i.getItem("fogChunkDistance")) && void 0 !== Ru ? Ru : 2,
+               disableBobbing: null === (Wu = mi.i.getItem("disableBobbing")) || void 0 === Wu || Wu,
+               disableAmbientOcclusion: null !== (mu = mi.i.getItem("disableAmbientOcclusion")) && void 0 !== mu && mu,
+               ambientLightIntensity: null !== (lu = mi.i.getItem("ambientLightIntensity")) && void 0 !== lu ? lu : .5,
```

#### 37. `bundles/bloxd.io/main.js` (Changed code · before: `L411-L424` → after: `L411-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L411-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L411-L424) · [Before (L411-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L411-L424)

```diff
-               useWebGpu: null !== (fG = fV.j.getItem(iV._c)) && void 0 !== fG ? fG : TG,
-               pixelScale: null !== (KG = fV.j.getItem("pixelScale")) && void 0 !== KG ? KG : (0, MV.getDeviceDefaultPixelScale)(),
-               pixelSmoothing: null === (yG = fV.j.getItem("pixelSmoothing")) || void 0 === yG || yG,
-               uiSize: null !== (IG = fV.j.getItem("uiSize")) && void 0 !== IG ? IG : 1,
-               showChunkBorders: null !== (dG = fV.j.getItem("showChunkBorders")) && void 0 !== dG && dG,
-               showWeaponRaycasts: null !== (XG = fV.j.getItem("showWeaponRaycasts")) && void 0 !== XG && XG,
-               hideNametags: null !== (MG = fV.j.getItem("hideNametags")) && void 0 !== MG && MG,
-               chunkFadeIn: null === (LG = fV.j.getItem("chunkFadeIn")) || void 0 === LG || LG,
-               enableClipping: null !== (jG = fV.j.getItem("enableClipping")) && void 0 !== jG && jG,
-               clipDurationSeconds: null !== (RG = fV.j.getItem("clipDurationSeconds")) && void 0 !== RG ? RG : AV.f,
-               showSoundDirections: null !== (eG = fV.j.getItem("showSoundDirections")) && void 0 !== eG && eG,
-               showTeamSymbols: null !== (gG = fV.j.getItem("showTeamSymbols")) && void 0 !== gG && gG,
-               legacyNavigationBar: null !== (YG = fV.j.getItem("legacyNavigationBar")) && void 0 !== YG && YG,
-               experimentalNewHud: null !== (wG = fV.j.getItem("experimentalNewHud")) && void 0 !== wG && wG,
+               useWebGpu: null !== (Gu = mi.i.getItem(Ri._c)) && void 0 !== Gu ? Gu : ru,
+               pixelScale: null !== (Iu = mi.i.getItem("pixelScale")) && void 0 !== Iu ? Iu : (0, Pi.getDeviceDefaultPixelScale)(),
+               pixelSmoothing: null === (vu = mi.i.getItem("pixelSmoothing")) || void 0 === vu || vu,
+               uiSize: null !== (Su = mi.i.getItem("uiSize")) && void 0 !== Su ? Su : 1,
+               showChunkBorders: null !== (Pu = mi.i.getItem("showChunkBorders")) && void 0 !== Pu && Pu,
+               showWeaponRaycasts: null !== (Du = mi.i.getItem("showWeaponRaycasts")) && void 0 !== Du && Du,
+               hideNametags: null !== (Zu = mi.i.getItem("hideNametags")) && void 0 !== Zu && Zu,
+               chunkFadeIn: null === (Xu = mi.i.getItem("chunkFadeIn")) || void 0 === Xu || Xu,
+               enableClipping: null !== (Qu = mi.i.getItem("enableClipping")) && void 0 !== Qu && Qu,
+               clipDurationSeconds: null !== (zu = mi.i.getItem("clipDurationSeconds")) && void 0 !== zu ? zu : qi.g,
+               showSoundDirections: null !== (Yu = mi.i.getItem("showSoundDirections")) && void 0 !== Yu && Yu,
+               showTeamSymbols: null !== (du = mi.i.getItem("showTeamSymbols")) && void 0 !== du && du,
+               legacyNavigationBar: null !== (su = mi.i.getItem("legacyNavigationBar")) && void 0 !== su && su,
+               experimentalNewHud: null !== (Ou = mi.i.getItem("experimentalNewHud")) && void 0 !== Ou && Ou,
```

#### 38. `bundles/bloxd.io/main.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L426) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L426)

```diff
-                 const VV = fV.j.getItem(CV);
+                 const ii = mi.i.getItem(Ei);
```

#### 39. `bundles/bloxd.io/main.js` (Changed code · before: `L437` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L437) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L437)

```diff
-                     return [FV, null !== (GV = fV.j.getItem(FV)) && void 0 !== GV ? GV : kV]
+                     return [Ui, null !== (ui = mi.i.getItem(Ui)) && void 0 !== ui ? ui : ei]
```

#### 40. `bundles/bloxd.io/main.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L439)

```diff
-                 return GV.cameraFOVPortrait = (0, BV.o)(), iV.cc.includes(GV.joystickMode) || (console.warn("Dropping stored joystick mode", GV.joystickMode), fV.j.removeItem("joystickMode"), GV.joystickMode = VV.joystickMode), GV
+                 return ui.cameraFOVPortrait = (0, ni.m)(), Ri.ec.includes(ui.joystickMode) || (console.warn("Dropping stored joystick mode", ui.joystickMode), mi.i.removeItem("joystickMode"), ui.joystickMode = ii.joystickMode), ui
```

#### 41. `bundles/bloxd.io/main.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L447)

```diff
-             const FV = null !== (GV = fV.j.getItem(eV.d)) && void 0 !== GV ? GV : (0, LV.f)();
+             const Ui = null !== (ui = mi.i.getItem(Qi.c)) && void 0 !== ui ? ui : (0, Di.g)();
```

#### 42. `bundles/bloxd.io/main.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L457) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L457)

```diff
-             return null !== fV.j.getItem(eV.d)
+             return null !== mi.i.getItem(Qi.c)
```

#### 43. `bundles/bloxd.io/main.js` (Changed code · before: `L463` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L463) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L463)

```diff
-               for (const GV in VV) kV.i.wX(`appManagerUpdated|${GV}`, VV[GV])
+               for (const ui in ii) ei.h.dS(`appManagerUpdated|${ui}`, ii[ui])
```

#### 44. `bundles/bloxd.io/main.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L477) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L477)

```diff
-               for (const iV in VV)(0, lV.Rc)(pG[iV], VV[iV]) || (GV[iV] = VV[iV], FV = !0);
+               for (const Ri in ii)(0, Wi.nd)(ju[Ri], ii[Ri]) || (ui[Ri] = ii[Ri], Ui = !0);
```

#### 45. `bundles/bloxd.io/main.js` (Changed code · before: `L484` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L484) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L484)

```diff
-                 fV.j.setItem("UseProfanityFilter", VV.useProfanityFilter), fV.j.setItem("showChat", VV.showChat), fV.j.setItem("showNewItemIndicator", VV.showNewItemIndicator), fV.j.setItem("showFriendOnlineToasts", VV.showFriendOnlineToasts), fV.j.setItem("friendRequestNotificat … [truncated]
+                 mi.i.setItem("UseProfanityFilter", ii.useProfanityFilter), mi.i.setItem("showChat", ii.showChat), mi.i.setItem("showNewItemIndicator", ii.showNewItemIndicator), mi.i.setItem("showFriendOnlineToasts", ii.showFriendOnlineToasts), mi.i.setItem("friendRequestNotificat … [truncated]
```

#### 46. `bundles/bloxd.io/main.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L487) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L487)

```diff
-                       kV = (0, BV.e)(),
+                       ei = (0, ni.d)(),
```

#### 47. `bundles/bloxd.io/main.js` (Changed code · before: `L489-L490` → after: `L489-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L489-L490) · [Before (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L489-L490)

```diff
-                     for (const lV of Object.keys(FV)) VV[lV] !== GV[lV] && "cameraFOVPortrait" !== lV && (VV[lV] === FV[lV] ? fV.j.removeItem(lV) : fV.j.setItem(lV, VV[lV]));
-                     (0, BV.x)(VV, GV, kV, iV)
+                     for (const Wi of Object.keys(Ui)) ii[Wi] !== ui[Wi] && "cameraFOVPortrait" !== Wi && (ii[Wi] === Ui[Wi] ? mi.i.removeItem(Wi) : mi.i.setItem(Wi, ii[Wi]));
+                     (0, ni.w)(ii, ui, ei, Ri)
```

#### 48. `bundles/bloxd.io/main.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L494) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L494)

```diff
-               void 0 !== GV.soundVolume && fV.j.setItem("soundVol", GV.soundVolume), void 0 !== GV.musicVolume && fV.j.setItem("musicVol", GV.musicVolume), void 0 !== GV.showDistantNametags && fV.j.setItem("showDistantNametags", GV.showDistantNametags), void 0 !== GV.enabledDebug … [truncated]
+               void 0 !== ui.soundVolume && mi.i.setItem("soundVol", ui.soundVolume), void 0 !== ui.musicVolume && mi.i.setItem("musicVol", ui.musicVolume), void 0 !== ui.showDistantNametags && mi.i.setItem("showDistantNametags", ui.showDistantNametags), void 0 !== ui.enabledDebug … [truncated]
```

#### 49. `bundles/bloxd.io/main.js` (Changed code · before: `L516` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L516) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L516)

```diff
-               return BG() ? pG.clientEscMenuOptions.antiAliasing : null !== (GV = (0, LV.b)(VV)) && void 0 !== GV ? GV : (0, LV.f)()
+               return Vu() ? ju.clientEscMenuOptions.antiAliasing : null !== (ui = (0, Di.b)(ii)) && void 0 !== ui ? ui : (0, Di.g)()
```

#### 50. `bundles/bloxd.io/main.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L521) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L521)

```diff
-               if (BG() || (FV = null !== GV && void 0 !== GV ? GV : (0, LV.f)()), FV !== pG.clientEscMenuOptions.antiAliasing) {
+               if (Vu() || (Ui = null !== ui && void 0 !== ui ? ui : (0, Di.g)()), Ui !== ju.clientEscMenuOptions.antiAliasing) {
```

#### 51. `bundles/bloxd.io/main.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L544) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L544)

```diff
-               let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, gV.o)(),
+               let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, zi.m)(),
```

#### 52. `bundles/bloxd.io/main.js` (Changed code · before: `L547-L548` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L547-L548) · [Before (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L547-L548)

```diff
-               const kV = (0, gV.A)(VV, GV, FV);
-               return (0, gV.E)() && !0 === fV.j.getItem(iV._c) && (fV.j.removeItem(iV._c), (0, wV.b)()), kV
+               const ei = (0, zi.x)(ii, ui, Ui);
+               return (0, zi.z)() && !0 === mi.i.getItem(Ri._c) && (mi.i.removeItem(Ri._c), (0, di.c)()), ei
```

#### 53. `bundles/bloxd.io/main.js` (Changed code · before: `L551` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L551) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L551)

```diff
-               (0, YV.d)(VV) && (0, gV.E)() && cG && pG.clientEscMenuOptions.useWebGpu && (AG = tG(), this.setEscMenuOptionsUnstored({
+               (0, Yi.e)(ii) && (0, zi.z)() && ku && ju.clientEscMenuOptions.useWebGpu && (gu = qu(), this.setEscMenuOptionsUnstored({
```

#### 54. `bundles/bloxd.io/main.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L556) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L556)

```diff
-               return (0, gV.M)() || null !== qG() || (0, RV.e)() || (0, jV.d)()
+               return (0, zi.H)() || null !== hu() || (0, Xi.d)() || (0, Zi.b)()
```

#### 55. `bundles/bloxd.io/main.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L559) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L559)

```diff
-               return (0, gV.E)()
+               return (0, zi.z)()
```

#### 56. `bundles/bloxd.io/main.js` (Changed code · before: `L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L562) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L562)

```diff
-               return cG ? AG : null
+               return ku ? gu : null
```

#### 57. `bundles/bloxd.io/main.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L565)

```diff
-               !0 === fV.j.getItem(oV.R) && (0, MV.hasUsableWebGpuAdapter)()
+               !0 === mi.i.getItem(si.M) && (0, Pi.hasUsableWebGpuAdapter)()
```

#### 58. `bundles/bloxd.io/main.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L609) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L609)

```diff
-         }, , , , , , (VV, GV, FV) => {
+         }, , , , , , , , , (ii, ui, Ui) => {
```

#### 59. `bundles/bloxd.io/main.js` (Changed code · before: `L611` → after: `L611-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L611-L612) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L611)

```diff
-             d: () => KV,
+             e: () => li,
+             f: () => Wi,
```

#### 60. `bundles/bloxd.io/main.js` (Changed code · before: `L614-L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L615) · [Before (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L614-L615)

```diff
-             i: () => IV,
-             m: () => XV
+             k: () => Si
```

#### 61. `bundles/bloxd.io/main.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L617) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L617)

```diff
-           var kV = FV(34),
+           var ei = Ui(36),
```

#### 62. `bundles/bloxd.io/main.js` (Changed code · before: `L627` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L627) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L627)

```diff
-               super(...arguments), this.iR = !1, this.lR = [], this.fR = {}
+               super(...arguments), this.uZ = !1, this.eZ = [], this.sZ = {}
```

#### 63. `bundles/bloxd.io/main.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L631) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L631)

```diff
-               this.iR || !FV ? this.emit(VV, GV) : this.lR.push({
+               this.uZ || !Ui ? this.emit(ii, ui) : this.eZ.push({
```

#### 64. `bundles/bloxd.io/main.js` (Changed code · before: `L638-L639` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L638-L639) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L638-L639)

```diff
-               const kV = this.yR(VV, GV);
-               return this.on(VV, kV), this.fR[VV] = (null !== (FV = this.fR[VV]) && void 0 !== FV ? FV : 0) + 1, {
+               const ei = this.VZ(ii, ui);
+               return this.on(ii, ei), this.sZ[ii] = (null !== (Ui = this.sZ[ii]) && void 0 !== Ui ? Ui : 0) + 1, {
```

#### 65. `bundles/bloxd.io/main.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L648)

```diff
-               const FV = this.yR(VV, GV);
+               const Ui = this.VZ(ii, ui);
```

#### 66. `bundles/bloxd.io/main.js` (Changed code · before: `L657-L658` → after: `L657-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L657-L658) · [Before (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L657-L658)

```diff
-                 FV = this.fR[GV];
-               FV > 1 ? this.fR[GV] = FV - 1 : 1 === FV && delete this.fR[GV]
+                 Ui = this.sZ[ui];
+               Ui > 1 ? this.sZ[ui] = Ui - 1 : 1 === Ui && delete this.sZ[ui]
```

#### 67. `bundles/bloxd.io/main.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L665) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L665)

```diff
-                   console.error(`Error in PubSub listener for event ${VV}:`, kV)
+                   console.error(`Error in PubSub listener for event ${ii}:`, ei)
```

#### 68. `bundles/bloxd.io/main.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L670) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L670)

```diff
-               this.iR = VV, VV && (this.lR.forEach((VV => {
+               this.uZ = ii, ii && (this.eZ.forEach((ii => {
```

#### 69. `bundles/bloxd.io/main.js` (Changed code · before: `L675-L676` → after: `L675-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L675-L676) · [Before (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L675-L676)

```diff
-                 this.wX(GV, FV)
-               })), this.lR = [])
+                 this.dS(ui, Ui)
+               })), this.eZ = [])
```

#### 70. `bundles/bloxd.io/main.js` (Changed code · before: `L679` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L679) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L679)

```diff
-               this.lR = []
+               this.eZ = []
```

#### 71. `bundles/bloxd.io/main.js` (Changed code · before: `L685` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L685) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L685)

```diff
-             IV.gR(!0)
+             Ii.bZ(!0)
```

#### 72. `bundles/bloxd.io/main.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L694)

```diff
-         }, , , , , , , VV => {
+         }, , , , , ii => {
```

#### 73. `bundles/bloxd.io/main.js` (Changed code · before: `L701` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L701) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L701)

```diff
-             this.cX = VV, this.context = GV, this.once = FV || !1
+             this.fn = ii, this.context = ui, this.once = Ui || !1
```

#### 74. `bundles/bloxd.io/main.js` (Changed code · before: `L707-L708` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L707-L708) · [Before (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L707-L708)

```diff
-               yV = FV ? FV + GV : GV;
-             return VV._events[yV] ? VV._events[yV].cX ? VV._events[yV] = [VV._events[yV], KV] : VV._events[yV].push(KV) : (VV._events[yV] = KV, VV._eventsCount++), VV
+               Gi = Ui ? Ui + ui : ui;
+             return ii._events[Gi] ? ii._events[Gi].fn ? ii._events[Gi] = [ii._events[Gi], li] : ii._events[Gi].push(li) : (ii._events[Gi] = li, ii._eventsCount++), ii
```

#### 75. `bundles/bloxd.io/main.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L712)

```diff
-             0 === --VV._eventsCount ? VV._events = new kV : delete VV._events[GV]
+             0 === --ii._eventsCount ? ii._events = new ei : delete ii._events[ui]
```

#### 76. `bundles/bloxd.io/main.js` (Changed code · before: `L724` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L724) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L724)

```diff
-             var GV = FV ? FV + VV : VV,
+             var ui = Ui ? Ui + ii : ii,
```

#### 77. `bundles/bloxd.io/main.js` (Changed code · before: `L727-L728` → after: `L727-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L727-L728) · [Before (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L727-L728)

```diff
-             if (kV.cX) return [kV.cX];
-             for (var iV = 0, lV = kV.length, fV = new Array(lV); iV < lV; iV++) fV[iV] = kV[iV].cX;
+             if (ei.fn) return [ei.fn];
+             for (var Ri = 0, Wi = ei.length, mi = new Array(Wi); Ri < Wi; Ri++) mi[Ri] = ei[Ri].fn;
```

#### 78. `bundles/bloxd.io/main.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L731) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L731)

```diff
-             var GV = FV ? FV + VV : VV,
+             var ui = Ui ? Ui + ii : ii,
```

#### 79. `bundles/bloxd.io/main.js` (Changed code · before: `L733` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L733) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L733)

```diff
-             return kV ? kV.cX ? 1 : kV.length : 0
+             return ei ? ei.fn ? 1 : ei.length : 0
```

#### 80. `bundles/bloxd.io/main.js` (Changed code · before: `L735` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L735) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L735)

```diff
-             var KV = FV ? FV + VV : VV;
+             var li = Ui ? Ui + ii : ii;
```

#### 81. `bundles/bloxd.io/main.js` (Changed code · before: `L739-L740` → after: `L739-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L739-L740) · [Before (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L739-L740)

```diff
-             if (dV.cX) {
-               switch (dV.once && this.removeListener(VV, dV.cX, void 0, !0), XV) {
+             if (vi.fn) {
+               switch (vi.once && this.removeListener(ii, vi.fn, void 0, !0), Si) {
```

#### 82. `bundles/bloxd.io/main.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L742)

```diff
-                   return dV.cX.call(dV.context), !0;
+                   return vi.fn.call(vi.context), !0;
```

#### 83. `bundles/bloxd.io/main.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L744) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L744)

```diff
-                   return dV.cX.call(dV.context, GV), !0;
+                   return vi.fn.call(vi.context, ui), !0;
```

#### 84. `bundles/bloxd.io/main.js` (Changed code · before: `L746` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L746) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L746)

```diff
-                   return dV.cX.call(dV.context, GV, kV), !0;
+                   return vi.fn.call(vi.context, ui, ei), !0;
```

#### 85. `bundles/bloxd.io/main.js` (Changed code · before: `L748` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L748) · [Before (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L748)

```diff
-                   return dV.cX.call(dV.context, GV, kV, iV), !0;
+                   return vi.fn.call(vi.context, ui, ei, Ri), !0;
```

#### 86. `bundles/bloxd.io/main.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L750) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L750)

```diff
-                   return dV.cX.call(dV.context, GV, kV, iV, lV), !0;
+                   return vi.fn.call(vi.context, ui, ei, Ri, Wi), !0;
```

#### 87. `bundles/bloxd.io/main.js` (Changed code · before: `L752` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L752) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L752)

```diff
-                   return dV.cX.call(dV.context, GV, kV, iV, lV, fV), !0
+                   return vi.fn.call(vi.context, ui, ei, Ri, Wi, mi), !0
```

#### 88. `bundles/bloxd.io/main.js` (Changed code · before: `L755` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L755) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L755)

```diff
-               dV.cX.apply(dV.context, yV)
+               vi.fn.apply(vi.context, Gi)
```

#### 89. `bundles/bloxd.io/main.js` (Changed code · before: `L758` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L758) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L758)

```diff
-               for (IV = 0; IV < LV; IV++) switch (dV[IV].once && this.removeListener(VV, dV[IV].cX, void 0, !0), XV) {
+               for (Ii = 0; Ii < Di; Ii++) switch (vi[Ii].once && this.removeListener(ii, vi[Ii].fn, void 0, !0), Si) {
```

#### 90. `bundles/bloxd.io/main.js` (Changed code · before: `L760` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L760) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L760)

```diff
-                   dV[IV].cX.call(dV[IV].context);
+                   vi[Ii].fn.call(vi[Ii].context);
```

#### 91. `bundles/bloxd.io/main.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L763)

```diff
-                   dV[IV].cX.call(dV[IV].context, GV);
+                   vi[Ii].fn.call(vi[Ii].context, ui);
```

#### 92. `bundles/bloxd.io/main.js` (Changed code · before: `L766` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L766) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L766)

```diff
-                   dV[IV].cX.call(dV[IV].context, GV, kV);
+                   vi[Ii].fn.call(vi[Ii].context, ui, ei);
```

#### 93. `bundles/bloxd.io/main.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L769) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L769)

```diff
-                   dV[IV].cX.call(dV[IV].context, GV, kV, iV);
+                   vi[Ii].fn.call(vi[Ii].context, ui, ei, Ri);
```

#### 94. `bundles/bloxd.io/main.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L774)

```diff
-                   dV[IV].cX.apply(dV[IV].context, yV)
+                   vi[Ii].fn.apply(vi[Ii].context, Gi)
```

#### 95. `bundles/bloxd.io/main.js` (Changed code · before: `L783` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L783) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L783)

```diff
-             var lV = FV ? FV + VV : VV;
+             var Wi = Ui ? Ui + ii : ii;
```

#### 96. `bundles/bloxd.io/main.js` (Changed code · before: `L787` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L787) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L787)

```diff
-             if (KV.cX) KV.cX !== GV || iV && !KV.once || kV && KV.context !== kV || fV(this, lV);
+             if (li.fn) li.fn !== ui || Ri && !li.once || ei && li.context !== ei || mi(this, Wi);
```

#### 97. `bundles/bloxd.io/main.js` (Changed code · before: `L789-L790` → after: `L789-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L789-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L789-L790) · [Before (L789-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L789-L790)

```diff
-               for (var yV = 0, IV = [], dV = KV.length; yV < dV; yV++)(KV[yV].cX !== GV || iV && !KV[yV].once || kV && KV[yV].context !== kV) && IV.push(KV[yV]);
-               IV.length ? this._events[lV] = 1 === IV.length ? IV[0] : IV : fV(this, lV)
+               for (var Gi = 0, Ii = [], vi = li.length; Gi < vi; Gi++)(li[Gi].fn !== ui || Ri && !li[Gi].once || ei && li[Gi].context !== ei) && Ii.push(li[Gi]);
+               Ii.length ? this._events[Wi] = 1 === Ii.length ? Ii[0] : Ii : mi(this, Wi)
```

#### 98. `bundles/bloxd.io/main.js` (Changed code · before: `L793` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L793) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L793)

```diff
-           }, KV.prototype.wM = function(VV) {
+           }, li.prototype.vP = function(ii) {
```

#### 99. `bundles/bloxd.io/main.js` (Changed code · before: `L795` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L795) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L795)

```diff
-             return VV ? (GV = FV ? FV + VV : VV, this._events[GV] && fV(this, GV)) : (this._events = new kV, this._eventsCount = 0), this
+             return ii ? (ui = Ui ? Ui + ii : ii, this._events[ui] && mi(this, ui)) : (this._events = new ei, this._eventsCount = 0), this
```

#### 100. `bundles/bloxd.io/main.js` (Changed code · before: `L797` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L797) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L797)

```diff
-         }, , (VV, GV, FV) => {
+         }, , , , , , , , , (ii, ui, Ui) => {
```

#### 101. `bundles/bloxd.io/main.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L799) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L799)

```diff
-             e: () => wV,
+             c: () => di,
```

#### 102. `bundles/bloxd.io/main.js` (Changed code · before: `L801` → after: `L801-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L801-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L801-L803) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L801)

```diff
-             j: () => OV,
+             i: () => Oi,
+             l: () => ti,
+             o: () => qi,
```

#### 103. `bundles/bloxd.io/main.js` (Changed code · before: `L803-L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L805) · [Before (L803-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L803-L805)

```diff
-             u: () => AV,
-             q: () => TV,
-             v: () => YV
+             q: () => Yi
```

#### 104. `bundles/bloxd.io/main.js` (Changed code · before: `L807` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L807) · [Before (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L807)

```diff
-           var kV = FV(44),
+           var ei = Ui(47),
```

#### 105. `bundles/bloxd.io/main.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L809)

```diff
-             lV = FV(48),
+             Wi = Ui(53),
```

#### 106. `bundles/bloxd.io/main.js` (Changed code · before: `L811-L812` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L811-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L811-L812) · [Before (L811-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L811-L812)

```diff
-             KV = FV(55),
-             yV = FV(60);
+             li = Ui(62),
+             Gi = Ui(66);
```

#### 107. `bundles/bloxd.io/main.js` (Changed code · before: `L863` → after: `L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L863) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L863)

```diff
-                   GV.push(`${FV}:${kV.join("/")}`)
+                   ui.push(`${Ui}:${ei.join("/")}`)
```

#### 108. `bundles/bloxd.io/main.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L867)

```diff
-               null === GV || GV.length > 3e3 ? console.warn("Key bindings not kept after reload: " + (null === GV ? "a key name the bindings cookie can't hold" : `${GV.length} characters, over 3000`)) : "" === GV ? this.cookies.removeItem(IV, {
+               null === ui || ui.length > 3e3 ? console.warn("Key bindings not kept after reload: " + (null === ui ? "a key name the bindings cookie can't hold" : `${ui.length} characters, over 3000`)) : "" === ui ? this.cookies.removeItem(Ii, {
```

#### 109. `bundles/bloxd.io/main.js` (Changed code · before: `L877` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L877) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L877)

```diff
-               return `bloxd-${VV}`
+               return `bloxd-${ii}`
```

#### 110. `bundles/bloxd.io/main.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L905) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L905)

```diff
-                   ...FV ? gV : eV,
+                   ...Ui ? zi : Qi,
```

#### 111. `bundles/bloxd.io/main.js` (Changed code · before: `L917` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L917) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L917)

```diff
-                 return console.error("Caught error", FV, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (GV = this._cachedVals[VV]) && void 0 !== GV ? GV : null
+                 return console.error("Caught error", Ui, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (ui = this._cachedVals[ii]) && void 0 !== ui ? ui : null
```

#### 112. `bundles/bloxd.io/main.js` (Changed code · before: `L926` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L926) · [Before (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L926)

```diff
-                 fV().remove(VV, GV ? gV : eV)
+                 mi().remove(ii, ui ? zi : Qi)
```

#### 113. `bundles/bloxd.io/main.js` (Changed code · before: `L959` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L959) · [Before (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L959)

```diff
-                 return console.error("Caught error", iV, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
+                 return console.error("Caught error", Ri, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
```

#### 114. `bundles/bloxd.io/main.js` (Changed code · before: `L991` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L991) · [Before (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L991)

```diff
-                 return console.error("Caught error", FV, "when attempting to read from sessionStorage."), null !== (GV = this._cachedVals[VV]) && void 0 !== GV ? GV : null
+                 return console.error("Caught error", Ui, "when attempting to read from sessionStorage."), null !== (ui = this._cachedVals[ii]) && void 0 !== ui ? ui : null
```

#### 115. `bundles/bloxd.io/main.js` (Changed code · before: `L1018` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1018) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1018)

```diff
-                 return null !== (kV = this._cachedVals[VV]) && void 0 !== kV ? kV : null
+                 return null !== (ei = this._cachedVals[ii]) && void 0 !== ei ? ei : null
```

#### 116. `bundles/bloxd.io/main.js` (Changed code · before: `L1040` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1040) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1040)

```diff
-                   for (let kV, iV, lV = 0, fV = 0; iV = VV.charAt(fV++); ~iV && (kV = lV % 4 ? 64 * kV + iV : iV, lV++ % 4) ? GV += String.fromCharCode(255 & kV >> (-2 * lV & 6)) : 0) iV = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(iV);
+                   for (let ei, Ri, Wi = 0, mi = 0; Ri = ii.charAt(mi++); ~Ri && (ei = Wi % 4 ? 64 * ei + Ri : Ri, Wi++ % 4) ? ui += String.fromCharCode(255 & ei >> (-2 * Wi & 6)) : 0) Ri = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Ri);
```

#### 117. `bundles/bloxd.io/main.js` (Changed code · before: `L1047` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1047) · [Before (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1047)

```diff
-               return fV ? iV = fV : (iV = cV.FZAkcO(iV), VV[lV] = iV), iV
+               return mi ? Ri = mi : (Ri = ri.FZAkcO(Ri), ii[Wi] = Ri), Ri
```

#### 118. `bundles/bloxd.io/main.js` (Changed code · before: `L1082` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1082) · [Before (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1082)

```diff
-                 lV && (IV = (0, KV.f)(IV), XV && (XV = (0, KV.f)(XV)));
+                 Wi && (Ii = (0, li.g)(Ii), Si && (Si = (0, li.g)(Si)));
```

#### 119. `bundles/bloxd.io/main.js` (Changed code · before: `L1094` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1094) · [Before (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1094)

```diff
-         }, , , , , , , , (VV, GV, FV) => {
+         }, , (ii, ui, Ui) => {
```

#### 120. `bundles/bloxd.io/main.js` (Changed code · before: `L1226` → after: `L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1226) · [Before (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1226)

```diff
-                 return VV instanceof this ? VV : lV.resolve(new this(iV), VV)
+                 return ii instanceof this ? ii : Wi.resolve(new this(Ri), ii)
```

#### 121. `bundles/bloxd.io/main.js` (Changed code · before: `L1275` → after: `L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1275) · [Before (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1275)

```diff
-                 return this.state !== yV ? XV(FV, this.state === KV ? VV : GV, this.outcome) : this.queue.push(new dV(FV, VV, GV)), FV
+                 return this.state !== Gi ? Si(Ui, this.state === li ? ii : ui, this.outcome) : this.queue.push(new vi(Ui, ii, ui)), Ui
```

#### 122. `bundles/bloxd.io/main.js` (Changed code · before: `L1648` → after: `L1648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1648) · [Before (L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1648)

```diff
-                       return VV ? GV : mV(GV)
+                       return ii ? ui : Vi(ui)
```

#### 123. `bundles/bloxd.io/main.js` (Changed code · before: `L1924` → after: `L1924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1924) · [Before (L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1924)

```diff
-                   VV instanceof ArrayBuffer ? (kV = VV, iV += FG) : (kV = VV.buffer, "[object Int8Array]" === FV ? iV += iG : "[object Uint8Array]" === FV ? iV += lG : "[object Uint8ClampedArray]" === FV ? iV += fG : "[object Int16Array]" === FV ? iV += KG : "[object Uint16Array] … [truncated]
+                   ii instanceof ArrayBuffer ? (ei = ii, Ri += Ru) : (ei = ii.buffer, "[object Int8Array]" === Ui ? Ri += mu : "[object Uint8Array]" === Ui ? Ri += lu : "[object Uint8ClampedArray]" === Ui ? Ri += Gu : "[object Int16Array]" === Ui ? Ri += Iu : "[object Uint16Array] … [truncated]
```

#### 124. `bundles/bloxd.io/main.js` (Changed code · before: `L1948` → after: `L1948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1948) · [Before (L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1948)

```diff
-                   case FG:
+                   case Ru:
```

#### 125. `bundles/bloxd.io/main.js` (Changed code · before: `L1950` → after: `L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1950) · [Before (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1950)

```diff
-                   case kG:
+                   case Wu:
```

#### 126. `bundles/bloxd.io/main.js` (Changed code · before: `L1954` → after: `L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1954) · [Before (L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1954)

```diff
-                   case iG:
+                   case mu:
```

#### 127. `bundles/bloxd.io/main.js` (Changed code · before: `L1956` → after: `L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1956) · [Before (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1956)

```diff
-                   case lG:
+                   case lu:
```

#### 128. `bundles/bloxd.io/main.js` (Changed code · before: `L1958` → after: `L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1958) · [Before (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1958)

```diff
-                   case fG:
+                   case Gu:
```

#### 129. `bundles/bloxd.io/main.js` (Changed code · before: `L1960` → after: `L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1960) · [Before (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1960)

```diff
-                   case KG:
+                   case Iu:
```

#### 130. `bundles/bloxd.io/main.js` (Changed code · before: `L1962` → after: `L1962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1962) · [Before (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1962)

```diff
-                   case IG:
+                   case Su:
```

#### 131. `bundles/bloxd.io/main.js` (Changed code · before: `L1964` → after: `L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1964) · [Before (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1964)

```diff
-                   case yG:
+                   case vu:
```

#### 132. `bundles/bloxd.io/main.js` (Changed code · before: `L1966` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1966) · [Before (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1966)

```diff
-                   case dG:
+                   case Pu:
```

#### 133. `bundles/bloxd.io/main.js` (Changed code · before: `L1968` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1968) · [Before (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1968)

```diff
-                   case XG:
+                   case Du:
```

#### 134. `bundles/bloxd.io/main.js` (Changed code · before: `L1970` → after: `L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L1970) · [Before (L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L1970)

```diff
-                   case MG:
+                   case Zu:
```

#### 135. `bundles/bloxd.io/main.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2008) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2008)

```diff
-                 return FV.pR = wG, iV
+                 return Ui.cX = Ou, Ri
```

#### 136. `bundles/bloxd.io/main.js` (Changed code · before: `L2030` → after: `L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2030) · [Before (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2030)

```diff
-                         kV && (kV = iV.pR.deserialize(kV)), GV(kV)
+                         ei && (ei = Ri.cX.deserialize(ei)), ui(ei)
```

#### 137. `bundles/bloxd.io/main.js` (Changed code · before: `L2050` → after: `L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2050) · [Before (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2050)

```diff
-                             if (IV && (IV = iV.pR.deserialize(IV)), void 0 !== (IV = VV(IV, yV.key, KV + 1))) return void GV(IV)
+                             if (Ii && (Ii = Ri.cX.deserialize(Ii)), void 0 !== (Ii = ii(Ii, Gi.key, li + 1))) return void ui(Ii)
```

#### 138. `bundles/bloxd.io/main.js` (Changed code · before: `L2070` → after: `L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2070) · [Before (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2070)

```diff
-                     yV.pR.serialize(GV, (function(GV, IV) {
+                     Gi.cX.serialize(ui, (function(ui, Ii) {
```

#### 139. `bundles/bloxd.io/main.js` (Changed code · before: `L2281` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2281) · [Before (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2281)

```diff
-                 return FV.keyPrefix = uG(VV, GV._defaultConfig), ZG() ? (GV._dbInfo = FV, FV.pR = wG, IV.resolve()) : IV.reject()
+                 return Ui.keyPrefix = cu(ii, ui._defaultConfig), Fu() ? (ui._dbInfo = Ui, Ui.cX = Ou, Ii.resolve()) : Ii.reject()
```

#### 140. `bundles/bloxd.io/main.js` (Changed code · before: `L2301` → after: `L2301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2301) · [Before (L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2301)

```diff
-                   return kV && (kV = GV.pR.deserialize(kV)), kV
+                   return ei && (ei = ui.cX.deserialize(ei)), ei
```

#### 141. `bundles/bloxd.io/main.js` (Changed code · before: `L2313` → after: `L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2313) · [Before (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2313)

```diff
-                         if (IV && (IV = GV.pR.deserialize(IV)), void 0 !== (IV = VV(IV, yV.substring(iV), fV++))) return IV
+                         if (Ii && (Ii = ui.cX.deserialize(Ii)), void 0 !== (Ii = ii(Ii, Gi.substring(Ri), mi++))) return Ii
```

#### 142. `bundles/bloxd.io/main.js` (Changed code · before: `L2371` → after: `L2371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2371) · [Before (L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2371)

```diff
-                     fV.pR.serialize(GV, (function(GV, kV) {
+                     mi.cX.serialize(ui, (function(ui, ei) {
```

#### 143. `bundles/bloxd.io/main.js` (Changed code · before: `L2591` → after: `L2591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2591) · [Before (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2591)

```diff
-         }, , , , (VV, GV, FV) => {
+         }, , , , , , (ii, ui, Ui) => {
```

#### 144. `bundles/bloxd.io/main.js` (Changed code · before: `L2660` → after: `L2660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2660) · [Before (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2660)

```diff
-         }, , , , , , , (VV, GV, FV) => {
+         }, , , , , , , , , (ii, ui, Ui) => {
```

#### 145. `bundles/bloxd.io/main.js` (Changed code · before: `L2663` → after: `L2663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2663) · [Before (L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2663)

```diff
-             f: () => yV
+             g: () => Gi
```

#### 146. `bundles/bloxd.io/main.js` (Changed code · before: `L2735` → after: `L2735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2735) · [Before (L2735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2735)

```diff
-             return FV ? iV : VV
+             return Ui ? Ri : ii
```

#### 147. `bundles/bloxd.io/main.js` (Changed code · before: `L2737` → after: `L2737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2737) · [Before (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2737)

```diff
-         }, , , , , (VV, GV, FV) => {
+         }, , , , (ii, ui, Ui) => {
```

#### 148. `bundles/bloxd.io/main.js` (Changed code · before: `L2742` → after: `L2741-L2742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2741-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2741-L2742) · [Before (L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2742)

```diff
-             i: () => kV
+             h: () => Wi,
+             j: () => ei
```

#### 149. `bundles/bloxd.io/main.js` (Changed code · before: `L2938` → after: `L2938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2938) · [Before (L2938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2938)

```diff
-         }, , , , , , , , , (VV, GV, FV) => {
+         }, , , , , , , , (ii, ui, Ui) => {
```

#### 150. `bundles/bloxd.io/main.js` (Changed code · before: `L2940` → after: `L2940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2940) · [Before (L2940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2940)

```diff
-             e: () => iV
+             b: () => Ri
```

#### 151. `bundles/bloxd.io/main.js` (Changed code · before: `L2942` → after: `L2942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2942) · [Before (L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2942)

```diff
-           var kV = FV(36);
+           var ei = Ui(45);
```

#### 152. `bundles/bloxd.io/main.js` (Changed code · before: `L2946` → after: `L2946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2946) · [Before (L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2946)

```diff
-             return null !== (VV = kV.j.getItem("soundVol")) && void 0 !== VV ? VV : .5
+             return null !== (ii = ei.i.getItem("soundVol")) && void 0 !== ii ? ii : .5
```

#### 153. `bundles/bloxd.io/main.js` (Changed code · before: `L2948-L2951` → after: `L2948-L2951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2948-L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L2948-L2951) · [Before (L2948-L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L2948-L2951)

```diff
-         }, , , , , , , (VV, GV, FV) => {
-           VV.exports = FV(84)
-         }, , , , , , , , (VV, GV, FV) => {
-           var kV = FV(86),
+         }, , , , , , (ii, ui, Ui) => {
+           ii.exports = Ui(89)
+         }, , , , , , , , , (ii, ui, Ui) => {
+           var ei = Ui(91),
```

#### 154. `bundles/bloxd.io/main.js` (Changed code · before: `L3062-L3063` → after: `L3062-L3063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3062-L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3062-L3063) · [Before (L3062-L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3062-L3063)

```diff
-                   case iV:
-                   case lV:
+                   case Ri:
+                   case Wi:
```

#### 155. `bundles/bloxd.io/main.js` (Changed code · before: `L3084` → after: `L3084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3084) · [Before (L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3084)

```diff
-                   return null === VV || "object" !== typeof VV ? null : "function" === typeof(VV = MV && VV[MV] || VV["@@iterator"]) ? VV : null
+                   return null === ii || "object" !== typeof ii ? null : "function" === typeof(ii = Pi && ii[Pi] || ii["@@iterator"]) ? ii : null
```

#### 156. `bundles/bloxd.io/main.js` (Changed code · before: `L3271` → after: `L3271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3271) · [Before (L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3271)

```diff
-         }, , , (VV, GV, FV) => {
+         }, , , , , (ii, ui, Ui) => {
```

#### 157. `bundles/bloxd.io/main.js` (Changed code · before: `L3278` → after: `L3278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3278) · [Before (L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3278)

```diff
-           }(), VV.exports = FV(95)
+           }(), ii.exports = Ui(102)
```

#### 158. `bundles/bloxd.io/main.js` (Changed code · before: `L3280-L3282` → after: `L3280-L3282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3280-L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3280-L3282) · [Before (L3280-L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3280-L3282)

```diff
-           var kV = FV(76),
-             iV = FV(86),
-             lV = FV(104);
+           var ei = Ui(80),
+             Ri = Ui(91),
+             Wi = Ui(108);
```

#### 159. `bundles/bloxd.io/main.js` (Changed code · before: `L3369` → after: `L3369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3369) · [Before (L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3369)

```diff
-             }(GV) && (null === FV ? VV.removeAttribute(GV) : VV.setAttribute(GV, "" + FV)) : iV.mustUseProperty ? VV[iV.propertyName] = null === FV ? 3 !== iV.type && "" : FV : (GV = iV.attributeName, kV = iV.attributeNamespace, null === FV ? VV.removeAttribute(GV) : (FV = 3 ===  … [truncated]
+             }(ui) && (null === Ui ? ii.removeAttribute(ui) : ii.setAttribute(ui, "" + Ui)) : Ri.mustUseProperty ? ii[Ri.propertyName] = null === Ui ? 3 !== Ri.type && "" : Ui : (ui = Ri.attributeName, ei = Ri.attributeNamespace, null === Ui ? ii.removeAttribute(ui) : (Ui = 3 ===  … [truncated]
```

#### 160. `bundles/bloxd.io/main.js` (Changed code · before: `L3410` → after: `L3410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3410) · [Before (L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3410)

```diff
-             return null === VV || "object" !== typeof VV ? null : "function" === typeof(VV = SV && VV[SV] || VV["@@iterator"]) ? VV : null
+             return null === ii || "object" !== typeof ii ? null : "function" === typeof(ii = ai && ii[ai] || ii["@@iterator"]) ? ii : null
```

#### 161. `bundles/bloxd.io/main.js` (Changed code · before: `L3508` → after: `L3508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3508) · [Before (L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3508)

```diff
-               case AV:
+               case qi:
```

#### 162. `bundles/bloxd.io/main.js` (Changed code · before: `L3510` → after: `L3510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3510) · [Before (L3510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3510)

```diff
-               case qV:
+               case Ti:
```

#### 163. `bundles/bloxd.io/main.js` (Changed code · before: `L3512` → after: `L3512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3512) · [Before (L3512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3512)

```diff
-               case cV:
+               case ri:
```

#### 164. `bundles/bloxd.io/main.js` (Changed code · before: `L3514` → after: `L3514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3514) · [Before (L3514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3514)

```diff
-               case TV:
+               case gi:
```

#### 165. `bundles/bloxd.io/main.js` (Changed code · before: `L3516` → after: `L3516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3516) · [Before (L3516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3516)

```diff
-               case mV:
+               case Vi:
```

#### 166. `bundles/bloxd.io/main.js` (Changed code · before: `L3518` → after: `L3518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3518) · [Before (L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3518)

```diff
-               case DV:
+               case Hi:
```

#### 167. `bundles/bloxd.io/main.js` (Changed code · before: `L3522` → after: `L3522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3522) · [Before (L3522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3522)

```diff
-               case aV:
+               case ji:
```

#### 168. `bundles/bloxd.io/main.js` (Changed code · before: `L3524` → after: `L3524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3524) · [Before (L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3524)

```diff
-               case pV:
+               case ki:
```

#### 169. `bundles/bloxd.io/main.js` (Changed code · before: `L3526` → after: `L3526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3526) · [Before (L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3526)

```diff
-               case BV:
+               case ni:
```

#### 170. `bundles/bloxd.io/main.js` (Changed code · before: `L3529` → after: `L3529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3529) · [Before (L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3529)

```diff
-               case CV:
+               case Ei:
```

#### 171. `bundles/bloxd.io/main.js` (Changed code · before: `L3531` → after: `L3531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3531) · [Before (L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3531)

```diff
-               case JV:
+               case Ni:
```

#### 172. `bundles/bloxd.io/main.js` (Changed code · before: `L3533` → after: `L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3533) · [Before (L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3533)

```diff
-               case UV:
+               case fi:
```

#### 173. `bundles/bloxd.io/main.js` (Changed code · before: `L3617` → after: `L3617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3617) · [Before (L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3617)

```diff
-               checked: null != FV ? FV : VV._wrapperState.initialChecked
+               checked: null != Ui ? Ui : ii._wrapperState.initialChecked
```

#### 174. `bundles/bloxd.io/main.js` (Changed code · before: `L3917` → after: `L3917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3917) · [Before (L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3917)

```diff
-             VV: switch (GV) {
+             ii: switch (ui) {
```

#### 175. `bundles/bloxd.io/main.js` (Changed code · before: `L3983` → after: `L3983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L3983) · [Before (L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L3983)

```diff
-             return 3 === GV.tag ? FV : null
+             return 3 === ui.tag ? Ui : null
```

#### 176. `bundles/bloxd.io/main.js` (Changed code · before: `L4055` → after: `L4055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L4055) · [Before (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L4055)

```diff
-                 return FV.stateNode.current === FV ? VV : GV
+                 return Ui.stateNode.current === Ui ? ii : ui
```

#### 177. `bundles/bloxd.io/main.js` (Changed code · before: `L4267` → after: `L4267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L4267) · [Before (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L4267)

```diff
-             return 0 !== (VV = -1073741825 & VV.pendingLanes) ? VV : 1073741824 & VV ? 1073741824 : 0
+             return 0 !== (ii = -1073741825 & ii.pendingLanes) ? ii : 1073741824 & ii ? 1073741824 : 0
```

#### 178. `bundles/bloxd.io/main.js` (Changed code · before: `L4391` → after: `L4391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L4391) · [Before (L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L4391)

```diff
-             return yk = iV.slice(VV, 1 < GV ? 1 - GV : void 0)
+             return ve = Ri.slice(ii, 1 < ui ? 1 - ui : void 0)
```

#### 179. `bundles/bloxd.io/main.js` (Changed code · before: `L4396` → after: `L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L4396) · [Before (L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L4396)

```diff
-             return "charCode" in VV ? 0 === (VV = VV.charCode) && 13 === GV && (VV = 13) : VV = GV, 10 === VV && (VV = 13), 32 <= VV || 13 === VV ? VV : 0
+             return "charCode" in ii ? 0 === (ii = ii.charCode) && 13 === ui && (ii = 13) : ii = ui, 10 === ii && (ii = 13), 32 <= ii || 13 === ii ? ii : 0
```

#### 180. `bundles/bloxd.io/main.js` (Changed code · before: `L4410` → after: `L4410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L4410) · [Before (L4410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L4410)

```diff
-               return this.isDefaultPrevented = (null != iV.defaultPrevented ? iV.defaultPrevented : !1 === iV.returnValue) ? Xk : Mk, this.isPropagationStopped = Mk, this
+               return this.isDefaultPrevented = (null != Ri.defaultPrevented ? Ri.defaultPrevented : !1 === Ri.returnValue) ? De : Ze, this.isPropagationStopped = Ze, this
```

#### 181. `bundles/bloxd.io/main.js` (Changed code · before: `L4770` → after: `L4770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L4770) · [Before (L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L4770)

```diff
-               VV: {
+               ii: {
```

#### 182. `bundles/bloxd.io/main.js` (Changed code · before: `L4812` → after: `L4812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L4812) · [Before (L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L4812)

```diff
-             var kV = FV.window === FV ? FV.document : 9 === FV.nodeType ? FV : FV.ownerDocument;
+             var ei = Ui.window === Ui ? Ui.document : 9 === Ui.nodeType ? Ui : Ui.ownerDocument;
```

#### 183. `bundles/bloxd.io/main.js` (Changed code · before: `L4850` → after: `L4850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L4850) · [Before (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L4850)

```diff
-               VV: {
+               ii: {
```

#### 184. `bundles/bloxd.io/main.js` (Changed code · before: `L4916` → after: `L4916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L4916) · [Before (L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L4916)

```diff
-             if (0 === (1 & GV) && 0 === (2 & GV) && null !== kV) VV: for (;;) {
+             if (0 === (1 & ui) && 0 === (2 & ui) && null !== ei) ii: for (;;) {
```

#### 185. `bundles/bloxd.io/main.js` (Changed code · before: `L4950` → after: `L4950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L4950) · [Before (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L4950)

```diff
-               VV: {
+               ii: {
```

#### 186. `bundles/bloxd.io/main.js` (Changed code · before: `L5000-L5002` → after: `L5000-L5002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5000-L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5000-L5002) · [Before (L5000-L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5000-L5002)

```diff
-                     case CF:
-                     case UF:
-                     case JF:
+                     case fU:
+                     case NU:
+                     case yU:
```

#### 187. `bundles/bloxd.io/main.js` (Changed code · before: `L5005` → after: `L5005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5005) · [Before (L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5005)

```diff
-                     case EF:
+                     case KU:
```

#### 188. `bundles/bloxd.io/main.js` (Changed code · before: `L5045-L5046` → after: `L5045-L5046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5045-L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5045-L5046) · [Before (L5045-L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5045-L5046)

```diff
-                 if (yV = "mouseout" === VV || "pointerout" === VV, (!(KV = "mouseover" === VV || "pointerover" === VV) || 0 !== (16 & GV) || !(IV = FV.relatedTarget || FV.fromElement) || !jl(IV) && !IV[Ml]) && (yV || KV) && (KV = iV.window === iV ? iV : (KV = iV.ownerDocument) ?  … [truncated]
-                   if (dV = qk, RV = "onMouseLeave", MV = "onMouseEnter", jV = "mouse", "pointerout" !== VV && "pointerover" !== VV || (dV = rk, RV = "onPointerLeave", MV = "onPointerEnter", jV = "pointer"), XV = null == yV ? KV : el(yV), LV = null == IV ? KV : el(IV), (KV = new d … [truncated]
+                 if (Gi = "mouseout" === ii || "pointerout" === ii, (!(li = "mouseover" === ii || "pointerover" === ii) || 0 !== (16 & ui) || !(Ii = Ui.relatedTarget || Ui.fromElement) || !DW(Ii) && !Ii[SW]) && (Gi || li) && (li = Ri.window === Ri ? Ri : (li = Ri.ownerDocument) ?  … [truncated]
+                   if (vi = qe, Xi = "onMouseLeave", Pi = "onMouseEnter", Zi = "mouse", "pointerout" !== ii && "pointerover" !== ii || (vi = ce, Xi = "onPointerLeave", Pi = "onPointerEnter", Zi = "pointer"), Si = null == Gi ? li : XW(Gi), Di = null == Ii ? li : XW(Ii), (li = new v … [truncated]
```

#### 189. `bundles/bloxd.io/main.js` (Changed code · before: `L5092` → after: `L5092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5092) · [Before (L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5092)

```diff
-                 if (Hk) VV: {
+                 if (Me) ii: {
```

#### 190. `bundles/bloxd.io/main.js` (Changed code · before: `L5110` → after: `L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5110) · [Before (L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5110)

```diff
-                 }), YV ? wV.data = YV : null !== (YV = hk(FV)) && (wV.data = YV))), (YV = xk ? function(VV, GV) {
+                 }), Yi ? di.data = Yi : null !== (Yi = Ce(Ui)) && (di.data = Yi))), (Yi = Je ? function(ii, ui) {
```

#### 191. `bundles/bloxd.io/main.js` (Changed code · before: `L5348` → after: `L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5348) · [Before (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5348)

```diff
-             hl = void 0 !== Sl ? Sl : function() {},
+             pW = void 0 !== FW ? FW : function() {},
```

#### 192. `bundles/bloxd.io/main.js` (Changed code · before: `L5353` → after: `L5353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5353) · [Before (L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5353)

```diff
-             kf = 1e4 > Ff ? Pl : function() {
+             Um = 1e4 > um ? xW : function() {
```

#### 193. `bundles/bloxd.io/main.js` (Changed code · before: `L5359` → after: `L5359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5359) · [Before (L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5359)

```diff
-               case nl:
+               case AW:
```

#### 194. `bundles/bloxd.io/main.js` (Changed code · before: `L5361` → after: `L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5361) · [Before (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5361)

```diff
-               case xl:
+               case MW:
```

#### 195. `bundles/bloxd.io/main.js` (Changed code · before: `L5363` → after: `L5363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5363) · [Before (L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5363)

```diff
-               case sl:
+               case bW:
```

#### 196. `bundles/bloxd.io/main.js` (Changed code · before: `L5365` → after: `L5365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5365) · [Before (L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5365)

```diff
-               case Nl:
+               case JW:
```

#### 197. `bundles/bloxd.io/main.js` (Changed code · before: `L5367` → after: `L5367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5367) · [Before (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5367)

```diff
-               case zl:
+               case wW:
```

#### 198. `bundles/bloxd.io/main.js` (Changed code · before: `L5462` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5462) · [Before (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5462)

```diff
-           function of(VV, GV) {
+           function dm(ii, ui) {
```

#### 199. `bundles/bloxd.io/main.js` (Changed code · before: `L5520` → after: `L5520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5520) · [Before (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5520)

```diff
-               null === FV ? GV.next = GV : (GV.next = FV.next, FV.next = GV), VV.pending = GV
+               null === Ui ? ui.next = ui : (ui.next = Ui.next, Ui.next = ui), ii.pending = ui
```

#### 200. `bundles/bloxd.io/main.js` (Changed code · before: `L5540` → after: `L5540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5540) · [Before (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5540)

```diff
-                   null === lV ? iV = lV = fV : lV = lV.next = fV, FV = FV.next
+                   null === Wi ? Ri = Wi = mi : Wi = Wi.next = mi, Ui = Ui.next
```

#### 201. `bundles/bloxd.io/main.js` (Changed code · before: `L5542` → after: `L5542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5542) · [Before (L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5542)

```diff
-                 null === lV ? iV = lV = GV : lV = lV.next = GV
+                 null === Wi ? Ri = Wi = ui : Wi = Wi.next = ui
```

#### 202. `bundles/bloxd.io/main.js` (Changed code · before: `L5552` → after: `L5552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5552) · [Before (L5552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5552)

```diff
-             null === (VV = FV.lastBaseUpdate) ? FV.firstBaseUpdate = GV : VV.next = GV, FV.lastBaseUpdate = GV
+             null === (ii = Ui.lastBaseUpdate) ? Ui.firstBaseUpdate = ui : ii.next = ui, Ui.lastBaseUpdate = ui
```

#### 203. `bundles/bloxd.io/main.js` (Changed code · before: `L5565` → after: `L5565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5565) · [Before (L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5565)

```diff
-               IV.next = null, null === KV ? fV = dV : KV.next = dV, KV = IV;
+               Ii.next = null, null === li ? mi = vi : li.next = vi, li = Ii;
```

#### 204. `bundles/bloxd.io/main.js` (Changed code · before: `L5569` → after: `L5569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5569) · [Before (L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5569)

```diff
-                 MV !== KV && (null === MV ? XV.firstBaseUpdate = dV : MV.next = dV, XV.lastBaseUpdate = IV)
+                 Pi !== li && (null === Pi ? Si.firstBaseUpdate = vi : Pi.next = vi, Si.lastBaseUpdate = Ii)
```

#### 205. `bundles/bloxd.io/main.js` (Changed code · before: `L5585` → after: `L5585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5585) · [Before (L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5585)

```diff
-                   VV: {
+                   ii: {
```

#### 206. `bundles/bloxd.io/main.js` (Changed code · before: `L5638` → after: `L5638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5638) · [Before (L5638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5638)

```diff
-             FV = null === (FV = FV(kV, GV = VV.memoizedState)) || void 0 === FV ? GV : iV({}, GV, FV), VV.memoizedState = FV, 0 === VV.lanes && (VV.updateQueue.baseState = FV)
+             Ui = null === (Ui = Ui(ei, ui = ii.memoizedState)) || void 0 === Ui ? ui : Ri({}, ui, Ui), ii.memoizedState = Ui, 0 === ii.lanes && (ii.updateQueue.baseState = Ui)
```

#### 207. `bundles/bloxd.io/main.js` (Changed code · before: `L5675` → after: `L5675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5675) · [Before (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5675)

```diff
-             return "object" === typeof lV && null !== lV ? lV = Of(lV) : (iV = Bl(GV) ? pl : Tl.current, lV = (kV = null !== (kV = GV.contextTypes) && void 0 !== kV) ? al(VV, iV) : Al), GV = new GV(FV, lV), VV.memoizedState = null !== GV.state && void 0 !== GV.state ? GV.state :  … [truncated]
+             return "object" === typeof Wi && null !== Wi ? Wi = sm(Wi) : (Ri = kW(ui) ? gW : qW.current, Wi = (ei = null !== (ei = ui.contextTypes) && void 0 !== ei) ? rW(ii, Ri) : TW), ui = new ui(Ui, Wi), ii.memoizedState = null !== ui.state && void 0 !== ui.state ? ui.state :  … [truncated]
```

#### 208. `bundles/bloxd.io/main.js` (Changed code · before: `L5686` → after: `L5686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5686) · [Before (L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5686)

```diff
-             "object" === typeof lV && null !== lV ? iV.context = Of(lV) : (lV = Bl(GV) ? pl : Tl.current, iV.context = al(VV, lV)), Bf(VV, FV, iV, kV), iV.state = VV.memoizedState, "function" === typeof(lV = GV.getDerivedStateFromProps) && (Cf(VV, GV, lV, FV), iV.state = VV.memoi … [truncated]
+             "object" === typeof Wi && null !== Wi ? Ri.context = sm(Wi) : (Wi = kW(ui) ? gW : qW.current, Ri.context = rW(ii, Wi)), rm(ii, Ui, Ri, ei), Ri.state = ii.memoizedState, "function" === typeof(Wi = ui.getDerivedStateFromProps) && (nm(ii, ui, Wi, Ui), Ri.state = ii.memoi … [truncated]
```

#### 209. `bundles/bloxd.io/main.js` (Changed code · before: `L5738` → after: `L5738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5738) · [Before (L5738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5738)

```diff
-               return GV.index = kV, VV ? null !== (kV = GV.alternate) ? (kV = kV.index) < FV ? (GV.flags = 2, FV) : kV : (GV.flags = 2, FV) : FV
+               return ui.index = ei, ii ? null !== (ei = ui.alternate) ? (ei = ei.index) < Ui ? (ui.flags = 2, Ui) : ei : (ui.flags = 2, Ui) : Ui
```

#### 210. `bundles/bloxd.io/main.js` (Changed code · before: `L5765` → after: `L5765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5765) · [Before (L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5765)

```diff
-                   case tV:
+                   case ti:
```

#### 211. `bundles/bloxd.io/main.js` (Changed code · before: `L5767` → after: `L5767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5767) · [Before (L5767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5767)

```diff
-                   case qV:
+                   case Ti:
```

#### 212. `bundles/bloxd.io/main.js` (Changed code · before: `L5781` → after: `L5781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5781) · [Before (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5781)

```diff
-                   case tV:
+                   case ti:
```

#### 213. `bundles/bloxd.io/main.js` (Changed code · before: `L5783` → after: `L5783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5783) · [Before (L5783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5783)

```diff
-                   case qV:
+                   case Ti:
```

#### 214. `bundles/bloxd.io/main.js` (Changed code · before: `L5796-L5799` → after: `L5796-L5799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5796-L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5796-L5799) · [Before (L5796-L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5796-L5799)

```diff
-                   case tV:
-                     return VV = VV.get(null === kV.key ? FV : kV.key) || null, kV.type === AV ? XV(GV, VV, kV.props.children, iV, kV.key) : IV(GV, VV, kV, iV);
-                   case qV:
-                     return dV(GV, VV = VV.get(null === kV.key ? FV : kV.key) || null, kV, iV)
+                   case ti:
+                     return ii = ii.get(null === ei.key ? Ui : ei.key) || null, ei.type === qi ? Si(ui, ii, ei.props.children, Ri, ei.key) : Ii(ui, ii, ei, Ri);
+                   case Ti:
+                     return vi(ui, ii = ii.get(null === ei.key ? Ui : ei.key) || null, ei, Ri)
```

#### 215. `bundles/bloxd.io/main.js` (Changed code · before: `L5815` → after: `L5815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5815) · [Before (L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5815)

```diff
-                 VV && XV && null === gV.alternate && GV(iV, XV), fV = lV(gV, fV, RV), null === dV ? IV = gV : dV.sibling = gV, dV = gV, XV = eV
+                 ii && Si && null === zi.alternate && ui(Ri, Si), mi = Wi(zi, mi, Xi), null === vi ? Ii = zi : vi.sibling = zi, vi = zi, Si = Qi
```

#### 216. `bundles/bloxd.io/main.js` (Changed code · before: `L5819` → after: `L5819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5819) · [Before (L5819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5819)

```diff
-                 for (; RV < KV.length; RV++) null !== (XV = MV(iV, KV[RV], yV)) && (fV = lV(XV, fV, RV), null === dV ? IV = XV : dV.sibling = XV, dV = XV);
+                 for (; Xi < li.length; Xi++) null !== (Si = Pi(Ri, li[Xi], Gi)) && (mi = Wi(Si, mi, Xi), null === vi ? Ii = Si : vi.sibling = Si, vi = Si);
```

#### 217. `bundles/bloxd.io/main.js` (Changed code · before: `L5822` → after: `L5822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5822) · [Before (L5822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5822)

```diff
-               for (XV = kV(iV, XV); RV < KV.length; RV++) null !== (eV = jV(XV, iV, RV, KV[RV], yV)) && (VV && null !== eV.alternate && XV.delete(null === eV.key ? RV : eV.key), fV = lV(eV, fV, RV), null === dV ? IV = eV : dV.sibling = eV, dV = eV);
+               for (Si = ei(Ri, Si); Xi < li.length; Xi++) null !== (Qi = Zi(Si, Ri, Xi, li[Xi], Gi)) && (ii && null !== Qi.alternate && Si.delete(null === Qi.key ? Xi : Qi.key), mi = Wi(Qi, mi, Xi), null === vi ? Ii = Qi : vi.sibling = Qi, vi = Qi);
```

#### 218. `bundles/bloxd.io/main.js` (Changed code · before: `L5839` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5839) · [Before (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5839)

```diff
-                 VV && RV && null === wV.alternate && GV(iV, RV), KV = lV(wV, KV, eV), null === XV ? dV = wV : XV.sibling = wV, XV = wV, RV = gV
+                 ii && Xi && null === di.alternate && ui(Ri, Xi), li = Wi(di, li, Qi), null === Si ? vi = di : Si.sibling = di, Si = di, Xi = zi
```

#### 219. `bundles/bloxd.io/main.js` (Changed code · before: `L5843` → after: `L5843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5843) · [Before (L5843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5843)

```diff
-                 for (; !YV.done; eV++, YV = yV.next()) null !== (YV = MV(iV, YV.value, IV)) && (KV = lV(YV, KV, eV), null === XV ? dV = YV : XV.sibling = YV, XV = YV);
+                 for (; !Yi.done; Qi++, Yi = Gi.next()) null !== (Yi = Pi(Ri, Yi.value, Ii)) && (li = Wi(Yi, li, Qi), null === Si ? vi = Yi : Si.sibling = Yi, Si = Yi);
```

#### 220. `bundles/bloxd.io/main.js` (Changed code · before: `L5846` → after: `L5846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5846) · [Before (L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5846)

```diff
-               for (RV = kV(iV, RV); !YV.done; eV++, YV = yV.next()) null !== (YV = jV(RV, iV, eV, YV.value, IV)) && (VV && null !== YV.alternate && RV.delete(null === YV.key ? eV : YV.key), KV = lV(YV, KV, eV), null === XV ? dV = YV : XV.sibling = YV, XV = YV);
+               for (Xi = ei(Ri, Xi); !Yi.done; Qi++, Yi = Gi.next()) null !== (Yi = Zi(Xi, Ri, Qi, Yi.value, Ii)) && (ii && null !== Yi.alternate && Xi.delete(null === Yi.key ? Qi : Yi.key), li = Wi(Yi, li, Qi), null === Si ? vi = Yi : Si.sibling = Yi, Si = Yi);
```

#### 221. `bundles/bloxd.io/main.js` (Changed code · before: `L5856-L5857` → after: `L5856-L5857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5856-L5857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5856-L5857) · [Before (L5856-L5857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5856-L5857)

```diff
-                 case tV:
-                   VV: {
+                 case ti:
+                   ii: {
```

#### 222. `bundles/bloxd.io/main.js` (Changed code · before: `L5877-L5878` → after: `L5877-L5878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5877-L5878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L5877-L5878) · [Before (L5877-L5878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L5877-L5878)

```diff
-                 case qV:
-                   VV: {
+                 case Ti:
+                   ii: {
```

#### 223. `bundles/bloxd.io/main.js` (Changed code · before: `L6016` → after: `L6016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6016) · [Before (L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6016)

```diff
-               VV: {
+               ii: {
```

#### 224. `bundles/bloxd.io/main.js` (Changed code · before: `L6066` → after: `L6066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6066) · [Before (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6066)

```diff
-             if (eK = lV, gK = GV, GV.memoizedState = null, GV.updateQueue = null, GV.lanes = 0, jK.current = null === VV || null === VV.memoizedState ? hK : QK, VV = FV(kV, iV), OK) {
+             if (Zl = Wi, Xl = ui, ui.memoizedState = null, ui.updateQueue = null, ui.lanes = 0, Pl.current = null === ii || null === ii.memoizedState ? Bl : pl, ii = Ui(ei, Ri), dl) {
```

#### 225. `bundles/bloxd.io/main.js` (Changed code · before: `L6085` → after: `L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6085) · [Before (L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6085)

```diff
-             return null === wK ? gK.memoizedState = wK = VV : wK = wK.next = VV, wK
+             return null === zl ? Xl.memoizedState = zl = ii : zl = zl.next = ii, zl
```

#### 226. `bundles/bloxd.io/main.js` (Changed code · before: `L6103` → after: `L6103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6103) · [Before (L6103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6103)

```diff
-               }, null === wK ? gK.memoizedState = wK = VV : wK = wK.next = VV
+               }, null === zl ? Xl.memoizedState = zl = ii : zl = zl.next = ii
```

#### 227. `bundles/bloxd.io/main.js` (Changed code · before: `L6152` → after: `L6152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6152) · [Before (L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6152)

```diff
-               null === yV ? lV = kV : yV.next = KV, Yi(kV, GV.memoizedState) || (Fy = !0), GV.memoizedState = kV, GV.baseState = lV, GV.baseQueue = yV, FV.lastRenderedState = kV
+               null === Gi ? Wi = ei : Gi.next = li, dR(ei, ui.memoizedState) || (iG = !0), ui.memoizedState = ei, ui.baseState = Wi, ui.baseQueue = Gi, Ui.lastRenderedState = ei
```

#### 228. `bundles/bloxd.io/main.js` (Changed code · before: `L6180` → after: `L6180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6180) · [Before (L6180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6180)

```diff
-             if (null !== iV ? VV = iV === kV : (VV = VV.mutableReadLanes, (VV = (eK & VV) === VV) && (GV._workInProgressVersionPrimary = kV, MK.push(GV))), VV) return FV(GV._source);
+             if (null !== Ri ? ii = Ri === ei : (ii = ii.mutableReadLanes, (ii = (Zl & ii) === ii) && (ui._workInProgressVersionPrimary = ei, vl.push(ui))), ii) return Ui(ui._source);
```

#### 229. `bundles/bloxd.io/main.js` (Changed code · before: `L6262` → after: `L6262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6262) · [Before (L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6262)

```diff
-             }, gK.updateQueue = GV, GV.lastEffect = VV.next = VV) : null === (FV = GV.lastEffect) ? GV.lastEffect = VV.next = VV : (kV = FV.next, FV.next = VV, VV.next = kV, GV.lastEffect = VV), VV
+             }, Xl.updateQueue = ui, ui.lastEffect = ii.next = ii) : null === (Ui = ui.lastEffect) ? ui.lastEffect = ii.next = ii : (ei = Ui.next, Ui.next = ii, ii.next = ei, ui.lastEffect = ii), ii
```

#### 230. `bundles/bloxd.io/main.js` (Changed code · before: `L6357` → after: `L6357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6357) · [Before (L6357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6357)

```diff
-             if (null === fV ? lV.next = lV : (lV.next = fV.next, fV.next = lV), GV.pending = lV, fV = VV.alternate, VV === gK || null !== fV && fV === gK) OK = oK = !0;
+             if (null === mi ? Wi.next = Wi : (Wi.next = mi.next, mi.next = Wi), ui.pending = Wi, mi = ii.alternate, ii === Xl || null !== mi && mi === Xl) dl = Yl = !0;
```

#### 231. `bundles/bloxd.io/main.js` (Changed code · before: `L6551` → after: `L6551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6551) · [Before (L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6551)

```diff
-             return of(GV, iV), kV = AK(VV, GV, FV, kV, lV, iV), null === VV || Fy ? (GV.flags |= 1, ky(VV, GV, kV, iV), GV.child) : (GV.updateQueue = VV.updateQueue, GV.flags &= -517, VV.lanes &= ~iV, Ty(VV, GV, iV))
+             return dm(ui, Ri), ei = tl(ii, ui, Ui, ei, Wi, Ri), null === ii || iG ? (ui.flags |= 1, uG(ii, ui, ei, Ri), ui.child) : (ui.updateQueue = ii.updateQueue, ui.flags &= -517, ii.lanes &= ~Ri, TG(ii, ui, Ri))
```

#### 232. `bundles/bloxd.io/main.js` (Changed code · before: `L6559` → after: `L6559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6559) · [Before (L6559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6559)

```diff
-             return fV = VV.child, 0 === (iV & lV) && (iV = fV.memoizedProps, (FV = null !== (FV = FV.compare) ? FV : oi)(iV, kV) && VV.ref === GV.ref) ? Ty(VV, GV, lV) : (GV.flags |= 1, (VV = ed(fV, kV)).ref = GV.ref, VV.return = GV, GV.child = VV)
+             return mi = ii.child, 0 === (Ri & Wi) && (Ri = mi.memoizedProps, (Ui = null !== (Ui = Ui.compare) ? Ui : OR)(Ri, ei) && ii.ref === ui.ref) ? TG(ii, ui, Wi) : (ui.flags |= 1, (ii = Zv(mi, ei)).ref = ui.ref, ii.return = ui, ui.child = ii)
```

#### 233. `bundles/bloxd.io/main.js` (Changed code · before: `L6579` → after: `L6579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6579) · [Before (L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6579)

```diff
-                 if (0 === (1073741824 & FV)) return VV = null !== lV ? lV.baseLanes | FV : FV, GV.lanes = GV.childLanes = 1073741824, GV.memoizedState = {
+                 if (0 === (1073741824 & Ui)) return ii = null !== Wi ? Wi.baseLanes | Ui : Ui, ui.lanes = ui.childLanes = 1073741824, ui.memoizedState = {
```

#### 234. `bundles/bloxd.io/main.js` (Changed code · before: `L6596-L6597` → after: `L6596-L6597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6596-L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6596-L6597) · [Before (L6596-L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6596-L6597)

```diff
-             var lV = Bl(FV) ? pl : Tl.current;
-             return lV = al(GV, lV), of(GV, iV), FV = AK(VV, GV, FV, kV, lV, iV), null === VV || Fy ? (GV.flags |= 1, ky(VV, GV, FV, iV), GV.child) : (GV.updateQueue = VV.updateQueue, GV.flags &= -517, VV.lanes &= ~iV, Ty(VV, GV, iV))
+             var Wi = kW(Ui) ? gW : qW.current;
+             return Wi = rW(ui, Wi), dm(ui, Ri), Ui = tl(ii, ui, Ui, ei, Wi, Ri), null === ii || iG ? (ui.flags |= 1, uG(ii, ui, Ui, Ri), ui.child) : (ui.updateQueue = ii.updateQueue, ui.flags &= -517, ii.lanes &= ~Ri, TG(ii, ui, Ri))
```

#### 235. `bundles/bloxd.io/main.js` (Changed code · before: `L6605` → after: `L6605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6605) · [Before (L6605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6605)

```diff
-             if (of(GV, iV), null === GV.stateNode) null !== VV && (VV.alternate = null, GV.alternate = null, GV.flags |= 2), Ef(GV, FV, kV), rf(GV, FV, kV, iV), kV = !0;
+             if (dm(ui, Ri), null === ui.stateNode) null !== ii && (ii.alternate = null, ui.alternate = null, ui.flags |= 2), Em(ui, Ui, ei), Nm(ui, Ui, ei, Ri), ei = !0;
```

#### 236. `bundles/bloxd.io/main.js` (Changed code · before: `L6612` → after: `L6612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6612) · [Before (L6612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6612)

```diff
-               "object" === typeof IV && null !== IV ? IV = Of(IV) : IV = al(GV, IV = Bl(FV) ? pl : Tl.current);
+               "object" === typeof Ii && null !== Ii ? Ii = sm(Ii) : Ii = rW(ui, Ii = kW(Ui) ? gW : qW.current);
```

#### 237. `bundles/bloxd.io/main.js` (Changed code · before: `L6619` → after: `L6619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6619) · [Before (L6619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6619)

```diff
-               fV = GV.stateNode, Af(VV, GV), KV = GV.memoizedProps, IV = GV.type === GV.elementType ? KV : Mf(GV.type, KV), fV.props = IV, XV = GV.pendingProps, MV = fV.context, "object" === typeof(yV = FV.contextType) && null !== yV ? yV = Of(yV) : yV = al(GV, yV = Bl(FV) ? pl : … [truncated]
+               mi = ui.stateNode, Tm(ii, ui), li = ui.memoizedProps, Ii = ui.type === ui.elementType ? li : Sm(ui.type, li), mi.props = Ii, Si = ui.pendingProps, Pi = mi.context, "object" === typeof(Gi = Ui.contextType) && null !== Gi ? Gi = sm(Gi) : Gi = rW(ui, Gi = kW(Ui) ? gW : … [truncated]
```

#### 238. `bundles/bloxd.io/main.js` (Changed code · before: `L6702` → after: `L6702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6702) · [Before (L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6702)

```diff
-               vX: null,
+               FS: null,
```

#### 239. `bundles/bloxd.io/main.js` (Changed code · before: `L6708` → after: `L6708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6708) · [Before (L6708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6708)

```diff
-             } : (fV.isBackwards = GV, fV.vX = null, fV.renderingStartTime = 0, fV.last = kV, fV.tail = FV, fV.tailMode = iV, fV.lastEffect = lV)
+             } : (mi.isBackwards = ui, mi.FS = null, mi.renderingStartTime = 0, mi.last = ei, mi.tail = Ui, mi.tailMode = Ri, mi.lastEffect = Wi)
```

#### 240. `bundles/bloxd.io/main.js` (Changed code · before: `L6717` → after: `L6717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6717) · [Before (L6717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6717)

```diff
-               if (null !== VV && 0 !== (64 & VV.flags)) VV: for (VV = GV.child; null !== VV;) {
+               if (null !== ii && 0 !== (64 & ii.flags)) ii: for (ii = ui.child; null !== ii;) {
```

#### 241. `bundles/bloxd.io/main.js` (Changed code · before: `L6866` → after: `L6866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6866) · [Before (L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6866)

```diff
-                     switch (IV = 9 === lV.nodeType ? lV : lV.ownerDocument, VV === LG && (VV = RG(FV)), VV === LG ? "script" === FV ? ((VV = IV.createElement("div")).innerHTML = "<script><\/script>", VV = VV.removeChild(VV.firstChild)) : "string" === typeof kV.is ? VV = IV.create … [truncated]
+                     switch (Ii = 9 === Wi.nodeType ? Wi : Wi.ownerDocument, ii === Xu && (ii = zu(Ui)), ii === Xu ? "script" === Ui ? ((ii = Ii.createElement("div")).innerHTML = "<script><\/script>", ii = ii.removeChild(ii.firstChild)) : "string" === typeof ei.is ? ii = Ii.create … [truncated]
```

#### 242. `bundles/bloxd.io/main.js` (Changed code · before: `L6943` → after: `L6943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6943) · [Before (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6943)

```diff
-                   FV = zf(Nf.current), zf(xf.current), dK(GV) ? (kV = GV.stateNode, FV = GV.memoizedProps, kV[dl] = GV, kV.nodeValue !== FV && (GV.flags |= 4)) : ((kV = (9 === FV.nodeType ? FV : FV.ownerDocument).createTextNode(kV))[dl] = GV, GV.stateNode = kV)
+                   Ui = Jm(bm.current), Jm(Am.current), Gl(ui) ? (ei = ui.stateNode, Ui = ui.memoizedProps, ei[IW] = ui, ei.nodeValue !== Ui && (ui.flags |= 4)) : ((ei = (9 === Ui.nodeType ? Ui : Ui.ownerDocument).createTextNode(ei))[IW] = ui, ui.stateNode = ei)
```

#### 243. `bundles/bloxd.io/main.js` (Changed code · before: `L6954` → after: `L6954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6954) · [Before (L6954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6954)

```diff
-                 if (KV = 0 !== (64 & GV.flags), null === (IV = kV.vX))
+                 if (li = 0 !== (64 & ui.flags), null === (Ii = ei.FS))
```

#### 244. `bundles/bloxd.io/main.js` (Changed code · before: `L6975` → after: `L6975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6975) · [Before (L6975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6975)

```diff
-                   kV.isBackwards ? (IV.sibling = GV.child, GV.child = IV) : (null !== (FV = kV.last) ? FV.sibling = IV : GV.child = IV, kV.last = IV)
+                   ei.isBackwards ? (Ii.sibling = ui.child, ui.child = Ii) : (null !== (Ui = ei.last) ? Ui.sibling = Ii : ui.child = Ii, ei.last = Ii)
```

#### 245. `bundles/bloxd.io/main.js` (Changed code · before: `L6977` → after: `L6977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L6977) · [Before (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L6977)

```diff
-                 return null !== kV.tail ? (FV = kV.tail, kV.vX = FV, kV.tail = FV.sibling, kV.lastEffect = GV.lastEffect, kV.renderingStartTime = kf(), FV.sibling = null, GV = GK.current, ql(GK, KV ? 1 & GV | 2 : 1 & GV), FV) : null;
+                 return null !== ei.tail ? (Ui = ei.tail, ei.FS = Ui, ei.tail = Ui.sibling, ei.lastEffect = ui.lastEffect, ei.renderingStartTime = Um(), Ui.sibling = null, ui = Cm.current, tW(Cm, li ? 1 & ui | 2 : 1 & ui), Ui) : null;
```

#### 246. `bundles/bloxd.io/main.js` (Changed code · before: `L7127` → after: `L7127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L7127) · [Before (L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L7127)

```diff
-                 componentStack: null !== VV ? VV : ""
+                 componentStack: null !== ii ? ii : ""
```

#### 247. `bundles/bloxd.io/main.js` (Changed code · before: `L7158` → after: `L7158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L7158) · [Before (L7158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L7158)

```diff
-                   GV = (VV = GV.stateNode).getSnapshotBeforeUpdate(GV.elementType === GV.type ? FV : Mf(GV.type, FV), kV), VV.__reactInternalSnapshotBeforeUpdate = GV
+                   ui = (ii = ui.stateNode).getSnapshotBeforeUpdate(ui.elementType === ui.type ? Ui : Sm(ui.type, Ui), ei), ii.__reactInternalSnapshotBeforeUpdate = ui
```

#### 248. `bundles/bloxd.io/main.js` (Changed code · before: `L7297` → after: `L7297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L7297) · [Before (L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L7297)

```diff
-             VV: {
+             ii: {
```

#### 249. `bundles/bloxd.io/main.js` (Changed code · before: `L7316` → after: `L7316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L7316) · [Before (L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L7316)

```diff
-             16 & FV.flags && (oG(GV, ""), FV.flags &= -17);VV: GV: for (FV = VV;;) {
+             16 & Ui.flags && (tu(ui, ""), Ui.flags &= -17);ii: ui: for (Ui = ii;;) {
```

#### 250. `bundles/bloxd.io/main.js` (Changed code · before: `L7357` → after: `L7357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L7357) · [Before (L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L7357)

```diff
-                 VV: for (;;) {
+                 ii: for (;;) {
```

#### 251. `bundles/bloxd.io/main.js` (Changed code · before: `L7373` → after: `L7373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L7373) · [Before (L7373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L7373)

```diff
-                 VV: for (var KV = VV, yV = iV, IV = yV;;)
+                 ii: for (var li = ii, Gi = Ri, Ii = Gi;;)
```

#### 252. `bundles/bloxd.io/main.js` (Changed code · before: `L7518` → after: `L7518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L7518) · [Before (L7518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L7518)

```diff
-             return 0 !== (48 & VI) ? kf() : -1 !== BI ? BI : BI = kf()
+             return 0 !== (48 & LG) ? Um() : -1 !== rI ? rI : rI = Um()
```

#### 253. `bundles/bloxd.io/main.js` (Changed code · before: `L7575` → after: `L7575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L7575) · [Before (L7575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L7575)

```diff
-             if (kV = PF(VV, VV === GI ? kI : 0), GV = vF, 0 === kV) null !== FV && (FV !== bl && Wl(FV), VV.callbackNode = null, VV.callbackPriority = 0);
+             if (ei = MU(ii, ii === CG ? uI : 0), ui = aU, 0 === ei) null !== Ui && (Ui !== BW && cW(Ui), ii.callbackNode = null, ii.callbackPriority = 0);
```

#### 254. `bundles/bloxd.io/main.js` (Changed code · before: `L7615` → after: `L7615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L7615) · [Before (L7615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L7615)

```diff
-             var FV = PF(VV, VV === GI ? kI : 0);
+             var Ui = MU(ii, ii === CG ? uI : 0);
```

#### 255. `bundles/bloxd.io/main.js` (Changed code · before: `L7766` → after: `L7766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L7766) · [Before (L7766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L7766)

```diff
-                 VV: {
+                 ii: {
```

#### 256. `bundles/bloxd.io/main.js` (Changed code · before: `L7848` → after: `L7848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L7848) · [Before (L7848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L7848)

```diff
-             return hy.current = bK, null === VV ? bK : VV
+             return BG.current = wl, null === ii ? wl : ii
```

#### 257. `bundles/bloxd.io/main.js` (Changed code · before: `L7888` → after: `L7888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L7888) · [Before (L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L7888)

```diff
-                 null !== VV && 0 === (2048 & VV.flags) && (null === VV.firstEffect && (VV.firstEffect = GV.firstEffect), null !== GV.lastEffect && (null !== VV.lastEffect && (VV.lastEffect.nextEffect = GV.firstEffect), VV.lastEffect = GV.lastEffect), 1 < GV.flags && (null !== VV. … [truncated]
+                 null !== ii && 0 === (2048 & ii.flags) && (null === ii.firstEffect && (ii.firstEffect = ui.firstEffect), null !== ui.lastEffect && (null !== ii.lastEffect && (ii.lastEffect.nextEffect = ui.firstEffect), ii.lastEffect = ui.lastEffect), 1 < ui.flags && (null !== ii. … [truncated]
```

#### 258. `bundles/bloxd.io/main.js` (Changed code · before: `L7922` → after: `L7922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L7922) · [Before (L7922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L7922)

```diff
-             if (null !== cI && 0 === (24 & kV) && cI.has(VV) && cI.delete(VV), VV === GI && (FI = GI = null, kI = 0), 1 < FV.flags ? null !== FV.lastEffect ? (FV.lastEffect.nextEffect = FV, kV = FV.firstEffect) : kV = FV : kV = FV.firstEffect, null !== kV) {
+             if (null !== qI && 0 === (24 & ei) && qI.has(ii) && qI.delete(ii), ii === CG && (iI = CG = null, uI = 0), 1 < Ui.flags ? null !== Ui.lastEffect ? (Ui.lastEffect.nextEffect = Ui, ei = Ui.firstEffect) : ei = Ui : ei = Ui.firstEffect, null !== ei) {
```

#### 259. `bundles/bloxd.io/main.js` (Changed code · before: `L7928` → after: `L7928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L7928) · [Before (L7928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L7928)

```diff
-                 else VV: if (yV = (yV = KV.ownerDocument) && yV.defaultView || window, (dV = yV.getSelection && yV.getSelection()) && 0 !== dV.rangeCount) {
+                 else ii: if (Gi = (Gi = li.ownerDocument) && Gi.defaultView || window, (vi = Gi.getSelection && Gi.getSelection()) && 0 !== vi.rangeCount) {
```

#### 260. `bundles/bloxd.io/main.js` (Changed code · before: `L7943` → after: `L7943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L7943) · [Before (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L7943)

```diff
-                   GV: for (;;) {
+                   ui: for (;;) {
```

#### 261. `bundles/bloxd.io/main.js` (Changed code · before: `L8015` → after: `L8015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8015) · [Before (L8015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8015)

```diff
-                 null !== KV && Ti(wV) && (oV = KV.start, void 0 === (OV = KV.end) && (OV = oV), "selectionStart" in wV ? (wV.selectionStart = oV, wV.selectionEnd = Math.min(OV, wV.value.length)) : (OV = (oV = wV.ownerDocument || document) && oV.defaultView || window).getSelection … [truncated]
+                 null !== li && gR(di) && (si = li.start, void 0 === (Oi = li.end) && (Oi = si), "selectionStart" in di ? (di.selectionStart = si, di.selectionEnd = Math.min(Oi, di.value.length)) : (Oi = (si = di.ownerDocument || document) && si.defaultView || window).getSelection … [truncated]
```

#### 262. `bundles/bloxd.io/main.js` (Changed code · before: `L8180-L8181` → after: `L8180-L8181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8180-L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8180-L8181) · [Before (L8180-L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8180-L8181)

```diff
-             else VV: switch (VV) {
-               case AV:
+             else ii: switch (ii) {
+               case qi:
```

#### 263. `bundles/bloxd.io/main.js` (Changed code · before: `L8183` → after: `L8183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8183) · [Before (L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8183)

```diff
-               case uV:
+               case Ki:
```

#### 264. `bundles/bloxd.io/main.js` (Changed code · before: `L8186` → after: `L8186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8186) · [Before (L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8186)

```diff
-               case TV:
+               case gi:
```

#### 265. `bundles/bloxd.io/main.js` (Changed code · before: `L8189` → after: `L8189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8189) · [Before (L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8189)

```diff
-               case cV:
+               case ri:
```

#### 266. `bundles/bloxd.io/main.js` (Changed code · before: `L8191` → after: `L8191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8191) · [Before (L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8191)

```diff
-               case mV:
+               case Vi:
```

#### 267. `bundles/bloxd.io/main.js` (Changed code · before: `L8193` → after: `L8193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8193) · [Before (L8193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8193)

```diff
-               case DV:
+               case Hi:
```

#### 268. `bundles/bloxd.io/main.js` (Changed code · before: `L8195` → after: `L8195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8195) · [Before (L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8195)

```diff
-               case rV:
+               case ci:
```

#### 269. `bundles/bloxd.io/main.js` (Changed code · before: `L8197` → after: `L8197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8197) · [Before (L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8197)

```diff
-               case ZV:
+               case oi:
```

#### 270. `bundles/bloxd.io/main.js` (Changed code · before: `L8201` → after: `L8201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8201) · [Before (L8201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8201)

```diff
-                   case pV:
+                   case ki:
```

#### 271. `bundles/bloxd.io/main.js` (Changed code · before: `L8204` → after: `L8204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8204) · [Before (L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8204)

```diff
-                   case aV:
+                   case ji:
```

#### 272. `bundles/bloxd.io/main.js` (Changed code · before: `L8207` → after: `L8207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8207) · [Before (L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8207)

```diff
-                   case BV:
+                   case ni:
```

#### 273. `bundles/bloxd.io/main.js` (Changed code · before: `L8210` → after: `L8210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8210) · [Before (L8210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8210)

```diff
-                   case CV:
+                   case Ei:
```

#### 274. `bundles/bloxd.io/main.js` (Changed code · before: `L8213` → after: `L8213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8213) · [Before (L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8213)

```diff
-                   case UV:
+                   case fi:
```

#### 275. `bundles/bloxd.io/main.js` (Changed code · before: `L8216` → after: `L8216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8216) · [Before (L8216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8216)

```diff
-                   case JV:
+                   case Ni:
```

#### 276. `bundles/bloxd.io/main.js` (Changed code · before: `L8220` → after: `L8220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8220) · [Before (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8220)

```diff
-                 throw Error(fV(130, null == VV ? VV : typeof VV, ""))
+                 throw Error(mi(130, null == ii ? ii : typeof ii, ""))
```

#### 277. `bundles/bloxd.io/main.js` (Changed code · before: `L8253-L8254` → after: `L8253-L8254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8253-L8254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8253-L8254) · [Before (L8253-L8254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8253-L8254)

```diff
-             VV: if (FV) {
-               GV: {
+             ii: if (Ui) {
+               ui: {
```

#### 278. `bundles/bloxd.io/main.js` (Changed code · before: `L8281` → after: `L8281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8281) · [Before (L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8281)

```diff
-             return null === GV.context ? GV.context = FV : GV.pendingContext = FV, (GV = Tf(lV, KV)).payload = {
+             return null === ui.context ? ui.context = Ui : ui.pendingContext = Ui, (ui = qm(Wi, li)).payload = {
```

#### 279. `bundles/bloxd.io/main.js` (Changed code · before: `L8293` → after: `L8293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8293) · [Before (L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8293)

```diff
-               VV.retryLane = 0 !== FV && FV < GV ? FV : GV
+               ii.retryLane = 0 !== Ui && Ui < ui ? Ui : ui
```

#### 280. `bundles/bloxd.io/main.js` (Changed code · before: `L8395` → after: `L8395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8395) · [Before (L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8395)

```diff
-                       if (null !== (iV = GV.memoizedState) && (iV.vX = null, iV.tail = null, iV.lastEffect = null), ql(GK, GK.current), kV) break;
+                       if (null !== (Ri = ui.memoizedState) && (Ri.FS = null, Ri.tail = null, Ri.lastEffect = null), tW(Cm, Cm.current), ei) break;
```

#### 281. `bundles/bloxd.io/main.js` (Changed code · before: `L8408` → after: `L8408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8408) · [Before (L8408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8408)

```diff
-                 if (kV = GV.type, null !== VV && (VV.alternate = null, GV.alternate = null, GV.flags |= 2), VV = GV.pendingProps, iV = al(GV, Tl.current), of(GV, FV), iV = AK(null, GV, kV, VV, iV, FV), GV.flags |= 1, "object" === typeof iV && null !== iV && "function" === typeof  … [truncated]
+                 if (ei = ui.type, null !== ii && (ii.alternate = null, ui.alternate = null, ui.flags |= 2), ii = ui.pendingProps, Ri = rW(ui, qW.current), dm(ui, Ui), Ri = tl(null, ui, ei, ii, Ri, Ui), ui.flags |= 1, "object" === typeof Ri && null !== Ri && "function" === typeof  … [truncated]
```

#### 282. `bundles/bloxd.io/main.js` (Changed code · before: `L8420` → after: `L8420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8420) · [Before (L8420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8420)

```diff
-                 VV: {
+                 ii: {
```

#### 283. `bundles/bloxd.io/main.js` (Changed code · before: `L8446` → after: `L8446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8446) · [Before (L8446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8446)

```diff
-                 return kV = GV.type, iV = GV.pendingProps, Iy(VV, GV, kV, iV = GV.elementType === kV ? iV : Mf(kV, iV), FV);
+                 return ei = ui.type, Ri = ui.pendingProps, lG(ii, ui, ei, Ri = ui.elementType === ei ? Ri : Sm(ei, Ri), Ui);
```

#### 284. `bundles/bloxd.io/main.js` (Changed code · before: `L8448` → after: `L8448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8448) · [Before (L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8448)

```diff
-                 return kV = GV.type, iV = GV.pendingProps, dy(VV, GV, kV, iV = GV.elementType === kV ? iV : Mf(kV, iV), FV);
+                 return ei = ui.type, Ri = ui.pendingProps, GG(ii, ui, ei, Ri = ui.elementType === ei ? Ri : Sm(ei, Ri), Ui);
```

#### 285. `bundles/bloxd.io/main.js` (Changed code · before: `L8470` → after: `L8470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8470) · [Before (L8470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8470)

```diff
-                 return kV = GV.type, iV = GV.pendingProps, iy(VV, GV, kV, iV = GV.elementType === kV ? iV : Mf(kV, iV), FV);
+                 return ei = ui.type, Ri = ui.pendingProps, UG(ii, ui, ei, Ri = ui.elementType === ei ? Ri : Sm(ei, Ri), Ui);
```

#### 286. `bundles/bloxd.io/main.js` (Changed code · before: `L8477` → after: `L8477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8477) · [Before (L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8477)

```diff
-                 VV: {
+                 ii: {
```

#### 287. `bundles/bloxd.io/main.js` (Changed code · before: `L8522` → after: `L8522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8522) · [Before (L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8522)

```diff
-                 return iV = GV.type, kV = (lV = GV.pendingProps).children, of(GV, FV), kV = kV(iV = Of(iV, lV.unstable_observedBits)), GV.flags |= 1, ky(VV, GV, kV, FV), GV.child;
+                 return Ri = ui.type, ei = (Wi = ui.pendingProps).children, dm(ui, Ui), ei = ei(Ri = sm(Ri, Wi.unstable_observedBits)), ui.flags |= 1, uG(ii, ui, ei, Ui), ui.child;
```

#### 288. `bundles/bloxd.io/main.js` (Changed code · before: `L8528` → after: `L8528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8528) · [Before (L8528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8528)

```diff
-                 return kV = GV.type, iV = GV.pendingProps, iV = GV.elementType === kV ? iV : Mf(kV, iV), null !== VV && (VV.alternate = null, GV.alternate = null, GV.flags |= 2), GV.tag = 1, Bl(kV) ? (VV = !0, Ul(GV)) : VV = !1, of(GV, FV), Ef(GV, kV, iV), rf(GV, kV, iV, FV), Xy( … [truncated]
+                 return ei = ui.type, Ri = ui.pendingProps, Ri = ui.elementType === ei ? Ri : Sm(ei, Ri), null !== ii && (ii.alternate = null, ui.alternate = null, ui.flags |= 2), ui.tag = 1, kW(ei) ? (ii = !0, HW(ui)) : ii = !1, dm(ui, Ui), Em(ui, ei, Ri), Nm(ui, ei, Ri, Ui), IG( … [truncated]
```

#### 289. `bundles/bloxd.io/main.js` (Changed code · before: `L8685-L8687` → after: `L8685-L8687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8685-L8687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8685-L8687) · [Before (L8685-L8687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8685-L8687)

```diff
-         }, , , , , , , , , (VV, GV, FV) => {
-           VV.exports = FV(110)
-         }, , , , , , (VV, GV) => {
+         }, , , , , , (ii, ui, Ui) => {
+           ii.exports = Ui(116)
+         }, , , , , , , , (ii, ui) => {
```

#### 290. `bundles/bloxd.io/main.js` (Changed code · before: `L8764` → after: `L8764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8764) · [Before (L8764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8764)

```diff
-             VV: for (;;) {
+             ii: for (;;) {
```

#### 291. `bundles/bloxd.io/main.js` (Changed code · before: `L8782` → after: `L8782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8782) · [Before (L8782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8782)

```diff
-                 VV: for (var kV = 0, iV = VV.length; kV < iV;) {
+                 ii: for (var ei = 0, Ri = ii.length; ei < Ri;) {
```

#### 292. `bundles/bloxd.io/main.js` (Changed code · before: `L8801` → after: `L8801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8801) · [Before (L8801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8801)

```diff
-             return 0 !== FV ? FV : VV.id - GV.id
+             return 0 !== Ui ? Ui : ii.id - ui.id
```

#### 293. `bundles/bloxd.io/main.js` (Changed code · before: `L8841` → after: `L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8841) · [Before (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8841)

```diff
-                   FV = GV.unstable_now(), "function" === typeof KV ? BV.callback = KV : BV === qV(cV) && AV(cV), JV(FV)
+                   Ui = ui.unstable_now(), "function" === typeof li ? ni.callback = li : ni === Ti(ri) && qi(ri), Ni(Ui)
```

#### 294. `bundles/bloxd.io/main.js` (Changed code · before: `L8901` → after: `L8901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8901) · [Before (L8901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8901)

```diff
-             switch ("object" === typeof fV && null !== fV ? fV = "number" === typeof(fV = fV.delay) && 0 < fV ? KV + fV : KV : fV = KV, VV) {
+             switch ("object" === typeof mi && null !== mi ? mi = "number" === typeof(mi = mi.delay) && 0 < mi ? li + mi : li : mi = li, ii) {
```

#### 295. `bundles/bloxd.io/main.js` (Changed code · before: `L8937` → after: `L8937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8937) · [Before (L8937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8937)

```diff
-         }, , , , , , (VV, GV, FV) => {
+         }, , , , , (ii, ui, Ui) => {
```

#### 296. `bundles/bloxd.io/main.js` (Changed code · before: `L8975-L8979` → after: `L8974-L8976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8974-L8976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8974-L8976) · [Before (L8975-L8979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8975-L8979)

```diff
-           var kV = FV(929),
-             iV = FV(931),
-             lV = FV(948),
-             fV = FV(124),
-             KV = FV.n(fV),
+           var ei = Ui(899),
+             Ri = Ui(903),
+             Wi = Ui(914),
```

#### 297. `bundles/bloxd.io/main.js` (Changed code · before: `L8981-L8989` → after: `L8978-L8988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8978-L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8978-L8988) · [Before (L8981-L8989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8981-L8989)

```diff
-             IV = FV(813),
-             dV = FV(817),
-             XV = FV(36),
-             MV = FV(831),
-             LV = FV(862),
-             jV = FV(906),
-             RV = FV(913),
-             eV = FV(829);
-           LV.subsiteUsed && !LV.subsiteUsedData[LV.subsiteUsed].enabled && console.error(`Selected subsiteUsed ${LV.subsiteUsed} but it is not enabled`);
+             li = Ui.n(mi),
+             Gi = Ui(135),
+             Ii = Ui(785),
+             vi = Ui(792),
+             Si = Ui(45),
+             Pi = Ui(810),
+             Di = Ui(829),
+             Zi = Ui(879),
+             Xi = Ui(885),
+             Qi = Ui(806);
+           Di.subsiteUsed && !Di.subsiteUsedData[Di.subsiteUsed].enabled && console.error(`Selected subsiteUsed ${Di.subsiteUsed} but it is not enabled`);
```

#### 298. `bundles/bloxd.io/main.js` (Changed code · before: `L8997` → after: `L8996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L8996) · [Before (L8997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L8997)

```diff
-             return [`Browser: ${oV()}`, `Version: ${OV()}`, `Platform: ${navigator.platform}`, `Platform Type: ${aV()}`, `Input Type: ${(0,IV.b)()}`].join(VV)
+             return [`Browser: ${si()}`, `Version: ${Oi()}`, `Platform: ${navigator.platform}`, `Platform Type: ${ki()}`, `Input Type: ${(0,Ii.d)()}`].join(ii)
```

#### 299. `bundles/bloxd.io/main.js` (Changed code · before: `L9025-L9030` → after: `L9024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9024) · [Before (L9025-L9030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9025-L9030)

```diff
-             return YV().getPlatformType() || ("touchOnly" === (0, IV.b)() ? "tablet" : "desktop")
-           }
- 
-           function pV() {
-             const VV = YV().getPlatformType();
-             return "mobile" === VV || "tablet" === VV
+             return Yi().getPlatformType() || ("touchOnly" === (0, Ii.d)() ? "tablet" : "desktop")
```

#### 300. `bundles/bloxd.io/main.js` (Changed code · before: `L9043` → after: `L9037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9037) · [Before (L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9043)

```diff
-             return (0, kV.g)(aV())
+             return (0, ei.f)(ki())
```

#### 301. `bundles/bloxd.io/main.js` (Changed code · before: `L9048` → after: `L9042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9042) · [Before (L9048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9048)

```diff
-             return "macos" === VV && navigator.maxTouchPoints > 1 ? "ios" : "linux" !== VV || "Linux armv81" !== navigator.platform && "touchOnly" !== (0, IV.b)() ? iV.G.includes(VV) ? VV : "other" : "android"
+             return "macos" === ii && navigator.maxTouchPoints > 1 ? "ios" : "linux" !== ii || "Linux armv81" !== navigator.platform && "touchOnly" !== (0, Ii.d)() ? Ri.K.includes(ii) ? ii : "other" : "android"
```

#### 302. `bundles/bloxd.io/main.js` (Changed code · before: `L9061` → after: `L9055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9055) · [Before (L9061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9061)

```diff
-             return iV.V.includes(VV) ? VV : "other"
+             return Ri.X.includes(ii) ? ii : "other"
```

#### 303. `bundles/bloxd.io/main.js` (Changed code · before: `L9066` → after: `L9060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9060) · [Before (L9066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9066)

```diff
-             return !ZV() && ("mobile" === VV || "tablet" === VV || "touchOnly" === (0, IV.b)() || yV.currentUrl.hasSearchParam("mobile"))
+             return !ci() && ("mobile" === ii || "tablet" === ii || "touchOnly" === (0, Ii.d)() || Gi.currentUrl.hasSearchParam("mobile"))
```

#### 304. `bundles/bloxd.io/main.js` (Changed code · before: `L9078` → after: `L9072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9072) · [Before (L9078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9078)

```diff
-             return (0, iV.x)(LV.siteUsed)
+             return (0, Ri.y)(Di.siteUsed)
```

#### 305. `bundles/bloxd.io/main.js` (Changed code · before: `L9082` → after: `L9076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9076) · [Before (L9082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9082)

```diff
-             return UV() || "mouseOnly" !== (0, IV.b)() || navigator.maxTouchPoints > 0
+             return Ei() || "mouseOnly" !== (0, Ii.d)() || navigator.maxTouchPoints > 0
```

#### 306. `bundles/bloxd.io/main.js` (Changed code · before: `L9102-L9103` → after: `L9096-L9097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9096-L9097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9096-L9097) · [Before (L9102-L9103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9102-L9103)

```diff
-               useRecaptcha: !lV.h.recaptchaDisabled && !(0, LV.isDiscordClient)(),
-               useTurnstile: !lV.h.turnstileDisabled && !(0, LV.isDiscordClient)() && "mobileIos" !== LV.siteUsed && !jV.d,
+               useRecaptcha: !Wi.e.recaptchaDisabled && !(0, Di.isDiscordClient)(),
+               useTurnstile: !Wi.e.turnstileDisabled && !(0, Di.isDiscordClient)() && "mobileIos" !== Di.siteUsed && !Zi.c,
```

#### 307. `bundles/bloxd.io/main.js` (Changed code · before: `L9138-L9139` → after: `L9132-L9133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9132-L9133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9132-L9133) · [Before (L9138-L9139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9138-L9139)

```diff
-               const VV = (0, eV.x)();
-               return void 0 === VV ? "not_probed" : (0, RV.c)(VV)
+               const ii = (0, Qi.r)();
+               return void 0 === ii ? "not_probed" : (0, Xi.b)(ii)
```

#### 308. `bundles/bloxd.io/main.js` (Changed code · before: `L9141` → after: `L9135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9135) · [Before (L9141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9141)

```diff
-             return zV ??= (0, RV.c)((0, eV.E)()), zV
+             return Bi ??= (0, Xi.b)((0, Qi.w)()), Bi
```

#### 309. `bundles/bloxd.io/main.js` (Changed code · before: `L9170` → after: `L9164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9164) · [Before (L9170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9170)

```diff
-             const kV = null !== (VV = null !== (GV = xV) && void 0 !== GV ? GV : null === (FV = (0, eV.E)()) || void 0 === FV ? void 0 : FV.vendor) && void 0 !== VV ? VV : null;
+             const ei = null !== (ii = null !== (ui = bi) && void 0 !== ui ? ui : null === (Ui = (0, Qi.w)()) || void 0 === Ui ? void 0 : Ui.vendor) && void 0 !== ii ? ii : null;
```

#### 310. `bundles/bloxd.io/main.js` (Changed code · before: `L9177` → after: `L9171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9171) · [Before (L9177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9177)

```diff
-               const kV = null !== (VV = null !== (GV = xV) && void 0 !== GV ? GV : null === (FV = (0, eV.x)()) || void 0 === FV ? void 0 : FV.vendor) && void 0 !== VV ? VV : null;
+               const ei = null !== (ii = null !== (ui = bi) && void 0 !== ui ? ui : null === (Ui = (0, Qi.r)()) || void 0 === Ui ? void 0 : Ui.vendor) && void 0 !== ii ? ii : null;
```

#### 311. `bundles/bloxd.io/main.js` (Changed code · before: `L9208` → after: `L9202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9202) · [Before (L9208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9208)

```diff
-               const GV = await (0, dV.I)(VV);
+               const ui = await (0, vi.A)(ii);
```

#### 312. `bundles/bloxd.io/main.js` (Changed code · before: `L9212-L9213` → after: `L9206-L9207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9206-L9207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9206-L9207) · [Before (L9212-L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9212-L9213)

```diff
-               } = GV, kV = (0, dV.f)(FV);
-               return XV.j.setItem(dV.R, kV), (0, MV.e)(kV), XV.j.setItem(dV.Q, (0, dV.u)(FV)), "usable"
+               } = ui, ei = (0, vi.g)(Ui);
+               return Si.i.setItem(vi.M, ei), (0, Pi.e)(ei), Si.i.setItem(vi.K, (0, vi.u)(Ui)), "usable"
```

#### 313. `bundles/bloxd.io/main.js` (Changed code · before: `L9227` → after: `L9221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9221) · [Before (L9227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9227)

```diff
-                     for (let kV, iV, lV = 0, fV = 0; iV = VV.charAt(fV++); ~iV && (kV = lV % 4 ? 64 * kV + iV : iV, lV++ % 4) ? GV += String.fromCharCode(255 & kV >> (-2 * lV & 6)) : 0) iV = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(iV);
+                     for (let ei, Ri, Wi = 0, mi = 0; Ri = ii.charAt(mi++); ~Ri && (ei = Wi % 4 ? 64 * ei + Ri : Ri, Wi++ % 4) ? ui += String.fromCharCode(255 & ei >> (-2 * Wi & 6)) : 0) Ri = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Ri);
```

#### 314. `bundles/bloxd.io/main.js` (Changed code · before: `L9234` → after: `L9228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9228) · [Before (L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9234)

```diff
-                 return fV ? iV = fV : (iV = dG.kGdYVv(iV), VV[lV] = iV), iV
+                 return mi ? Ri = mi : (Ri = Su.kGdYVv(Ri), ii[Wi] = Ri), Ri
```

#### 315. `bundles/bloxd.io/main.js` (Changed code · before: `L9255` → after: `L9249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9249) · [Before (L9255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9255)

```diff
-                 VV = null !== (GV = VV) && void 0 !== GV ? GV : "";
+                 ii = null !== (ui = ii) && void 0 !== ui ? ui : "";
```

#### 316. `bundles/bloxd.io/main.js` (Changed code · before: `L9259` → after: `L9253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9253) · [Before (L9259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9259)

```diff
-                   FV += (null !== (kV = VV[iV]) && void 0 !== kV ? kV : iV.toString()).charCodeAt(0).toString(32)
+                   Ui += (null !== (ei = ii[Ri]) && void 0 !== ei ? ei : Ri.toString()).charCodeAt(0).toString(32)
```

#### 317. `bundles/bloxd.io/main.js` (Changed code · before: `L9263` → after: `L9257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9257) · [Before (L9263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9263)

```diff
-               LG = FV(950).shouldUseUkPrivacyPolicy;
+               Zu = Ui(921).shouldUseUkPrivacyPolicy;
```

#### 318. `bundles/bloxd.io/main.js` (Changed code · before: `L9266` → after: `L9260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9260) · [Before (L9266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9266)

```diff
-         }, , , , , , , , function(VV) {
+         }, , , , , , , , , function(ii) {
```

#### 319. `bundles/bloxd.io/main.js` (Changed code · before: `L9548` → after: `L9542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9542) · [Before (L9548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9548)

```diff
-               var kV, iV = (kV = FV(91)) && kV.__esModule ? kV : {
+               var ei, Ri = (ei = Ui(91)) && ei.__esModule ? ei : {
```

#### 320. `bundles/bloxd.io/main.js` (Changed code · before: `L9600` → after: `L9594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9594) · [Before (L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9600)

```diff
-                 return VV && VV.__esModule ? VV : {
+                 return ii && ii.__esModule ? ii : {
```

#### 321. `bundles/bloxd.io/main.js` (Changed code · before: `L9666` → after: `L9660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9660) · [Before (L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9666)

```diff
-                 }, GV.JR = function() {
+                 }, ui.FX = function() {
```

#### 322. `bundles/bloxd.io/main.js` (Changed code · before: `L9669` → after: `L9663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9663) · [Before (L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9669)

```diff
-                   return VV ? String(this.JR().name).toLowerCase() || "" : this.JR().name || ""
+                   return ii ? String(this.FX().name).toLowerCase() || "" : this.FX().name || ""
```

#### 323. `bundles/bloxd.io/main.js` (Changed code · before: `L9749` → after: `L9743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L9743) · [Before (L9749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L9749)

```diff
-               var kV, iV = (kV = FV(17)) && kV.__esModule ? kV : {
+               var ei, Ri = (ei = Ui(17)) && ei.__esModule ? ei : {
```

#### 324. `bundles/bloxd.io/main.js` (Changed code · before: `L10149` → after: `L10143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10143) · [Before (L10149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10149)

```diff
-               var kV, iV = (kV = FV(17)) && kV.__esModule ? kV : {
+               var ei, Ri = (ei = Ui(17)) && ei.__esModule ? ei : {
```

#### 325. `bundles/bloxd.io/main.js` (Changed code · before: `L10290` → after: `L10284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10284) · [Before (L10290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10290)

```diff
-               var kV, iV = (kV = FV(17)) && kV.__esModule ? kV : {
+               var ei, Ri = (ei = Ui(17)) && ei.__esModule ? ei : {
```

#### 326. `bundles/bloxd.io/main.js` (Changed code · before: `L10490` → after: `L10484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10484) · [Before (L10490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10490)

```diff
-               var kV, iV = (kV = FV(17)) && kV.__esModule ? kV : {
+               var ei, Ri = (ei = Ui(17)) && ei.__esModule ? ei : {
```

#### 327. `bundles/bloxd.io/main.js` (Changed code · before: `L10561` → after: `L10555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10555) · [Before (L10561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10561)

```diff
-         }, , , , , , (VV, GV, FV) => {
+         }, , , , , (ii, ui, Ui) => {
```

#### 328. `bundles/bloxd.io/main.js` (Changed code · before: `L10568` → after: `L10562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10562) · [Before (L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10568)

```diff
-             lV = ["lobby", "vm", "scope", "category", "section", "page", "tab", "sort", "filters", "q", "replay", "endedAt", iV, kV.k];
+             Wi = ["lobby", "vm", "scope", "category", "section", "page", "tab", "sort", "filters", "q", "replay", "endedAt", Ri, ei.m];
```

#### 329. `bundles/bloxd.io/main.js` (Changed code · before: `L10603` → after: `L10597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10597) · [Before (L10603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10603)

```diff
-                 KV = kV.pathname + (fV ? `?${fV}` : "") + kV.hash;
+                 li = ei.pathname + (mi ? `?${mi}` : "") + ei.hash;
```

#### 330. `bundles/bloxd.io/main.js` (Changed code · before: `L10620` → after: `L10614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10614) · [Before (L10620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10620)

```diff
-                     for (let kV, iV, lV = 0, fV = 0; iV = VV.charAt(fV++); ~iV && (kV = lV % 4 ? 64 * kV + iV : iV, lV++ % 4) ? GV += String.fromCharCode(255 & kV >> (-2 * lV & 6)) : 0) iV = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(iV);
+                     for (let ei, Ri, Wi = 0, mi = 0; Ri = ii.charAt(mi++); ~Ri && (ei = Wi % 4 ? 64 * ei + Ri : Ri, Wi++ % 4) ? ui += String.fromCharCode(255 & ei >> (-2 * Wi & 6)) : 0) Ri = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Ri);
```

#### 331. `bundles/bloxd.io/main.js` (Changed code · before: `L10627` → after: `L10621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10621) · [Before (L10627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10627)

```diff
-                 return fV ? iV = fV : (iV = KV.TgIWQA(iV), VV[lV] = iV), iV
+                 return mi ? Ri = mi : (Ri = li.TgIWQA(Ri), ii[Wi] = Ri), Ri
```

#### 332. `bundles/bloxd.io/main.js` (Changed code · before: `L10639` → after: `L10633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10633) · [Before (L10639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10639)

```diff
-                 "string" === typeof(null === (GV = VV.data) || void 0 === GV ? void 0 : GV.type) && "updateSearchParam" === (null === (FV = VV.data) || void 0 === FV ? void 0 : FV.type) && (console.log(`Adding search param ${VV.data.name} with value ${VV.data.value}`), fV.setSear … [truncated]
+                 "string" === typeof(null === (ui = ii.data) || void 0 === ui ? void 0 : ui.type) && "updateSearchParam" === (null === (Ui = ii.data) || void 0 === Ui ? void 0 : Ui.type) && (console.log(`Adding search param ${ii.data.name} with value ${ii.data.value}`), mi.setSear … [truncated]
```

#### 333. `bundles/bloxd.io/main.js` (Changed code · before: `L10666` → after: `L10660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10660) · [Before (L10666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10666)

```diff
-         }, , , , , , , , (VV, GV, FV) => {
+         }, , , (ii, ui, Ui) => {
```

#### 334. `bundles/bloxd.io/main.js` (Changed code · before: `L10669-L10673` → after: `L10663-L10667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10663-L10667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10663-L10667) · [Before (L10669-L10673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10669-L10673)

```diff
-             e: () => LV,
-             h: () => IV,
-             j: () => gV,
-             k: () => XV,
-             n: () => MV
+             f: () => Di,
+             i: () => Ii,
+             l: () => zi,
+             m: () => Si,
+             p: () => Pi
```

#### 335. `bundles/bloxd.io/main.js` (Changed code · before: `L10675-L10680` → after: `L10669-L10674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10669-L10674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10669-L10674) · [Before (L10675-L10680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10675-L10680)

```diff
-           var kV = FV(146),
-             iV = FV(786),
-             lV = FV(806),
-             fV = FV(169),
-             KV = FV(162),
-             yV = FV(472);
+           var ei = Ui(143),
+             Ri = Ui(764),
+             Wi = Ui(782),
+             mi = Ui(171),
+             li = Ui(159),
+             Gi = Ui(458);
```

#### 336. `bundles/bloxd.io/main.js` (Changed code · before: `L10684` → after: `L10678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10678) · [Before (L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10684)

```diff
-             return !(null === (FV = (0, KV.d)(kV.d, VV)) || void 0 === FV || !FV.showWorldsInsteadOfCustomLobbies) && (0, iV.w)(GV)
+             return !(null === (Ui = (0, li.e)(ei.d, ii)) || void 0 === Ui || !Ui.showWorldsInsteadOfCustomLobbies) && (0, Ri.z)(ui)
```

#### 337. `bundles/bloxd.io/main.js` (Changed code · before: `L10689-L10690` → after: `L10683-L10684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10683-L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10683-L10684) · [Before (L10689-L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10689-L10690)

```diff
-             kV = IV(VV, GV) ? jV : LV(VV);
-             let iV = `/play/${encodeURIComponent(kV)}`;
+             ei = Ii(ii, ui) ? Zi : Di(ii);
+             let Ri = `/play/${encodeURIComponent(ei)}`;
```

#### 338. `bundles/bloxd.io/main.js` (Changed code · before: `L10692` → after: `L10686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10686) · [Before (L10692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10692)

```diff
-             (0, yV.E)(GV) || lV.set("lobby", GV), (0, yV.E)(GV) || (0, yV.E)(FV) || lV.set("vm", FV);
+             (0, Gi.C)(ui) || Wi.set("lobby", ui), (0, Gi.C)(ui) || (0, Gi.C)(Ui) || Wi.set("vm", Ui);
```

#### 339. `bundles/bloxd.io/main.js` (Changed code · before: `L10694` → after: `L10688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10688) · [Before (L10694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10694)

```diff
-             return fV && (iV += `?${fV}`), iV
+             return mi && (Ri += `?${mi}`), Ri
```

#### 340. `bundles/bloxd.io/main.js` (Changed code · before: `L10699` → after: `L10693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10693) · [Before (L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10699)

```diff
-             const FV = new URL(VV, lV.c);
+             const Ui = new URL(ii, Wi.d);
```

#### 341. `bundles/bloxd.io/main.js` (Changed code · before: `L10702` → after: `L10696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10696) · [Before (L10702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10702)

```diff
-             return `${FV.pathname}${""===FV.search?"?":`${FV.search}&`}${XV}=${kV}`
+             return `${Ui.pathname}${""===Ui.search?"?":`${Ui.search}&`}${Si}=${ei}`
```

#### 342. `bundles/bloxd.io/main.js` (Changed code · before: `L10707` → after: `L10701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10701) · [Before (L10707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10707)

```diff
-             const iV = null === (GV = (0, KV.d)(kV.d, VV)) || void 0 === GV ? void 0 : GV.urlGameName;
+             const Ri = null === (ui = (0, li.e)(ei.d, ii)) || void 0 === ui ? void 0 : ui.urlGameName;
```

#### 343. `bundles/bloxd.io/main.js` (Changed code · before: `L10709-L10711` → after: `L10703-L10705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10703-L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10703-L10705) · [Before (L10709-L10711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10709-L10711)

```diff
-             const lV = (0, fV.Ab)(VV),
-               yV = null === (FV = (0, KV.d)(kV.d, lV)) || void 0 === FV ? void 0 : FV.urlGameNameWithoutVariation;
-             return yV ? `${yV}${VV.slice(lV.length)}` : VV
+             const Wi = (0, mi.Lb)(ii),
+               Gi = null === (Ui = (0, li.e)(ei.d, Wi)) || void 0 === Ui ? void 0 : Ui.urlGameNameWithoutVariation;
+             return Gi ? `${Gi}${ii.slice(Wi.length)}` : ii
```

#### 344. `bundles/bloxd.io/main.js` (Changed code · before: `L10723` → after: `L10717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10717) · [Before (L10723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10723)

```diff
-             return (0, iV.A)(FV) ? FV : null !== (GV = function() {
+             return (0, Ri.D)(Ui) ? Ui : null !== (ui = function() {
```

#### 345. `bundles/bloxd.io/main.js` (Changed code · before: `L10732` → after: `L10726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10726) · [Before (L10732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10732)

```diff
-             }().get(VV.toLowerCase())) && void 0 !== GV ? GV : FV
+             }().get(ii.toLowerCase())) && void 0 !== ui ? ui : Ui
```

#### 346. `bundles/bloxd.io/main.js` (Changed code · before: `L10734` → after: `L10728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10728) · [Before (L10734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10734)

```diff
-         }, , , , , , , , (VV, GV, FV) => {
+         }, , , , , (ii, ui, Ui) => {
```

#### 347. `bundles/bloxd.io/main.js` (Changed code · before: `L10737` → after: `L10731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10731) · [Before (L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10737)

```diff
-             f: () => MG,
+             g: () => Zu,
```

#### 348. `bundles/bloxd.io/main.js` (Changed code · before: `L10742` → after: `L10735-L10736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10735-L10736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10735-L10736) · [Before (L10742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10742)

```diff
-             t: () => dG
+             t: () => Du,
+             u: () => Pu
```

#### 349. `bundles/bloxd.io/main.js` (Changed code · before: `L10744` → after: `L10738-L10739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10738-L10739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10738-L10739) · [Before (L10744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10744)

```diff
-           var kV = FV(153),
+           var ei = Ui(147),
+             Ri = Ui(159),
```

#### 350. `bundles/bloxd.io/main.js` (Changed code · before: `L10746-L10751` → after: `L10741-L10747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10741-L10747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10741-L10747) · [Before (L10746-L10751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10746-L10751)

```diff
-             lV = FV(167),
-             fV = FV(496),
-             KV = FV(501);
-           var yV = FV(509),
-             IV = FV(511),
-             dV = FV(519),
+             mi = Ui(493),
+             li = Ui(502);
+           var Gi = Ui(506),
+             Ii = Ui(513),
+             vi = Ui(515),
+             Si = Ui(518),
+             Pi = Ui(522),
```

#### 351. `bundles/bloxd.io/main.js` (Changed code · before: `L10753-L10755` → after: `L10749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10749) · [Before (L10753-L10755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10753-L10755)

```diff
-             MV = FV(531),
-             LV = FV(536),
-             jV = FV(540);
+             Zi = Ui(529);
```

#### 352. `bundles/bloxd.io/main.js` (Changed code · before: `L10771-L10776` → after: `L10765-L10770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10765-L10770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10765-L10770) · [Before (L10771-L10776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10771-L10776)

```diff
-           var eV = FV(554),
-             gV = FV(562),
-             YV = FV(565),
-             wV = FV(572),
-             oV = FV(579),
-             OV = FV(587);
+           var Qi = Ui(539),
+             zi = Ui(541),
+             Yi = Ui(550),
+             di = Ui(552),
+             si = Ui(558),
+             Oi = Ui(561);
```

#### 353. `bundles/bloxd.io/main.js` (Changed code · before: `L10792` → after: `L10786-L10791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10786-L10791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10786-L10791) · [Before (L10792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10792)

```diff
-           var qV = FV(591),
+           var Ti = Ui(565),
+             qi = Ui(569),
+             gi = Ui(573),
+             ri = Ui(581),
+             ki = Ui(590),
+             ji = Ui(595),
```

#### 354. `bundles/bloxd.io/main.js` (Changed code · before: `L10794` → after: `L10793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10793) · [Before (L10794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10794)

```diff
-             TV = FV(605),
+             Vi = Ui(601),
```

#### 355. `bundles/bloxd.io/main.js` (Changed code · before: `L10796-L10797` → after: `L10795-L10796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10795-L10796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10795-L10796) · [Before (L10796-L10797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10796-L10797)

```diff
-             pV = FV(613),
-             aV = FV(616),
+             Ei = Ui(615),
+             fi = Ui(617),
```

#### 356. `bundles/bloxd.io/main.js` (Changed code · before: `L10799-L10808` → after: `L10798-L10806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10798-L10806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10798-L10806) · [Before (L10799-L10808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10799-L10808)

```diff
-             mV = FV(627),
-             DV = FV(631),
-             CV = FV(634),
-             UV = FV(643),
-             JV = FV(646),
-             EV = FV(654),
-             uV = FV(660),
-             rV = FV(669),
-             ZV = FV(671),
-             WV = FV(676),
+             yi = Ui(633),
+             Ki = Ui(639),
+             ci = Ui(642),
+             oi = Ui(647),
+             Fi = Ui(653),
+             xi = Ui(658),
+             ai = Ui(666),
+             Ai = Ui(668),
+             Mi = Ui(675),
```

#### 357. `bundles/bloxd.io/main.js` (Changed code · before: `L10810-L10811` → after: `L10808-L10809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10808-L10809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10808-L10809) · [Before (L10810-L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10810-L10811)

```diff
-             SV = FV(693),
-             PV = FV(699),
+             Ji = Ui(691),
+             wi = Ui(698),
```

#### 358. `bundles/bloxd.io/main.js` (Changed code · before: `L10813-L10819` → after: `L10811-L10813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10811-L10813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10811-L10813) · [Before (L10813-L10819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10813-L10819)

```diff
-             nV = FV(713),
-             xV = FV(720),
-             sV = FV(726),
-             NV = FV(731),
-             zV = FV(739),
-             bV = FV(744),
-             hV = FV(750);
+             Li = Ui(709),
+             Ci = Ui(716),
+             iu = Ui(721);
```

#### 359. `bundles/bloxd.io/main.js` (Changed code · before: `L10834-L10837` → after: `L10828-L10831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10828-L10831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10828-L10831) · [Before (L10834-L10837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10834-L10837)

```diff
-           var VG = FV(754),
-             GG = FV(761),
-             FG = FV(767);
-           var kG = FV(770);
+           var Uu = Ui(727),
+             eu = Ui(736),
+             Ru = Ui(744);
+           var Wu = Ui(752);
```

#### 360. `bundles/bloxd.io/main.js` (Changed code · before: `L10841-L10842` → after: `L10835-L10836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10835-L10836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10835-L10836) · [Before (L10841-L10842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10841-L10842)

```diff
-               parkour: fV.e,
-               fishing: KV.c,
+               parkour: mi.c,
+               fishing: li.b,
```

#### 361. `bundles/bloxd.io/main.js` (Changed code · before: `L10870-L10876` → after: `L10864-L10870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10864-L10870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10864-L10870) · [Before (L10870-L10876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10870-L10876)

```diff
-               testGym: dV.d,
-               dressUp: xV.d,
-               eatToGrow: GG.d,
-               backrooms: FG.e,
-               heroesvbrainrots: zV.d,
-               coreDefenders: bV.c,
-               containmentBreach: hV.d,
+               testGym: vi.b,
+               dressUp: Ji.e,
+               eatToGrow: eu.e,
+               backrooms: Ru.d,
+               heroesvbrainrots: Li.b,
+               coreDefenders: Ci.b,
+               containmentBreach: iu.e,
```

#### 362. `bundles/bloxd.io/main.js` (Changed code · before: `L10878` → after: `L10872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10872) · [Before (L10878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10878)

```diff
-                 ...hV.d,
+                 ...iu.e,
```

#### 363. `bundles/bloxd.io/main.js` (Changed code · before: `L10882` → after: `L10876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10876) · [Before (L10882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10882)

```diff
-                 ...hV.d,
+                 ...iu.e,
```

#### 364. `bundles/bloxd.io/main.js` (Changed code · before: `L10886` → after: `L10880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10880) · [Before (L10886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10886)

```diff
-                 ...hV.d,
+                 ...iu.e,
```

#### 365. `bundles/bloxd.io/main.js` (Changed code · before: `L10894` → after: `L10888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10888) · [Before (L10894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10894)

```diff
-               shooting: XV.b,
+               shooting: Si.c,
```

#### 366. `bundles/bloxd.io/main.js` (Changed code · before: `L10896` → after: `L10890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10890) · [Before (L10896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10896)

```diff
-                 ...XV.b,
+                 ...Si.c,
```

#### 367. `bundles/bloxd.io/main.js` (Changed code · before: `L10905` → after: `L10899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10899) · [Before (L10905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10905)

```diff
-                 ...XV.b,
+                 ...Si.c,
```

#### 368. `bundles/bloxd.io/main.js` (Changed code · before: `L10932-L10933` → after: `L10926-L10927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10926-L10927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10926-L10927) · [Before (L10932-L10933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10932-L10933)

```diff
-               eviltower: MV.d,
-               oneBlock: LV.e,
+               eviltower: Pi.b,
+               oneBlock: Di.b,
```

#### 369. `bundles/bloxd.io/main.js` (Changed code · before: `L10974-L10978` → after: `L10968-L10972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10968-L10972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10968-L10972) · [Before (L10974-L10978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10974-L10978)

```diff
-               skywars: eV.e,
-               plots: gV.c,
-               pirates: YV.e,
-               rocketSpleef: wV.e,
-               luckyTowers: oV.c,
+               skywars: Qi.b,
+               plots: zi.d,
+               pirates: Yi.c,
+               rocketSpleef: di.c,
+               luckyTowers: si.d,
```

#### 370. `bundles/bloxd.io/main.js` (Changed code · before: `L10999-L11000` → after: `L10993-L10994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10993-L10994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10993-L10994) · [Before (L10999-L11000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L10999-L11000)

```diff
-               simonSays: PV.c,
-               snowballForts: vV.e,
+               simonSays: Ai.b,
+               snowballForts: xi.d,
```

#### 371. `bundles/bloxd.io/main.js` (Changed code · before: `L11002-L11003` → after: `L10996-L10997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10996-L10997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10996-L10997) · [Before (L11002-L11003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11002-L11003)

```diff
-               goalRush: NV.c,
-               doodle: qV.d,
+               goalRush: Bi.b,
+               doodle: Ti.e,
```

#### 372. `bundles/bloxd.io/main.js` (Changed code · before: `L11005` → after: `L10999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L10999) · [Before (L11005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11005)

```diff
-                 ...qV.d,
+                 ...Ti.e,
```

#### 373. `bundles/bloxd.io/main.js` (Changed code · before: `L11009` → after: `L11003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11003) · [Before (L11009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11009)

```diff
-                 ...qV.d,
+                 ...Ti.e,
```

#### 374. `bundles/bloxd.io/main.js` (Changed code · before: `L11012` → after: `L11006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11006) · [Before (L11012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11012)

```diff
-               greenville: AV.d,
+               greenville: qi.b,
```

#### 375. `bundles/bloxd.io/main.js` (Changed code · before: `L11014` → after: `L11008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11008) · [Before (L11014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11014)

```diff
-                 ...AV.d,
+                 ...qi.b,
```

#### 376. `bundles/bloxd.io/main.js` (Changed code · before: `L11018` → after: `L11012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11012) · [Before (L11018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11018)

```diff
-                 ...AV.d,
+                 ...qi.b,
```

#### 377. `bundles/bloxd.io/main.js` (Changed code · before: `L11101` → after: `L11095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11095) · [Before (L11101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11101)

```diff
-               murderMystery: cV.b,
+               murderMystery: ri.e,
```

#### 378. `bundles/bloxd.io/main.js` (Changed code · before: `L11136` → after: `L11130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11130) · [Before (L11136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11136)

```diff
-               hideseek: pV.c,
+               hideseek: ki.b,
```

#### 379. `bundles/bloxd.io/main.js` (Changed code · before: `L11150` → after: `L11144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11144) · [Before (L11150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11150)

```diff
-                 ...aV.e,
+                 ...ji.f,
```

#### 380. `bundles/bloxd.io/main.js` (Changed code · before: `L11166` → after: `L11160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11160) · [Before (L11166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11166)

```diff
-                 ...aV.e,
+                 ...ji.f,
```

#### 381. `bundles/bloxd.io/main.js` (Changed code · before: `L11186` → after: `L11180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11180) · [Before (L11186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11186)

```diff
-                 ...aV.e,
+                 ...ji.f,
```

#### 382. `bundles/bloxd.io/main.js` (Changed code · before: `L11204` → after: `L11198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11198) · [Before (L11204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11204)

```diff
-                 ...aV.e,
+                 ...ji.f,
```

#### 383. `bundles/bloxd.io/main.js` (Changed code · before: `L11221` → after: `L11215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11215) · [Before (L11221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11221)

```diff
-                 ...aV.e,
+                 ...ji.f,
```

#### 384. `bundles/bloxd.io/main.js` (Changed code · before: `L11229` → after: `L11223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11223) · [Before (L11229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11229)

```diff
-                 ...aV.e,
+                 ...ji.f,
```

#### 385. `bundles/bloxd.io/main.js` (Changed code · before: `L11238` → after: `L11232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11232) · [Before (L11238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11238)

```diff
-                 ...aV.e,
+                 ...ji.f,
```

#### 386. `bundles/bloxd.io/main.js` (Changed code · before: `L11248` → after: `L11242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11242) · [Before (L11248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11248)

```diff
-                 ...aV.e,
+                 ...ji.f,
```

#### 387. `bundles/bloxd.io/main.js` (Changed code · before: `L11254` → after: `L11248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11248) · [Before (L11254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11254)

```diff
-                 ...aV.e,
+                 ...ji.f,
```

#### 388. `bundles/bloxd.io/main.js` (Changed code · before: `L11271` → after: `L11265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11265) · [Before (L11271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11271)

```diff
-                 ...aV.e,
+                 ...ji.f,
```

#### 389. `bundles/bloxd.io/main.js` (Changed code · before: `L11283` → after: `L11277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11277) · [Before (L11283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11283)

```diff
-                 ...aV.e,
+                 ...ji.f,
```

#### 390. `bundles/bloxd.io/main.js` (Changed code · before: `L11299` → after: `L11293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11293) · [Before (L11299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11299)

```diff
-                 ...aV.e,
+                 ...ji.f,
```

#### 391. `bundles/bloxd.io/main.js` (Changed code · before: `L11314` → after: `L11308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11308) · [Before (L11314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11314)

```diff
-                 ...aV.e,
+                 ...ji.f,
```

#### 392. `bundles/bloxd.io/main.js` (Changed code · before: `L11330` → after: `L11324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11324) · [Before (L11330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11330)

```diff
-                 ...aV.e,
+                 ...ji.f,
```

#### 393. `bundles/bloxd.io/main.js` (Changed code · before: `L11342` → after: `L11336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11336) · [Before (L11342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11342)

```diff
-                 ...dV.d,
+                 ...vi.b,
```

#### 394. `bundles/bloxd.io/main.js` (Changed code · before: `L11346` → after: `L11340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11340) · [Before (L11346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11346)

```diff
-                 ...dV.d,
+                 ...vi.b,
```

#### 395. `bundles/bloxd.io/main.js` (Changed code · before: `L11350` → after: `L11344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11344) · [Before (L11350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11350)

```diff
-                 ...dV.d,
+                 ...vi.b,
```

#### 396. `bundles/bloxd.io/main.js` (Changed code · before: `L11354` → after: `L11348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11348) · [Before (L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11354)

```diff
-                 ...dV.d,
+                 ...vi.b,
```

#### 397. `bundles/bloxd.io/main.js` (Changed code · before: `L11358` → after: `L11352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11352) · [Before (L11358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11358)

```diff
-                 ...dV.d,
+                 ...vi.b,
```

#### 398. `bundles/bloxd.io/main.js` (Changed code · before: `L11362` → after: `L11356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11356) · [Before (L11362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11362)

```diff
-                 ...dV.d,
+                 ...vi.b,
```

#### 399. `bundles/bloxd.io/main.js` (Changed code · before: `L11366` → after: `L11360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11360) · [Before (L11366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11366)

```diff
-                 ...dV.d,
+                 ...vi.b,
```

#### 400. `bundles/bloxd.io/main.js` (Changed code · before: `L11370` → after: `L11364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11364) · [Before (L11370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11370)

```diff
-                 ...dV.d,
+                 ...vi.b,
```

#### 401. `bundles/bloxd.io/main.js` (Changed code · before: `L11374` → after: `L11368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11368) · [Before (L11374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11374)

```diff
-                 ...dV.d,
+                 ...vi.b,
```

#### 402. `bundles/bloxd.io/main.js` (Changed code · before: `L11378` → after: `L11372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11372) · [Before (L11378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11378)

```diff
-                 ...dV.d,
+                 ...vi.b,
```

#### 403. `bundles/bloxd.io/main.js` (Changed code · before: `L11382` → after: `L11376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11376) · [Before (L11382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11382)

```diff
-                 ...dV.d,
+                 ...vi.b,
```

#### 404. `bundles/bloxd.io/main.js` (Changed code · before: `L11386` → after: `L11380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11380) · [Before (L11386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11386)

```diff
-                 ...dV.d,
+                 ...vi.b,
```

#### 405. `bundles/bloxd.io/main.js` (Changed code · before: `L11390` → after: `L11384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11384) · [Before (L11390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11390)

```diff
-                 ...dV.d,
+                 ...vi.b,
```

#### 406. `bundles/bloxd.io/main.js` (Changed code · before: `L11394` → after: `L11388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11388) · [Before (L11394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11394)

```diff
-                 ...dV.d,
+                 ...vi.b,
```

#### 407. `bundles/bloxd.io/main.js` (Changed code · before: `L11398` → after: `L11392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11392) · [Before (L11398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11398)

```diff
-                 ...dV.d,
+                 ...vi.b,
```

#### 408. `bundles/bloxd.io/main.js` (Changed code · before: `L11401` → after: `L11395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11395) · [Before (L11401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11401)

```diff
-               infection: BV.c,
+               infection: ni.d,
```

#### 409. `bundles/bloxd.io/main.js` (Changed code · before: `L11413-L11415` → after: `L11407-L11409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11407-L11409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11407-L11409) · [Before (L11413-L11415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11413-L11415)

```diff
-               paintball: mV.d,
-               naturalDisaster: DV.c,
-               ninetyNineNights: CV.e,
+               paintball: Vi.c,
+               naturalDisaster: Hi.e,
+               ninetyNineNights: Ei.b,
```

#### 410. `bundles/bloxd.io/main.js` (Changed code · before: `L11418` → after: `L11412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11412) · [Before (L11418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11418)

```diff
-                 ...JV.b,
+                 ...Ni.e,
```

#### 411. `bundles/bloxd.io/main.js` (Changed code · before: `L11425` → after: `L11419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11419) · [Before (L11425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11425)

```diff
-                 ...JV.b,
+                 ...Ni.e,
```

#### 412. `bundles/bloxd.io/main.js` (Changed code · before: `L11431` → after: `L11425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11425) · [Before (L11431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11431)

```diff
-                 ...JV.b,
+                 ...Ni.e,
```

#### 413. `bundles/bloxd.io/main.js` (Changed code · before: `L11436-L11437` → after: `L11430-L11431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11430-L11431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11430-L11431) · [Before (L11436-L11437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11436-L11437)

```diff
-               arcadeMode: yV.e,
-               bridgeBattle: EV.d,
+               arcadeMode: Gi.d,
+               bridgeBattle: yi.c,
```

#### 414. `bundles/bloxd.io/main.js` (Changed code · before: `L11439-L11441` → after: `L11433-L11435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11433-L11435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11433-L11435) · [Before (L11439-L11441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11439-L11441)

```diff
-               cooking: ZV.c,
-               knockout: HV.e,
-               skyIslands: sV.c,
+               cooking: oi.b,
+               knockout: Mi.d,
+               skyIslands: wi.d,
```

#### 415. `bundles/bloxd.io/main.js` (Changed code · before: `L11443` → after: `L11437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11437) · [Before (L11443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11443)

```diff
-                 ...sV.c,
+                 ...wi.d,
```

#### 416. `bundles/bloxd.io/main.js` (Changed code · before: `L11449` → after: `L11443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11443) · [Before (L11449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11449)

```diff
-                 ...sV.c,
+                 ...wi.d,
```

#### 417. `bundles/bloxd.io/main.js` (Changed code · before: `L11455` → after: `L11449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11449) · [Before (L11455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11455)

```diff
-                 ...sV.c,
+                 ...wi.d,
```

#### 418. `bundles/bloxd.io/main.js` (Changed code · before: `L11464` → after: `L11458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11458) · [Before (L11464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11464)

```diff
-                 ...sV.c,
+                 ...wi.d,
```

#### 419. `bundles/bloxd.io/main.js` (Changed code · before: `L11472-L11473` → after: `L11466-L11467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11466-L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11466-L11467) · [Before (L11472-L11473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11472-L11473)

```diff
-               pvpCiv: VG.c,
-               clutch: nV.d,
+               pvpCiv: Uu.e,
+               clutch: bi.e,
```

#### 420. `bundles/bloxd.io/main.js` (Changed code · before: `L11475` → after: `L11469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11469) · [Before (L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11475)

```diff
-                 ...nV.d,
+                 ...bi.e,
```

#### 421. `bundles/bloxd.io/main.js` (Changed code · before: `L11479` → after: `L11473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11473) · [Before (L11479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11479)

```diff
-                 ...nV.d,
+                 ...bi.e,
```

#### 422. `bundles/bloxd.io/main.js` (Changed code · before: `L11483` → after: `L11477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11477) · [Before (L11483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11483)

```diff
-                 ...nV.d,
+                 ...bi.e,
```

#### 423. `bundles/bloxd.io/main.js` (Changed code · before: `L11553` → after: `L11547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11547) · [Before (L11553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11553)

```diff
-           }((0, kV.i)() || (0, kV.n)()) && Object.assign(fG, KG);
+           }((0, ei.h)() || (0, ei.n)()) && Object.assign(Gu, Iu);
```

#### 424. `bundles/bloxd.io/main.js` (Changed code · before: `L11555` → after: `L11549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11549) · [Before (L11555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11555)

```diff
-           kG.c.localGameName && void 0 === fG[kG.c.localGameName] && (fG[kG.c.localGameName] = {
+           Wu.d.localGameName && void 0 === Gu[Wu.d.localGameName] && (Gu[Wu.d.localGameName] = {
```

#### 425. `bundles/bloxd.io/main.js` (Changed code · before: `L11557` → after: `L11551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11551) · [Before (L11557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11557)

```diff
-             title: kG.c.localGameName
+             title: Wu.d.localGameName
```

#### 426. `bundles/bloxd.io/main.js` (Changed code · before: `L11594-L11595` → after: `L11588-L11589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11588-L11589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11588-L11589) · [Before (L11594-L11595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11594-L11595)

```diff
-             const FV = (0, lV.v)(VV),
-               kV = null === FV ? XG(VV) : (0, iV.d)(IG, FV);
+             const Ui = (0, Wi.t)(ii),
+               ei = null === Ui ? Du(ii) : (0, Ri.e)(Su, Ui);
```

#### 427. `bundles/bloxd.io/main.js` (Changed code · before: `L11601` → after: `L11595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11595) · [Before (L11601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11601)

```diff
-             return null !== (GV = (0, iV.d)(fG, VV)) && void 0 !== GV ? GV : null
+             return null !== (ui = (0, Ri.e)(Gu, ii)) && void 0 !== ui ? ui : null
```

#### 428. `bundles/bloxd.io/main.js` (Changed code · before: `L11611` → after: `L11605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11605) · [Before (L11611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11611)

```diff
-             return null !== (GV = null === (FV = XG(VV)) || void 0 === FV ? void 0 : FV.shaderPackPolicy) && void 0 !== GV ? GV : "strict"
+             return null !== (ui = null === (Ui = Du(ii)) || void 0 === Ui ? void 0 : Ui.shaderPackPolicy) && void 0 !== ui ? ui : "strict"
```

#### 429. `bundles/bloxd.io/main.js` (Changed code · before: `L11613` → after: `L11607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11607) · [Before (L11613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11613)

```diff
-         }, , , , , , , (VV, GV, FV) => {
+         }, , , , (ii, ui, Ui) => {
```

#### 430. `bundles/bloxd.io/main.js` (Changed code · before: `L11615-L11617` → after: `L11609-L11611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11609-L11611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11609-L11611) · [Before (L11615-L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11615-L11617)

```diff
-             e: () => iV,
-             i: () => fV,
-             k: () => eV,
+             d: () => Ri,
+             h: () => mi,
+             l: () => Qi,
```

#### 431. `bundles/bloxd.io/main.js` (Changed code · before: `L11620` → after: `L11614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11614) · [Before (L11620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11620)

```diff
-           var kV = FV(160);
+           var ei = Ui(156);
```

#### 432. `bundles/bloxd.io/main.js` (Changed code · before: `L11631` → after: `L11625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11625) · [Before (L11631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11631)

```diff
-               return VV.includes("preprod") || VV.includes(kV.e)
+               return ii.includes("preprod") || ii.includes(ei.c)
```

#### 433. `bundles/bloxd.io/main.js` (Changed code · before: `L11642` → after: `L11636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11636) · [Before (L11642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11642)

```diff
-               if (!IV.includes(GV)) throw new Error(`Invalid port offset "${VV}". Must be one of: ${IV.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+               if (!Ii.includes(ui)) throw new Error(`Invalid port offset "${ii}". Must be one of: ${Ii.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```

#### 434. `bundles/bloxd.io/main.js` (Changed code · before: `L11720` → after: `L11714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11714) · [Before (L11720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11720)

```diff
-             const GV = fV() ? LV : jV;
+             const ui = mi() ? Di : Zi;
```

#### 435. `bundles/bloxd.io/main.js` (Changed code · before: `L11732` → after: `L11726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11726) · [Before (L11732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11732)

```diff
-         }, , , , , , , (VV, GV, FV) => {
+         }, , , , , , , , , (ii, ui, Ui) => {
```

#### 436. `bundles/bloxd.io/main.js` (Changed code · before: `L11734-L11736` → after: `L11728-L11730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11728-L11730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11728-L11730) · [Before (L11734-L11736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11734-L11736)

```diff
-             d: () => lV,
-             e: () => iV,
-             g: () => kV
+             b: () => Wi,
+             c: () => Ri,
+             f: () => ei
```

#### 437. `bundles/bloxd.io/main.js` (Changed code · before: `L11744` → after: `L11738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11738) · [Before (L11744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11744)

```diff
-         }, , (VV, GV, FV) => {
+         }, , , (ii, ui, Ui) => {
```

#### 438. `bundles/bloxd.io/main.js` (Changed code · before: `L11763-L11766` → after: `L11757-L11760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11757-L11760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11757-L11760) · [Before (L11763-L11766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11763-L11766)

```diff
-             d: () => iV,
-             g: () => kV,
-             h: () => lV,
-             i: () => fV
+             e: () => Ri,
+             i: () => ei,
+             j: () => Wi,
+             n: () => mi
```

#### 439. `bundles/bloxd.io/main.js` (Changed code · before: `L11768` → after: `L11762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11762) · [Before (L11768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11768)

```diff
-         }, , , , , (VV, GV, FV) => {
+         }, , , (ii, ui, Ui) => {
```

#### 440. `bundles/bloxd.io/main.js` (Changed code · before: `L11770-L11773` → after: `L11764-L11767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11764-L11767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11764-L11767) · [Before (L11770-L11773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11770-L11773)

```diff
-             C: () => RV,
-             b: () => jV,
-             d: () => lV,
-             g: () => YV,
+             A: () => Xi,
+             e: () => Zi,
+             h: () => Wi,
+             i: () => Yi,
```

#### 441. `bundles/bloxd.io/main.js` (Changed code · before: `L11775-L11776` → after: `L11769-L11770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11769-L11770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11769-L11770) · [Before (L11775-L11776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11775-L11776)

```diff
-             k: () => KV,
-             n: () => fV,
+             l: () => li,
+             p: () => mi,
```

#### 442. `bundles/bloxd.io/main.js` (Changed code · before: `L11778-L11779` → after: `L11772-L11773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11772-L11773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11772-L11773) · [Before (L11778-L11779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11778-L11779)

```diff
-             v: () => MV,
-             z: () => eV
+             t: () => Pi,
+             x: () => Qi
```

#### 443. `bundles/bloxd.io/main.js` (Changed code · before: `L11781-L11782` → after: `L11775-L11776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11775-L11776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11775-L11776) · [Before (L11781-L11782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11781-L11782)

```diff
-           var kV = FV(491),
-             iV = FV(169);
+           var ei = Ui(489),
+             Ri = Ui(171);
```

#### 444. `bundles/bloxd.io/main.js` (Changed code · before: `L11789` → after: `L11783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11783) · [Before (L11789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11789)

```diff
-             return dV((0, iV.vb)(VV))
+             return vi((0, Ri.Fb)(ii))
```

#### 445. `bundles/bloxd.io/main.js` (Changed code · before: `L11794` → after: `L11788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11788) · [Before (L11794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11794)

```diff
-             return null !== (GV = null === VV || void 0 === VV ? void 0 : VV.startsWith(kV.f)) && void 0 !== GV && GV
+             return null !== (ui = null === ii || void 0 === ii ? void 0 : ii.startsWith(ei.g)) && void 0 !== ui && ui
```

#### 446. `bundles/bloxd.io/main.js` (Changed code · before: `L11802` → after: `L11796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11796) · [Before (L11802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11802)

```diff
-             return XV((0, iV.vb)(VV))
+             return Si((0, Ri.Fb)(ii))
```

#### 447. `bundles/bloxd.io/main.js` (Changed code · before: `L11806` → after: `L11800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11800) · [Before (L11806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11806)

```diff
-             return GV && GV !== lV ? `${kV.f}|${VV}|${GV}` : `${kV.f}|${VV}`
+             return ui && ui !== Wi ? `${ei.g}|${ii}|${ui}` : `${ei.g}|${ii}`
```

#### 448. `bundles/bloxd.io/main.js` (Changed code · before: `L11810` → after: `L11804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11804) · [Before (L11810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11810)

```diff
-             return `classic_${LV(VV,GV)}`
+             return `classic_${Di(ii,ui)}`
```

#### 449. `bundles/bloxd.io/main.js` (Changed code · before: `L11824` → after: `L11818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11818) · [Before (L11824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11824)

```diff
-               const FV = (0, iV.vb)(VV);
+               const Ui = (0, Ri.Fb)(ii);
```

#### 450. `bundles/bloxd.io/main.js` (Changed code · before: `L11832` → after: `L11826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11826) · [Before (L11832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11832)

```diff
-             return kV && kV !== lV ? kV : null
+             return ei && ei !== Wi ? ei : null
```

#### 451. `bundles/bloxd.io/main.js` (Changed code · before: `L11836` → after: `L11830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11830) · [Before (L11836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11836)

```diff
-             return `${VV}|${GV&&GV!==lV?GV:lV}|${FV}`
+             return `${ii}|${ui&&ui!==Wi?ui:Wi}|${Ui}`
```

#### 452. `bundles/bloxd.io/main.js` (Changed code · before: `L11838` → after: `L11832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11832) · [Before (L11838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11838)

```diff
-         }, , (VV, GV, FV) => {
+         }, , , , , , , , , (ii, ui, Ui) => {
```

#### 453. `bundles/bloxd.io/main.js` (Changed code · before: `L11845` → after: `L11836-L11839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11836-L11839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11836-L11839) · [Before (L11845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11845)

```diff
-             Db: () => OV,
+             Bb: () => lu,
+             Bd: () => di,
+             Cc: () => ki,
+             Cd: () => Ti,
```

#### 454. `bundles/bloxd.io/main.js` (Changed code · before: `L11847-L11849` → after: `L11841-L11844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11841-L11844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11841-L11844) · [Before (L11847-L11849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11847-L11849)

```diff
-             E: () => BG,
-             Gb: () => yG,
-             Gc: () => RV,
+             Ed: () => si,
+             F: () => Zi,
+             Fb: () => xu,
+             Hb: () => ou,
```

#### 455. `bundles/bloxd.io/main.js` (Changed code · before: `L11851-L11853` → after: `L11846-L11848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11846-L11848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11846-L11848) · [Before (L11851-L11853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11851-L11853)

```diff
-             I: () => cG,
-             Kb: () => KG,
-             Kc: () => mV,
+             J: () => gu,
+             K: () => Vu,
+             Lb: () => Fu,
```

#### 456. `bundles/bloxd.io/main.js` (Changed code · before: `L11856-L11859` → after: `L11851-L11853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11851-L11853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11851-L11853) · [Before (L11856-L11859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11856-L11859)

```diff
-             Nb: () => kG,
-             Ob: () => iG,
-             Oc: () => WV,
-             P: () => NG,
+             Mb: () => Oi,
+             N: () => ju,
+             Pb: () => vu,
```

#### 457. `bundles/bloxd.io/main.js` (Changed code · before: `L11862-L11869` → after: `L11856-L11859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11856-L11859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11856-L11859) · [Before (L11862-L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11862-L11869)

```diff
-             Qc: () => TV,
-             R: () => XG,
-             Rb: () => GG,
-             Rc: () => PV,
-             U: () => LV,
-             Uc: () => eV,
-             V: () => AV,
-             Vb: () => cV,
+             Sb: () => Iu,
+             Sc: () => Su,
+             T: () => qu,
+             Tb: () => Wu,
```

#### 458. `bundles/bloxd.io/main.js` (Changed code · before: `L11871-L11873` → after: `L11861-L11865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11861-L11865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11861-L11865) · [Before (L11871-L11873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11871-L11873)

```diff
-             Xb: () => YG,
-             Yc: () => xV,
-             Z: () => MG,
+             W: () => Du,
+             Wb: () => mu,
+             Wc: () => Xi,
+             X: () => Di,
+             Yb: () => eu,
```

#### 459. `bundles/bloxd.io/main.js` (Changed code · before: `L11875-L11882` → after: `L11867-L11872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11867-L11872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11867-L11872) · [Before (L11875-L11882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11875-L11882)

```diff
-             _b: () => jG,
-             ab: () => UG,
-             ac: () => rV,
-             b: () => dG,
-             bc: () => VG,
-             cd: () => wV,
-             db: () => DG,
-             ec: () => HV,
+             Zc: () => fi,
+             _: () => qi,
+             bb: () => Zu,
+             bd: () => Vi,
+             c: () => Pu,
+             dc: () => zu,
```

#### 460. `bundles/bloxd.io/main.js` (Changed code · before: `L11894-L11897` → after: `L11887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11887) · [Before (L11894-L11897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11894-L11897)

```diff
-             mc: () => zV,
-             nb: () => HG,
-             o: () => YV,
-             ob: () => PG,
+             nd: () => Ai,
```

#### 461. `bundles/bloxd.io/main.js` (Changed code · before: `L11899-L11900` → after: `L11889-L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11889-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11889-L11892) · [Before (L11899-L11900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11899-L11900)

```diff
-             r: () => EV,
-             rc: () => bV,
+             p: () => Yi,
+             pb: () => Ei,
+             qc: () => Mi,
+             qd: () => Qi,
```

#### 462. `bundles/bloxd.io/main.js` (Changed code · before: `L11904-L11905` → after: `L11895-L11897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11895-L11897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11895-L11897) · [Before (L11904-L11905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11904-L11905)

```diff
-             t: () => oG,
-             ub: () => lG,
+             tb: () => Ju,
+             td: () => ni,
+             v: () => Ou,
```

#### 463. `bundles/bloxd.io/main.js` (Changed code · before: `L11908-L11910` → after: `L11900-L11904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11900-L11904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11900-L11904) · [Before (L11908-L11910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11908-L11910)

```diff
-             w: () => mG,
-             yb: () => rG,
-             yc: () => nV,
+             vd: () => Ji,
+             xb: () => Mu,
+             xd: () => ti,
+             y: () => tu,
+             zb: () => Ru,
```

#### 464. `bundles/bloxd.io/main.js` (Changed code · before: `L11913-L11914` → after: `L11907-L11908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11907-L11908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11907-L11908) · [Before (L11913-L11914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11913-L11914)

```diff
-           var kV = FV(176),
-             iV = FV(184),
+           var ei = Ui(179),
+             Ri = Ui(181),
```

#### 465. `bundles/bloxd.io/main.js` (Changed code · before: `L11916-L11922` → after: `L11910-L11916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11910-L11916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11910-L11916) · [Before (L11916-L11922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11916-L11922)

```diff
-             fV = FV(430),
-             KV = FV(439),
-             yV = FV(472),
-             IV = FV(448),
-             dV = FV(453),
-             XV = FV(460),
-             MV = FV(481);
+             mi = Ui(413),
+             li = Ui(420),
+             Gi = Ui(458),
+             Ii = Ui(424),
+             vi = Ui(433),
+             Si = Ui(442),
+             Pi = Ui(476);
```

#### 466. `bundles/bloxd.io/main.js` (Changed code · before: `L11929` → after: `L11923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11923) · [Before (L11929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11929)

```diff
-             return FV > 0 ? `${FV}:${RV(kV)}:${RV(iV)}` : `${kV}:${RV(iV)}`
+             return Ui > 0 ? `${Ui}:${Xi(ei)}:${Xi(Ri)}` : `${ei}:${Xi(Ri)}`
```

#### 467. `bundles/bloxd.io/main.js` (Changed code · before: `L11974` → after: `L11968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11968) · [Before (L11974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11974)

```diff
-             return null !== (FV = oV(GV)) && void 0 !== FV ? FV : `item:${wV(VV)}`
+             return null !== (Ui = si(ui)) && void 0 !== Ui ? Ui : `item:${di(ii)}`
```

#### 468. `bundles/bloxd.io/main.js` (Changed code · before: `L11988` → after: `L11982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11982) · [Before (L11988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L11988)

```diff
-             return `$duration(${Math.round(VV)})`
+             return `$duration(${Math.round(ii)})`
```

#### 469. `bundles/bloxd.io/main.js` (Changed code · before: `L12005` → after: `L11999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L11999) · [Before (L12005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L12005)

```diff
-           pV.map((VV => `${VV} Torch`));
+           ki.map((ii => `${ii} Torch`));
```

#### 470. `bundles/bloxd.io/main.js` (Changed code · before: `L12009` → after: `L12003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L12003) · [Before (L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L12009)

```diff
-             return "rock" === VV.heldToolType ? VV.harvestLevel > (null !== (GV = VV.heldToolLevel) && void 0 !== GV ? GV : 0) : "rock" === VV.blockHarvestType && 0 !== VV.blockHarvestLevel
+             return "rock" === ii.heldToolType ? ii.harvestLevel > (null !== (ui = ii.heldToolLevel) && void 0 !== ui ? ui : 0) : "rock" === ii.blockHarvestType && 0 !== ii.blockHarvestLevel
```

#### 471. `bundles/bloxd.io/main.js` (Changed code · before: `L12011` → after: `L12005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L12005) · [Before (L12011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L12011)

```diff
-           const BV = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...kV.l.map((VV => `${VV} Spade`))],
+           const ni = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...ei.r.map((ii => `${ii} Spade`))],
```

#### 472. `bundles/bloxd.io/main.js` (Changed code · before: `L12021` → after: `L12015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L12015) · [Before (L12021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L12021)

```diff
-           uV.LOG, uV.PLANK, uV.LEAF, uV.STONE, uV.STEM_FRUIT, new KV.b({
+           Ki.LOG, Ki.PLANK, Ki.LEAF, Ki.STONE, Ki.STEM_FRUIT, new li.c({
```

#### 473. `bundles/bloxd.io/main.js` (Changed code · before: `L12033` → after: `L12027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L12027) · [Before (L12033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L12033)

```diff
-             return VV === GV ? 0 !== VV || 0 !== GV || 1 / VV === 1 / GV : VV !== VV && GV !== GV
+             return ii === ui ? 0 !== ii || 0 !== ui || 1 / ii === 1 / ui : ii !== ii && ui !== ui
```

#### 474. `bundles/bloxd.io/main.js` (Changed code · before: `L12060` → after: `L12054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L12054) · [Before (L12060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L12060)

```diff
-             return Number.isInteger(GV) && GV >= 0 && GV < 1e16 ? GV : null
+             return Number.isInteger(ui) && ui >= 0 && ui < 1e16 ? ui : null
```

#### 475. `bundles/bloxd.io/main.js` (Changed code · before: `L12084` → after: `L12078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L12078) · [Before (L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L12084)

```diff
-               content: null !== VV && void 0 !== VV ? VV : "",
+               content: null !== ii && void 0 !== ii ? ii : "",
```

#### 476. `bundles/bloxd.io/main.js` (Changed code · before: `L12103` → after: `L12097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L12097) · [Before (L12103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L12103)

```diff
-             return `${VV} Spawn Orb`
+             return `${ii} Spawn Orb`
```

#### 477. `bundles/bloxd.io/main.js` (Changed code · before: `L12107` → after: `L12101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L12101) · [Before (L12107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L12107)

```diff
-             return `${VV} Spawner Block`
+             return `${ii} Spawner Block`
```

#### 478. `bundles/bloxd.io/main.js` (Changed code · before: `L12111` → after: `L12105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L12105) · [Before (L12111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L12111)

```diff
-             return `Caught Mob ${VV.replaceAll(" ","_")} ${gV(GV)}`
+             return `Caught Mob ${ii.replaceAll(" ","_")} ${zi(ui)}`
```

#### 479. `bundles/bloxd.io/main.js` (Changed code · before: `L12125` → after: `L12119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L12119) · [Before (L12125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L12125)

```diff
-             return fG[VV] ? fG[VV] : `${VV} Painting`
+             return Gu[ii] ? Gu[ii] : `${ii} Painting`
```

#### 480. `bundles/bloxd.io/main.js` (Changed code · before: `L12158` → after: `L12152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L12152) · [Before (L12158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L12158)

```diff
-             return FV % 24 === 0 ? kV : new Intl.ListFormat(VV).format([kV, LG(VV, "hour", FV % 24)])
+             return Ui % 24 === 0 ? ei : new Intl.ListFormat(ii).format([ei, Xu(ii, "hour", Ui % 24)])
```

#### 481. `bundles/bloxd.io/main.js` (Changed code · before: `L12185` → after: `L12179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/main.js#L12179) · [Before (L12185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/main.js#L12185)

```diff
-             return GV in IV.B && (GV === IV.e || (0, fV.d)(VV))
+             return ui in Ii.t && (ui === Ii.d || (0, mi.d)(ii))
```
