# Changed — Bundle Modifications Report (Part 041 / 106)

- **Updated at**: `2026-12-15T01:35 JST`
- **Part**: `41 / 106` (**257** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 040](part-040.md) · [Part 042 →](part-042.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/332.js` (li2brt.08939313 → wzxp2c.0107583b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/332.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782)

#### 7. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L583-L717` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/332.js#L274) · [Before (L583-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/332.js#L583-L717)

```diff
-       }));
- 
-     function AT(TT) {
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
-       const NT = dT.i[TT],
-         yT = null === NT || void 0 === NT ? void 0 : NT.meta.rootName,
-         mT = WT[wT];
-       if (!yT || !mT.roots.has(yT)) return null;
-       if ((0, rT.n)(yT)) return (0, xT.K)(NT.name) === wT ? GT : null;
-       if (yT === xT.l) return oT;
-       if (yT === hT) return NT.name.endsWith("|Water") ? VT : null;
-       const [BT, FT] = YT.e[(NT.meta.rot || 1) - 1];
-       return (0, xT.O)(mT.makers.has(yT) ? "maker" : "user", [-BT, 0, -FT])
-     }
- 
-     function DT(TT, wT, NT, yT) {
- ... (119 more removed lines; see GitHub link above)
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L4` → after: `L4-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L177) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/333.js#L4)

```diff
-   43285: (TT, wT, NT) => {
+   43281: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       AchievementsMenuBody: () => yp,
+       AchievementsTabLabel: () => Vp,
+       AchievementsTabShown: () => Fp,
+       default: () => Sp
+     });
+     gp(41039);
+     var Zp = gp(64),
+       Tp = gp(432),
+       zp = gp(1401),
+       Op = gp(1521),
+       Dp = gp(1981),
+       ap = gp(43290),
+       Bp = gp(43322),
+       Ip = gp(43326),
+ ... (158 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L6-L7` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/333.js#L179-L181) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/333.js#L6-L7)

```diff
-       e: () => uT,
-       f: () => DT
+       c: () => Dp,
+       g: () => Op,
+       h: () => zp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L9-L32` → after: `L183-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/333.js#L183-L189) · [Before (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/333.js#L9-L32)

```diff
-     var dT = NT(41319),
-       yT = NT(41323),
-       rT = NT(41143),
-       xT = NT(41278),
-       YT = NT(41316),
-       GT = NT(41311),
-       oT = NT(41188),
-       VT = NT(41197),
-       hT = NT(41422),
-       mT = NT(41523),
-       WT = NT(41369);
- 
-     function BT(TT, wT) {
-       let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const dT = wT.width,
-         yT = wT.height;
- ... (8 more removed lines; see GitHub link above)
+     const Zp = 5e3;
+     let Tp = null;
+ 
+     function zp(pp) {
+       Tp = {
+         key: pp,
+         atMs: performance.now()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L34-L539` → after: `L191-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L191-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/333.js#L191-L198) · [Before (L34-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/333.js#L34-L539)

```diff
-       const rT = document.createElement("canvas");
-       rT.width = dT, rT.height = yT;
-       const xT = rT.getContext("2d");
-       if (!xT) return null;
-       const YT = xT.createImageData(dT, yT);
-       if (YT.data.set(TT), xT.putImageData(YT, 0, 0), NT) {
-         const TT = document.createElement("canvas");
-         TT.width = dT, TT.height = yT;
-         const wT = TT.getContext("2d");
-         return wT ? (wT.translate(0, yT), wT.scale(1, -1), wT.drawImage(rT, 0, 0), TT.toDataURL("image/png")) : null
-       }
-       return rT.toDataURL("image/png")
-     }
- 
-     function FT(TT) {
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
- ... (490 more removed lines; see GitHub link above)
+     }
+ 
+     function Op() {
+       return Tp && performance.now() - Tp.atMs < Zp ? Tp.key : null
+     }
+ 
+     function Dp() {
+       Tp = null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/334.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/334.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L4-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L4-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/334.js#L4-L312) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/334.js#L4)

```diff
-   53022: (TT, wT, NT) => {
+   43295: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => zp,
+       e: () => Op,
+       f: () => Tp
+     });
+     var Zp = gp(41099);
+ 
+     function Tp(pp) {
+       const op = new Map;
+       for (const Zp of pp) {
+         var gp;
+         if (Zp) op.set(Zp.currency, (null !== (gp = op.get(Zp.currency)) && void 0 !== gp ? gp : 0) + Zp.amount)
+       }
+       return [...op].map((pp => {
+         let [op, gp] = pp;
+ ... (293 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L6` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/334.js#L314-L315) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/334.js#L6)

```diff
-       default: () => dT
+       AchievementClientState: () => Up,
+       achievementClientState: () => Vp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L9-L63` → after: `L662-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L662-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/334.js#L662-L789) · [Before (L9-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/334.js#L9-L63)

```diff
-       welcome: NT.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: NT.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: NT.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: NT.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: NT.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: NT.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: NT.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: NT.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: NT.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: NT.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: NT.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: NT.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: NT.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: NT.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: NT.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
-       blocks_placed_10000: NT.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
- ... (39 more removed lines; see GitHub link above)
+       writes: !0,
+       ui: !0,
+       disabledScopes: [],
+       releasedSets: (0, Tp.f)() ? "all" : [],
+       reason: "",
+       by: "",
+       changedAtMs: 0
+     };
+     new Set(Object.keys(Ip)), new Set(["rewards", "unreleasedSets", "playXpRates"])
+   },
+   43309: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Cp
+     });
+     var Zp = gp(133),
+       Tp = gp(43315),
+ ... (112 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/335.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/335.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L4-L6)

```diff
-   53356: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       default: () => Iw
+   43326: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Np
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8-L19` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L8-L10) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L8-L19)

```diff
-     var dT = NT(53364),
-       yT = NT(53405),
-       rT = NT(53411),
-       xT = NT(78),
-       YT = NT(93),
-       GT = NT(53427),
-       oT = NT(53431),
-       VT = NT(7214),
-       hT = NT(53436),
-       mT = NT(2445),
-       WT = NT(53440),
-       BT = NT(53460),
+     var Zp = gp(64),
+       Tp = gp(79),
+       zp = gp(1396),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L21-L71` → after: `L12-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L12-L32) · [Before (L21-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L21-L71)

```diff
-       RT = NT(53415),
-       ST = NT(53423),
-       AT = NT(1842),
-       DT = NT(40629),
-       MT = NT(757),
-       uT = NT(4075),
-       fT = NT(39686),
-       kT = NT(1826),
-       XT = NT(727),
-       UT = NT(1466),
-       lT = NT(53510),
-       bT = NT(53370),
-       gT = NT(53377),
-       eT = NT(2496),
-       LT = NT(3301),
-       ET = NT(32),
- ... (35 more removed lines; see GitHub link above)
+       Dp = gp(4406),
+       ap = gp(41080),
+       Bp = gp(1521),
+       Ip = gp(37855),
+       lp = gp(6706),
+       bp = gp(43332),
+       jp = gp(43339),
+       qp = gp(1954),
+       Cp = gp(1847),
+       ip = gp(1875),
+       Up = gp(43348),
+       rp = gp(43356),
+       dp = gp(43363),
+       Vp = gp(41056),
+       vp = gp(43374),
+       Sp = gp(43381),
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L73-L93` → after: `L34-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L34-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L34-L143) · [Before (L73-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L73-L93)

```diff
-     function JT(TT, wT) {
-       const NT = [],
-         dT = [];
-       for (const [, xT] of TT) {
-         const TT = wT - xT.lastMoved < sT;
-         if (NT.push({
-             pos: xT.head,
-             decoration: gT.c.widget({
-               widget: new vT(xT.colour, xT.playerName, TT),
-               side: 1
-             })
-           }), xT.anchor !== xT.head) {
-           const TT = Math.min(xT.anchor, xT.head),
-             wT = Math.max(xT.anchor, xT.head);
-           dT.push({
-             from: TT,
- ... (5 more removed lines; see GitHub link above)
+     function Jp(pp) {
+       let {
+         badge: op,
+         snapshot: gp,
+         context: Tp,
+         shownKey: zp,
+         onShowTier: Dp,
+         onClose: ap,
+         nowMs: Ip
+       } = pp;
+       const {
+         t: bp,
+         selectedLanguage: Cp
+       } = (0, Bp.D)(), Sp = (0, jp.w)(op, zp), Rp = (0, jp.r)(op, Sp), Jp = null === Sp.unlockedAt, Xp = (0, Ap.l)(bp, Sp), mp = Jp ? Sp : op.next, Wp = null === mp || null === mp.countsIn || mp.hidden ? null : (0, Ap.j)(bp, mp.countsIn, mp.scope, mp.countsInMaxPerMinute), cp = T … [truncated]
+         after: Yp
+       } = (0, lp.e)(Pp, "y", Sp.key), xp = (0, Zp.useRef)(!0);
+ ... (94 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L96-L115` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L146-L148) · [Before (L96-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L96-L115)

```diff
-           })
-         }
-       }
-       const yT = new bT.u,
-         rT = [];
-       for (const xT of NT) rT.push({
-         bias: 1,
-         deco: xT.decoration,
-         from: xT.pos,
-         to: xT.pos
-       });
-       for (const xT of dT) rT.push({
-         bias: 0,
-         deco: xT.decoration,
-         from: xT.from,
-         to: xT.to
- ... (4 more removed lines; see GitHub link above)
+           }, pp.key)))
+         })]
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L175` → after: `L152-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L152-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L152-L170) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L175)

```diff
-       return TT.field(tT)
+       let {
+         view: op
+       } = pp;
+       const {
+         t: gp,
+         selectedLanguage: Zp
+       } = (0, Bp.D)();
+       return null !== op.unlockedAt ? (0, sp.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: op.undated ? gp("achievements:earned") : gp("achievements:unlockedOn", {
+           date: (0, Ap.d)(Zp.code, op.unlockedAt)
+         })
+       }) : op.hidden ? (0, sp.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+         children: gp("achievements:secretProgress")
+       }) : op.progress && (0, sp.jsx)(Rp.c, {
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L179-L209` → after: `L173-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L173-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L173-L242) · [Before (L179-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L179-L209)

```diff
-     function ww(TT, wT) {
-       const NT = (0, xT.useRef)(null);
-       (0, xT.useEffect)((() => {
-         var TT;
-         (null === (TT = NT.current) || void 0 === TT ? void 0 : TT.path) !== wT && (NT.current = null)
-       }), [wT]);
-       const dT = TT => {
-         var dT;
-         const yT = NT.current;
-         if (null === TT || void 0 === TT || !TT.dom.isConnected || !yT || yT.path !== wT) return;
-         NT.current = null;
-         const {
-           gh: xT
-         } = yT;
-         if (xT && null !== xT.text && performance.now() - xT.at < Tw) {
-           const wT = function(TT, wT) {
- ... (15 more removed lines; see GitHub link above)
+     function kp(pp) {
+       let {
+         view: op,
+         next: gp,
+         onPick: Zp
+       } = pp;
+       const {
+         t: Tp,
+         selectedLanguage: zp
+       } = (0, Bp.D)(), Dp = null === op.unlockedAt, ap = Dp ? (0, Ap.L)(Tp, zp.code, op.xp) : op.undated ? Tp("achievements:earned") : (0, Ap.d)(zp.code, op.unlockedAt);
+       return (0, sp.jsxs)("button", {
+         type: "button",
+         className: Op()("AchievementCabinetTier", (0, rp.h)(op.difficulty), {
+           Locked: Dp,
+           Next: gp
+         }),
+ ... (54 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L211-L251` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L244-L245) · [Before (L211-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L211-L251)

```diff
-         }
-         const {
-           doc: YT
-         } = TT.state, GT = YT.line(Math.min(Math.max(yT.line, 1), YT.lines)), oT = GT.from + Math.min(null !== (dT = yT.column) && void 0 !== dT ? dT : 0, GT.length);
-         TT.dispatch({
-           selection: {
-             anchor: oT
-           },
-           effects: rT.e.scrollIntoView(oT, {
-             y: "center"
-           }),
-           userEvent: null !== xT && void 0 !== xT && xT.placed ? "select" : void 0
-         }), !1 !== (null === xT || void 0 === xT ? void 0 : xT.focused) && TT.focus()
-       };
-       return (0, kT.i)("CodeEditorGoToLine", (wT => {
-         NT.current = wT, dT(TT.current)
- ... (25 more removed lines; see GitHub link above)
+         })
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L256` → after: `L248-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L248-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L248-L253) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L256)

```diff
-     function yw(TT, wT) {
+     function np(pp) {
+       let {
+         badge: op,
+         snapshot: gp,
+         save: Tp
+       } = pp;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L259-L306` → after: `L256-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L256-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L256-L275) · [Before (L259-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L259-L306)

```diff
-       } = (0, dw.G)();
-       (0, kT.i)("CodeEditorInsertText", (dT => {
-         let {
-           text: yT,
-           focus: rT
-         } = dT;
-         const xT = TT.current,
-           YT = null !== xT && void 0 !== xT && xT.dom.isConnected ? function(TT, wT) {
-             if (!HT(TT)) return null;
-             const {
-               from: NT,
-               to: dT
-             } = TT.selection.main, yT = NT + wT.length;
-             return {
-               changes: {
-                 from: NT,
- ... (32 more removed lines; see GitHub link above)
+       } = (0, Bp.D)(), [Op, Dp] = (0, Zp.useState)(!1), Ip = (0, Sp.f)(), [lp, bp] = (0, Zp.useState)(null), Up = pp => (0, jp.b)(op, pp), rp = gp.showcase.some(Up), dp = !rp && gp.showcase.length >= ap.h;
+       return (0, sp.jsxs)(sp.Fragment, {
+         children: [(0, sp.jsx)(Cp.d, {
+           tooltipInner: zp("achievements:showcaseFull"),
+           hideTooltip: !dp,
+           children: (0, sp.jsxs)(qp.Y, {
+             className: "AchievementCabinetDetailAction",
+             active: rp,
+             disabled: dp || Op || Ip,
+             onClick: () => {
+               const pp = op.face.key;
+               Dp(!0), bp(null), Tp(rp ? gp.showcase.filter((pp => !Up(pp))) : [...gp.showcase, pp]).catch((op => {
+                 console.warn("Couldn't save the achievement showcase", op), bp(pp)
+               })).finally((() => {
+                 Dp(!1)
+               }))
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L308-L309` → after: `L277-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L277-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L277-L281) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L308-L309)

```diff
-         }))
-       }))
+         }), lp === op.face.key && (0, sp.jsx)("span", {
+           className: "AchievementCabinetDetailActionFailed",
+           children: zp("achievements:showcaseFailed")
+         })]
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L311-L383` → after: `L283-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L283-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L283-L310) · [Before (L311-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L311-L383)

```diff
-     var rw = NT(53396);
-     const xw = "#e45649",
-       Yw = "#383a42",
-       Gw = "#696c77",
-       ow = "#986801",
-       Vw = "#e5e5e6",
-       hw = "#fafafa",
-       mw = "#eaeaeb",
-       Ww = "#526fff",
-       Bw = gT.i.theme({
-         "&": {
-           color: Yw,
-           backgroundColor: hw
-         },
-         ".cm-content": {
-           caretColor: Ww
- ... (57 more removed lines; see GitHub link above)
+     var Xp = gp(441);
+     const mp = (0, Zp.memo)((function(pp) {
+       let {
+         badge: op,
+         rarities: gp,
+         picked: Zp,
+         onPick: Tp,
+         dragProps: zp,
+         endsIn: Dp = null,
+         caption: ap = null
+       } = pp;
+       const {
+         t: Ip,
+         selectedLanguage: lp
+       } = (0, Bp.D)(), {
+         face: bp
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L385-L473` → after: `L312-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L312-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L312-L322) · [Before (L385-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L385-L473)

```diff
-         ".cm-tooltip-autocomplete": {
-           "& > ul > li[aria-selected]": {
-             backgroundColor: Vw,
-             color: Yw
-           }
-         }
-       }, {
-         dark: !1
-       }),
-       Fw = PT.e.define([{
-         tag: rw.k.keyword,
-         color: "#a626a4"
-       }, {
-         tag: [rw.k.name, rw.k.deleted, rw.k.character, rw.k.propertyName, rw.k.macroName],
-         color: xw
-       }, {
- ... (73 more removed lines; see GitHub link above)
+         children: [(0, sp.jsxs)("span", {
+           className: "AchievementCabinetBadgeTile",
+           children: [(0, sp.jsx)(Vp.b, {
+             scope: bp.scope,
+             id: bp.id,
+             locked: null === bp.unlockedAt,
+             hidden: bp.hidden,
+             lockBadge: !1
+           }), ip && (0, sp.jsx)("span", {
+             className: Op()("AchievementCabinetBadgeClaim", {
+               Here: ip.here
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L475-L524` → after: `L324-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L324-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L324-L341) · [Before (L475-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L475-L524)

```diff
-           }, this.onUp = () => {
-             this.view.state.field(Mw) && this.view.dispatch({
-               effects: Dw.of(!1)
-             })
-           }, TT.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
-         }
-         destroy() {
-           this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
-         }
-       }), rT.A.compute(["selection", Mw], (NT => function(TT, wT, NT) {
-         const dT = TT.selection.main;
-         return dT.empty || TT.field(Mw) || TT.sliceDoc(dT.from, dT.to).trim().length < 2 ? null : {
-           pos: dT.from,
-           above: !0,
-           create: TT => {
-             const dT = document.createElement("div");
- ... (34 more removed lines; see GitHub link above)
+           }), Dp && (0, sp.jsx)("span", {
+             className: "AchievementCabinetBadgeEndsIn",
+             children: (0, Ap.A)(Ip, lp.code, Dp)
+           }), qp && (0, sp.jsx)("span", {
+             className: "AchievementCabinetBadgeTiers",
+             children: op.tiers.map((pp => (0, sp.jsx)("span", {
+               className: Op()("AchievementCabinetBadgeTier", {
+                 Earned: null !== pp.unlockedAt,
+                 ToClaim: pp.toClaim
+               })
+             }, pp.key)))
+           })]
+         }), null !== ap && (0, sp.jsx)("span", {
+           className: "AchievementCabinetBadgeCaption",
+           children: ap
+         })]
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L526-L529` → after: `L343-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L343-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L343-L351) · [Before (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L526-L529)

```diff
-     function kw(TT, wT, NT) {
-       const dT = NT || "\n",
-         yT = TT.getSourceFile(wT);
-       (null === yT || void 0 === yT ? void 0 : yT.text) !== dT && (yT && TT.deleteFile(wT), TT.createFile(wT, dT))
+     function Wp(pp, op) {
+       let {
+         endsIn: gp = null,
+         ...Zp
+       } = pp, {
+         endsIn: Tp = null,
+         ...zp
+       } = op;
+       return (0, Xp.wd)(Zp, zp) && (0, Xp.wd)(gp, Tp)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L531` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L353) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L531)

```diff
-     const Xw = new WeakMap;
+     var cp = gp(43343);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L533-L586` → after: `L355-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L355-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L355-L419) · [Before (L533-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L533-L586)

```diff
-     function Uw(TT, wT) {
-       let NT;
-       const dT = new Map;
-       return yT => {
-         var rT, xT, YT;
-         null === (rT = NT) || void 0 === rT || rT.disconnect(), NT = new bw;
-         const GT = NT.whenVisible,
-           oT = TT.languageService.getCompletionsAtPosition(wT, yT.pos, {}),
-           VT = TT.getSourceFile(wT);
-         if (!oT) return {
-           from: yT.pos,
-           options: []
-         };
-         let hT = null !== (xT = null === (YT = oT.optionalReplacementSpan) || void 0 === YT ? void 0 : YT.start) && void 0 !== xT ? xT : yT.pos;
-         if (!oT.optionalReplacementSpan) {
-           const TT = yT.state.doc.sliceString(0, yT.pos);
- ... (38 more removed lines; see GitHub link above)
+     function Gp(pp) {
+       let {
+         snapshot: op,
+         set: gp,
+         badges: Zp,
+         summary: Tp,
+         retiresAtMs: zp,
+         nowMs: Dp,
+         rarities: ap,
+         picked: Ip,
+         onPick: lp,
+         dragProps: bp,
+         sectionRef: jp
+       } = pp;
+       const {
+         t: qp,
+ ... (49 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L588-L620` → after: `L421-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L421-L422) · [Before (L588-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L588-L620)

```diff
-         }
-       }
-     }
-     const lw = {
-       position: 80,
-       render(TT) {
-         const wT = Xw.get(TT);
-         if (!wT) return null;
-         const NT = document.createElement("span");
-         return NT.className = "cm-completionDetail", NT.textContent = wT.knownType.get(wT.typeKey) || "\xa0", wT.whenVisible(NT, (() => {
-           const TT = wT.details();
-           if (TT) {
-             const dT = FT().displayPartsToString(TT.displayParts);
-             wT.knownType.set(wT.typeKey, dT), NT.textContent = dT || "\xa0"
-           }
-         })), NT
- ... (17 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L634-L646` → after: `L426-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L426-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L426-L442) · [Before (L634-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L634-L646)

```diff
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
- 
-       function NT(TT, wT) {
-         let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const dT = [];
-         for (const yT of TT) {
-           let TT;
-           TT = "punctuation" === yT.kind ? Ew.text : "parameterName" === yT.kind ? Ew.parameterName : wT, dT.push({
-             str: yT.text,
-             style: {
-               color: TT,
-               opacity: NT ? .5 : void 0
-             }
+       let {
+         groups: op,
+         rarities: gp,
+         picked: Zp,
+         onPick: Tp,
+         dragProps: zp
+       } = pp;
+       const {
+         t: Op,
+         selectedLanguage: Dp
+       } = (0, Bp.D)();
+       return (0, sp.jsxs)("section", {
+         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
+         children: [(0, sp.jsx)("div", {
+           className: "AchievementCabinetShelfLabel",
+           children: (0, sp.jsx)("span", {
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L648-L659` → after: `L444-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L444-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L444-L473) · [Before (L648-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L648-L659)

```diff
-         }
-         return dT
-       }
-       const dT = [];
-       if (dT.push(...NT(TT.prefixDisplayParts, Ew.text)), TT.parameters.length > 0) {
-         dT.push("\n");
-         for (let yT = 0; yT < TT.parameters.length; yT++) {
-           const rT = TT.parameters[yT];
-           dT.push("\t"), dT.push(...NT(rT.displayParts, Ew.parameter, null !== wT && yT !== wT)), dT.push("\n")
-         }
-       }
-       return dT.push(...NT(TT.suffixDisplayParts, Ew.suffix)), TT.documentation && (dT.push("\n\n"), dT.push(...NT(TT.documentation, Ew.docs))), dT
+         }), op.map((pp => {
+           var op;
+           let {
+             set: ap,
+             badges: Bp
+           } = pp;
+           return (0, sp.jsxs)("div", {
+             className: "AchievementCabinetLimitedTimeGroup",
+             children: [ap && (0, sp.jsx)("span", {
+               className: "AchievementCabinetLimitedTimeGame",
+               children: (0, Ap.v)(Op, ap.scope)
+             }), (0, sp.jsx)(yp.b, {
+               level: 3,
+               surface: "panel",
+               className: "AchievementCabinetShelfItems",
+               children: Bp.map((pp => {
+ ... (14 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L661-L667` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L475-L476) · [Before (L661-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L661-L667)

```diff
-     var Kw = function(TT) {
-       return TT[TT.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", TT[TT.DuplicateIdentifier = 2300] = "DuplicateIdentifier", TT
-     }(Kw || {});
-     const jw = new Set([Kw.DuplicateIdentifier]),
-       Pw = new Set([Kw.VariableDefinedElsewhere]),
-       qw = new Set([]),
-       zw = "/index.js";
+     var Pp = gp(43401),
+       Hp = gp(37864);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L670` → after: `L479-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L479-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L479-L527) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L670)

```diff
-       return "/" + TT
+       let {
+         tabs: op,
+         onPick: gp
+       } = pp;
+       const Tp = (0, Zp.useRef)(null),
+         zp = op.map((pp => pp.value)).join(),
+         {
+           before: Dp,
+           after: ap
+         } = (0, lp.e)(Tp, "x", zp),
+         Bp = (pp, op) => {
+           const gp = Tp.current,
+             Zp = pp * gp.clientWidth * .75,
+             zp = (0, lp.c)(gp, "x", gp.scrollLeft + Zp),
+             Op = pp < 0 ? gp.firstElementChild : gp.lastElementChild;
+           (pp < 0 ? !zp.before : !zp.after) && Op instanceof HTMLElement && document.activeElement === op && op.matches(":focus-visible") && Op.focus({
+ ... (33 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L674` → after: `L531-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L531-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L531-L549) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L674)

```diff
-       return !!TT && ((0, uT.q)(TT) || (0, uT.m)(TT))
+       let {
+         direction: op,
+         onClick: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, Bp.D)();
+       return (0, sp.jsx)("button", {
+         type: "button",
+         className: Op()("AchievementSetPickerArrow", op < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
+         "aria-label": Zp(op < 0 ? "achievements:setsBack" : "achievements:setsMore"),
+         "data-pad-ignore": !0,
+         onClick: pp => {
+           gp(op, pp.currentTarget)
+         },
+         children: (0, sp.jsx)(ip.e, {
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L677-L686` → after: `L558-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L558-L559) · [Before (L677-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L677-L686)

```diff
-     function pw(TT, wT, NT) {
-       return () => {
-         let dT = [...wT.languageService.getSemanticDiagnostics(NT), ...wT.languageService.getSyntacticDiagnostics(NT)];
-         return dT = dT.filter((TT => !(0, XT.s)(TT.start) && !(0, XT.s)(TT.length) && !jw.has(TT.code))), TT || (dT = dT.filter((TT => !Pw.has(TT.code)))), dT.map((TT => ({
-           from: TT.start,
-           to: TT.start + TT.length,
-           message: "string" === typeof TT.messageText ? TT.messageText : TT.messageText.messageText,
-           severity: qw.has(TT.code) ? "warning" : "error"
-         })))
-       }
+     function Kp(pp, op) {
+       return op.offsetHeight + (parseFloat(getComputedStyle(pp).rowGap) || 0)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L690-L703` → after: `L563-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L563-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L563-L590) · [Before (L690-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L690-L703)

```diff
-       return wT => {
-         const NT = document.createElement("div");
-         NT.className = "CodeEditorTooltip";
-         let dT = !1;
-         return queueMicrotask((() => {
-           dT || (YT.render((0, gw.jsx)(mT.d, {
-             text: TT
-           }), NT), wT.requestMeasure())
-         })), {
-           dom: NT,
-           destroy() {
-             dT = !0, queueMicrotask((() => {
-               YT.unmountComponentAtNode(NT)
-             }))
+       let {
+         snapshot: op,
+         context: gp,
+         openOnKey: zp = null,
+         tabsInMenuBar: qp
+       } = pp;
+       const {
+         t: Cp
+       } = (0, Bp.D)(), [ip, Up] = (0, Zp.useState)(null), rp = (0, Zp.useRef)(null), dp = (0, Zp.useRef)(null), Rp = (0, Zp.useRef)(null), Fp = (0, Zp.useRef)(null), yp = (0, Zp.useRef)(null), Lp = (0, Zp.useRef)(null), kp = (0, vp.n)(op.shown.sets), Mp = (0, Zp.useMemo)((() => ( … [truncated]
+         const [gp, Tp] = (0, Zp.useState)(null), zp = op && !1 !== gp, {
+           cabinet: Op,
+           column: Dp,
+           showcase: ap,
+           shelves: Bp
+         } = pp;
+         (0, Zp.useLayoutEffect)((() => {
+ ... (12 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L706-L770` → after: `L632-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L632-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L632-L649) · [Before (L706-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L706-L770)

```diff
-       }
-     }
- 
-     function vw(TT, wT, NT) {
-       return dT => {
-         var yT;
-         if (!wT) return [];
-         const rT = null === (yT = dT.selection.Am[0]) || void 0 === yT ? void 0 : yT.head;
-         if (void 0 === rT) return [];
-         const xT = TT.languageService.getSignatureHelpItems(NT, rT, {});
-         if (!xT || !xT.items.length) return [];
-         const YT = xT.applicableSpan.start - xT.items[0].prefixDisplayParts.map((TT => TT.text)).join("").length,
-           GT = xT.applicableSpan.start,
-           oT = dT.doc.lineAt(rT),
-           VT = oT.from,
-           hT = Math.min(oT.to, rT);
- ... (49 more removed lines; see GitHub link above)
+       })), [Oo, Do] = (0, Zp.useState)(null !== Zo), [ao, Bo] = (0, Zp.useState)((() => ({
+         withRecord: op.hasRecord,
+         key: null !== Zo && void 0 !== Zo ? Zo : (0, jp.o)(op, oo[0].badges)
+       })));
+       !ao.withRecord && op.hasRecord && Bo({
+         withRecord: !0,
+         key: null !== Zo && void 0 !== Zo ? Zo : (0, jp.o)(op, oo[0].badges)
+       }), (0, Zp.useEffect)((() => {
+         if (null === Zo) return;
+         const pp = requestAnimationFrame((() => {
+           var pp;
+           const op = null === (pp = rp.current) || void 0 === pp ? void 0 : pp.querySelector(".AchievementCabinetBadge.Picked");
+           null === op || void 0 === op || op.scrollIntoView({
+             block: window.matchMedia(hp).matches ? "start" : "nearest"
+           })
+         }));
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L772-L776` → after: `L651-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L651-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L651-L670) · [Before (L772-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L772-L776)

```diff
-         const GT = [];
-         for (const TT of rT.displayParts) GT.push({
-           str: TT.text,
-           style: {
-             color: Ew.text
+       }), []);
+       const Io = null !== ip && void 0 !== ip ? ip : ao.key,
+         bo = null === Io ? null : (0, jp.f)(go, Io),
+         jo = (0, Zp.useCallback)(((pp, op) => {
+           Up(pp), zo(null), Do(!0), null !== op && window.matchMedia(hp).matches && requestAnimationFrame((() => {
+             op.scrollIntoView({
+               block: "start",
+               behavior: "smooth"
+             })
+           }))
+         }), []),
+         qo = oo.map((pp => {
+           let {
+             set: op,
+             summary: gp
+           } = pp;
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L779-L794` → after: `L732-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L732-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L732-L815) · [Before (L779-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L779-L794)

```diff
-         if (rT.documentation) {
-           GT.push("\n\n");
-           for (const TT of rT.documentation) GT.push({
-             str: TT.text,
-             style: {
-               color: Ew.docs
-             }
-           })
-         }
-         return [{
-           pos: xT,
-           end: YT,
-           above: !0,
-           create: nw(GT)
-         }]
-       }
+       return (0, sp.jsxs)("div", {
+         ref: yp,
+         className: Op()("AchievementCabinetView", {
+           SheetOpen: Oo && null !== bo
+         }),
+         children: [!qp && (0, sp.jsx)(Yp, {
+           tabs: qo,
+           onPick: io
+         }), (0, sp.jsxs)("div", {
+           className: "AchievementCabinetPanes",
+           children: [(0, sp.jsxs)("div", {
+             ...po.off(),
+             ref: Rp,
+             className: "AchievementCabinetShelvesColumn",
+             children: [mp && Uo, (0, sp.jsx)("div", {
+               ...Co.scrollerProps,
+ ... (68 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L796-L821` → after: `L817-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L817-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L817-L822) · [Before (L796-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L796-L821)

```diff
-     const Ow = {
-       indentSize: 4,
-       tabSize: 4,
-       newLineCharacter: "\n",
-       convertTabsToSpaces: !0,
-       insertSpaceAfterCommaDelimiter: !0,
-       insertSpaceAfterSemicolonInForStatements: !0,
-       insertSpaceBeforeAndAfterBinaryOperators: !0,
-       insertSpaceAfterKeywordsInControlFlowStatements: !0,
-       insertSpaceAfterFunctionKeywordForAnonymousFunctions: !0,
-       insertSpaceBeforeFunctionParenthesis: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: !0,
-       insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: !1,
-       insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: !1,
- ... (10 more removed lines; see GitHub link above)
+   },
+   43332: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Tp
+     });
+     var Zp = gp(64);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L825-L842` → after: `L826-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L826-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L826-L832) · [Before (L825-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L825-L842)

```diff
-         isLobbyCode: wT,
-         code: NT,
-         onChange: YT,
-         canEditCode: mT,
-         setTemporaryMessage: BT,
-         onEscape: XT,
-         showTooltips: vT,
-         lightMode: JT,
-         collabState: CT,
-         onRemoteDocChange: ZT,
-         files: IT,
-         activePath: tT,
-         pluginName: HT,
-         pluginFile: Tw,
-         pluginSource: Nw,
-         setActiveDocReplacer: dw,
- ... (2 more removed lines; see GitHub link above)
+         pages: op,
+         bodyRef: gp,
+         innerRef: Tp,
+         tabsRef: zp,
+         mountedCount: Op,
+         lastMounted: Dp,
+         placeFocused: ap
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L844-L856` → after: `L834-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L834-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L834-L839) · [Before (L844-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L844-L856)

```diff
-       const [Yw, Gw] = (0, xT.useState)(null), ow = null === CT || void 0 === CT ? void 0 : CT.version, Vw = null === CT || void 0 === CT ? void 0 : CT.clientID, hw = (0, xT.useRef)({
-         isLobbyCode: wT,
-         files: IT,
-         code: NT,
-         activePath: tT
-       }), mw = (0, xT.useRef)(ZT);
-       mw.current = ZT;
-       const Ww = (0, xT.useRef)(null),
-         Bw = (0, xT.useRef)(CT);
-       Bw.current = CT;
-       const Fw = (0, xT.useRef)(null),
-         Aw = (0, xT.useRef)(null),
-         Dw = (0, xT.useRef)(null),
+       const Bp = (0, Zp.useRef)(new Map),
+         [Ip, lp] = (0, Zp.useState)(null),
+         bp = (0, Zp.useRef)(Ip),
+         jp = (0, Zp.useRef)(0),
+         [qp, Cp] = (0, Zp.useState)(op[0]),
+         ip = null !== Ip && void 0 !== Ip ? Ip : op.includes(qp) ? qp : op[0],
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L859-L1053` → after: `L842-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L842-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L842-L875) · [Before (L859-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L859-L1053)

```diff
-       const uw = (0, xT.useRef)(NT);
-       uw.current = NT;
-       const Xw = (0, xT.useRef)(Nw);
-       Xw.current = Nw;
-       const bw = function(TT, wT, NT, dT) {
-         return NT ? `/plugin-preview/${NT}/${null!==dT&&void 0!==dT?dT:"index.ts"}` : TT ? sw(null !== wT && void 0 !== wT ? wT : MT.f) : zw
-       }(wT, tT, HT, Tw);
-       (0, xT.useEffect)((() => {
-         !async function() {
-           const {
-             isLobbyCode: TT,
-             files: wT,
-             code: NT,
-             activePath: dT
-           } = hw.current, yT = {
-             allowJs: !0,
- ... (179 more removed lines; see GitHub link above)
+       const rp = pp => {
+           bp.current = pp, lp(pp)
+         },
+         dp = pp => {
+           var op;
+           const Zp = gp.current,
+             Tp = Bp.current.get(pp);
+           void 0 !== Tp && (!0 !== (null === (op = Up.current) || void 0 === op ? void 0 : op.call(Up, Tp)) && (null === Tp.previousElementSibling ? Zp.scrollTop = 0 : Tp.scrollIntoView({
+             block: "start"
+           })), jp.current = Zp.scrollTop)
+         },
+         Vp = () => {
+           null !== bp.current && dp(bp.current)
+         },
+         vp = () => {
+           const pp = gp.current,
+ ... (18 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1055-L1157` → after: `L877-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L877-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L877-L902) · [Before (L1055-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L1055-L1157)

```diff
-         if (GT && !HT) {
-           YT.push(... function(TT, wT, NT, dT, yT) {
-             let rT = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-             const xT = (0, uT.v)(NT),
-               YT = gT.m.fromClass(class {
-                 constructor(TT) {
-                   this.view = TT, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subTo … [truncated]
-                     TT.docKey === xT && TT.type === uT.f.Updates && (TT.updates ? this.applyUpdates(TT.updates) : this.pull())
-                   })), this.pull()
-                 }
-                 applyUpdates(TT) {
-                   const wT = JSON.parse(TT).map((TT => ({
-                     clientID: TT.clientID,
-                     changes: bT.ChangeSet.fromJSON(TT.changes)
-                   })));
-                   wT.length > 0 && (this.view.dispatch((0, lT.j)(this.view.state, wT)), yT && yT(this.view.state.doc.toString())), this.clearPushState(), this.push()
- ... (87 more removed lines; see GitHub link above)
+         null !== pp && (null === Dp || op.indexOf(Dp) < op.indexOf(pp)) && dp(pp)
+       }), [Op]), (0, Zp.useEffect)((() => {
+         const pp = new ResizeObserver(Vp);
+         return pp.observe(gp.current), pp.observe(Tp.current), () => {
+           pp.disconnect()
+         }
+       }), []);
+       const Rp = (0, Zp.useRef)(new Map);
+       return {
+         lit: ip,
+         held: Ip,
+         jumpTo: pp => {
+           rp(pp), dp(pp)
+         },
+         placeHeld: Vp,
+         sectionRef: pp => {
+ ... (10 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1159-L1232` → after: `L904-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L904-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L904-L910) · [Before (L1159-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L1159-L1232)

```diff
-             null === (wT = mw.current) || void 0 === wT || wT.call(mw, TT)
-           }), mT));
-           const TT = function(TT, wT) {
-             const NT = (0, uT.v)(TT);
-             return {
-               extensions: [OT],
-               connect(TT) {
-                 if (wT) {
-                   const NT = wT.map((TT => aT.of({
-                     playerId: TT.playerId,
-                     playerName: TT.playerName,
-                     colour: TT.colour,
-                     anchor: TT.anchor,
-                     head: TT.head,
-                     lastMoved: Date.now()
-                   })));
- ... (58 more removed lines; see GitHub link above)
+             null !== (op = zp.current) && void 0 !== op && op.contains(pp.target) || Sp()
+           },
+           onFocus: pp => {
+             var op;
+             const gp = null === bp.current ? null : Bp.current.get(bp.current);
+             !gp || gp.contains(pp.target) || null !== (op = zp.current) && void 0 !== op && op.contains(pp.target) || Sp()
+           }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1234` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/335.js#L912) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/335.js#L1234)

```diff
-       }, iw)
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/336.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/336.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4-L15626` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L4-L28) · [Before (L4-L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L4-L15626)

```diff
-   53364: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => iw,
-       f: () => Xw,
-       h: () => Aw,
-       l: () => GT,
-       n: () => Kw,
-       r: () => oT,
-       s: () => mw
-     });
-     var dT = NT(53370),
-       yT = NT(53377),
-       rT = NT(53384);
-     class xT {
-       constructor(TT, wT, NT, dT) {
-         this.state = TT, this.pos = wT, this.explicit = NT, this.view = dT, this.abortListeners = [], this.abortOnDocChange = !1
- ... (15607 more removed lines; see GitHub link above)
+   43492: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       LobbyManageView: () => np
+     });
+     var Zp = gp(64),
+       Tp = gp(1981),
+       zp = gp(41785),
+       Op = gp(4260),
+       Dp = gp(4264),
+       ap = gp(43498),
+       Bp = gp(1396),
+       Ip = gp.n(Bp),
+       lp = gp(1521),
+       bp = gp(38307),
+       jp = gp(1875),
+       qp = gp(1962),
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L15629-L15718` → after: `L31-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L31-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L31-L46) · [Before (L15629-L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L15629-L15718)

```diff
-       let wT = TT[TT.length - 1],
-         NT = TT.slice();
-       return NT[TT.length - 1] = wT.setSelAfter(wT.selectionsAfter.slice(0, wT.selectionsAfter.length - 1)), NT
-     }
- 
-     function jT(TT, wT) {
-       if (!TT.length) return TT;
-       let NT = TT.length,
-         dT = ET;
-       for (; NT;) {
-         let yT = PT(TT[NT - 1], wT, dT);
-         if (yT.changes && !yT.changes.empty || yT.effects.length) {
-           let wT = TT.slice(0, NT);
-           return wT[NT - 1] = yT, wT
-         }
-         wT = yT.mapped, NT--, dT = yT.selectionsAfter
- ... (74 more removed lines; see GitHub link above)
+       let {
+         sectionRef: op,
+         held: gp,
+         heading: Zp,
+         children: Tp
+       } = pp;
+       return (0, Rp.jsxs)("section", {
+         ref: op,
+         className: "ScrollSection",
+         "data-pad-initial-area": gp || void 0,
+         children: [Zp && (0, Rp.jsx)("div", {
+           className: "ScrollSectionHeading",
+           "data-pad-focusable": gp || void 0,
+           "data-pad-unavailable": gp || void 0,
+           children: (0, Rp.jsx)(Sp.f, {
+             label: Zp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L15720-L15757` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L48) · [Before (L15720-L15757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L15720-L15757)

```diff
-         }
-         return null
-       }
-     }
-     zT.empty = new zT(ET, ET);
-     const sT = [{
-       key: "Mod-z",
-       run: XT,
-       preventDefault: !0
-     }, {
-       key: "Mod-y",
-       mac: "Mod-Shift-z",
-       run: UT,
-       preventDefault: !0
-     }, {
-       linux: "Ctrl-Shift-z",
- ... (22 more removed lines; see GitHub link above)
+         }), Tp]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L15760-L15822` → after: `L51-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L51-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L51-L67) · [Before (L15760-L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L15760-L15822)

```diff
- 
-     function nT(TT, wT) {
-       let {
-         state: NT,
-         dispatch: dT
-       } = TT, yT = aT(NT.selection, wT);
-       return !yT.eq(NT.selection, !0) && (dT(pT(NT, yT)), !0)
-     }
- 
-     function vT(TT, wT) {
-       return xT.g.cursor(wT ? TT.to : TT.from)
-     }
- 
-     function JT(TT, wT) {
-       return nT(TT, (NT => NT.empty ? TT.moveByChar(NT, wT) : vT(NT, wT)))
-     }
- ... (47 more removed lines; see GitHub link above)
+     var Ap = gp(43332);
+     const yp = {
+         players: {
+           icon: "user-group",
+           title: "lobbyManage:players"
+         },
+         joining: {
+           icon: "door-open",
+           title: "lobbyManage:joining"
+         },
+         rules: {
+           icon: "list",
+           title: "lobbyManage:rules"
+         },
+         leaderboard: {
+           icon: "trophy",
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L15937` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L70-L71) · [Before (L15937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L15937)

```diff
-       fw = TT => {
+       sp = 5,
+       Jp = (0, Zp.memo)((function(pp) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L15939-L15940` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L73-L78) · [Before (L15939-L15940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L15939-L15940)

```diff
-           state: wT,
-           dispatch: NT
+           page: op,
+           manage: gp,
+           leaderboard: Tp,
+           focusRequest: zp,
+           onFocused: Op,
+           ruleRowsShown: Dp
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L15942-L16043` → after: `L80-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L80-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L80-L96) · [Before (L15942-L16043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L15942-L16043)

```diff
-         return NT(pT(wT, {
-           anchor: wT.selection.main.anchor,
-           head: wT.doc.length
-         })), !0
-       };
- 
-     function kw(TT, wT) {
-       let {
-         state: NT
-       } = TT, dT = NT.selection, yT = NT.selection.Am.slice();
-       for (let rT of NT.selection.Am) {
-         let dT = NT.doc.lineAt(rT.head);
-         if (wT ? dT.to < TT.state.doc.length : dT.from > 0)
-           for (let NT = rT;;) {
-             let rT = TT.moveVertically(NT, wT);
-             if (rT.head < dT.from || rT.head > dT.to) {
- ... (86 more removed lines; see GitHub link above)
+         return "leaderboard" === op ? (0, Rp.jsx)(Zp.Suspense, {
+           fallback: (0, Rp.jsx)("div", {
+             className: "LobbyManageLoading",
+             children: (0, Rp.jsx)(qp.d, {})
+           }),
+           children: Tp
+         }) : "joining" === op ? (0, Rp.jsx)(Up.c, {
+           manage: gp
+         }) : "rules" === op ? (0, Rp.jsx)(rp.c, {
+           manage: gp,
+           rowsShown: Dp
+         }) : (0, Rp.jsx)(ip.e, {
+           manage: gp,
+           focusRequest: zp,
+           onFocused: Op
+         })
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L16046-L16116` → after: `L99-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L99-L109) · [Before (L16046-L16116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L16046-L16116)

```diff
-       let wT = [],
-         NT = -1;
-       for (let dT of TT.selection.Am) {
-         let yT = TT.doc.lineAt(dT.from),
-           rT = TT.doc.lineAt(dT.to);
-         if (dT.empty || dT.to != rT.from || (rT = TT.doc.lineAt(dT.to - 1)), NT >= yT.number) {
-           let TT = wT[wT.length - 1];
-           TT.to = rT.to, TT.Am.push(dT)
-         } else wT.push({
-           from: yT.from,
-           to: rT.to,
-           Am: [dT]
-         });
-         NT = rT.number + 1
-       }
-       return wT
- ... (55 more removed lines; see GitHub link above)
+       let {
+         page: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, lp.D)(), Zp = yp[op];
+       return (0, Rp.jsxs)(Rp.Fragment, {
+         children: [(0, Rp.jsx)(jp.e, {
+           name: Zp.icon
+         }), " ", gp(Zp.title)]
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L16121-L16162` → after: `L113-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L113-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L113-L137) · [Before (L16121-L16162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L16121-L16162)

```diff
-       return wT => {
-         let {
-           state: NT,
-           dispatch: dT
-         } = wT;
-         if (NT.readOnly) return !1;
-         let yT = NT.changeByRange((wT => {
-           let {
-             from: dT,
-             to: yT
-           } = wT, rT = NT.doc.lineAt(dT), YT = !TT && dT == yT && function(TT, wT) {
-             if (/\(\)|\[\]|\{\}/.test(TT.sliceDoc(wT - 1, wT + 1))) return {
-               from: wT,
-               to: wT
-             };
-             let NT, dT = (0, GT.ub)(TT).resolveInner(wT),
- ... (26 more removed lines; see GitHub link above)
+       var op;
+       const {
+         t: gp
+       } = (0, lp.D)(), {
+         pages: zp,
+         landing: Op
+       } = pp, Dp = (0, Zp.useRef)(null), ap = (0, Zp.useRef)(null), Bp = (0, Zp.useRef)(null), [jp] = (0, Zp.useState)(null !== (op = null === Op || void 0 === Op ? void 0 : Op.page) && void 0 !== op ? op : null), qp = null !== jp && zp.includes(jp) ? [jp, ...zp.filter((pp => pp  … [truncated]
+         const op = (0, dp.b)((0, dp.e)(pp.manage.state.rules, (pp => pp.value)));
+         return Math.max(1, Math.ceil(op.length / sp))
+       })), Up = qp.flatMap((pp => "rules" === pp ? Array(ip).fill(pp) : [pp])), rp = (0, Cp.c)(1, Up.length), Sp = Up.slice(0, rp), kp = new Set(Sp), Mp = rp < Up.length, np = Mp ? Sp.filter((pp => "rules" === pp)).length * sp : 1 / 0, Xp = (0, Zp.useRef)(pp.focusRequest);
+       Xp.current = pp.focusRequest;
+       const mp = (0, Ap.b)({
+           pages: zp,
+           bodyRef: Dp,
+           innerRef: ap,
+           tabsRef: Bp,
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L16164-L16348` → after: `L139-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L139-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L139-L175) · [Before (L16164-L16348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L16164-L16348)

```diff
-         }));
-         return dT(NT.update(yT, {
-           scrollIntoView: !0,
-           userEvent: "input"
-         })), !0
-       }
-     }
- 
-     function qw(TT, wT) {
-       let NT = -1;
-       return TT.changeByRange((dT => {
-         let yT = [];
-         for (let xT = dT.from; xT <= dT.to;) {
-           let rT = TT.doc.lineAt(xT);
-           rT.number > NT && (dT.empty || dT.to > rT.from) && (wT(rT, yT, dT), NT = rT.number), xT = rT.to + 1
-         }
- ... (169 more removed lines; see GitHub link above)
+         }),
+         Wp = pp => {
+           (0, Tp.reportAnalyticsClick)({
+             id: "lobby_manage.page",
+             value: pp
+           }), mp.jumpTo(pp)
+         };
+       (0, Zp.useLayoutEffect)((() => {
+         null !== Op && zp.includes(Op.page) && Wp(Op.page)
+       }), [null === Op || void 0 === Op ? void 0 : Op.seq]);
+       const {
+         onFocused: cp
+       } = pp, {
+         placeHeld: Gp
+       } = mp, wp = (0, Zp.useCallback)((pp => {
+         Gp(), cp(pp)
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L16350-L16677` → after: `L177-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L177-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L177-L191) · [Before (L16350-L16677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L16350-L16677)

```diff
-             rT = qw(wT, ((TT, NT, rT) => {
-               let xT = (0, GT.Z)(yT, TT.from);
-               if (null == xT) return;
-               /\S/.test(TT.text) || (xT = 0);
-               let YT = /^\s*/.exec(TT.text)[0],
-                 oT = (0, GT.hb)(wT, xT);
-               (YT != oT || rT.from < TT.from + YT.length) && (dT[TT.from] = xT, NT.push({
-                 from: TT.from,
-                 to: TT.from + YT.length,
-                 insert: oT
-               }))
-             }));
-           return rT.changes.empty || NT(wT.update(rT, {
-             userEvent: "indent"
-           })), !0
-         }
- ... (312 more removed lines; see GitHub link above)
+             children: zp.filter((pp => kp.has(pp))).map((op => (0, Rp.jsx)(Fp, {
+               sectionRef: mp.sectionRef(op),
+               held: op === mp.held,
+               heading: zp.length > 1 && (0, Rp.jsx)(Lp, {
+                 page: op
+               }),
+               children: (0, Rp.jsx)(Jp, {
+                 page: op,
+                 manage: pp.manage,
+                 leaderboard: pp.leaderboard,
+                 focusRequest: pp.focusRequest,
+                 onFocused: wp,
+                 ruleRowsShown: "rules" === op ? np : 1 / 0
+               })
+             }, op)))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L16679-L16879` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L193-L194) · [Before (L16679-L16879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L16679-L16879)

```diff
-         }()), !1 !== TT.foldGutter && dT.push((0, GT.H)()), !1 !== TT.drawSelection && dT.push((0, YT.q)()), !1 !== TT.dropCursor && dT.push((0, YT.t)()), !1 !== TT.allowMultipleSelections && dT.push(xT.k.allowMultipleSelections.of(!0)), !1 !== TT.indentOnInput && dT.push((0, GT. … [truncated]
-           fallback: !0
-         })), !1 !== TT.bracketMatching && dT.push((0, GT.t)()), !1 !== TT.closeBrackets && dT.push((0, vw.h)()), !1 !== TT.autocompletion && dT.push((0, vw.c)()), !1 !== TT.rectangularSelection && dT.push((0, YT.Y)()), !1 !== wT && dT.push((0, YT.o)()), !1 !== TT.highlightActiveL … [truncated]
-       },
-       Cw = NT(53396);
-     const Zw = "#e5c07b",
-       Iw = "#e06c75",
-       tw = "#56b6c2",
-       Qw = "#ffffff",
-       Hw = "#abb2bf",
-       TN = "#7d8799",
-       wN = "#61afef",
-       NN = "#98c379",
-       dN = "#d19a66",
-       yN = "#c678dd",
-       rN = "#21252b",
- ... (185 more removed lines; see GitHub link above)
+         })
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L16886-L17123` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L198-L200) · [Before (L16886-L17123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L16886-L17123)

```diff
-       var {
-         value: wT,
-         selection: NT,
-         onChange: dT,
-         onStatistics: yT,
-         onCreateEditor: GT,
-         onUpdate: oT,
-         extensions: VT = DN,
-         autoFocus: hT,
-         theme: mT = "light",
-         height: WT = null,
-         minHeight: BT = null,
-         maxHeight: FT = null,
-         width: RT = null,
-         minWidth: ST = null,
-         maxWidth: AT = null,
- ... (222 more removed lines; see GitHub link above)
+       return void 0 === (null === pp || void 0 === pp ? void 0 : pp.page) ? null : {
+         page: pp.page,
+         seq: pp.seq
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L17129-L17136` → after: `L204-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L204-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L204-L230) · [Before (L17129-L17136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L17129-L17136)

```diff
-     function yT(TT, wT) {
-       if ("string" == typeof wT) TT.appendChild(document.createTextNode(wT));
-       else if (null == wT);
-       else if (null != wT.nodeType) TT.appendChild(wT);
-       else {
-         if (!Array.isArray(wT)) throw new RangeError("Unsupported child node: " + wT);
-         for (var NT = 0; NT < wT.length; NT++) yT(TT, wT[NT])
-       }
+     function np(pp) {
+       let {
+         leaderboard: op
+       } = pp;
+       const gp = (0, ap.b)(),
+         Bp = (0, Dp.k)((0, zp.c)()),
+         Ip = (0, Op.n)(),
+         [lp, bp] = (0, Zp.useState)((() => Mp(Ip))),
+         [jp, qp] = (0, Zp.useState)(null);
+       return (0, Zp.useEffect)((() => {
+         null === Ip && (0, Tp.reportAnalyticsClick)({
+           id: "lobby_manage.open",
+           value: "menu_tab"
+         })
+       }), []), (0, Zp.useEffect)((() => {
+         null !== Ip && (bp((pp => (null === pp || void 0 === pp ? void 0 : pp.seq) === Ip.seq ? pp : Mp(Ip))), void 0 !== Ip.focusName && "players" === Ip.page ? qp({
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L17142` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L233) · [Before (L17142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L17142)

```diff
-   53380: (TT, wT, NT) => {
+   43332: (pp, op, gp) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L17144` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L235) · [Before (L17144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L17144)

```diff
-       c: () => xT
+       b: () => Tp
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L17146-L17154` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L237) · [Before (L17146-L17154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L17146-L17154)

```diff
-     const dT = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
-       yT = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
-       rT = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
-     class xT {
-       constructor(TT, wT) {
-         this.rules = [];
-         let {
-           finish: NT
-         } = wT || {};
+     var Zp = gp(64);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L17156-L17172` → after: `L239-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L239-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L239-L296) · [Before (L17156-L17172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L17156-L17172)

```diff
-         function dT(TT) {
-           return /^@/.test(TT) ? [TT] : TT.split(/,\s*/)
-         }
- 
-         function yT(TT, wT, rT, xT) {
-           let YT = [],
-             GT = /^@(\w+)\b/.exec(TT[0]),
-             oT = GT && "keyframes" == GT[1];
-           if (GT && null == wT) return rT.push(TT[0] + ";");
-           for (let NT in wT) {
-             let xT = wT[NT];
-             if (/&/.test(NT)) yT(NT.split(/,\s*/).map((wT => TT.map((TT => wT.replace(/&/, TT))))).reduce(((TT, wT) => TT.concat(wT))), xT, rT);
-             else if (xT && "object" == typeof xT) {
-               if (!GT) throw new RangeError("The value of a property (" + NT + ") should be a primitive value.");
-               yT(dT(NT), xT, YT, oT)
-             } else null != xT && YT.push(NT.replace(/_.*/, "").replace(/[A-Z]/g, (TT => "-" + TT.toLowerCase())) + ": " + xT + ";")
- ... (1 more removed lines; see GitHub link above)
+     function Tp(pp) {
+       let {
+         pages: op,
+         bodyRef: gp,
+         innerRef: Tp,
+         tabsRef: zp,
+         mountedCount: Op,
+         lastMounted: Dp,
+         placeFocused: ap
+       } = pp;
+       const Bp = (0, Zp.useRef)(new Map),
+         [Ip, lp] = (0, Zp.useState)(null),
+         bp = (0, Zp.useRef)(Ip),
+         jp = (0, Zp.useRef)(0),
+         [qp, Cp] = (0, Zp.useState)(op[0]),
+         ip = null !== Ip && void 0 !== Ip ? Ip : op.includes(qp) ? qp : op[0],
+ ... (42 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L17174-L17213` → after: `L298-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L298-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/336.js#L298-L324) · [Before (L17174-L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/336.js#L17174-L17213)

```diff
-         for (let rT in TT) yT(dT(rT), TT[rT], this.rules)
-       }
-       getRules() {
-         return this.rules.join("\n")
-       }
-       static newName() {
-         let TT = rT[dT] || 1;
-         return rT[dT] = TT + 1, "\u037c" + TT.toString(36)
-       }
-       static mount(TT, wT, NT) {
-         let dT = TT[yT],
-           rT = NT && NT.nonce;
-         dT ? rT && dT.setNonce(rT) : dT = new GT(TT, rT), dT.mount(Array.isArray(wT) ? wT : [wT], TT)
-       }
-     }
-     let YT = new Map;
- ... (24 more removed lines; see GitHub link above)
+       }), []);
+       const Rp = (0, Zp.useRef)(new Map);
+       return {
+         lit: ip,
+         held: Ip,
+         jumpTo: pp => {
+           rp(pp), dp(pp)
+         },
+         placeHeld: Vp,
+         sectionRef: pp => {
+           let op = Rp.current.get(pp);
+           return void 0 === op && (op = op => {
+             op ? Bp.current.set(pp, op) : Bp.current.delete(pp)
+           }, Rp.current.set(pp, op)), op
+         },
+         scrollerProps: {
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/337.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/337.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L4)

```diff
-   53370: (TT, wT, NT) => {
+   43348: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L6)

```diff
-       c: () => Aw,
+       b: () => lp,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8-L28` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L8) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L8-L28)

```diff
-       ChangeSet: () => iT,
-       f: () => ew,
-       g: () => aT,
-       k: () => Kw,
-       l: () => vT,
-       p: () => LT,
-       r: () => yw,
-       y: () => pw,
-       u: () => nw,
-       z: () => Pw,
-       B: () => uw,
-       E: () => QT,
-       I: () => FT,
-       L: () => fw,
-       M: () => lT,
-       O: () => gT,
- ... (5 more removed lines; see GitHub link above)
+       h: () => Bp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L30-L31` → after: `L10-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L10-L15) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L30-L31)

```diff
-     let dT = [],
-       yT = [];
+     var Zp = gp(64),
+       Tp = gp(1521),
+       zp = gp(1954),
+       Op = gp(43339),
+       Dp = gp(41077),
+       ap = gp(1620);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L34-L40` → after: `L18-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L18-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L18-L27) · [Before (L34-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L34-L40)

```diff
-       if (TT < 768) return !1;
-       for (let wT = 0, NT = dT.length;;) {
-         let rT = wT + NT >> 1;
-         if (TT < dT[rT]) NT = rT;
-         else {
-           if (!(TT >= yT[rT])) return !0;
-           wT = rT + 1
+       const [op, gp] = (0, Zp.useState)(null), [Tp, zp] = (0, Zp.useState)(null);
+       return {
+         claiming: op === pp,
+         failed: Tp === pp,
+         send: op => {
+           gp(pp), zp(null), op().catch((op => {
+             console.warn("Couldn't claim achievements", op), zp(pp)
+           })).finally((() => {
+             gp((op => op === pp ? null : op))
+           }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L47-L52` → after: `L33-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L33-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L33-L62) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L47-L52)

```diff
-       return TT >= 127462 && TT <= 127487
-     }(() => {
-       let TT = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
-       for (let wT = 0, NT = 0; wT < TT.length; wT++)(wT % 2 ? yT : dT).push(NT += TT[wT])
-     })();
-     const YT = 8205;
+       let {
+         badge: op,
+         claims: gp,
+         className: Zp,
+         failedClassName: Ip
+       } = pp;
+       const {
+         t: lp,
+         selectedLanguage: bp
+       } = (0, Tp.D)(), jp = Bp(op.key), qp = (0, Op.i)(op);
+       return qp ? qp.here ? (0, ap.jsxs)(ap.Fragment, {
+         children: [(0, ap.jsx)(zp.m, {
+           className: Zp,
+           disabled: jp.claiming,
+           onClick: () => {
+             jp.send((() => gp.claim(qp.keys)))
+ ... (14 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L54-L55` → after: `L64-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L64-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L64-L93) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L54-L55)

```diff
-     function GT(TT, wT) {
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? oT : VT)(TT, wT, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     function lp(pp) {
+       let {
+         snapshot: op,
+         claims: gp,
+         className: Zp,
+         failedClassName: Op
+       } = pp;
+       const {
+         t: Dp,
+         selectedLanguage: Ip
+       } = (0, Tp.D)(), lp = Bp("all"), bp = op.claimable.length;
+       return 0 === bp ? null : (0, ap.jsxs)(ap.Fragment, {
+         children: [(0, ap.jsx)(zp.m, {
+           className: Zp,
+           disabled: lp.claiming,
+           analyticsClick: {
+ ... (14 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L58-L76` → after: `L113-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L113-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L113-L121) · [Before (L58-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L58-L76)

```diff
-     function oT(TT, wT, NT) {
-       if (wT == TT.length) return wT;
-       wT && mT(TT.charCodeAt(wT)) && WT(TT.charCodeAt(wT - 1)) && wT--;
-       let dT = hT(TT, wT);
-       for (wT += BT(dT); wT < TT.length;) {
-         let yT = hT(TT, wT);
-         if (dT == YT || yT == YT || NT && rT(yT)) wT += BT(yT), dT = yT;
-         else {
-           if (!xT(yT)) break;
-           {
-             let NT = 0,
-               dT = wT - 2;
-             for (; dT >= 0 && xT(hT(TT, dT));) NT++, dT -= 2;
-             if (NT % 2 == 0) break;
-             wT += 2
-           }
- ... (3 more removed lines; see GitHub link above)
+     function jp() {
+       const {
+         t: pp
+       } = (0, Op.D)();
+       return (0, bp.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+         title: pp("achievements:unverifiedHint"),
+         children: pp("achievements:unverified")
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L79-L85` → after: `L124-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L124-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L124-L218) · [Before (L79-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L79-L85)

```diff
-     function VT(TT, wT, NT) {
-       for (; wT > 0;) {
-         let dT = oT(TT, wT - 2, NT);
-         if (dT < wT) return dT;
-         wT--
-       }
-       return 0
+     function qp(pp) {
+       let {
+         snapshot: op
+       } = pp;
+       const {
+         t: gp,
+         selectedLanguage: Zp
+       } = (0, Op.D)(), Tp = Zp.code, Dp = (0, lp.d)(op);
+       return (0, bp.jsxs)("div", {
+         className: "AchievementCreatorGames",
+         children: [(0, bp.jsx)("p", {
+           className: "AchievementCreatorGamesNotice",
+           children: 0 === Dp.length ? gp("achievements:creatorGamesEmpty") : gp("achievements:creatorGamesNotice")
+         }), Dp.map((pp => (0, bp.jsxs)("section", {
+           className: zp()("AchievementCreatorGame", {
+             Current: pp.current
+ ... (79 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L89-L93` → after: `L235-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L235-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L235-L242) · [Before (L89-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L89-L93)

```diff
-       let NT = TT.charCodeAt(wT);
-       if (!WT(NT) || wT + 1 == TT.length) return NT;
-       let dT = TT.charCodeAt(wT + 1);
-       return mT(dT) ? dT - 56320 + (NT - 55296 << 10) + 65536 : NT
-     }
+       return null !== op && pp.achName.toLowerCase() === op.toLowerCase()
+     }
+     var bp = gp(5373),
+       jp = gp(4786),
+       qp = gp(1437),
+       Cp = gp(2167),
+       ip = gp(43372),
+       Up = gp(1620);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L96` → after: `L245-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L245-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L245-L319) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L96)

```diff
-       return TT >= 56320 && TT < 57344
+       let {
+         friends: op,
+         achievementKey: gp,
+         companion: Zp
+       } = pp;
+       const {
+         t: Op,
+         selectedLanguage: bp
+       } = (0, Dp.D)(), {
+         userContext: jp
+       } = (0, qp.d)(), [rp, vp] = (0, zp.useState)(null), [Sp, Rp] = (0, zp.useState)(null), Fp = (0, zp.useRef)(!0);
+       (0, zp.useEffect)((() => (Fp.current = !0, () => {
+         Fp.current = !1
+       })), []);
+       const Ap = function(pp, op, gp) {
+         const Zp = (0, Bp.b)(pp.achHeld, op);
+ ... (59 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L99-L100` → after: `L322-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L322-L327) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L99-L100)

```diff
-     function WT(TT) {
-       return TT >= 55296 && TT < 56320
+     function dp(pp, op, gp, Zp) {
+       return Zp ? gp ? pp("achievements:otherFriendsHaveOne") : pp("achievements:otherFriendsHaveMany", {
+         count: op
+       }) : gp ? pp("achievements:friendsHaveOne") : pp("achievements:friendsHaveMany", {
+         count: op
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L104-L169` → after: `L331-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L331-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L331-L352) · [Before (L104-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L104-L169)

```diff
-       return TT < 65536 ? 1 : 2
-     }
-     class FT {
-       lineAt(TT) {
-         if (TT < 0 || TT > this.length) throw new RangeError(`Invalid position ${TT} in document of length ${this.length}`);
-         return this.lineInner(TT, !1, 1, 0)
-       }
-       line(TT) {
-         if (TT < 1 || TT > this.lines) throw new RangeError(`Invalid line number ${TT} in ${this.lines}-line document`);
-         return this.lineInner(TT, !0, 1, 0)
-       }
-       replace(TT, wT, NT) {
-         [TT, wT] = XT(this, TT, wT);
-         let dT = [];
-         return this.decompose(0, TT, dT, 2), NT.length && NT.decompose(0, NT.length, dT, 3), this.decompose(wT, this.length, dT, 1), ST.from(dT, this.length - (wT - TT) + NT.length)
-       }
- ... (50 more removed lines; see GitHub link above)
+       let {
+         friend: op
+       } = pp;
+       const gp = (0, zp.useRef)(null);
+       return (0, zp.useEffect)((() => () => {
+         jp.e.release(gp)
+       }), []), (0, Up.jsx)("button", {
+         ref: gp,
+         type: "button",
+         className: "AchievementFriendName",
+         [jp.h]: !0,
+         onClick: () => {
+           const pp = (0, bp.d)(op.achName);
+           jp.e.toggle(gp, {
+             playerSocialPreview: null !== pp && void 0 !== pp ? pp : vp(op),
+             isFriend: !0,
+ ... (6 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L171-L221` → after: `L354-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L354-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L354-L364) · [Before (L171-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L171-L221)

```diff
-     class RT extends FT {
-       constructor(TT) {
-         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(TT) {
-           let wT = -1;
-           for (let NT of TT) wT += NT.length + 1;
-           return wT
-         }(TT);
-         super(), this.text = TT, this.length = wT
-       }
-       get lines() {
-         return this.text.length
-       }
-       get children() {
-         return null
-       }
-       lineInner(TT, wT, NT, dT) {
- ... (35 more removed lines; see GitHub link above)
+ 
+     function vp(pp) {
+       return {
+         isError: !1,
+         name: pp.achName,
+         urlId: pp.achUrlId,
+         ranks: [],
+         cosmetics: {},
+         nameColour: Op.c,
+         location: {
+           status: "offline"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L238-L273` → after: `L368-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L368-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L368-L419) · [Before (L238-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L238-L273)

```diff
-     class ST extends FT {
-       constructor(TT, wT) {
-         super(), this.children = TT, this.length = wT, this.lines = 0;
-         for (let NT of TT) this.lines += NT.lines
-       }
-       lineInner(TT, wT, NT, dT) {
-         for (let yT = 0;; yT++) {
-           let rT = this.children[yT],
-             xT = dT + rT.length,
-             YT = NT + rT.lines - 1;
-           if ((wT ? YT : xT) >= TT) return rT.lineInner(TT, wT, NT, dT);
-           dT = xT + 1, NT = YT + 1
-         }
-       }
-       decompose(TT, wT, NT, dT) {
-         for (let yT = 0, rT = 0; rT <= wT && yT < this.children.length; yT++) {
- ... (20 more removed lines; see GitHub link above)
+   },
+   43423: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Ip
+     });
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(41099),
+       Op = gp(1521),
+       Dp = gp(1875),
+       ap = gp(41077),
+       Bp = gp(1620);
+ 
+     function Ip(pp) {
+       let {
+         level: op,
+ ... (36 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L275-L277` → after: `L421-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L421-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L421-L456) · [Before (L275-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L275-L277)

```diff
-               return super.replace(yT, xT, YT)
-             }
-             yT = xT + 1
+             })
+           }), void 0 !== qp && (0, Bp.jsx)("span", {
+             className: "AchievementLevelChipText",
+             children: qp
+           })]
+         })]
+       })
+     }
+   },
+   43435: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => ap
+     });
+     const Zp = 64;
+     var Tp = gp(2011),
+       zp = gp(1446),
+ ... (20 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L291` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L459-L460) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L291)

```diff
-         return dT
+       } finally {
+         (0, Dp.e)()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L293-L323` → after: `L462-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L462-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L462-L475) · [Before (L293-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L293-L323)

```diff
-       flatten(TT) {
-         for (let wT of this.children) wT.flatten(TT)
-       }
-       scanIdentical(TT, wT) {
-         if (!(TT instanceof ST)) return 0;
-         let NT = 0,
-           [dT, yT, rT, xT] = wT > 0 ? [0, 0, this.children.length, TT.children.length] : [this.children.length - 1, TT.children.length - 1, -1, -1];
-         for (;; dT += wT, yT += wT) {
-           if (dT == rT || yT == xT) return NT;
-           let YT = this.children[dT],
-             GT = TT.children[yT];
-           if (YT != GT) return NT + YT.scanIdentical(GT, wT);
-           NT += YT.length + 1
-         }
-       }
-       static from(TT) {
- ... (15 more removed lines; see GitHub link above)
+       return gp
+     }
+   },
+   43381: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => lp,
+       f: () => Ip
+     });
+     var Zp = gp(64),
+       Tp = gp(2011),
+       zp = gp(1446),
+       Op = gp(41085);
+     let Dp = 0;
+     const ap = new Set;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L325-L330` → after: `L477-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L477-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L477-L480) · [Before (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L325-L330)

```diff
-         function VT(TT) {
-           let wT;
-           if (TT.lines > yT && TT instanceof ST)
-             for (let NT of TT.children) VT(NT);
-           else TT.lines > rT && (YT > rT || !YT) ? (hT(), xT.push(TT)) : TT instanceof RT && YT && (wT = oT[oT.length - 1]) instanceof RT && TT.lines + wT.lines <= 32 ? (YT += TT.lines, GT += TT.length + 1, oT[oT.length - 1] = new RT(wT.text.concat(TT.text), wT.length + 1 + TT.le … [truncated]
-         }
+     function Bp(pp) {
+       Dp = pp;
+       for (const op of ap) op()
+     }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L332-L333` → after: `L482-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L482-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L482-L489) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L332-L333)

```diff
-         function hT() {
-           0 != YT && (xT.push(1 == oT.length ? oT[0] : ST.from(oT, GT)), GT = -1, YT = oT.length = 0)
+     function Ip() {
+       const [pp, op] = (0, Zp.useState)(Dp > 0);
+       return (0, Zp.useEffect)((() => {
+         const pp = () => {
+           op(Dp > 0)
+         };
+         return pp(), ap.add(pp), () => {
+           ap.delete(pp)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L335-L336` → after: `L491-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L491-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L491-L504) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L335-L336)

```diff
-         for (let mT of TT) VT(mT);
-         return hT(), 1 == xT.length ? xT[0] : new ST(xT, wT)
+       }), []), pp
+     }
+     async function lp(pp) {
+       Bp(Dp + 1);
+       try {
+         const op = {
+             achKeys: [...pp]
+           },
+           gp = await Tp.d.makeSocialApiRequest("/social/set-achievement-showcase", await zp.userContextManager.getCurrentUserContext(), op, {
+             retries: 0
+           });
+         return (0, Op.e)(), gp.achShowcase
+       } finally {
+         Bp(Dp - 1)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L341-L346` → after: `L516-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L516-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L516-L519) · [Before (L341-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L341-L346)

```diff
-       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
-       for (let yT = 0, rT = 0, xT = !0; rT < TT.length && yT <= dT; rT++) {
-         let YT = TT[rT],
-           GT = yT + YT.length;
-         GT >= NT && (GT > dT && (YT = YT.slice(0, dT - yT)), yT < NT && (YT = YT.slice(NT - yT)), xT ? (wT[wT.length - 1] += YT, xT = !1) : wT.push(YT)), yT = GT + 1
+       let gp = 0;
+       for (const zp in pp.unlocks) {
+         var Tp;
+         (null === (Tp = (0, Zp.o)(zp)) || void 0 === Tp ? void 0 : Tp.scope) === op && gp++
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L351-L379` → after: `L524-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L524-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L524-L546) · [Before (L351-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L351-L379)

```diff
-     function DT(TT, wT, NT) {
-       return AT(TT, [""], wT, NT)
-     }
-     FT.empty = new RT([""], 0);
-     class MT {
-       constructor(TT) {
-         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.dir = wT, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [TT], this.offsets = [wT > 0 ? 1 : (TT instanceof RT ? TT.text.length : TT.children.length) << 1]
-       }
-       nextInner(TT, wT) {
-         for (this.done = this.lineBreak = !1;;) {
-           let NT = this.nodes.length - 1,
-             dT = this.nodes[NT],
-             yT = this.offsets[NT],
-             rT = yT >> 1,
-             xT = dT instanceof RT ? dT.text.length : dT.children.length;
- ... (13 more removed lines; see GitHub link above)
+     function zp(pp) {
+       const {
+         creatorSet: op
+       } = pp, gp = [];
+       if (op) {
+         const {
+           scope: zp,
+           name: Op
+         } = op.game, Dp = op.achievements.map((op => {
+           const gp = (0, Zp.h)(zp, op.id),
+             Tp = Object.hasOwn(pp.unlocks, gp) ? pp.unlocks[gp] : null,
+             Op = Object.hasOwn(pp.counters, gp) ? pp.counters[gp] : 0;
+           return {
+             key: gp,
+             scope: zp,
+             id: op.id,
+ ... (7 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L381-L424` → after: `L548-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L548-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L548-L556) · [Before (L381-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L381-L424)

```diff
-         }
-       }
-       next() {
-         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return TT < 0 && (this.nextInner(-TT, -this.dir), TT = this.value.length), this.nextInner(TT, this.dir)
-       }
-     }
-     class uT {
-       constructor(TT, wT, NT) {
-         this.value = "", this.done = !1, this.cursor = new MT(TT, wT > NT ? -1 : 1), this.pos = wT > NT ? TT.length : 0, this.from = Math.min(wT, NT), this.to = Math.max(wT, NT)
-       }
-       nextInner(TT, wT) {
-         if (wT < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
-         TT += Math.max(0, wT < 0 ? this.pos - this.to : this.from - this.pos);
-         let NT = wT < 0 ? this.pos - this.from : this.to - this.pos;
-         TT > NT && (TT = NT), NT -= TT;
- ... (28 more removed lines; see GitHub link above)
+         }));
+         gp.push({
+           scope: zp,
+           name: Op,
+           current: !0,
+           unlocked: Tp(pp, zp),
+           total: Dp.length,
+           achievements: [...Dp.filter((pp => null !== pp.unlockedAt)), ...Dp.filter((pp => null === pp.unlockedAt))]
+         })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L427-L430` → after: `L568-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L568-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L568-L582) · [Before (L427-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L427-L430)

```diff
-     "undefined" != typeof Symbol && (FT.prototype[Symbol.iterator] = function() {
-       return this.iter()
-     }, MT.prototype[Symbol.iterator] = uT.prototype[Symbol.iterator] = fT.prototype[Symbol.iterator] = function() {
-       return this
+ 
+     function Op(pp, op) {
+       const gp = (0, Zp.o)(op);
+       if (!gp || !(0, Zp.k)(gp.scope)) return null;
+       const [Tp] = zp(pp), Op = null !== Tp && void 0 !== Tp && Tp.current && Tp.scope === gp.scope ? Tp.achievements.find((pp => pp.key === op)) : void 0;
+       return Op ? {
+         ...Op,
+         gameName: Tp.name
+       } : null
+     }
+   },
+   43372: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Ip,
+       d: () => ap
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L432-L439` → after: `L584-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L584-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L584-L588) · [Before (L432-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L432-L439)

```diff
-     class kT {
-       constructor(TT, wT, NT, dT) {
-         this.from = TT, this.to = wT, this.number = NT, this.text = dT
-       }
-       get length() {
-         return this.to - this.from
-       }
-     }
+     var Zp = gp(64),
+       Tp = gp(2011),
+       zp = gp(1437);
+     const Op = 6e4;
+     let Dp = null;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L441-L442` → after: `L590-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L590-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L590-L618) · [Before (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L441-L442)

```diff
-     function XT(TT, wT, NT) {
-       return [wT = Math.max(0, Math.min(TT.length, wT)), Math.max(wT, Math.min(TT.length, NT))]
+     function ap() {
+       const {
+         userContext: pp,
+         isUserContextUpdating: op
+       } = (0, zp.d)(), [gp, ap] = (0, Zp.useState)(null);
+       return (0, Zp.useEffect)((() => {
+         if (op) return;
+         let gp = !0;
+         return ap(null),
+           function(pp, op) {
+             var gp;
+             if ((null === (gp = Dp) || void 0 === gp ? void 0 : gp.userContext) === pp && op - Dp.requestedAtMs < Op) return Dp.response;
+             const Zp = Tp.d.makeSocialApiRequest("/social/get-friends-achievements", pp, {}),
+               zp = {
+                 userContext: pp,
+                 response: Zp,
+ ... (13 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L446-L447` → after: `L623-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L623-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L623-L648) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L446-L447)

```diff
-       return GT(TT, wT, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
-     }
+       if (Bp) return Bp(op);
+       const gp = {
+         achKey: op
+       };
+       return Tp.d.makeSocialApiRequest("/social/get-achievement-friends", pp, gp).then((pp => pp.achFriends))
+     }
+   },
+   43430: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Bp,
+       f: () => Ip,
+       g: () => lp
+     });
+     var Zp = gp(64),
+       Tp = gp(41060),
+       zp = gp(43301),
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L450-L652` → after: `L651-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L651-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L651-L696) · [Before (L450-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L450-L652)

```diff
-       let NT = TT.charCodeAt(wT);
-       if (!((dT = NT) >= 55296 && dT < 56320) || wT + 1 == TT.length) return NT;
-       var dT;
-       let yT = TT.charCodeAt(wT + 1);
-       return function(TT) {
-         return TT >= 56320 && TT < 57344
-       }(yT) ? yT - 56320 + (NT - 55296 << 10) + 65536 : NT
-     }
- 
-     function bT(TT) {
-       return TT <= 65535 ? String.fromCharCode(TT) : (TT -= 65536, String.fromCharCode(55296 + (TT >> 10), 56320 + (1023 & TT)))
-     }
- 
-     function gT(TT) {
-       return TT < 65536 ? 1 : 2
-     }
- ... (187 more removed lines; see GitHub link above)
+       const [gp, Op] = (0, Zp.useState)(null), Dp = (0, Zp.useRef)(pp);
+       (0, Zp.useEffect)((() => {
+         Dp.current = pp
+       }), [pp]);
+       const Bp = (0, Zp.useMemo)((() => {
+         var op;
+         if (null === pp || void 0 === pp || !pp.achView || !pp.achAll) return null;
+         const Zp = (null === gp || void 0 === gp ? void 0 : gp.over) === pp ? gp : null,
+           Op = null === (op = pp.achOwnClaimable) || void 0 === op ? void 0 : op.filter((pp => !(null !== Zp && void 0 !== Zp && Zp.claimed.includes(pp))));
+         let Dp;
+         if (Op && pp.achOwnAll) Dp = function(pp, op, gp) {
+           var Zp;
+           const Tp = {
+             ...op.achClaims
+           };
+           for (const zp of Object.keys(op.achUnlocks)) Object.hasOwn(Tp, zp) || gp.includes(zp) || (Tp[zp] = 0);
+ ... (30 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L654-L670` → after: `L698-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L698-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L698-L722) · [Before (L654-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L654-L670)

```diff
-         return function TT(GT) {
-           if (Array.isArray(GT))
-             for (let wT of GT) TT(wT);
-           else if (GT instanceof iT) {
-             if (GT.length != wT) throw new RangeError(`Mismatched change set length (got ${GT.length}, expected ${wT})`);
-             YT(), xT = xT ? xT.compose(GT.map(xT)) : GT
-           } else {
-             let {
-               from: TT,
-               to: xT = TT,
-               insert: oT
-             } = GT;
-             if (TT > xT || TT < 0 || xT > wT) throw new RangeError(`Invalid change range ${TT} to ${xT} (in doc of length ${wT})`);
-             let VT = oT ? "string" == typeof oT ? FT.of(oT.split(NT || eT)) : oT : FT.empty,
-               hT = VT.length;
-             if (TT == xT && 0 == hT) return;
- ... (1 more removed lines; see GitHub link above)
+         return null !== Zp && void 0 !== Zp && Zp.showcase ? {
+           ...Dp,
+           showcase: Zp.showcase
+         } : Dp
+       }), [pp, gp]);
+       if (!op) return {
+         snapshot: Bp,
+         saveShowcase: null,
+         claims: null
+       };
+       const Ip = pp => {
+           const op = Dp.current;
+           op && Op((gp => pp((null === gp || void 0 === gp ? void 0 : gp.over) === op ? gp : {
+             over: op,
+             showcase: null,
+             claimed: []
+ ... (9 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L672-L690` → after: `L724-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L724-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L724-L738) · [Before (L672-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L672-L690)

```diff
-         }(TT), YT(!xT), xT
-       }
-       static empty(TT) {
-         return new iT(TT ? [TT, -1] : [], [])
-       }
-       static fromJSON(TT) {
-         if (!Array.isArray(TT)) throw new RangeError("Invalid JSON representation of ChangeSet");
-         let wT = [],
-           NT = [];
-         for (let dT = 0; dT < TT.length; dT++) {
-           let yT = TT[dT];
-           if ("number" == typeof yT) wT.push(yT, -1);
-           else {
-             if (!Array.isArray(yT) || "number" != typeof yT[0] || yT.some(((TT, wT) => wT && "string" != typeof TT))) throw new RangeError("Invalid JSON representation of ChangeSet");
-             if (1 == yT.length) wT.push(yT[0], 0);
-             else {
- ... (3 more removed lines; see GitHub link above)
+         };
+       return {
+         snapshot: Bp,
+         saveShowcase: async pp => {
+           const gp = await op.saveShowcase(pp);
+           Ip((pp => ({
+             ...pp,
+             showcase: gp
+           })))
+         },
+         claims: {
+           claim: lp,
+           claimAll: () => {
+             var pp;
+             return lp(null !== (pp = null === Bp || void 0 === Bp ? void 0 : Bp.claimable) && void 0 !== pp ? pp : [])
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L701-L704` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L753-L754) · [Before (L701-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L701-L704)

```diff
-       let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == wT && NT <= 0) return;
-       let yT = TT.length - 2;
-       yT >= 0 && NT <= 0 && NT == TT[yT + 1] ? TT[yT] += wT : yT >= 0 && 0 == wT && 0 == TT[yT] ? TT[yT + 1] += NT : dT ? (TT[yT] += wT, TT[yT + 1] += NT) : TT.push(wT, NT)
+       const Zp = [...pp];
+       return gp < Zp.length ? [Zp[op], Zp[gp]] = [Zp[gp], Zp[op]] : Zp.push(...Zp.splice(op, 1)), Zp
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L708-L713` → after: `L758-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L758-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L758-L792) · [Before (L708-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L708-L713)

```diff
-       if (0 == NT.length) return;
-       let dT = wT.length - 2 >> 1;
-       if (dT < TT.length) TT[TT.length - 1] = TT[TT.length - 1].append(NT);
-       else {
-         for (; TT.length < dT;) TT.push(FT.empty);
-         TT.push(NT)
+       let Zp;
+       if ("shelf" === op.from) {
+         if (null === op.badge.face.unlockedAt || "off" === gp) return null;
+         Zp = function(pp, op, gp) {
+           const Zp = pp.findIndex((pp => (0, zp.b)(op, pp))),
+             Tp = [...pp];
+           return -1 !== Zp ? (Tp[Zp] = op.face.key, Op(Tp, Zp, gp)) : (gp < Tp.length ? Tp[gp] = op.face.key : Tp.push(op.face.key), Tp)
+         }(pp, op.badge, gp)
+       } else {
+         if (op.index < 0 || op.index >= pp.length) return null;
+         const {
+           index: Tp
+         } = op;
+         Zp = "off" === gp ? pp.filter(((pp, op) => op !== Tp)) : Op(pp, Tp, gp)
+       }
+       return Zp.length === pp.length && Zp.every(((op, gp) => op === pp[gp])) || Zp.length > Tp.h ? null : Zp
+ ... (19 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L717-L730` → after: `L796-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L796-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L796-L801) · [Before (L717-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L717-L730)

```diff
-     function jT(TT, wT, NT) {
-       let dT = TT.inserted;
-       for (let yT = 0, rT = 0, xT = 0; xT < TT.sections.length;) {
-         let YT = TT.sections[xT++],
-           GT = TT.sections[xT++];
-         if (GT < 0) yT += YT, rT += YT;
-         else {
-           let oT = yT,
-             VT = rT,
-             hT = FT.empty;
-           for (; oT += YT, VT += GT, GT && dT && (hT = hT.append(dT[xT - 2 >> 1])), !(NT || xT == TT.sections.length || TT.sections[xT + 1] < 0);) YT = TT.sections[xT++], GT = TT.sections[xT++];
-           wT(yT, oT, rT, VT, hT), yT = oT, rT = VT
-         }
-       }
+     function rp(pp) {
+       return Up(Cp, "dragging" === pp.phase ? {
+         type: "cancel"
+       } : "pending" === pp.phase ? {
+         type: "release"
+       } : ip)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L734-L750` → after: `L805-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L805-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L805-L928) · [Before (L734-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L734-L750)

```diff
-       let dT = [],
-         yT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
-         rT = new zT(TT),
-         xT = new zT(wT),
-         YT = 0;
-       for (let GT = -1;;) {
-         if (++YT > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
-         if (rT.done && xT.len || xT.done && rT.len) throw new Error("Mismatched change set lengths");
-         if (-1 == rT.ins && -1 == xT.ins) {
-           let TT = Math.min(rT.len, xT.len);
-           cT(dT, TT, -1), rT.forward(TT), xT.forward(TT)
-         } else if (xT.ins >= 0 && (rT.ins < 0 || GT == rT.i || 0 == rT.off && (xT.len < rT.len || xT.len == rT.len && !NT))) {
-           let TT = xT.len;
-           for (cT(dT, xT.ins, -1); TT;) {
-             if (++YT > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
-             let wT = Math.min(rT.len, TT);
- ... (1 more removed lines; see GitHub link above)
+       return Math.hypot(op - pp.startX, gp - pp.startY) > Bp
+     }
+ 
+     function Vp(pp) {
+       return String(pp)
+     }
+     var vp = gp(11882);
+     const Sp = 600,
+       Rp = 150;
+ 
+     function Fp(pp, op) {
+       var gp, Zp, Tp;
+       return "off" === (Tp = null === (gp = document.elementFromPoint(pp, op)) || void 0 === gp || null === (Zp = gp.closest(`[${qp}]`)) || void 0 === Zp ? void 0 : Zp.getAttribute(qp)) || "row" === Tp ? Tp : null !== Tp && void 0 !== Tp && /^\d+$/.test(Tp) ? Number(Tp) : null
+     }
+ 
+     function Ap(pp) {
+ ... (108 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L752-L767` → after: `L930-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L930-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L930-L974) · [Before (L752-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L752-L767)

```diff
-           xT.next()
-         } else {
-           if (!(rT.ins >= 0)) {
-             if (rT.done && xT.done) return yT ? iT.createSet(dT, yT) : ET.create(dT);
-             throw new Error("Mismatched change set lengths")
-           } {
-             let TT = 0,
-               wT = rT.len;
-             for (; wT;) {
-               if (++YT > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
-               if (-1 == xT.ins) {
-                 let NT = Math.min(wT, xT.len);
-                 TT += NT, wT -= NT, xT.forward(NT)
-               } else {
-                 if (!(0 == xT.ins && xT.len < wT)) break;
-                 wT -= xT.len, xT.next()
+         },
+         Wp = pp => {
+           const op = function(pp, op) {
+             switch (op.type) {
+               case "press": {
+                 if ("idle" !== pp.phase) return Up(pp, ip);
+                 const {
+                   pointerId: gp,
+                   x: Zp,
+                   y: Tp
+                 } = op;
+                 return Up({
+                   phase: "pending",
+                   pointerId: gp,
+                   startX: Zp,
+                   startY: Tp,
+ ... (29 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L770-L772` → after: `L1001-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1001-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L1001-L1064) · [Before (L770-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L770-L772)

```diff
-             cT(dT, TT, GT < rT.i ? rT.ins : 0), yT && GT < rT.i && KT(yT, dT, rT.text), GT = rT.i, rT.forward(rT.len - wT)
-           }
-         }
+           }(Bp, pp);
+           Bp = op.state, mp(op.effect)
+         },
+         {
+           signal: cp
+         } = Jp;
+       return window.addEventListener("pointerdown", (pp => {
+         Wp({
+           type: "pointerDown",
+           pointerId: pp.pointerId
+         })
+       }), {
+         capture: !0,
+         signal: cp
+       }), window.addEventListener("pointermove", (pp => {
+         Wp({
+ ... (48 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L776-L795` → after: `L1068-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1068-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L1068-L1107) · [Before (L776-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L776-L795)

```diff
-     function qT(TT, wT) {
-       let NT = [],
-         dT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
-         yT = new zT(TT),
-         rT = new zT(wT),
-         xT = 0;
-       for (let YT = !1;;) {
-         if (++xT > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
-         if (yT.done && rT.done) return dT ? iT.createSet(NT, dT) : ET.create(NT);
-         if (0 == yT.ins) cT(NT, yT.len, 0, YT), yT.next();
-         else if (0 != rT.len || rT.done) {
-           if (yT.done || rT.done) throw new Error("Mismatched change set lengths");
-           {
-             let TT = Math.min(yT.len2, rT.len),
-               wT = NT.length;
-             if (-1 == yT.ins) {
- ... (4 more removed lines; see GitHub link above)
+     function sp(pp, op, gp) {
+       const [Tp, zp] = (0, Zp.useState)(null), [Op, ap] = (0, Zp.useState)(null), [Bp, Ip] = (0, Zp.useState)((() => window.matchMedia("(pointer: fine)").matches)), lp = (0, Zp.useRef)(void 0), bp = (0, Zp.useCallback)((() => {
+         clearTimeout(lp.current), zp(null), ap(null)
+       }), []), jp = function(pp, op) {
+         const gp = (0, Zp.useRef)(op);
+         gp.current = op;
+         const Tp = (0, Zp.useRef)(null),
+           zp = (0, Zp.useCallback)((() => {
+             var pp;
+             null === (pp = Tp.current) || void 0 === pp || pp.dispatch({
+               type: "cancel"
+             })
+           }), []);
+         (0, Zp.useEffect)((() => zp), [zp]);
+         const Op = (0, Zp.useRef)({
+           swiped: !1,
+ ... (24 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L797-L1018` → after: `L1109-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1109-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L1109-L1118) · [Before (L797-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L797-L1018)

```diff
-         } else cT(NT, 0, rT.ins, YT), dT && KT(dT, NT, rT.text), rT.next()
-       }
-     }
-     class zT {
-       constructor(TT) {
-         this.set = TT, this.i = 0, this.next()
-       }
-       next() {
-         let {
-           sections: TT
-         } = this.set;
-         this.i < TT.length ? (this.len = TT[this.i++], this.ins = TT[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
-       }
-       get done() {
-         return -2 == this.ins
-       }
- ... (206 more removed lines; see GitHub link above)
+         }), [pp]);
+         const Dp = (0, Zp.useCallback)((pp => {
+             var op;
+             null !== (op = Tp.current) && void 0 !== op && op.dragging() && pp.cancelable && pp.preventDefault()
+           }), []),
+           ap = (0, Zp.useCallback)((pp => {
+             null === pp || void 0 === pp || pp.addEventListener("touchmove", Dp, {
+               passive: !1
+             })
+           }), [Dp]);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1020-L1065` → after: `L1120-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1120-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L1120-L1129) · [Before (L1020-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L1020-L1065)

```diff
-           create: TT => (TT.values[rT] = NT(TT), 1),
-           update(TT, wT) {
-             if (YT && wT.docChanged || GT && (wT.docChanged || wT.selection) || ZT(TT, oT)) {
-               let wT = NT(TT);
-               if (xT ? !CT(wT, TT.values[rT], dT) : !dT(wT, TT.values[rT])) return TT.values[rT] = wT, 1
-             }
-             return 0
-           },
-           reconfigure: (TT, wT) => {
-             let YT, GT = wT.config.address[yT];
-             if (null != GT) {
-               let yT = Vw(wT, GT);
-               if (this.dependencies.every((NT => NT instanceof vT ? wT.facet(NT) === TT.facet(NT) : !(NT instanceof QT) || wT.field(NT, !1) == TT.field(NT, !1))) || (xT ? CT(YT = NT(TT), yT, dT) : dT(YT = NT(TT), yT))) return TT.values[rT] = yT, 0
-             } else YT = NT(TT);
-             return TT.values[rT] = YT, 1
-           }
- ... (30 more removed lines; see GitHub link above)
+           press: (0, Zp.useCallback)(((op, Zp, zp) => {
+             if (!op.isPrimary || null !== Tp.current) return;
+             if (Op.current.swiped && performance.now() - Op.current.lastScrollAt < Rp) return;
+             const ap = yp(op, Zp, zp, pp.current, Dp, (() => gp.current), (() => {
+               Tp.current === ap && (Tp.current = null)
+             }));
+             Tp.current = ap
+           }), [pp, Dp]),
+           cancel: zp,
+           scrollBlocker: ap
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1067-L1072` → after: `L1131-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1131-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L1131-L1134) · [Before (L1067-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L1067-L1072)

```diff
-         return wT.combine(NT)
-       }
-       return {
-         create(TT) {
-           for (let wT of dT) ow(TT, wT);
-           return TT.values[xT] = YT(TT), 1
+       }(gp, {
+         pickUp: zp,
+         over: (op, gp) => {
+           ap(null !== gp && null !== Dp(pp, op, gp) ? gp : null)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1074-L1077` → after: `L1136-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1136-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L1136-L1138) · [Before (L1074-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L1074-L1077)

```diff
-         update(TT, NT) {
-           if (!ZT(TT, rT)) return 0;
-           let dT = YT(TT);
-           return wT.compare(dT, TT.values[xT]) ? 0 : (TT.values[xT] = dT, 1)
+         drop: (gp, Zp) => {
+           const Tp = null === Zp ? null : Dp(pp, gp, Zp);
+           bp(), null !== Tp && (null === op || void 0 === op || op(Tp))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1079-L1111` → after: `L1140-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1140-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L1140-L1151) · [Before (L1079-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L1079-L1111)

```diff
-         reconfigure(TT, yT) {
-           let rT = ZT(TT, dT),
-             GT = yT.config.facets[wT.id],
-             oT = yT.facet(wT);
-           if (GT && !rT && JT(NT, GT)) return TT.values[xT] = oT, 0;
-           let VT = YT(TT);
-           return wT.compare(VT, oT) ? (TT.values[xT] = oT, 0) : (TT.values[xT] = VT, 1)
-         }
-       }
-     }
-     const tT = vT.define({
-       static: !0
-     });
-     class QT {
-       constructor(TT, wT, NT, dT, yT) {
-         this.id = TT, this.createF = wT, this.updateF = NT, this.compareF = dT, this.spec = yT, this.provides = void 0
- ... (17 more removed lines; see GitHub link above)
+         cancel: bp
+       }), Cp = pp.join("\n"), {
+         cancel: ip
+       } = jp;
+       (0, Zp.useEffect)((() => {
+         ip(), clearTimeout(lp.current), zp(null), ap(null)
+       }), [Cp, ip]);
+       const Up = op => null === Tp ? null : Dp(pp, Tp, op),
+         rp = pp => ({
+           [qp]: Vp(pp),
+           onDragOver: op => {
+             op.currentTarget.contains(op.target) && (op.stopPropagation(), null !== Up(pp) ? (op.preventDefault(), op.dataTransfer.dropEffect = "move", ap(pp)) : ap(null))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1113-L1495` → after: `L1153-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1153-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L1153-L1164) · [Before (L1113-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L1113-L1495)

```diff
-           reconfigure: (TT, NT) => {
-             let dT, yT = TT.facet(tT),
-               rT = NT.facet(tT);
-             return (dT = yT.find((TT => TT.field == this))) && dT != rT.find((TT => TT.field == this)) ? (TT.values[wT] = dT.create(TT), 1) : null != NT.config.address[this.id] ? (TT.values[wT] = NT.field(this), 0) : (TT.values[wT] = this.create(TT), 1)
-           }
-         }
-       }
-       init(TT) {
-         return [this, tT.of({
-           field: this,
-           create: TT
-         })]
-       }
-       get extension() {
-         return this
-       }
- ... (367 more removed lines; see GitHub link above)
+           onDragLeave: op => {
+             (function(pp) {
+               const {
+                 relatedTarget: op,
+                 currentTarget: gp,
+                 clientX: Zp,
+                 clientY: Tp
+               } = pp;
+               if (op instanceof Node) return !gp.contains(op);
+               const zp = gp.getBoundingClientRect();
+               return Zp < zp.left || Zp >= zp.right || Tp < zp.top || Tp >= zp.bottom
+             })(op) && ap((op => op === pp ? null : op))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1497-L1781` → after: `L1166-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1166-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L1166-L1169) · [Before (L1497-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L1497-L1781)

```diff
-           range: aT.cursor(wT.from + TT.length)
-         })))
-       }
-       changeByRange(TT) {
-         let wT = this.selection,
-           NT = TT(wT.Am[0]),
-           dT = this.changes(NT.changes),
-           yT = [NT.range],
-           rT = gw(NT.effects);
-         for (let xT = 1; xT < wT.Am.length; xT++) {
-           let NT = TT(wT.Am[xT]),
-             YT = this.changes(NT.changes),
-             GT = YT.map(dT);
-           for (let TT = 0; TT < xT; TT++) yT[TT] = yT[TT].map(GT);
-           let oT = dT.mapDesc(YT, !0);
-           yT.push(NT.range.map(oT)), dT = dT.compose(GT), rT = uw.mapEffects(rT, GT).concat(uw.mapEffects(gw(NT.effects), oT))
- ... (269 more removed lines; see GitHub link above)
+           onDrop: gp => {
+             gp.preventDefault(), gp.stopPropagation();
+             const Zp = Up(pp);
+             bp(), null !== Zp && (null === op || void 0 === op || op(Zp))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1783-L1954` → after: `L1171-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1171-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L1171-L1198) · [Before (L1783-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L1783-L1954)

```diff
-         }
-         let yT = this.nextLayer.map(TT);
-         return 0 == wT.length ? yT : new pw(NT, wT, yT || pw.empty, dT)
-       }
-       between(TT, wT, NT) {
-         if (!this.isEmpty) {
-           for (let dT = 0; dT < this.chunk.length; dT++) {
-             let yT = this.chunkPos[dT],
-               rT = this.chunk[dT];
-             if (wT >= yT && TT <= yT + rT.length && !1 === rT.between(yT, TT - yT, wT - yT, NT)) return
-           }
-           this.nextLayer.between(TT, wT, NT)
-         }
-       }
-       iter() {
-         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
- ... (156 more removed lines; see GitHub link above)
+         }),
+         {
+           press: dp,
+           scrollBlocker: vp
+         } = jp,
+         Sp = (0, Zp.useCallback)((pp => ({
+           ref: vp,
+           draggable: Bp,
+           onPointerDown: op => {
+             Ip("mouse" === op.pointerType), "mouse" !== op.pointerType && dp(op.nativeEvent, op.currentTarget, pp)
+           },
+           onDragStart: op => {
+             ! function(pp) {
+               pp.dataTransfer.effectAllowed = "move", pp.dataTransfer.setData("text/plain", "")
+             }(op), clearTimeout(lp.current), lp.current = setTimeout((() => {
+               zp(pp)
+ ... (12 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1956-L2071` → after: `L1200-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1200-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L1200-L1221) · [Before (L1956-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L1956-L2071)

```diff
-         }
-       }
-       setRangeIndex(TT) {
-         if (TT == this.layer.chunk[this.chunkIndex].value.length) {
-           if (this.chunkIndex++, this.skip)
-             for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
-           this.rangeIndex = 0
-         } else this.rangeIndex = TT
-       }
-       nextChunk() {
-         this.chunkIndex++, this.rangeIndex = 0, this.next()
-       }
-       compare(TT) {
-         return this.from - TT.from || this.startSide - TT.startSide || this.rank - TT.rank || this.to - TT.to || this.endSide - TT.endSide
-       }
-     }
- ... (100 more removed lines; see GitHub link above)
+         }), [Sp]);
+       return {
+         shelfBadge: pp => null !== op && null !== pp.face.unlockedAt ? Fp(pp) : void 0,
+         slot: (pp, gp) => ({
+           props: null === op ? {} : {
+             ...gp ? Sp({
+               from: "showcase",
+               index: pp
+             }) : {},
+             ...rp(pp)
+           },
+           dragged: "showcase" === (null === Tp || void 0 === Tp ? void 0 : Tp.from) && Tp.index === pp,
+           target: null !== Up(pp),
+           over: Op === pp
+         }),
+         row: () => null === op ? {} : {
+ ... (6 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L2073-L2143` → after: `L1223-L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1223-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/337.js#L1223-L1224) · [Before (L2073-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/337.js#L2073-L2143)

```diff
-         }
-         if (NT) {
-           this.openStart = 0;
-           for (let wT = NT.length - 1; wT >= 0 && NT[wT] < TT; wT--) this.openStart++
-         }
-       }
-       activeForPoint(TT) {
-         if (!this.active.length) return this.active;
-         let wT = [];
-         for (let NT = this.active.length - 1; NT >= 0 && !(this.activeRank[NT] < this.pointRank); NT--)(this.activeTo[NT] > TT || this.activeTo[NT] == TT && this.active[NT].endSide >= this.point.endSide) && wT.push(this.active[NT]);
-         return wT.reverse()
-       }
-       openEnd(TT) {
-         let wT = 0;
-         for (let NT = this.activeTo.length - 1; NT >= 0 && this.activeTo[NT] > TT; NT--) wT++;
-         return wT
- ... (55 more removed lines; see GitHub link above)
+         },
+         off: () => null === op ? {} : rp("off")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4-L11` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/338.js#L4) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/338.js#L4-L11)

```diff
-   53453: TT => {
-     function wT(TT) {
-       var wT = new Error("Cannot find module '" + TT + "'");
-       throw wT.code = "MODULE_NOT_FOUND", wT
-     }
-     wT.keys = () => [], wT.resolve = wT, wT.id = 53453, TT.exports = wT
-   },
-   53514: (TT, wT, NT) => {
+   43438: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L14` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/338.js#L7-L8) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/338.js#L14)

```diff
-       e: () => yT
+       g: () => Op,
+       h: () => zp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L16` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/338.js#L10-L13) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/338.js#L16)

```diff
-     const dT = "Sends one question to the AI",
+     const Zp = 5e3;
+     let Tp = null;
+ 
+     function zp(pp) {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L18-L19` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/338.js#L15-L16) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/338.js#L18-L19)

```diff
-         title: dT,
-         "data-asks-ai": !0
+         key: pp,
+         atMs: performance.now()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L21-L3011` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/338.js#L18) · [Before (L21-L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/338.js#L21-L3011)

```diff
-   },
-   53427: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => dT
-     });
-     const dT = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
- 
- ... (2975 more removed lines; see GitHub link above)
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3013-L3022` → after: `L20-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/338.js#L20-L22) · [Before (L3013-L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/338.js#L3013-L3022)

```diff
- 	// Kickback
- 	kickbackDecreaseRate: number
- 	minKickback?: number
- 	maxKickback?: number
- 	kickbackRate?: number
- }
- type NonOverridableStats =
- 	// Precomputed values
- 	| "msPerRound"
- 	| "msPerRoundTouchScreen"
+     function Op() {
+       return Tp && performance.now() - Tp.atMs < Zp ? Tp.key : null
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3024-L3146` → after: `L24-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L24-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/338.js#L24-L106) · [Before (L3024-L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/338.js#L3024-L3146)

```diff
- 	// These two don't even work lol
- 	// TODO: Fix them
- 	| "tagSpeedMult"
- 	| "subsequentTagSpeedReductionScalar"
- type GunCategory = (_TypeOf["gunCategories"])[number]
- type WeaponComboInfo = Readonly<{
- 	comboWindowMs: number
- 	comboMultipliers: readonly number[]
- 	backstabAngle?: number // If present, hitting an enemy from behind within this angle (radians) skip to end of combo
- }>
- type AnyMetadataItem = Partial<BlockMetadataItem & NonBlockMetadataItem>
- type CustomItemStat = (_TypeOf["customItemStats"])[number]
- type InvenItem = { name: string; amount: number | null; attributes: ItemAttributes; typeObj: any }
- type RecipesForItem = RecursiveReadonly<
- 	{
- 		requires: { items: ItemName[]; amt: number }[]
- ... (107 more removed lines; see GitHub link above)
+     function Dp() {
+       Tp = null
+     }
+   },
+   44586: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       LegacyAchievementsMenuBody: () => yp,
+       LegacyAchievementsTabLabel: () => Vp,
+       LegacyAchievementsTabShown: () => Fp,
+       default: () => Sp
+     });
+     gp(41039);
+     var Zp = gp(64),
+       Tp = gp(432),
+       zp = gp(1401),
+       Op = gp(1415),
+ ... (67 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3148-L3150` → after: `L108-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L108-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/338.js#L108-L128) · [Before (L3148-L3150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/338.js#L3148-L3150)

```diff
- 	// If a mob drops an item, then we choose a random amount within these bounds.
- 	dropMinAmount?: number
- 	dropMaxAmount?: number
+     function Rp(pp) {
+       let {
+         failed: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, Dp.D)();
+       return (0, rp.jsx)("div", {
+         className: "AchievementsMenu",
+         children: (0, rp.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, rp.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: op && (0, rp.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: gp("achievements:loadFailed")
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3152-L4090` → after: `L130-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L130-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/338.js#L130-L145) · [Before (L3152-L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/338.js#L3152-L4090)

```diff
- 	// If true, the item will "burst" out of the mob rather than just dropping.
- 	applyBurstImpulseToDrop?: boolean
- }>
- type MobBurstAttackInfo = Readonly<{
- 	burstAttackIntervals: readonly number[]
- }>
- type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
- type MobWarpTargetSpecialAttackInfo = Readonly<{
- 	cooldown: number
- 	range: number
- 	sound: string | null
- 	delay: number
- 	minDestinationRadius: number
- 	maxDestinationRadius: number
- 	swingArm: boolean
- 	particleOpts: TempMobParticleOpts | null
- ... (923 more removed lines; see GitHub link above)
+     function Fp(pp) {
+       let {
+         children: op
+       } = pp;
+       const {
+         hidden: gp
+       } = (0, Ip.f)(), Dp = (0, Op.t)((0, zp.h)()), ap = !0 === gp && Dp === Tp.D;
+       return (0, Zp.useEffect)((() => {
+         ap && zp.b.openPage(Tp.t.SETTINGS)
+       }), [ap]), !0 === gp ? null : (0, rp.jsx)(rp.Fragment, {
+         children: op
+       })
+     }
+     async function Ap(pp) {
+       if (!Bp.achievementClientState.setShowcase(pp)) throw new Error("The showcase request wasn't sent")
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4348-L4349` → after: `L148-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L148-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/338.js#L148-L191) · [Before (L4348-L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/338.js#L4348-L4349)

```diff
-       var wT = new Error("Cannot find module '" + TT + "'");
-       throw wT.code = "MODULE_NOT_FOUND", wT
+       let {
+         snapshot: op,
+         canChange: gp,
+         saveShowcase: Zp = (gp ? Ap : null),
+         claims: Tp = (gp ? vp : null),
+         friends: zp,
+         openOnKey: Op = null
+       } = pp;
+       const {
+         t: ap
+       } = (0, Dp.D)(), Bp = {
+         claims: Tp,
+         saveShowcase: Zp,
+         rarities: (0, Ip.e)(),
+         friends: zp
+       };
+ ... (28 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4351-L4360` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/338.js#L193) · [Before (L4351-L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/338.js#L4351-L4360)

```diff
-     wT.keys = () => [], wT.resolve = wT, wT.id = 53501, TT.exports = wT
-   },
-   53445: () => {},
-   53491: () => {},
-   53470: () => {},
-   53504: () => {},
-   53484: () => {},
-   53476: () => {},
-   53464: () => {},
-   53495: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/339.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/339.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/339.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/339.js#L4-L6)

```diff
-   53436: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => dT
+   43445: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       BloxdInformation: () => jp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L8-L7378` → after: `L8-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L8-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/339.js#L8-L152) · [Before (L8-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/339.js#L8-L7378)

```diff
-     const dT = String.raw`interface Map<K, V> {
-     clear(): void;
-     /**
-      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
-      */
-     delete(key: K): boolean;
-     /**
-      * Executes a provided function once per each key/value pair in the Map, in insertion order.
-      */
-     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
-     /**
-      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
-      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
-      */
-     get(key: K): V | undefined;
-     /**
- ... (7355 more removed lines; see GitHub link above)
+     var Zp = gp(1521),
+       Tp = gp(64),
+       zp = gp(106),
+       Op = gp(1954),
+       Dp = gp(848),
+       ap = gp(1875),
+       Bp = gp(1620);
+     const Ip = (0, Tp.lazy)((() => Promise.all([gp.e(164), gp.e(709)]).then((() => gp(9195))))),
+       lp = (0, Tp.lazy)((() => gp.e(167).then((() => gp(9204)))));
+ 
+     function bp() {
+       return (0, Bp.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, Bp.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+ ... (129 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4-L16` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/340.js#L4-L7) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/340.js#L4-L16)

```diff
-   53440: (TT, wT, NT) => {
-     function dT() {
-       return dT = Object.assign ? Object.assign.bind() : function(TT) {
-         for (var wT = 1; wT < arguments.length; wT++) {
-           var NT = arguments[wT];
-           for (var dT in NT)({}).hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
-         }
-         return TT
-       }, dT.apply(null, arguments)
-     }
-     NT.d(wT, {
-       b: () => mT,
-       d: () => YT
+   43449: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       blankPhotoCode: () => ap,
+       reportBlankPhoto: () => Bp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L18-L33` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/340.js#L9-L13) · [Before (L18-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/340.js#L18-L33)

```diff
-     var yT = !1;
-     try {
-       yT = "undefined" !== typeof localStorage
-     } catch (BT) {}
-     var rT = "undefined" !== typeof process,
-       xT = yT && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || rT && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(TT) {
-         return ""
-       };
+     var Zp = gp(2397),
+       Tp = gp(1678),
+       zp = gp(106),
+       Op = gp(1008),
+       Dp = gp(6564);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L36-L116` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/340.js#L16) · [Before (L36-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/340.js#L36-L116)

```diff
-       void 0 === yT && (yT = {});
-       var xT = dT({}, VT(NT), yT),
-         YT = function(TT, wT, NT, yT, rT) {
-           var xT = [].concat(wT),
-             YT = WT(TT, NT, yT),
-             GT = YT.compilerHost,
-             oT = YT.updateFile,
-             VT = YT.deleteFile,
-             hT = new Map,
-             mT = 0,
-             BT = dT({}, GT, {
-               getProjectVersion: function() {
-                 return mT.toString()
-               },
-               getCompilationSettings: function() {
-                 return NT
- ... (65 more removed lines; see GitHub link above)
+       return `${pp}-${op}-${null===gp?"noloss":gp>=Zp?"loss_photo":`loss_${(0,Dp.i)(Zp-gp)}`}-${Tp}`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L119-L229` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/340.js#L19-L24) · [Before (L119-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/340.js#L119-L229)

```diff
-     function GT(TT) {
-       throw new Error("Method '" + TT + "' is not implemented.")
-     }
- 
-     function oT(TT, wT) {
-       return function() {
-         for (var NT = arguments.length, dT = new Array(NT), yT = 0; yT < NT; yT++) dT[yT] = arguments[yT];
-         var rT = wT.apply(void 0, dT),
-           YT = "string" === typeof rT ? rT.slice(0, 80) + "..." : rT;
-         return xT.apply(void 0, ["> " + TT].concat(dT)), xT("< " + YT), rT
-       }
-     }
-     var VT = function(TT) {
-         return dT({}, TT.getDefaultCompilerOptions(), {
-           jsx: TT.JsxEmit.React,
-           strict: !0,
- ... (95 more removed lines; see GitHub link above)
+     function Bp(pp, op, gp, Dp) {
+       var Bp, Ip;
+       const lp = (0, zp.getOperatingSystem)(),
+         bp = "ios" === lp ? `ios_${(0,Op.b)()}` : lp,
+         jp = ap(null !== (Bp = null === (Ip = (0, Tp.N)().gameRender()) || void 0 === Ip ? void 0 : Ip.renderer) && void 0 !== Bp ? Bp : "unknown", bp, Dp, gp, op);
+       (0, Zp.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${pp} times on ${(0,zp.getBrowserName)()}, then ${op}`), jp)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L4-L122517` → after: `L4-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L4-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/341.js#L4-L62) · [Before (L4-L122517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/341.js#L4-L122517)

```diff
-   53460: (TT, wT, NT) => {
-     var dT = "/index.js",
-       yT = {};
-     (TT => {
-       var wT = Object.defineProperty,
-         yT = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (TT, NT) => {
-           for (var dT in NT) wT(TT, dT, {
-             get: NT[dT],
-             enumerable: !0
-           })
-         }),
-         rT = {};
-       yT(rT, {
-         ANONYMOUS: () => C9,
-         AccessFlags: () => or,
-         AssertionLevel: () => MN,
- ... (122498 more removed lines; see GitHub link above)
+   43456: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       ShaderPackCategory: () => Lp
+     });
+     var Zp = gp(64),
+       Tp = gp(1954),
+       zp = gp(1521),
+       Op = gp(106),
+       Dp = gp(9287),
+       ap = gp(1064),
+       Bp = gp(5604),
+       Ip = gp(9314),
+       lp = gp(9303),
+       bp = gp(5617),
+       jp = gp(9309),
+       qp = gp(5626),
+ ... (43 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L122519-L122523` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/341.js#L64-L65) · [Before (L122519-L122523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/341.js#L122519-L122523)

```diff
-       function qfT(TT, wT, NT) {
-         for (const dT of dN(TT) ? TT : TT.projects) NT(dT, wT);
-         !dN(TT) && TT.symLinkedProjects && TT.symLinkedProjects.forEach(((TT, wT) => {
-           for (const dT of TT) NT(dT, wT)
-         }))
+       function go(pp, op, Zp) {
+         (0, Vp.h)(pp, op, (0, Bp.e)(), Zp) && ((0, Bp.g)(), gp(ip.m))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L122525-L122568` → after: `L67-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L67-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/341.js#L67-L74) · [Before (L122525-L122568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/341.js#L122525-L122568)

```diff
- 
-       function zfT(TT, wT, NT, dT, yT, rT, xT) {
-         const YT = new Map,
-           GT = wN();
-         GT.enqueue({
-           project: wT,
-           location: NT
-         }), qfT(TT, NT.fileName, ((TT, wT) => {
-           const dT = {
-             fileName: wT,
-             pos: NT.pos
-           };
-           GT.enqueue({
-             project: TT,
-             location: dT
-           })
- ... (28 more removed lines; see GitHub link above)
+       async function Zo(pp, op) {
+         Qp(!0), fp(pp), po(null), (0, qp.noteShaderPackChosen)();
+         try {
+           await op()
+         } catch (gp) {
+           console.error("Failed to change the shader pack", gp), po(Lp("shaderPack:unexpectedError"))
+         } finally {
+           Qp(!1), fp(null)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L122570-L122592` → after: `L76-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L76-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/341.js#L76-L87) · [Before (L122570-L122592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/341.js#L122570-L122592)

```diff
-         return 1 === YT.size ? Mw(YT.values()) : YT;
- 
-         function BT(TT, wT) {
-           const NT = rT(TT, wT);
-           if (!NT || !xT) return NT;
-           for (const dT of NT) xT(dT, (wT => {
-             const NT = oT.getOriginalLocationEnsuringConfiguredProject(TT, wT);
-             if (!NT) return;
-             const dT = oT.getScriptInfo(NT.fileName);
-             for (const TT of dT.containingProjects) TT.isOrphan() || YT.has(TT) || GT.enqueue({
-               project: TT,
-               location: NT
-             });
-             const yT = oT.getSymlinkedProjects(dT);
-             yT && yT.forEach(((TT, wT) => {
-               for (const dT of TT) dT.isOrphan() || YT.has(dT) || GT.enqueue({
- ... (7 more removed lines; see GitHub link above)
+       }(0, Zp.useEffect)((() => {
+         let pp = !1;
+         return async function() {
+           const op = (0, Op.hasUsableWebGpuAdapter)(),
+             [gp, Zp] = await Promise.all([(0, bp.c)(), (0, Ip.loadOwnShaderPack)()]);
+           if (pp) return;
+           np(gp), mp(Zp), hp(!0), Qp(!1);
+           const Tp = null !== gp ? (0, Dp.loadPageShaderPackCompiler)() : null,
+             zp = await op;
+           if (pp) return;
+           wp(zp), zp || (0, Ap.d)().then((op => {
+             pp || Yp(op)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L122594-L122630` → after: `L89-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L89-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/341.js#L89-L100) · [Before (L122594-L122630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/341.js#L122594-L122630)

```diff
-           return NT
-         }
-       }
- 
-       function sfT(TT, wT) {
-         if (wT.containsFile(fMT(TT.fileName)) && !pfT(wT, TT)) return TT
-       }
- 
-       function afT(TT, wT, NT, dT) {
-         const yT = sfT(TT, wT);
-         if (yT) return yT;
-         const rT = NT();
-         if (rT && wT.containsFile(fMT(rT.fileName))) return rT;
-         const xT = dT();
-         return xT && wT.containsFile(fMT(xT.fileName)) ? xT : void 0
-       }
- ... (21 more removed lines; see GitHub link above)
+           const ap = await Tp;
+           if (pp) return;
+           if (cp(ap), null === gp || null === ap) return;
+           const Bp = await (0, jp.withCurrentPreset)(gp, ap),
+             qp = zp && !(0, Rp.c)() && (0, Ip.shaderPackNeedsCheck)(Bp, ap) ? await (0, lp.e)(Bp, ap) : Bp;
+           pp || qp === gp || np((pp => pp === gp ? qp : pp))
+         }().catch((op => {
+           console.error("Failed to load the stored shader pack", op), pp || po(Lp("shaderPack:unexpectedError"))
+         })).finally((() => {
+           pp || (Qp(!1), hp(!1))
+         })), () => {
+           pp = !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L122632-L124002` → after: `L102-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L102-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/341.js#L102-L133) · [Before (L122632-L124002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/341.js#L122632-L124002)

```diff
-       }
- 
-       function JfT(TT, wT) {
-         return t_(TT, wT.getSourceMapper(), (TT => wT.projectService.fileExists(TT)))
-       }
- 
-       function OfT(TT, wT) {
-         return Q_(TT, wT.getSourceMapper(), (TT => wT.projectService.fileExists(TT)))
-       }
- 
-       function CfT(TT, wT) {
-         return H_(TT, wT.getSourceMapper(), (TT => wT.projectService.fileExists(TT)))
-       }
-       var ZfT = ["openExternalProject", "openExternalProjects", "closeExternalProject", "synchronizeProjectList", "emit-output", "compileOnSaveAffectedFileList", "compileOnSaveEmitFile", "compilerOptionsDiagnostics-full", "encodedSemanticClassifications-full", "semanticDiagnostic … [truncated]
-         IfT = [...ZfT, "definition", "definition-full", "definitionAndBoundSpan", "definitionAndBoundSpan-full", "typeDefinition", "implementation", "implementation-full", "references", "references-full", "rename", "renameLocations-full", "rename-full", "quickinfo", "quickinfo-fu … [truncated]
-         tfT = class TT {
- ... (1355 more removed lines; see GitHub link above)
+       }), []);
+       const To = null !== ep && void 0 !== ep ? ep : xp ? null : (0, Vp.j)(Mp),
+         zo = Jp(Mp),
+         Oo = null !== zo && void 0 !== zo ? zo : Xp,
+         Do = {
+           checking: Ep,
+           webGpuUsable: Gp,
+           changePending: (0, Bp.e)(),
+           compiler: Wp,
+           t: Lp
+         };
+       return (0, yp.jsxs)("div", {
+         className: "ShaderPackCategory SettingsMenuRightInner",
+         children: [(0, yp.jsx)("div", {
+           className: "ShaderPackIntro",
+           children: Lp("shaderPack:intro")
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L124004-L124043` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/341.js#L135-L136) · [Before (L124004-L124043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/341.js#L124004-L124043)

```diff
-               }));
-             if ("completions" === wT) return xT.metadata && (GT.metadata = xT.metadata), GT;
-             return {
-               ...xT,
-               optionalReplacementSpan: xT.optionalReplacementSpan && HfT(xT.optionalReplacementSpan, yT),
-               entries: GT
-             }
-           }
-           getCompletionEntryDetails(TT, wT) {
-             const {
-               file: NT,
-               project: dT
-             } = this.getFileAndProject(TT), yT = this.projectService.getScriptInfoForNormalizedPath(NT), rT = this.XM(TT, yT), xT = dT.projectService.getFormatCodeOptions(NT), YT = !!this.getPreferences(NT).displayPartsForJSDoc, GT = sT(TT.entryNames, (TT => {
-               const {
-                 name: wT,
-                 source: yT,
- ... (24 more removed lines; see GitHub link above)
+                 if (!await (0, Ip.switchShaderPack)(gp, op)) return void po(Lp("shaderPack:saveFailed"));
+                 "low" === pp && (0, qp.noteLowPresetChosen)();
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L124045-L124194` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/341.js#L138) · [Before (L124045-L124194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/341.js#L124045-L124194)

```diff
-                 yT.push(...KT(TT, (TT => dT(TT, rT))))
-               })), Tw(yT, uN)
-             }(NT, (TT => this.projectService.getScriptInfoForPath(TT)), wT, ((TT, wT) => {
-               if (!TT.compileOnSaveEnabled || !TT.languageServiceEnabled || TT.isOrphan()) return;
-               const NT = TT.getCompilationSettings();
-               return NT.noEmit || JP(wT.fileName) && ! function(TT) {
-                 return iX(TT) || !!TT.emitDecoratorMetadata
-               }(NT) ? void 0 : {
-                 projectFileName: TT.getProjectName(),
-                 fileNames: TT.getCompileOnSaveAffectedFileList(wT),
-                 projectUsesOutFile: !!NT.outFile
-               }
-             })) : DMT
-           }
-           emitFile(TT) {
-             const {
- ... (134 more removed lines; see GitHub link above)
+                 null !== Zp && mp(Zp), np(gp), go(tp ? null : Mp, gp, op)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L124196-L125577` → after: `L140-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L140-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/341.js#L140-L203) · [Before (L124196-L125577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/341.js#L124196-L125577)

```diff
-             } : TT => {
-               let {
-                 navigateToItems: wT
-               } = TT;
-               return wT
-             })
-           }
-           getFullNavigateToItems(TT) {
-             const {
-               currentFileOnly: wT,
-               searchValue: NT,
-               maxResultCount: dT,
-               projectFileName: yT
-             } = TT;
-             if (wT) {
-               Ad.assertIsDefined(TT.file);
- ... (1366 more removed lines; see GitHub link above)
+             }(pp) : null !== Xp ? Zo("custom", (async () => {
+               const pp = null !== Wp && void 0 !== Wp ? Wp : await (0, Dp.loadPageShaderPackCompiler)();
+               cp(pp);
+               const op = await (0, Ip.restoreOwnShaderPack)(pp);
+               if (null !== op) {
+                 if (mp(null), np(op), go(Mp, op, pp), Gp && null !== pp && (0, Ip.shaderPackNeedsCheck)(op, pp)) {
+                   hp(!0);
+                   try {
+                     const gp = await (0, lp.e)(op, pp);
+                     np((pp => pp === op ? gp : pp))
+                   } finally {
+                     hp(!1)
+                   }
+                 }
+               } else po(Lp("shaderPack:saveFailed"))
+             })) : kp(Cp.Q))
+ ... (48 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L125579-L125586` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/341.js#L205) · [Before (L125579-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/341.js#L125579-L125586)

```diff
-     })({
-       get exports() {
-         return yT
-       },
-       set exports(wT) {
-         yT = wT, TT.exports && (TT.exports = wT)
-       }
-     })
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/342.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/342.js#L4)

```diff
-   53755: (TT, wT, NT) => {
+   43530: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/342.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/342.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => oT
+       c: () => np
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8-L11` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/342.js#L8-L28) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/342.js#L8-L11)

```diff
-     var dT = NT(4075),
-       yT = NT(40643),
-       rT = NT(53460),
-       xT = NT.n(rT);
+     var Zp = gp(64),
+       Tp = gp(6752),
+       zp = gp(1521),
+       Op = gp(2670),
+       Dp = gp(2153),
+       ap = gp(1981),
+       Bp = gp(5366),
+       Ip = gp(1954),
+       lp = gp(1962),
+       bp = gp(2552),
+       jp = gp(41567),
+       qp = gp(41580),
+       Cp = gp(41575),
+       ip = gp(41572),
+       Up = gp(3017),
+       rp = gp(43498),
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L14-L22` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/342.js#L31-L33) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/342.js#L14-L22)

```diff
-       return xT().isImportDeclaration(TT) && xT().isStringLiteral(TT.moduleSpecifier) && function(TT) {
-         const wT = TT.importClause;
-         if (!wT) return !0;
-         if (wT.isTypeOnly) return !1;
-         const NT = wT.namedBindings;
-         return !(NT && !xT().isNamespaceImport(NT)) || !!wT.name || NT.elements.some((TT => !TT.isTypeOnly))
-       }(TT) || xT().isExportDeclaration(TT) && TT.moduleSpecifier && xT().isStringLiteral(TT.moduleSpecifier) && function(TT) {
-         return !TT.isTypeOnly && (!TT.exportClause || !xT().isNamedExports(TT.exportClause) || 0 === TT.exportClause.elements.length || TT.exportClause.elements.some((TT => !TT.isTypeOnly)))
-       }(TT) ? TT.moduleSpecifier.text : xT().isImportEqualsDeclaration(TT) && !TT.isTypeOnly && xT().isExternalModuleReference(TT.moduleReference) && TT.moduleReference.expression && xT().isStringLiteral(TT.moduleReference.expression) ? TT.moduleReference.expression.text : xT().i … [truncated]
+       const op = new Set;
+       for (const gp of pp) op.add(gp.toLowerCase());
+       return op
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L25-L57` → after: `L40-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L40-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/342.js#L40-L211) · [Before (L25-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/342.js#L25-L57)

```diff
-     function GT(TT, wT, NT) {
-       if (!wT.startsWith("./") && !wT.startsWith("../")) return;
-       const yT = ((TT.includes("/") ? TT.slice(0, TT.lastIndexOf("/") + 1) : "") + wT).split("/"),
-         rT = [];
-       for (const dT of yT)
-         if ("" !== dT && "." !== dT)
-           if (".." !== dT) rT.push(dT);
-           else {
-             if (0 === rT.length) return;
-             rT.pop()
-           } const xT = rT.join("/");
-       for (const YT of [xT, `${xT}.ts`, `${xT}.js`])
-         if (YT in NT && !(0, dT.m)(YT)) return YT
-     }
- 
-     function oT(TT) {
- ... (17 more removed lines; see GitHub link above)
+     function Lp(pp) {
+       var op, gp;
+       let {
+         state: Tp,
+         lobbyName: ap,
+         listed: Ip,
+         isListed: lp,
+         Qv: bp,
+         Qy: jp,
+         statusOf: qp
+       } = pp;
+       const {
+         t: Cp,
+         selectedLanguage: Up
+       } = (0, zp.D)(), rp = (0, Dp.m)(), Lp = (0, Op.i)("players"), kp = null === Lp.localId ? null : null !== (op = null === (gp = Lp.byId[Lp.localId]) || void 0 === gp ? void 0 : gp.name) && void 0 !== op ? op : null, Mp = (0, Zp.useMemo)((() => (0, ip.i)(rp.friends, ap, Tp.her … [truncated]
+         let {
+ ... (156 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L59` → after: `L213-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L213-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/342.js#L213-L243) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/342.js#L59)

```diff
-             xT().forEachChild(oT, VT)
+           })]
+         }), Op("colour")]
+       })
+     }
+ 
+     function Mp(pp) {
+       let {
+         value: op,
+         ariaLabel: gp,
+         onSave: Tp
+       } = pp;
+       const zp = (0, Zp.useRef)(null),
+         Op = (0, Zp.useRef)({
+           value: op,
+           onSave: Tp
+         });
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L61-L63` → after: `L245-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L245-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/342.js#L245-L495) · [Before (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/342.js#L61-L63)

```diff
-         VT(oT)
-       }
-       return [...wT].sort()
+         return pp.addEventListener("change", op), () => {
+           pp.removeEventListener("change", op), Bp(pp)
+         }
+       }), []), (0, Jp.jsx)("input", {
+         ref: zp,
+         type: "color",
+         className: "LobbyManageColour",
+         defaultValue: op,
+         "aria-label": gp,
+         onInput: () => {
+           ap.current = !0
+         },
+         onBlur: pp => {
+           Bp(pp.currentTarget)
+         }
+       })
+ ... (235 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L66` → after: `L498-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L498-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/342.js#L498-L513) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/342.js#L66)

```diff
-   53501: TT => {
+   43522: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => jp,
+       h: () => bp,
+       i: () => qp
+     });
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(1521),
+       Dp = gp(2552),
+       ap = gp(2279),
+       Bp = gp(5366),
+       Ip = gp(1875),
+       lp = gp(1620);
+ 
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L68-L69` → after: `L515-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L515-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/342.js#L515-L615) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/342.js#L68-L69)

```diff
-       var wT = new Error("Cannot find module '" + TT + "'");
-       throw wT.code = "MODULE_NOT_FOUND", wT
+       let {
+         status: op
+       } = pp;
+       return (0, lp.jsx)("span", {
+         className: zp()("LobbyManageStatus", {
+           LobbyManageStatusRefused: !op.ok
+         }),
+         children: (0, lp.jsx)(Dp.d, {
+           text: op.text
+         })
+       })
+     }
+ 
+     function jp(pp) {
+       let {
+         names: op,
+ ... (85 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L73-L79` → after: `L618-L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L618-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/342.js#L618-L1396) · [Before (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/342.js#L73-L79)

```diff
-   53491: () => {},
-   53470: () => {},
-   53504: () => {},
-   53484: () => {},
-   53476: () => {},
-   53464: () => {},
-   53495: () => {}
+   43510: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => yp
+     });
+     var Zp = gp(64),
+       Tp = gp(1521),
+       zp = gp(2670),
+       Op = gp(5366),
+       Dp = gp(1954),
+       ap = gp(1875),
+       Bp = gp(41327),
+       Ip = gp(1981),
+       lp = gp(5219),
+       bp = gp(5373),
+       jp = gp(41588),
+       qp = gp(5319),
+ ... (763 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 1. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/343.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/343.js#L4-L6)

```diff
-   53522: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       default: () => fT
+   44392: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => lp,
+       g: () => Zp,
+       k: () => Bp,
+       l: () => Tp,
+       o: () => Op,
+       s: () => Dp,
+       u: () => ap
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L8-L23` → after: `L14-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L14-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/343.js#L14-L168) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/343.js#L8-L23)

```diff
-     var dT = NT(78),
-       yT = NT(7190),
-       rT = NT(2139),
-       xT = NT(1318),
-       YT = NT.n(xT),
-       GT = NT(1828),
-       oT = NT(1414),
-       VT = NT(7164),
-       hT = NT(7177),
-       mT = NT(7185),
-       WT = NT(1513);
- 
-     function BT(TT) {
-       return TT.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
-     }
-     VT.b.registerLanguage("javascript", hT.c), VT.b.registerLanguage("typescript", mT.b);
+     const Zp = 1.001,
+       Tp = .501,
+       zp = .025,
+       Op = .75,
+       Dp = .375,
+       ap = 1 - (1 - Op) / (1 - Dp);
+     const Bp = .08,
+       Ip = 4;
+ 
+     function lp() {
+       const pp = Tp,
+         op = zp,
+         gp = pp - op / 2,
+         Zp = (2 * pp - 2 * op) / (2 * Ip - 1),
+         Op = [];
+       for (const Tp of [-gp, gp])
+ ... (139 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L26-L27` → after: `L171-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L171-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/343.js#L171-L209) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/343.js#L26-L27)

```diff
-       const NT = BT(TT).replace(/"/g, "&quot;");
-       return `<button type="button" class="DocsCopyButton ${wT}" title="${NT}" aria-label="${NT}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
+       return 1e3 * (null !== op && void 0 !== op ? op : 0) / pp.opMs
+     }
+ 
+     function vp(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const gp = Vp(dp["Coolant Mixer"], lp) * op;
+       return pp <= 0 ? 0 : Math.ceil(pp / gp - 1e-9)
+     }
+     const Sp = "baf2Water",
+       Rp = "baf2WaterRequest"
+   },
+   44424: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Gp,
+       h: () => wp
+     });
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L31-L39` → after: `L213-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L213-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/343.js#L213-L340) · [Before (L31-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/343.js#L31-L39)

```diff
-       const NT = [],
-         dT = TT.toLowerCase(),
-         yT = wT.toLowerCase();
-       let rT = 0;
-       for (; rT < TT.length;) {
-         const xT = dT.indexOf(yT, rT);
-         if (-1 === xT) {
-           NT.push(TT.slice(rT));
-           break
+       return pp[0] === op[0] && pp[1] === op[1]
+     }
+ 
+     function bp(pp, op) {
+       return pp[0] * op[0] + pp[1] * op[1] === 0
+     }
+     const jp = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+     var qp = gp(12451);
+ 
+     function Cp(pp, op, gp, Zp, Tp) {
+       return op < qp.r || op >= qp.r + qp.t || Math.floor(pp / qp.z) === Math.floor(Zp / qp.z) && Math.floor(gp / qp.z) === Math.floor(Tp / qp.z)
+ ... (112 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L41-L45` → after: `L342-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L342-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/343.js#L342-L528) · [Before (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/343.js#L41-L45)

```diff
-         xT > rT && NT.push(TT.slice(rT, xT)), NT.push((0, WT.jsx)("mark", {
-           className: "DocsHighlight",
-           children: TT.slice(xT, xT + wT.length)
-         }, xT)), rT = xT + wT.length
-       }
+       }
+       stairsAt(pp, op, gp, Zp) {
+         const Tp = pp(op, gp, Zp);
+         return this.handles(Tp) ? this.stairsOf(Tp) : null
+       }
+       cornerAt(pp, op, gp, Zp, Tp) {
+         let {
+           rot: zp,
+           half: Op
+         } = Tp;
+         const Dp = Bp[zp],
+           ap = Tp => {
+             let [Dp, ap] = Tp;
+             const Bp = this.stairsAt(pp, op + Dp, gp, Zp + ap);
+             return null !== Bp && Bp.rot === zp && Bp.half === Op
+           },
+ ... (171 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L48-L51` → after: `L531-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L531-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/343.js#L531-L562) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/343.js#L48-L51)

```diff
-     var ST = NT(1763),
-       AT = NT(1734),
-       DT = NT(37178),
-       MT = NT(37185);
+ 
+     function wp(pp) {
+       for (const Zp of cp) {
+         var op, gp;
+         if (Zp.handles(pp)) return null !== (op = null === (gp = Zp.placedBy) || void 0 === gp ? void 0 : gp.call(Zp, pp)) && void 0 !== op ? op : null
+       }
+       return null
+     }
+   },
+   44433: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Ap,
+       h: () => Vp,
+       l: () => dp
+     });
+     var Zp = gp(12357),
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L53-L70` → after: `L564-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/343.js#L564-L565) · [Before (L53-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/343.js#L53-L70)

```diff
-         clientOptions: {
-           tabStep: "docsClientOptionsTab",
-           tabText: "codeEditor:tutorialClientOptionsTab",
-           pageStep: "docsClientOptions",
-           pageText: "codeEditor:tutorialClientOptions"
-         },
-         apiReference: {
-           tabStep: "docsApiReferenceTab",
-           tabText: "codeEditor:tutorialApiReferenceTab",
-           pageStep: "docsApiReference",
-           pageText: "codeEditor:tutorialApiReference"
-         },
-         callbacks: {
-           tabStep: "docsCallbacksTab",
-           tabText: "codeEditor:tutorialCallbacksTab",
-           pageStep: "docsCallbacks",
- ... (2 more removed lines; see GitHub link above)
+         water: bp(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Op.c]),
+         cryo: bp(!1, [Op.c], [])
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L72-L217` → after: `L567-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L567-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/343.js#L567-L682) · [Before (L72-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/343.js#L72-L217)

```diff
-       fT = (0, dT.memo)((function(TT) {
-         var wT, NT, xT, hT, mT, fT, kT;
-         let {
-           popOutDocs: XT,
-           hideDocs: UT,
-           tutorialEnabled: lT
-         } = TT;
-         const [bT, gT] = (0, dT.useState)(yT.b[0].id), eT = (0, dT.useRef)(null), LT = (0, dT.useRef)(null), [ET, iT] = (0, dT.useState)(""), [cT, KT] = (0, dT.useState)(0), [jT, PT] = (0, dT.useState)(null), [qT, zT] = (0, dT.useState)(!1), [sT, aT] = (0, dT.useState)(160), pT = … [truncated]
-         (0, dT.useEffect)((() => {
-           CT && ET.length > 0 && (iT(""), OT((TT => TT + 1)))
-         }), [CT, ET]);
-         const ZT = ET.length > 0,
-           IT = (0, dT.useMemo)((() => function(TT) {
-             if (!TT) return [];
-             const wT = TT.toLowerCase(),
-               NT = [];
- ... (130 more removed lines; see GitHub link above)
+       qp = new Set([...jp.water.roots, ...jp.cryo.roots]),
+       Cp = {
+         nx: [-1, 0, 0],
+         ny: [0, -1, 0],
+         nz: [0, 0, -1],
+         px: [1, 0, 0],
+         py: [0, 1, 0],
+         pz: [0, 0, 1]
+       },
+       ip = Tp.h.map((pp => Cp[pp])),
+       Up = ip.map((pp => {
+         let [op, gp, Zp] = pp;
+         return Op.w.findIndex((pp => {
+           let [Tp, zp, Op] = pp;
+           return Tp === op && zp === gp && Op === Zp
+         }))
+ ... (100 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L219-L423` → after: `L684-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L684-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/343.js#L684-L718) · [Before (L219-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/343.js#L219-L423)

```diff
-             const NT = null === (wT = uT[TT]) || void 0 === wT ? void 0 : wT.tabStep;
-             NT && NT === vT && (0, MT.f)(NT), TT !== bT ? (zT(!0), gT(TT), KT(0), LT.current && (LT.current.scrollTop = 0), ZT && PT(0)) : zT(!qT)
-           }), [ZT, bT, qT, vT]),
-           rw = (0, dT.useCallback)((TT => {
-             var wT;
-             const NT = Array.from((null === (wT = LT.current) || void 0 === wT ? void 0 : wT.querySelectorAll(".DocsH2, .DocsH3")) || []).find((wT => {
-               var NT;
-               return null === (NT = wT.textContent) || void 0 === NT ? void 0 : NT.includes(TT)
-             }));
-             NT && NT.scrollIntoView({
-               block: "start",
-               behavior: "smooth"
-             })
-           }), [LT]),
-           xw = (0, dT.useCallback)((TT => {
-             var wT, NT;
- ... (189 more removed lines; see GitHub link above)
+             return !0 === (null === (op = Sp(pp)) || void 0 === op ? void 0 : op.full)
+           }(jp) : Fp(pp, op, gp, Tp, qp, Cp);
+         return (0, Zp.m)((0, zp.l)(qp, Cp, dp))
+       }
+     }
+   },
+   44184: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Zp,
+       g: () => zp
+     });
+     const Zp = ["Chest", "Loot Chest", "Moonstone Chest"],
+       Tp = [{
+         name: "Workbench",
+         exactMatch: !0
+       }, {
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/344.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/344.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14)

#### 1. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/344.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/344.js#L4-L6)

```diff
-   53744: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       openSeasonPassRewardsCreditedPopup: () => xT
+   44493: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => vp,
+       d: () => dp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L8-L10` → after: `L9-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L9-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/344.js#L9-L46) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/344.js#L8-L10)

```diff
-     var dT = NT(1720),
-       yT = NT(1725),
-       rT = NT(1513);
+     var Zp = gp(42356),
+       Tp = gp(42358),
+       zp = gp(42143),
+       Op = gp(42311),
+       Dp = gp(42350),
+       ap = gp(42347),
+       Bp = gp(42190),
+       Ip = gp(42197),
+       lp = gp(42442),
+       bp = gp(42544),
+       jp = gp(42413);
+ 
+     function qp(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const Zp = op.width,
+         Tp = op.height;
+ ... (22 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L13-L32` → after: `L49-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L49-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/344.js#L49-L526) · [Before (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/344.js#L13-L32)

```diff
-       dT.NotificationProvider.showCustomPopup({
-         body: wT => (0, rT.jsx)(yT.g, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: wT
-           },
-           children: (0, rT.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: TT.map((TT => {
-               let {
-                 name: wT,
-                 amount: NT
-               } = TT;
- ... (4 more removed lines; see GitHub link above)
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Zp = pp.getInternalTexture();
+       if (!Zp) return null;
+       const Tp = pp._readPixelsSync(op, gp);
+       return Tp ? qp(Tp, pp.getSize(), Zp.invertY) : null
+     }
+     async function ip(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Zp = pp.getInternalTexture();
+       if (!Zp) return null;
+       const Tp = await pp.readPixels(op, gp);
+       return Tp ? qp(Tp, pp.getSize(), Zp.invertY) : null
+     }
+     var Up = gp(42784),
+ ... (462 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L34-L36` → after: `L528-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L528-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/344.js#L528-L539) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/344.js#L34-L36)

```diff
-         }),
-         unlockPointerKey: "seasonPassRewardsCredited"
-       })
+         })(), pp.SerializeBuffers = !0, pp.ForceSerializeBuffers = !1, pp.OnTextureLoadErrorObservable = new zp.d, pp._SerializeInternalTextureUniqueId = !1, pp._CubeTextureParser = (pp, op, gp) => {
+           throw (0, Bp.h)("CubeTexture")
+         }, pp._CreateMirror = (pp, op, gp, Zp) => {
+           throw (0, Bp.h)("MirrorTexture")
+         }, pp._CreateRenderTargetTexture = (pp, op, gp, Zp, Tp) => {
+           throw (0, Bp.h)("RenderTargetTexture")
+         }, pp.NEAREST_SAMPLINGMODE = 1, pp.NEAREST_NEAREST_MIPLINEAR = 8, pp.BILINEAR_SAMPLINGMODE = 2, pp.LINEAR_LINEAR_MIPNEAREST = 11, pp.TRILINEAR_SAMPLINGMODE = 3, pp.LINEAR_LINEAR_MIPLINEAR = 3, pp.NEAREST_NEAREST_MIPNEAREST = 4, pp.NEAREST_LINEAR_MIPNEAREST = 5, pp.NEAREST … [truncated]
+       })(),
+       Vp = !1;
+ 
+     function vp() {
+       Vp || (Vp = !0, (0, ap.g)("BABYLON.Texture", dp), rp.d._TextureParser = dp.Parse)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/345.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/345.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/345.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/345.js#L4)

```diff
-   53764: (TT, wT, NT) => {
+   44590: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/345.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/345.js#L6)

```diff
-       ensureLocalBloxdTypes: () => ST
+       e: () => Ep
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L8-L72` → after: `L8-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L8-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/345.js#L8-L425) · [Before (L8-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/345.js#L8-L72)

```diff
-     var dT = NT(7214),
-       yT = NT(53436),
-       rT = NT(53431),
-       xT = NT(40629),
-       YT = NT(40643),
-       GT = NT(40655);
-     const oT = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
- 
-     function VT(TT) {
-       return TT.replace(/^\//, "")
-     }
- 
-     function hT(TT) {
- ... (49 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(41080),
+       Dp = gp(1521),
+       ap = gp(1875),
+       Bp = gp(6706),
+       Ip = gp(43339),
+       lp = gp(441),
+       bp = gp(41056),
+       jp = gp(41077),
+       qp = gp(1620);
+     const Cp = (0, Zp.memo)((function(pp) {
+       let {
+         badge: op,
+         rarities: gp,
+ ... (402 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L74-L90` → after: `L427-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L427-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/345.js#L427-L481) · [Before (L74-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/345.js#L74-L90)

```diff
-       for (const dT of Object.values(xT.g)) wT[dT.specifier] = [`.${dT.typesVfsPath}`];
-       const NT = [];
-       for (const dT of TT)
-         for (const TT of Object.keys(dT.files)) NT.push(VT((0, YT.r)(dT.name, TT)));
-       return JSON.stringify({
-         compilerOptions: {
-           allowJs: !0,
-           checkJs: !1,
-           strict: !1,
-           module: "ESNext",
-           moduleResolution: "bundler",
-           target: "ES2015",
-           noEmit: !0,
-           noLib: !0,
-           skipLibCheck: !0,
-           baseUrl: ".",
- ... (1 more removed lines; see GitHub link above)
+       return (0, qp.jsxs)("div", {
+         className: "AchievementSetPickerFrame",
+         children: [Cp && (0, qp.jsx)(Gp, {
+           direction: -1,
+           onClick: Up
+         }), (0, qp.jsxs)("div", {
+           ref: lp,
+           className: zp()("AchievementSetPicker", {
+             FadeBefore: Cp,
+             FadeAfter: ip
+           }),
+           children: [gp.map((pp => {
+             const gp = (0, mp.y)(op, pp);
+             return (0, qp.jsx)(wp, {
+               name: (0, jp.v)(ap, pp.scope),
+               count: ap("achievements:unlockedCount", {
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L92-L105` → after: `L483-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L483-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/345.js#L483-L618) · [Before (L92-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/345.js#L92-L105)

```diff
-         include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
-         files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...NT]
-       }, null, "\t") + "\n"
-     }
-     async function ST(TT) {
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-       const NT = new Set(wT.map((TT => TT.name))),
-         mT = Object.values(xT.g).flatMap((wT => {
-           const dT = VT(wT.typesVfsPath),
-             yT = `${hT(wT)}/package.json`;
-           return [...NT.has(wT.name) ? Object.entries(wT.files).map((NT => {
-             let [dT, yT] = NT;
-             return (0, GT.H)(TT, VT((0, YT.r)(wT.name, dT)), yT)
-           })) : [], (0, GT.H)(TT, dT, wT.types), (0, GT.H)(TT, yT, WT(wT))]
+         children: (0, qp.jsx)(ap.e, {
+           name: op < 0 ? "caret-left" : "caret-right"
+         })
+       })
+     }
+ 
+     function wp(pp) {
+       let {
+         name: op,
+         count: gp,
+         toClaim: Zp = 0,
+         mastered: Tp,
+         onClick: Op
+       } = pp;
+       const {
+         t: ap,
+ ... (120 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L107` → after: `L620-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L620-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/345.js#L620-L785) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/345.js#L107)

```diff
-       await Promise.all([(0, GT.H)(TT, "node_modules/@bloxd/index.d.ts", dT.default), (0, GT.H)(TT, "node_modules/@bloxd/globals.d.ts", rT.b), (0, GT.H)(TT, "node_modules/@bloxd/lib.d.ts", yT.e), (0, GT.H)(TT, "node_modules/@bloxd/package.json", oT), (0, GT.H)(TT, "tsconfig.json" … [truncated]
+         return () => {
+           cancelAnimationFrame(pp)
+         }
+       }), []);
+       const Oo = null !== Up && void 0 !== Up ? Up : To.key,
+         Do = null === Oo ? null : (0, Ip.f)(Kp, Oo),
+         ao = (0, Zp.useCallback)(((pp, op) => {
+           rp(pp), oo(null), Zo(!0), null !== op && window.matchMedia(Hp).matches && requestAnimationFrame((() => {
+             op.scrollIntoView({
+               block: "start",
+               behavior: "smooth"
+             })
+           }))
+         }), []),
+         Bo = (0, Zp.useCallback)((pp => {
+           var op, gp, Zp;
+ ... (150 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/346.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/346.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/346.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/346.js#L4-L6)

```diff
-   53916: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => oT
+   44598: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       LegacyShaderPackCategory: () => Lp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L8-L156` → after: `L8-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/346.js#L8-L38) · [Before (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/346.js#L8-L156)

```diff
-     var dT = NT(41278),
-       yT = NT(41297),
-       rT = NT(41272),
-       xT = NT(41284),
-       YT = NT(41349);
-     class GT {
-       constructor(TT, wT, NT, dT) {
-         this.name = TT, this.worldAxisForNormal = wT, this.worldAxisForFileX = NT, this.worldAxisForFileY = dT
-       }
-     }
-     class oT {
-       static _NearestPow2Floor(TT) {
-         return TT <= 1 ? 1 : 1 << Math.floor(Math.log2(TT))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(TT) {
-         if (!TT.isCube) return null;
- ... (133 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(1954),
+       zp = gp(1521),
+       Op = gp(106),
+       Dp = gp(9287),
+       ap = gp(1064),
+       Bp = gp(5604),
+       Ip = gp(9314),
+       lp = gp(9303),
+       bp = gp(5617),
+       jp = gp(9309),
+       qp = gp(5626),
+       Cp = gp(9224),
+       ip = gp(9338),
+       Up = gp(43462),
+       rp = gp(9278),
+ ... (15 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L159` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/346.js#L41) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/346.js#L159)

```diff
-       return TT.charCodeAt(0) + (TT.charCodeAt(1) << 8) + (TT.charCodeAt(2) << 16) + (TT.charCodeAt(3) << 24)
+       return null !== pp && void 0 === pp.preset ? pp : null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L161-L189` → after: `L43-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L43-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/346.js#L43-L74) · [Before (L161-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/346.js#L161-L189)

```diff
-     const VT = oT("DXT1"),
-       hT = oT("DXT3"),
-       mT = oT("DXT5"),
-       WT = oT("DX10");
-     class BT {
-       static GetDDSInfo(TT) {
-         const wT = new Int32Array(TT.buffer, TT.byteOffset, 31),
-           NT = new Int32Array(TT.buffer, TT.byteOffset, 35);
-         let dT = 1;
-         wT[2] & YT && (dT = Math.max(1, wT[7]));
-         const yT = wT[21],
-           rT = yT === WT ? NT[32] : 0;
-         let xT = 0;
-         switch (yT) {
-           case 113:
-             xT = 2;
- ... (13 more removed lines; see GitHub link above)
+ 
+     function Lp(pp) {
+       var op;
+       let {
+         setApplySettingsCallback: gp
+       } = pp;
+       const {
+         t: Lp
+       } = (0, zp.D)(), kp = (0, dp.c)(), [Mp, np] = (0, Zp.useState)(null), [Xp, mp] = (0, Zp.useState)(null), [Wp, cp] = (0, Zp.useState)(null), [Gp, wp] = (0, Zp.useState)(null), [Pp] = (0, Zp.useState)(ap.m), [Hp, Yp] = (0, Zp.useState)(!1), [xp, Qp] = (0, Zp.useState)(!0), [E … [truncated]
+         loading: Kp,
+         error: Np,
+         setError: po,
+         onFiles: oo
+       } = (0, rp.f)((async pp => {
+         const op = await (0, Dp.loadPageShaderPackCompiler)();
+         if (!op) return void po(Lp("shaderPack:compilerUnavailable"));
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L191-L201` → after: `L76-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L76-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/346.js#L76-L100) · [Before (L191-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/346.js#L191-L201)

```diff
-         return {
-           width: wT[4],
-           height: wT[3],
-           mipmapCount: dT,
-           isFourCC: 4 === (4 & wT[20]),
-           isRGB: 64 === (64 & wT[20]),
-           isLuminance: (wT[20] & GT) === GT,
-           isCube: 512 === (512 & wT[28]),
-           isCompressed: yT === VT || yT === hT || yT === mT,
-           dxgiFormat: rT,
-           textureType: xT
+       }(0, Zp.useEffect)((() => {
+         let pp = !1;
+         return async function() {
+           const op = (0, Op.hasUsableWebGpuAdapter)(),
+             [gp, Zp] = await Promise.all([(0, bp.c)(), (0, Ip.loadOwnShaderPack)()]);
+           if (pp) return;
+           np(gp), mp(Zp), hp(!0), Qp(!1);
+           const Tp = null !== gp ? (0, Dp.loadPageShaderPackCompiler)() : null,
+             zp = await op;
+           if (pp) return;
+           wp(zp), zp || (0, Ap.d)().then((op => {
+             pp || Yp(op)
+           }));
+           const ap = await Tp;
+           if (pp) return;
+           if (cp(ap), null === gp || null === ap) return;
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L203-L399` → after: `L102-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L102-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/346.js#L102-L151) · [Before (L203-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/346.js#L203-L399)

```diff
-       }
-       static _GetHalfFloatAsFloatRGBAArrayBuffer(TT, wT, NT, dT, yT, rT) {
-         const YT = new Float32Array(dT),
-           GT = new Uint16Array(yT, NT);
-         let oT = 0;
-         for (let VT = 0; VT < wT; VT++)
-           for (let wT = 0; wT < TT; wT++) {
-             const NT = 4 * (wT + VT * TT);
-             YT[oT] = (0, xT.e)(GT[NT]), YT[oT + 1] = (0, xT.e)(GT[NT + 1]), YT[oT + 2] = (0, xT.e)(GT[NT + 2]), BT.StoreLODInAlphaChannel ? YT[oT + 3] = rT : YT[oT + 3] = (0, xT.e)(GT[NT + 3]), oT += 4
-           }
-         return YT
-       }
-       static _GetHalfFloatRGBAArrayBuffer(TT, wT, NT, dT, yT, rT) {
-         if (BT.StoreLODInAlphaChannel) {
-           const YT = new Uint16Array(dT),
-             GT = new Uint16Array(yT, NT);
- ... (181 more removed lines; see GitHub link above)
+       }), []);
+       const To = null !== ep && void 0 !== ep ? ep : xp ? null : (0, Vp.j)(Mp),
+         zo = Jp(Mp),
+         Oo = null !== zo && void 0 !== zo ? zo : Xp,
+         Do = {
+           checking: Ep,
+           webGpuUsable: Gp,
+           changePending: (0, Bp.e)(),
+           compiler: Wp,
+           t: Lp
+         };
+       return (0, yp.jsxs)("div", {
+         className: "ShaderPackCategory SettingsMenuRightInner",
+         children: [(0, yp.jsx)("div", {
+           className: "ShaderPackIntro",
+           children: Lp("shaderPack:intro")
+ ... (34 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L403-L427` → after: `L154-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L154-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/346.js#L154-L204) · [Before (L403-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/346.js#L403-L427)

```diff
-                 dT && TT._uploadDataToTextureDirectly(wT, dT, yT, rT)
-               } else if (dT.isRGB) wT.type = 0, 24 === LT ? (wT.format = 4, bT = uT * fT * 3, XT = BT._GetRGBArrayBuffer(uT, fT, NT.byteOffset + kT, bT, NT.buffer, cT, KT, jT), TT._uploadDataToTextureDirectly(wT, XT, yT, rT)) : (wT.format = 5, bT = uT * fT * 4, XT = BT._GetRGBAAr … [truncated]
-               else if (dT.isLuminance) {
-                 const dT = TT._getUnpackAlignement(),
-                   xT = uT;
-                 bT = Math.floor((uT + dT - 1) / dT) * dT * (fT - 1) + xT, XT = BT._GetLuminanceArrayBuffer(uT, fT, NT.byteOffset + kT, bT, NT.buffer), wT.format = 1, wT.type = 0, TT._uploadDataToTextureDirectly(wT, XT, yT, rT)
-               } else bT = Math.max(4, uT) / 4 * Math.max(4, fT) / 4 * eT, XT = new Uint8Array(NT.buffer, NT.byteOffset + kT, bT), wT.type = 0, TT._uploadCompressedDataToTextureDirectly(wT, gT, uT, fT, XT, yT, rT)
-             }
-             kT += LT ? uT * fT * (LT / 8) : bT, uT *= .5, fT *= .5, uT = Math.max(1, uT), fT = Math.max(1, fT)
-           }
-           if (void 0 !== FT) break
-         }
-         ST && ST.length > 0 ? dT.sphericalPolynomial = rT.c.ConvertCubeMapToSphericalPolynomial({
-           size: DT[4],
-           right: ST[0],
-           left: ST[1],
- ... (9 more removed lines; see GitHub link above)
+               } else po(Lp("shaderPack:saveFailed"))
+             })) : kp(Cp.Q))
+           },
+           busy: xp || Kp,
+           presetsDisabled: Ep || !0 !== Gp,
+           onlyNone: tp,
+           ownPackName: null !== (op = null === Oo || void 0 === Oo ? void 0 : Oo.manifest.name) && void 0 !== op ? op : null,
+           t: Lp
+         }), tp ? (0, yp.jsx)("div", {
+           className: "SettingsBoxWarning",
+           children: Lp(null !== Mp ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
+         }) : !1 === Gp && (0, yp.jsx)("div", {
+           className: "SettingsBoxWarning",
+           children: Lp(Pp ? "shaderPack:needsWebGpuDisabledUntilRestart" : Hp ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
+         }), null !== Np && (0, yp.jsxs)("div", {
+           className: "ShaderPackCategoryError",
+ ... (35 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/347.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/347.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84)

#### 1. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/347.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/347.js#L2)

```diff
- export const ids = [346, 347];
+ export const ids = [347];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/347.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/347.js#L4)

```diff
-   53932: (TT, wT, NT) => {
+   44611: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/347.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/347.js#L6)

```diff
-       _DDSTextureLoader: () => rT
+       LegacyLobbyManageView: () => Jp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L8-L12` → after: `L8-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L8-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/347.js#L8-L242) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/347.js#L8-L12)

```diff
-     var dT = NT(41272),
-       yT = NT(53908);
-     class rT {
-       constructor() {
-         this.supportCascades = !0
+     var Zp = gp(64),
+       Tp = gp(1981),
+       zp = gp(41785),
+       Op = gp(4260),
+       Dp = gp(4264),
+       ap = gp(43498),
+       Bp = gp(1396),
+       Ip = gp.n(Bp),
+       lp = gp(1521),
+       bp = gp(1875),
+       jp = gp(1962),
+       qp = gp(5366),
+       Cp = gp(4904),
+       ip = gp(43506);
+     var Up = gp(43510),
+       rp = gp(43530),
+ ... (219 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L14-L31` → after: `L244-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L244-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/347.js#L244-L258) · [Before (L14-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/347.js#L14-L31)

```diff
-       loadCubeData(TT, wT, NT, rT) {
-         const xT = wT.bS();
-         let YT, GT = !1,
-           oT = 1e3;
-         if (Array.isArray(TT))
-           for (let dT = 0; dT < TT.length; dT++) {
-             const NT = TT[dT];
-             YT = yT.DDSTools.GetDDSInfo(NT), wT.width = YT.width, wT.height = YT.height, GT = (YT.isRGB || YT.isLuminance || YT.mipmapCount > 1) && wT.generateMipMaps, xT._unpackFlipY(YT.isCompressed), yT.DDSTools.UploadDDSLevels(xT, wT, NT, YT, GT, 6, -1, dT), YT.isFourCC || 1 ! … [truncated]
-           } else {
-             const rT = TT;
-             YT = yT.DDSTools.GetDDSInfo(rT), wT.width = YT.width, wT.height = YT.height, NT && (YT.sphericalPolynomial = new dT.f), GT = (YT.isRGB || YT.isLuminance || YT.mipmapCount > 1) && wT.generateMipMaps, xT._unpackFlipY(YT.isCompressed), yT.DDSTools.UploadDDSLevels(xT, wT, … [truncated]
-           }
-         xT._setCubeMapTextureParams(wT, GT, oT), wT.isReady = !0, wT.onLoadedObservable.notifyObservers(wT), wT.onLoadedObservable.clear(), rT && rT({
-           isDDS: !0,
-           width: wT.width,
-           info: YT,
- ... (2 more removed lines; see GitHub link above)
+     }
+ 
+     function Jp(pp) {
+       let {
+         leaderboard: op
+       } = pp;
+       const gp = (0, ap.b)(),
+         Bp = (0, Dp.k)((0, zp.c)()),
+         Ip = (0, Op.n)(),
+         [lp, bp] = (0, Zp.useState)((() => sp(Ip))),
+         [jp, qp] = (0, Zp.useState)(null);
+       return (0, Zp.useEffect)((() => {
+         null === Ip && (0, Tp.reportAnalyticsClick)({
+           id: "lobby_manage.open",
+           value: "menu_tab"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L33-L468` → after: `L260-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L260-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/347.js#L260-L276) · [Before (L33-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/347.js#L33-L468)

```diff
-       }
-       loadData(TT, wT, NT) {
-         const dT = yT.DDSTools.GetDDSInfo(TT),
-           rT = (dT.isRGB || dT.isLuminance || dT.mipmapCount > 1) && wT.generateMipMaps && Math.max(dT.width, dT.height) >> dT.mipmapCount - 1 === 1;
-         NT(dT.width, dT.height, rT, dT.isFourCC, (() => {
-           yT.DDSTools.UploadDDSLevels(wT.bS(), wT, TT, dT, rT, 1)
-         }))
-       }
-     }
-   },
-   53916: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => oT
-     });
-     var dT = NT(41278),
-       yT = NT(41297),
- ... (420 more removed lines; see GitHub link above)
+       }), []), (0, Zp.useEffect)((() => {
+         null !== Ip && (bp((pp => (null === pp || void 0 === pp ? void 0 : pp.seq) === Ip.seq ? pp : sp(Ip))), void 0 !== Ip.focusName && "players" === Ip.page ? qp({
+           name: Ip.focusName,
+           seq: Ip.seq
+         }) : (0, Op.m)(Ip.seq))
+       }), [null === Ip || void 0 === Ip ? void 0 : Ip.seq]), null === gp ? null : (0, vp.jsx)("div", {
+         className: "LobbyManage Menu",
+         children: (0, vp.jsx)(yp, {
+           pages: (0, Dp.h)(gp.state, Bp),
+           manage: gp,
+           leaderboard: op,
+           focusRequest: jp,
+           onFocused: Op.m,
+           landing: lp
+         })
+       })
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/348.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/348.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934)

#### 1. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/348.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/348.js#L4)

```diff
-   53945: (TT, wT, NT) => {
+   54241: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/348.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/348.js#L6)

```diff
-       _ENVTextureLoader: () => HT
+       default: () => Zp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L2136-L2146` → after: `L9-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L9-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/348.js#L9-L63) · [Before (L2136-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/348.js#L2136-L2146)

```diff
-       DumpData: ST,
-       DumpDataAsync: RT,
-       DumpFramebuffer: FT,
-       Dispose: AT
-     };
-     let MT = !1;
- 
-     function uT() {
-       if (MT) return;
-       MT = !0;
-       rT.e.DumpData = ST, rT.e.DumpDataAsync = RT, rT.e.DumpFramebuffer = FT
+       welcome: gp.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: gp.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: gp.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: gp.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: gp.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: gp.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: gp.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: gp.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: gp.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: gp.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: gp.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: gp.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: gp.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: gp.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: gp.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+       blocks_placed_10000: gp.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
+ ... (39 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/349.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/349.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/349.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/349.js#L4)

```diff
-   53923: (TT, wT, NT) => {
+   54597: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/349.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/349.js#L6)

```diff
-       _IESTextureLoader: () => YT
+       default: () => Ko
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L8` → after: `L8-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L8-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/349.js#L8-L172) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/349.js#L8)

```diff
-     var dT = NT(41297);
+     var Zp = gp(54599),
+       Tp = gp(54643),
+       zp = gp(54645),
+       Op = gp(64),
+       Dp = gp(79),
+       ap = gp(54669),
+       Bp = gp(54672),
+       Ip = gp(7392),
+       lp = gp(54674),
+       bp = gp(2552),
+       jp = gp(54680),
+       qp = gp(54693),
+       Cp = gp.n(qp),
+       ip = gp(54654),
+       Up = gp(54661),
+       rp = gp(1962),
+ ... (149 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L11` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/349.js#L175) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/349.js#L11)

```diff
-       return TT.split(" ").filter((TT => "" !== TT)).map((TT => parseFloat(TT)))
+       return pp.field(Kp)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L14-L17` → after: `L179-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L179-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/349.js#L179-L250) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/349.js#L14-L17)

```diff
-     function rT(TT, wT, NT) {
-       for (; NT.length !== wT;) {
-         const wT = yT(TT.lines[TT.index++]);
-         NT.push(...wT)
+     function go(pp, op) {
+       const gp = (0, Op.useRef)(null);
+       (0, Op.useEffect)((() => {
+         var pp;
+         (null === (pp = gp.current) || void 0 === pp ? void 0 : pp.path) !== op && (gp.current = null)
+       }), [op]);
+       const Zp = pp => {
+         var Zp;
+         const Tp = gp.current;
+         if (null === pp || void 0 === pp || !pp.dom.isConnected || !Tp || Tp.path !== op) return;
+         gp.current = null;
+         const {
+           Ol: Op
+         } = Tp;
+         if (Op && null !== Op.text && performance.now() - Op.at < oo) {
+           const op = function(pp, op) {
+ ... (56 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L22-L44` → after: `L527-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L527-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/349.js#L527-L589) · [Before (L22-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/349.js#L22-L44)

```diff
-       let yT = 0,
-         rT = 0,
-         xT = 0,
-         YT = 0,
-         GT = 0,
-         oT = 0;
-       for (let dT = 0; dT < TT.numberOfHorizontalAngles - 1; dT++)
-         if (NT < TT.horizontalAngles[dT + 1] || dT === TT.numberOfHorizontalAngles - 2) {
-           rT = dT, xT = TT.horizontalAngles[dT], YT = TT.horizontalAngles[dT + 1];
-           break
-         } for (let dT = 0; dT < TT.numberOfVerticalAngles - 1; dT++)
-         if (wT < TT.verticalAngles[dT + 1] || dT === TT.numberOfVerticalAngles - 2) {
-           yT = dT, GT = TT.verticalAngles[dT], oT = TT.verticalAngles[dT + 1];
-           break
-         } const VT = YT - xT,
-         hT = oT - GT;
- ... (7 more removed lines; see GitHub link above)
+       const Zp = gp || "\n",
+         Tp = pp.getSourceFile(op);
+       (null === Tp || void 0 === Tp ? void 0 : Tp.text) !== Zp && (Tp && pp.deleteFile(op), pp.createFile(op, Zp))
+     }
+     const so = new WeakMap;
+ 
+     function Jo(pp, op) {
+       let gp;
+       const Zp = new Map;
+       return Tp => {
+         var zp, Op, Dp;
+         null === (zp = gp) || void 0 === zp || zp.disconnect(), gp = new ko;
+         const ap = gp.whenVisible,
+           Bp = pp.languageService.getCompletionsAtPosition(op, Tp.pos, {}),
+           Ip = pp.getSourceFile(op);
+         if (!Bp) return {
+ ... (47 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L48` → after: `L608-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L608-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/349.js#L608-L649) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/349.js#L48)

```diff
-         this.supportCascades = !1
+         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((pp => {
+           for (const Zp of pp) {
+             var op, gp;
+             if (Zp.isIntersecting) null === (op = this.observer) || void 0 === op || op.unobserve(Zp.target), null === (gp = this.callbacks.get(Zp.target)) || void 0 === gp || gp()
+           }
+         })), this.whenVisible = (pp, op) => {
+           this.observer ? (this.callbacks.set(pp, op), this.observer.observe(pp)) : op()
+         }
+       }
+       disconnect() {
+         var pp;
+         null === (pp = this.observer) || void 0 === pp || pp.disconnect()
+       }
+     }
+     var Mo = gp(1620);
+     const no = new Set(["(", "{", "[", "<"]),
+ ... (26 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L50-L51` → after: `L651-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L651-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/349.js#L651-L657) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/349.js#L50-L51)

```diff
-       loadCubeData() {
-         throw ".ies not supported in Cube."
+       const Zp = [];
+       if (Zp.push(...gp(pp.prefixDisplayParts, mo.text)), pp.parameters.length > 0) {
+         Zp.push("\n");
+         for (let Tp = 0; Tp < pp.parameters.length; Tp++) {
+           const zp = pp.parameters[Tp];
+           Zp.push("\t"), Zp.push(...gp(zp.displayParts, mo.parameter, null !== op && Tp !== op)), Zp.push("\n")
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L53-L54` → after: `L659-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L659-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/349.js#L659-L740) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/349.js#L53-L54)

```diff
-       loadData(TT, wT, NT) {
-         const dT = function(TT) {
+       return Zp.push(...gp(pp.suffixDisplayParts, mo.suffix)), pp.documentation && (Zp.push("\n\n"), Zp.push(...gp(pp.documentation, mo.docs))), Zp
+     }
+     var co = function(pp) {
+       return pp[pp.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", pp[pp.DuplicateIdentifier = 2300] = "DuplicateIdentifier", pp
+     }(co || {});
+     const Go = new Set([co.DuplicateIdentifier]),
+       wo = new Set([co.VariableDefinedElsewhere]),
+       Po = new Set([]),
+       Ho = "/index.js";
+ 
+     function uo(pp) {
+       return "/" + pp
+     }
+ 
+     function Yo(pp) {
+       return !!pp && ((0, vp.o)(pp) || (0, vp.k)(pp))
+ ... (66 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L56-L57` → after: `L742-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L742-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/349.js#L742-L745) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/349.js#L56-L57)

```diff
-               lines: new TextDecoder("utf-8").decode(TT).split("\n"),
-               index: 0
+               prefixDisplayParts: [],
+               parameters: [],
+               suffixDisplayParts: [],
+               documentation: []
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L59-L65` → after: `L747-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L747-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/349.js#L747-L888) · [Before (L59-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/349.js#L59-L65)

```diff
-             NT = {
-               version: wT.lines[0],
-               candelaValues: [],
-               horizontalAngles: [],
-               verticalAngles: [],
-               numberOfHorizontalAngles: 0,
-               numberOfVerticalAngles: 0
+             gp = zp.displayParts.findIndex((pp => "punctuation" === pp.kind && "(" === pp.text)); - 1 !== gp && (op.prefixDisplayParts = zp.displayParts.slice(0, gp + 1), zp.displayParts = zp.displayParts.slice(gp + 1));
+           const Zp = zp.displayParts.findLastIndex((pp => "punctuation" === pp.kind && ")" === pp.text)); - 1 !== Zp && (op.suffixDisplayParts = zp.displayParts.slice(Zp), zp.displayParts = zp.displayParts.slice(0, Zp));
+           let Tp = 0,
+             ap = [];
+           for (const Op of zp.displayParts)
+             if (no.has(Op.text) ? Tp++ : Xo.has(Op.text) && Tp--, "lineBreak" !== Op.kind) {
+               if ("space" === Op.kind) {
+                 if (0 === ap.length) continue;
+                 ap.push({
+                   kind: "space",
+                   text: " "
+                 })
+               } else ap.push(Op);
+               0 === Tp && "," === Op.text && (op.parameters.push({
+                 displayParts: ap
+               }), ap = [])
+ ... (126 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L67-L88` → after: `L890-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L890-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/349.js#L890-L952) · [Before (L67-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/349.js#L67-L88)

```diff
-           for (wT.index = 1; wT.lines.length > 0 && !wT.lines[wT.index].includes("TILT=");) wT.index++;
-           wT.lines[wT.index].includes("INCLUDE"), wT.index++;
-           const dT = yT(wT.lines[wT.index++]);
-           NT.numberOfLights = dT[0], NT.lumensPerLamp = dT[1], NT.numberOfVerticalAngles = dT[3], NT.numberOfHorizontalAngles = dT[4], NT.photometricType = dT[5], NT.unitsType = dT[6], NT.width = dT[7], NT.length = dT[8], NT.height = dT[9], wT.index++;
-           for (let yT = 0; yT < NT.numberOfHorizontalAngles; yT++) NT.candelaValues[yT] = [];
-           rT(wT, NT.numberOfVerticalAngles, NT.verticalAngles), rT(wT, NT.numberOfHorizontalAngles, NT.horizontalAngles);
-           for (let yT = 0; yT < NT.numberOfHorizontalAngles; yT++) rT(wT, NT.numberOfVerticalAngles, NT.candelaValues[yT]);
-           let YT = -1;
-           for (let yT = 0; yT < NT.numberOfHorizontalAngles; yT++)
-             for (let TT = 0; TT < NT.numberOfVerticalAngles; TT++) YT = Math.max(YT, NT.candelaValues[yT][TT]);
-           if (YT > 0)
-             for (let yT = 0; yT < NT.numberOfHorizontalAngles; yT++)
-               for (let TT = 0; TT < NT.numberOfVerticalAngles; TT++) NT.candelaValues[yT][TT] /= YT;
-           const GT = 180,
-             oT = 360,
-             VT = new Float32Array(64800),
- ... (6 more removed lines; see GitHub link above)
+             for (const [op, gp] of Object.entries(pp)) {
+               const pp = uo(op);
+               zp.set(pp, gp || "\n"), Op.push(pp)
+             }
+             const Tp = uo(null !== Zp && void 0 !== Zp ? Zp : Vp.f);
+             zp.has(Tp) ? zp.set(Tp, gp || "\n") : (zp.set(Tp, gp || "\n"), Op.push(Tp)), zp.set("/node_modules/@bloxd/index.d.ts", Ip.default), Op.push("/node_modules/@bloxd/index.d.ts");
+             for (const op of Object.values(dp.c)) {
+               zp.set(op.typesVfsPath, op.types), Op.push(op.typesVfsPath);
+               for (const [pp, gp] of Object.entries(op.files)) {
+                 const Zp = `/plugin-preview/${op.name}/${pp}`;
+                 zp.set(Zp, gp || "\n"), Op.push(Zp)
+               }
+             }
+           } else zp.set(Ho, gp || "\n"), Op.push(Ho);
+           zp.set("/globals.d.ts", pp ? Bp.b : ap.d), zp.set("/lib.d.ts", lp.d), Op.push("/globals.d.ts", "/lib.d.ts");
+           const Dp = jp.e(zp),
+ ... (47 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L90-L93` → after: `L954-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L954-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/349.js#L954-L989) · [Before (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/349.js#L90-L93)

```diff
-           return {
-             width: 180,
-             height: 1,
-             data: VT
+         }), !0
+       })), () => {
+         Co.current = null, Uo.current = null, To(null)
+       })), [To, po]);
+       const no = op ? po ? null : null !== Kp && void 0 !== Kp ? Kp : Vp.f : Vo.d,
+         Xo = go(Co, no);
+       zo(Co, qp), (0, Rp.f)("FormatCode", (() => {
+         if (!ao || !Co.current || po) return;
+         const {
+           Sl: pp,
+           fsMap: gp
+         } = ao, Zp = pp.getSourceFile(ko).getFullText();
+         let Tp = 0;
+         if (op && fp)
+           for (const [op, Dp] of Object.entries(fp)) op !== (null !== Kp && void 0 !== Kp ? Kp : Vp.f) && (Tp += Dp.length);
+         const zp = function(pp, op, gp, Zp, Tp) {
+ ... (20 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L95-L100` → after: `L991-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L991-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/349.js#L991-L1234) · [Before (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/349.js#L95-L100)

```diff
-         }(new Uint8Array(TT.buffer, TT.byteOffset, TT.byteLength));
-         NT(dT.width, dT.height, !!wT.useMipMaps, !1, (() => {
-           const TT = wT.bS();
-           wT.type = 1, wT.format = 6, wT._gammaSpace = !1, TT._uploadDataToTextureDirectly(wT, dT.data)
-         }))
-       }
+         }), yo(pp, ko, Op), Dp(Op))
+       }));
+       const mo = (0, Op.useMemo)((() => {
+         if (!ao) return [];
+         const {
+           Sl: pp,
+           fsMap: gp
+         } = ao;
+         ! function(pp, op, gp, Zp) {
+           if (pp.getSourceFile(gp)) return;
+           const Tp = Zp || "\n";
+           op.set(gp, Tp), pp.createFile(gp, Tp)
+         }(pp, gp, ko, (po ? so.current : Fo.current) || "\n");
+         const Op = op && Yo(po ? null !== oo && void 0 !== oo ? oo : "index.ts" : Kp),
+           Dp = [(0, Tp.d)({
+             jsx: !1,
+ ... (228 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/350.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/350.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L4-L6)

```diff
-   53938: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       _BasisTextureLoader: () => AT
+   54599: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Wo,
+       f: () => so,
+       i: () => vo,
+       j: () => ap,
+       n: () => co,
+       o: () => Bp,
+       s: () => qo
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L8-L11` → after: `L14-L14267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L14-L14267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L14-L14267) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L8-L11)

```diff
-     var dT, yT = NT(41408),
-       rT = NT(41165),
-       xT = NT(43285),
-       YT = NT(41136);
+     var Zp = gp(54601),
+       Tp = gp(54607),
+       zp = gp(54629);
+     class Op {
+       constructor(pp, op, gp, Zp) {
+         this.state = pp, this.pos = op, this.explicit = gp, this.view = Zp, this.abortListeners = [], this.abortOnDocChange = !1
+       }
+       tokenBefore(pp) {
+         let op = (0, zp.nb)(this.state).resolveInner(this.pos, -1);
+         for (; op && pp.indexOf(op.name) < 0;) op = op.parent;
+         return op ? {
+           from: op.from,
+           to: this.pos,
+           text: this.state.sliceDoc(op.from, this.pos),
+           type: op.type
+         } : null
+ ... (14238 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L13-L23` → after: `L14269-L14538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R14269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L14269-L14538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L14269-L14538) · [Before (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L13-L23)

```diff
-     function GT() {
-       const TT = 0,
-         wT = 1,
-         NT = 2,
-         dT = 3,
-         yT = 6,
-         rT = 8,
-         xT = 9,
-         YT = 10,
-         GT = 14;
-       let oT = null;
+     function Up(pp, op, gp, Zp) {
+       switch (pp) {
+         case -2:
+           return gp < op;
+         case -1:
+           return Zp >= op && gp < op;
+         case 0:
+           return gp < op && Zp > op;
+         case 1:
+           return gp <= op && Zp > op;
+         case 2:
+           return Zp > op;
+         case 4:
+           return !0
+       }
+     }
+ ... (254 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L25-L28` → after: `L14540-L14642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R14540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L14540-L14642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L14540-L14642) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L25-L28)

```diff
-       function VT(TT, wT, NT, dT, yT) {
-         const rT = TT.getImageTranscodedSizeInBytes(wT, NT, dT);
-         let xT = new Uint8Array(rT);
-         if (!TT.transcodeImage(xT, wT, NT, dT, 1, 0)) return null;
+     function Ap(pp) {
+       if (!pp.length) return null;
+       let op = 0,
+         gp = pp[0];
+       for (let zp = 1; zp < pp.length; zp++) {
+         let Zp = pp[zp];
+         (Zp.from > gp.from || Zp.to < gp.to) && (gp = Zp, op = zp)
+       }
+       let Zp = gp instanceof Vp && gp.index < 0 ? null : gp.parent,
+         Tp = pp.slice();
+       return Zp ? Tp[op] = Zp : Tp.splice(op, 1), new yp(Tp, gp)
+     }
+     class yp {
+       constructor(pp, op) {
+         this.heads = pp, this.node = op
+       }
+ ... (87 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L30-L43` → after: `L14644-L15047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R14644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L14644-L15047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L14644-L15047) · [Before (L30-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L30-L43)

```diff
-           xT = function(TT, wT, NT, dT) {
-             const yT = new Uint16Array(4),
-               rT = new Uint16Array(NT * dT),
-               xT = NT / 4,
-               YT = dT / 4;
-             for (let GT = 0; GT < YT; GT++)
-               for (let dT = 0; dT < xT; dT++) {
-                 const YT = wT + 8 * (GT * xT + dT);
-                 yT[0] = TT[YT] | TT[YT + 1] << 8, yT[1] = TT[YT + 2] | TT[YT + 3] << 8, yT[2] = (2 * (31 & yT[0]) + 1 * (31 & yT[1])) / 3 | (2 * (2016 & yT[0]) + 1 * (2016 & yT[1])) / 3 & 2016 | (2 * (63488 & yT[0]) + 1 * (63488 & yT[1])) / 3 & 63488, yT[3] = (2 * (31 & yT[1]) +  … [truncated]
-                 for (let wT = 0; wT < 4; wT++) {
-                   const xT = TT[YT + 4 + wT];
-                   let oT = (4 * GT + wT) * NT + 4 * dT;
-                   rT[oT++] = yT[3 & xT], rT[oT++] = yT[xT >> 2 & 3], rT[oT++] = yT[xT >> 4 & 3], rT[oT] = yT[xT >> 6 & 3]
-                 }
+           if (pp > 0) {
+             if (this.index < Zp.buffer.buffer.length) return !1
+           } else
+             for (let pp = 0; pp < this.index; pp++)
+               if (Zp.buffer.buffer[pp + 3] < this.index) return !1;
+           ({
+             index: op,
+             parent: gp
+           } = Zp)
+         } else({
+           index: op,
+           _parent: gp
+         } = this._tree);
+         for (; gp;
+           ({
+             index: op,
+ ... (388 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L46` → after: `L15094-L15439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R15094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L15094-L15439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L15094-L15439) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L46)

```diff
-           }(xT, 0, TT.getImageWidth(wT, NT) + 3 & -4, TT.getImageHeight(wT, NT) + 3 & -4)
+           }(zp, bp.tags);
+         if (jp && (lp && (lp += " "), lp += jp, 1 == bp.mode && (Tp += (Tp ? " " : "") + jp)), this.startSpan(Math.max(op, Dp), lp), bp.opaque) return;
+         let qp = pp.tree && pp.tree.prop(Zp.g.mounted);
+         if (qp && qp.overlay) {
+           let Zp = pp.node.enter(qp.overlay[0].from + Dp, 1),
+             Op = this.highlighters.filter((pp => !pp.scope || pp.scope(qp.tree.type))),
+             Bp = pp.firstChild();
+           for (let Ip = 0, bp = Dp;; Ip++) {
+             let jp = Ip < qp.overlay.length ? qp.overlay[Ip] : null,
+               Cp = jp ? jp.from + Dp : ap,
+               ip = Math.max(op, bp),
+               Up = Math.min(gp, Cp);
+             if (ip < Up && Bp)
+               for (; pp.from < Up && (this.highlightRange(pp, ip, Up, Tp, zp), this.startSpan(Math.min(Up, pp.to), lp), !(pp.to >= Cp) && pp.nextSibling()););
+             if (!jp || Cp > gp) break;
+             bp = jp.to + Dp, bp > op && (this.highlightRange(Zp.cursor(), Math.max(op, jp.from + Dp), Math.min(gp, bp), "", Op), this.startSpan(Math.min(gp, bp), lp))
+ ... (330 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L50-L57` → after: `L15442-L15470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R15442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L15442-L15470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L15442-L15470) · [Before (L50-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L50-L57)

```diff
-       onmessage = hT => {
-         if ("init" === hT.data.action) {
-           if (hT.data.url) try {
-             importScripts(hT.data.url)
-           } catch (mT) {
-             postMessage({
-               action: "error",
-               error: mT
+       return null
+     }
+ 
+     function Up(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : op.selection.tl,
+         Zp = [],
+         Tp = -1;
+       pp: for (let {
+           from: zp,
+           to: Op
+         }
+         of gp) {
+         let pp, gp = Zp.length,
+           Dp = 1e9;
+         for (let ap = zp; ap <= Op;) {
+           let gp = op.doc.lineAt(ap);
+ ... (13 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L60-L64` → after: `L15473-L15511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R15473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L15473-L15511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L15473-L15511) · [Before (L60-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L60-L64)

```diff
-           oT || (oT = BASIS({
-             wasmBinary: hT.data.wasmBinary
-           })), null !== oT && oT.then((TT => {
-             BASIS = TT, TT.initializeBasis(), postMessage({
-               action: "init"
+           ap = gp.to + 1
+         }
+         if (Dp < 1e9)
+           for (let op = gp; op < Zp.length; op++) Zp[op].indent < Zp[op].line.text.length && (Zp[op].indent = Dp);
+         Zp.length == gp + 1 && (Zp[gp].single = !0)
+       }
+       if (2 != pp && Zp.some((pp => pp.comment < 0 && (!pp.empty || pp.single)))) {
+         let pp = [];
+         for (let {
+             line: op,
+             token: Tp,
+             indent: zp,
+             empty: Op,
+             single: Dp
+           }
+           of Zp) !Dp && Op || pp.push({
+ ... (23 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L66-L98` → after: `L15513-L15671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R15513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L15513-L15671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L15513-L15671) · [Before (L66-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L66-L98)

```diff
-           }))
-         } else if ("transcode" === hT.data.action) {
-           const oT = hT.data.config,
-             mT = hT.data.imageData,
-             WT = new BASIS.BasisFile(mT),
-             BT = function(TT) {
-               const wT = TT.getHasAlpha(),
-                 NT = TT.getNumImages(),
-                 dT = [];
-               for (let yT = 0; yT < NT; yT++) {
-                 const wT = {
-                     levels: []
-                   },
-                   NT = TT.getNumLevels(yT);
-                 for (let dT = 0; dT < NT; dT++) {
-                   const NT = {
- ... (17 more removed lines; see GitHub link above)
+           } return {
+           changes: pp
+         }
+       }
+       return null
+     }
+     const rp = Op.e.define(),
+       dp = Op.e.define(),
+       Vp = Op.t.define(),
+       vp = Op.t.define({
+         combine: pp => (0, Op.gb)(pp, {
+           minDepth: 100,
+           newGroupDelay: 500,
+           joinToEvent: (pp, op) => op
+         }, {
+           minDepth: Math.max,
+ ... (143 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L100-L117` → after: `L15673-L15677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R15673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L15673-L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L15673-L15677) · [Before (L100-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L100-L117)

```diff
-           null === FT && (RT = !0, FT = BT.hasAlpha ? dT : NT);
-           let ST = !0;
-           WT.startTranscoding() || (ST = !1);
-           const AT = [];
-           for (let TT = 0; TT < BT.images.length && ST; TT++) {
-             const wT = BT.images[TT];
-             if (void 0 === oT.loadSingleImage || oT.loadSingleImage === TT) {
-               let NT = wT.levels.length;
-               !1 === oT.loadMipmapLevels && (NT = 1);
-               for (let dT = 0; dT < NT; dT++) {
-                 const NT = wT.levels[dT],
-                   yT = VT(WT, TT, dT, FT, RT);
-                 if (!yT) {
-                   ST = !1;
-                   break
-                 }
- ... (2 more removed lines; see GitHub link above)
+           return pp.iterChangedRanges(((pp, op) => gp.push(pp, op))), op.iterChangedRanges(((pp, op, Tp, zp) => {
+             for (let Op = 0; Op < gp.length;) {
+               let pp = gp[Op++],
+                 op = gp[Op++];
+               zp >= pp && Tp <= op && (Zp = !0)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L119-L129` → after: `L15679-L15718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R15679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L15679-L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L15679-L15718) · [Before (L119-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L119-L129)

```diff
-           }
-           WT.close(), WT.delete(), RT && (FT = -1), ST ? postMessage({
-             action: "transcode",
-             success: ST,
-             id: hT.data.id,
-             fileInfo: BT,
-             format: FT
-           }, AT) : postMessage({
-             action: "transcode",
-             success: ST,
-             id: hT.data.id
+           })), Zp
+         }(Dp.changes, pp.changes)) || "input.type.compose" == gp) ? Lp(zp, zp.length - 1, Zp.minDepth, new Jp(pp.changes.compose(Dp.changes), kp(Op.O.mapEffects(pp.effects, Dp.changes), Dp.effects), Dp.mapped, Dp.startSelection, Mp)) : Lp(zp, zp.length, Zp.minDepth, pp), new wp(z … [truncated]
+       }
+       addSelection(pp, op, gp, Zp) {
+         let Tp = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Mp;
+         return Tp.length > 0 && op - this.prevTime < Zp && gp == this.prevUserEvent && gp && /^select($|\.)/.test(gp) && (zp = Tp[Tp.length - 1], Op = pp, zp.tl.length == Op.tl.length && 0 === zp.tl.filter(((pp, op) => pp.empty != Op.tl[op].empty)).length) ? this : new wp(Xp(this … [truncated]
+         var zp, Op
+       }
+       addMapping(pp) {
+         return new wp(Wp(this.done, pp), Wp(this.undone, pp), this.prevTime, this.prevUserEvent)
+       }
+       pop(pp, op, gp) {
+         let Zp = 0 == pp ? this.done : this.undone;
+         if (0 == Zp.length) return null;
+         let Tp = Zp[Zp.length - 1],
+           zp = Tp.selectionsAfter[0] || (Tp.startSelection ? Tp.startSelection.map(Tp.changes.invertedDesc, 1) : op.selection);
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L133-L147` → after: `L15723-L15875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R15723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L15723-L15875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L15723-L15875) · [Before (L133-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L133-L147)

```diff
-     }! function(TT) {
-       TT[TT.cTFETC1 = 0] = "cTFETC1", TT[TT.cTFETC2 = 1] = "cTFETC2", TT[TT.cTFBC1 = 2] = "cTFBC1", TT[TT.cTFBC3 = 3] = "cTFBC3", TT[TT.cTFBC4 = 4] = "cTFBC4", TT[TT.cTFBC5 = 5] = "cTFBC5", TT[TT.cTFBC7 = 6] = "cTFBC7", TT[TT.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", TT[TT.cTFPVR … [truncated]
-     }(dT || (dT = {}));
-     const oT = {
-       JSModuleURL: `${yT.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
-       WasmModuleURL: `${yT.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
-     };
-     let VT = null,
-       hT = null,
-       mT = 0;
-     const WT = async () => (VT || (VT = new Promise(((TT, wT) => {
-       hT ? TT(hT) : yT.e.LoadFileAsync(yT.e.GetBabylonScriptURL(oT.WasmModuleURL)).then((NT => {
-         if ("function" !== typeof URL) return wT("Basis transcoder requires an environment with a URL constructor");
-         const dT = URL.createObjectURL(new Blob([`(${GT})()`], {
-           type: "application/javascript"
+     }
+     wp.empty = new wp(Mp, Mp);
+     const Pp = [{
+       key: "Mod-z",
+       run: Fp,
+       preventDefault: !0
+     }, {
+       key: "Mod-y",
+       mac: "Mod-Shift-z",
+       run: Ap,
+       preventDefault: !0
+     }, {
+       linux: "Ctrl-Shift-z",
+       run: Ap,
+       preventDefault: !0
+     }, {
+ ... (137 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L149-L168` → after: `L15877-L16134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R15877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L15877-L16134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L15877-L16134) · [Before (L149-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L149-L168)

```diff
-         hT = new Worker(dT), async function(TT, wT, NT) {
-           return await new Promise(((dT, rT) => {
-             const xT = wT => {
-               "init" === wT.data.action ? (TT.removeEventListener("message", xT), dT(TT)) : "error" === wT.data.action && rT(wT.data.error || "error initializing worker")
-             };
-             TT.addEventListener("message", xT), TT.postMessage({
-               action: "init",
-               url: NT ? yT.e.GetBabylonScriptURL(NT) : void 0,
-               wasmBinary: wT
-             }, [wT])
-           }))
-         }(hT, NT, oT.JSModuleURL).then(TT, wT)
-       })).catch(wT)
-     }))), await VT), BT = async (TT, wT) => {
-       const NT = TT instanceof ArrayBuffer ? new Uint8Array(TT) : TT;
-       return await new Promise(((TT, dT) => {
- ... (4 more removed lines; see GitHub link above)
+       return !!Zp && (op(Yp(pp, Tp)), !0)
+     }
+ 
+     function Bo(pp, op) {
+       let gp = Hp(pp.state.selection, (pp => {
+         let gp = op(pp);
+         return Op.n.range(pp.anchor, gp.head, gp.goalColumn, gp.bidiLevel || void 0, gp.assoc)
+       }));
+       return !gp.eq(pp.state.selection) && (pp.dispatch(Yp(pp.state, gp)), !0)
+     }
+ 
+     function Io(pp, op) {
+       return Bo(pp, (gp => pp.moveByChar(gp, op)))
+     }
+     const bo = pp => Io(pp, !hp(pp)),
+       jo = pp => Io(pp, hp(pp));
+ ... (242 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L170-L181` → after: `L16136-L16184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R16136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L16136-L16184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L16136-L16184) · [Before (L170-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L170-L181)

```diff
-           hT.addEventListener("message", rT);
-           const xT = new Uint8Array(NT.byteLength);
-           xT.set(new Uint8Array(NT.buffer, NT.byteOffset, NT.byteLength)), hT.postMessage({
-             action: "transcode",
-             id: yT,
-             imageData: xT,
-             config: wT,
-             ignoreSupportedFormats: false
-           }, [xT.buffer])
-         }), (TT => {
-           dT(TT)
-         }))
+             let gp, Zp = (0, ap.nb)(pp).resolveInner(op),
+               Tp = Zp.childBefore(op),
+               zp = Zp.childAfter(op);
+             return Tp && zp && Tp.to <= op && zp.from >= op && (gp = Tp.type.prop(Bp.g.closedBy)) && gp.indexOf(zp.name) > -1 && pp.doc.lineAt(Tp.to).from == pp.doc.lineAt(zp.from).from && !/\S/.test(pp.sliceDoc(Tp.to, zp.from)) ? {
+               from: Tp.to,
+               to: zp.from
+             } : null
+           }(gp, Zp);
+           pp && (Zp = Tp = (Tp <= zp.to ? zp : gp.doc.lineAt(Tp)).to);
+           let Ip = new ap.g(gp, {
+               simulateBreak: Zp,
+               simulateDoubleBreak: !!Dp
+             }),
+             lp = (0, ap.U)(Ip, Zp);
+           for (null == lp && (lp = (0, Op.ib)(/^\s*/.exec(gp.doc.lineAt(Zp).text)[0], gp.tabSize)); Tp < zp.to && /\s/.test(zp.text[Tp - zp.from]);) Tp++;
+           Dp ? ({
+ ... (33 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L183-L196` → after: `L16186-L16768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R16186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L16186-L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L16186-L16768) · [Before (L183-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L183-L196)

```diff
-     }, FT = (TT, wT) => {
-       let NT = wT._gl?.TEXTURE_2D;
-       TT.isCube && (NT = wT._gl?.TEXTURE_CUBE_MAP), wT._bindTextureDirectly(NT, TT, !0)
-     }, RT = (TT, wT) => {
-       const NT = TT.bS();
-       for (let yT = 0; yT < wT.fileInfo.images.length; yT++) {
-         const GT = wT.fileInfo.images[yT].levels[0];
-         if (TT._invertVScale = TT.invertY, -1 === wT.format || wT.format === dT.cTFRGB565)
-           if (TT.type = 10, TT.format = 4, !NT._features.basisNeedsPOT || Math.log2(GT.width) % 1 === 0 && Math.log2(GT.height) % 1 === 0) TT._invertVScale = !TT.invertY, TT.width = GT.width + 3 & -4, TT.height = GT.height + 3 & -4, TT.samplingMode = 2, FT(TT, NT), NT._uploadData … [truncated]
-           else {
-             const wT = new YT.b(NT, 2);
-             TT._invertVScale = TT.invertY, wT.type = 10, wT.format = 4, wT.width = GT.width + 3 & -4, wT.height = GT.height + 3 & -4, FT(wT, NT), NT._uploadDataToTextureDirectly(wT, new Uint16Array(GT.transcodedPixels.buffer), yT, 0, 4, !0), NT._rescaleTexture(wT, TT, NT.scenes[0 … [truncated]
-               NT._releaseTexture(wT), FT(TT, NT)
-             }))
+     }
+     const Ho = pp => {
+         let {
+           state: op,
+           dispatch: gp
+         } = pp;
+         return !op.readOnly && (gp(op.update(Po(op, ((pp, gp) => {
+           gp.push({
+             from: pp.from,
+             insert: op.facet(ap.cb)
+           })
+         })), {
+           userEvent: "input.indent"
+         })), !0)
+       },
+       uo = pp => {
+ ... (567 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L209-L222` → after: `L16830-L16963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R16830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L16830-L16963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L16830-L16963) · [Before (L209-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L209-L222)

```diff
-     }, ST = {
-       JSModuleURL: oT.JSModuleURL,
-       WasmModuleURL: oT.WasmModuleURL,
-       GetInternalFormatFromBasisFormat: (TT, wT) => {
-         let NT;
-         switch (TT) {
-           case dT.cTFETC1:
-             NT = 36196;
-             break;
-           case dT.cTFBC1:
-             NT = 33776;
-             break;
-           case dT.cTFBC4:
-             NT = 33779;
+     }, {
+       dark: !1
+     });
+     class Ug {
+       constructor(pp, op) {
+         this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = op, this.timeoutMS = op, this.callbacks.push(pp)
+       }
+       Ll() {
+         if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
+           this.isTimeExhausted = !0;
+           var pp = this.callbacks.slice();
+           this.callbacks.length = 0, pp.forEach((pp => {
+             try {
+               pp()
+             } catch (op) {
+               console.error("TimeoutLatch callback error:", op)
+ ... (118 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L224-L225` → after: `L16965-L16966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R16965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L16965-L16966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L16965-L16966) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L224-L225)

```diff
-           case dT.cTFASTC_4x4:
-             NT = 37808;
+           case "dark":
+             Bp.push(Cg);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L227-L228` → after: `L16968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R16968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L16968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L16968) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L227-L228)

```diff
-           case dT.cTFETC2:
-             NT = 37496;
+           case "none":
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L230-L231` → after: `L16970-L16971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R16970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L16970-L16971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L16970-L16971) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L230-L231)

```diff
-           case dT.cTFBC7:
-             NT = 36492
+           default:
+             Bp.push(Tp)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L233-L238` → after: `L16973-L17148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R16973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L16973-L17148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L16973-L17148) · [Before (L233-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L233-L238)

```diff
-         if (void 0 === NT) throw "The chosen Basis transcoder format is not currently supported";
-         return NT
-       },
-       TranscodeAsync: BT,
-       LoadTextureFromTranscodeResult: RT
-     };
+         return !1 === gp && Bp.push(Dp.h.editable.of(!1)), Zp && Bp.push(Op.q.readOnly.of(!0)), [...Bp]
+       }({
+         theme: bp,
+         editable: Vp,
+         readOnly: vp,
+         placeholder: dp,
+         indentWithTab: Sp,
+         basicSetup: Rp
+       }), Gp = [Wp, mp, ...cp];
+       return Bp && "function" === typeof Bp && Gp.push(Dp.h.updateListener.of(Bp)), Gp = Gp.concat(Ip), (0, zp.useLayoutEffect)((() => {
+         if (yp && !kp) {
+           var pp = {
+               doc: op,
+               selection: gp,
+               extensions: Gp
+             },
+ ... (160 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L240-L241` → after: `L17150-L17174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R17150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L17150-L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L17150-L17174) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L240-L241)

```diff
-       constructor() {
-         this.supportCascades = !1
+       constructor(pp, op) {
+         this.rules = [];
+         let {
+           finish: gp
+         } = op || {};
+ 
+         function Zp(pp) {
+           return /^@/.test(pp) ? [pp] : pp.split(/,\s*/)
+         }
+ 
+         function Tp(pp, op, zp, Op) {
+           let Dp = [],
+             ap = /^@(\w+)\b/.exec(pp[0]),
+             Bp = ap && "keyframes" == ap[1];
+           if (ap && null == op) return zp.push(pp[0] + ";");
+           for (let gp in op) {
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L243-L261` → after: `L17176-L17177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R17176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L17176-L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L17176-L17177) · [Before (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L243-L261)

```diff
-       loadCubeData(TT, wT, NT, dT, rT) {
-         if (Array.isArray(TT)) return;
-         const xT = wT.bS().getCaps(),
-           YT = {
-             supportedCompressionFormats: {
-               etc1: !!xT.etc1,
-               s3tc: !!xT.s3tc,
-               pvrtc: !!xT.pvrtc,
-               etc2: !!xT.etc2,
-               astc: !!xT.astc,
-               bc7: !!xT.bptc
-             }
-           };
-         BT(TT, YT).then((TT => {
-           const NT = TT.fileInfo.images[0].levels.length > 1 && wT.generateMipMaps;
-           RT(wT, TT), wT.bS()._setCubeMapTextureParams(wT, NT), wT.isReady = !0, wT.onLoadedObservable.notifyObservers(wT), wT.onLoadedObservable.clear(), dT && dT()
- ... (3 more removed lines; see GitHub link above)
+       getRules() {
+         return this.rules.join("\n")
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L263-L283` → after: `L17179-L17226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R17179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L17179-L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/350.js#L17179-L17226) · [Before (L263-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/350.js#L263-L283)

```diff
-       loadData(TT, wT, NT) {
-         const dT = wT.bS().getCaps(),
-           rT = {
-             supportedCompressionFormats: {
-               etc1: !!dT.etc1,
-               s3tc: !!dT.s3tc,
-               pvrtc: !!dT.pvrtc,
-               etc2: !!dT.etc2,
-               astc: !!dT.astc,
-               bc7: !!dT.bptc
-             }
-           };
-         BT(TT, rT).then((TT => {
-           const dT = TT.fileInfo.images[0].levels[0],
-             yT = TT.fileInfo.images[0].levels.length > 1 && wT.generateMipMaps;
-           NT(dT.width, dT.height, yT, -1 !== TT.format, (() => {
- ... (5 more removed lines; see GitHub link above)
+       static newName() {
+         let pp = zp[Zp] || 1;
+         return zp[Zp] = pp + 1, "\u037c" + pp.toString(36)
+       }
+       static mount(pp, op, gp) {
+         let Zp = pp[Tp],
+           zp = gp && gp.nonce;
+         Zp ? zp && Zp.setNonce(zp) : Zp = new ap(pp, zp), Zp.mount(Array.isArray(op) ? op : [op], pp)
+       }
+     }
+     let Dp = new Map;
+     class ap {
+       constructor(pp, op) {
+         let gp = pp.ownerDocument || pp,
+           Zp = gp.defaultView;
+         if (!pp.head && pp.adoptedStyleSheets && Zp.CSSStyleSheet) {
+ ... (32 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/351.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/351.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L4-L6` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/351.js#L4-L28) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/351.js#L4-L6)

```diff
-   53958: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       _HDRTextureLoader: () => VT
+   54601: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => vo,
+       i: () => Mp,
+       ChangeSet: () => np,
+       k: () => no,
+       n: () => Hp,
+       q: () => co,
+       t: () => Qp,
+       x: () => kp,
+       z: () => zo,
+       G: () => xo,
+       C: () => Qo,
+       K: () => wo,
+       O: () => Fo,
+       S: () => Np,
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L8-L17` → after: `L30-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L30-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/351.js#L30-L1105) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/351.js#L8-L17)

```diff
-     var dT = NT(41278);
-     class yT {
-       static ConvertPanoramaToCubemap(TT, wT, NT, dT) {
-         let yT, rT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           xT = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!TT) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (TT.length != wT * NT * 3) {
-           if (TT.length != wT * NT * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           yT = 4
-         } else yT = 3;
+     let Zp = [],
+       Tp = [];
+ 
+     function zp(pp) {
+       if (pp < 768) return !1;
+       for (let op = 0, gp = Zp.length;;) {
+         let zp = op + gp >> 1;
+         if (pp < Zp[zp]) gp = zp;
+         else {
+           if (!(pp >= Tp[zp])) return !0;
+           op = zp + 1
+         }
+         if (op == gp) return !1
+       }
+     }
+ 
+ ... (1060 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L19-L50` → after: `L1107-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1107-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/351.js#L1107-L1210) · [Before (L19-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/351.js#L19-L50)

```diff
-           front: this.CreateCubemapTexture(dT, this.FACE_FRONT, TT, wT, NT, rT, xT, yT),
-           back: this.CreateCubemapTexture(dT, this.FACE_BACK, TT, wT, NT, rT, xT, yT),
-           left: this.CreateCubemapTexture(dT, this.FACE_LEFT, TT, wT, NT, rT, xT, yT),
-           right: this.CreateCubemapTexture(dT, this.FACE_RIGHT, TT, wT, NT, rT, xT, yT),
-           up: this.CreateCubemapTexture(dT, this.FACE_UP, TT, wT, NT, rT, xT, yT),
-           down: this.CreateCubemapTexture(dT, this.FACE_DOWN, TT, wT, NT, rT, xT, yT),
-           size: dT,
-           type: 1,
-           format: 4,
-           gammaSpace: !1
-         }
-       }
-       static CreateCubemapTexture(TT, wT, NT, dT, yT, rT, xT, YT) {
-         const GT = new ArrayBuffer(TT * TT * 4 * 3),
-           oT = new Float32Array(GT),
-           VT = rT ? Math.max(1, Math.round(dT / 4 / TT)) : 1,
- ... (16 more removed lines; see GitHub link above)
+           create: pp => (pp.values[op] = this.create(pp), 1),
+           update: (pp, gp) => {
+             let Zp = pp.values[op],
+               Tp = this.updateF(Zp, gp);
+             return this.compareF(Zp, Tp) ? 0 : (pp.values[op] = Tp, 1)
+           },
+           reconfigure: (pp, gp) => {
+             let Zp, Tp = pp.facet(Kp),
+               zp = gp.facet(Kp);
+             return (Zp = Tp.find((pp => pp.field == this))) && Zp != zp.find((pp => pp.field == this)) ? (pp.values[op] = Zp.create(pp), 1) : null != gp.config.address[this.id] ? (pp.values[op] = gp.field(this), 0) : (pp.values[op] = this.create(pp), 1)
+           }
+         }
+       }
+       init(pp) {
+         return [this, Kp.of({
+           field: this,
+ ... (88 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L52` → after: `L1212-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1212-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/351.js#L1212-L1408) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/351.js#L52)

```diff
-             RT += FT * hT
+             }
+             return zp(pp, go), Zp.reduce(((pp, op) => pp.concat(op)))
+           }(pp, op, zp)) lp instanceof Np ? Zp.push(lp) : (Tp[lp.facet.id] || (Tp[lp.facet.id] = [])).push(lp);
+         let Op = Object.create(null),
+           Dp = [],
+           ap = [];
+         for (let lp of Zp) Op[lp.id] = ap.length << 1, ap.push((pp => lp.slot(pp)));
+         let Bp = null === gp || void 0 === gp ? void 0 : gp.config.facets;
+         for (let lp in Tp) {
+           let pp = Tp[lp],
+             op = pp[0].facet,
+             Zp = Bp && Bp[lp] || [];
+           if (pp.every((pp => 0 == pp.type)))
+             if (Op[op.id] = Dp.length << 1 | 1, Ep(Zp, pp)) Dp.push(gp.facet(op));
+             else {
+               let Zp = op.combine(pp.map((pp => pp.value)));
+ ... (181 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L56-L68` → after: `L1500-L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1500-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/351.js#L1500-L1513) · [Before (L56-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/351.js#L56-L68)

```diff
-       static CalcProjectionSpherical(TT, wT, NT, dT, yT, rT) {
-         let xT = Math.atan2(TT.z, TT.x);
-         const YT = Math.acos(TT.y);
-         for (; xT < -Math.PI;) xT += 2 * Math.PI;
-         for (; xT > Math.PI;) xT -= 2 * Math.PI;
-         let GT = xT / Math.PI;
-         const oT = YT / Math.PI;
-         GT = .5 * GT + .5;
-         let VT = Math.round(GT * NT);
-         VT < 0 ? VT = 0 : VT >= NT && (VT = NT - 1);
-         let hT = Math.round(oT * dT);
-         hT < 0 ? hT = 0 : hT >= dT && (hT = dT - 1);
-         const mT = rT ? dT - hT - 1 : hT;
+       changeByRange(pp) {
+         let op = this.selection,
+           gp = pp(op.tl[0]),
+           Zp = this.changes(gp.changes),
+           Tp = [gp.range],
+           zp = Mo(gp.effects);
+         for (let Op = 1; Op < op.tl.length; Op++) {
+           let gp = pp(op.tl[Op]),
+             Dp = this.changes(gp.changes),
+             ap = Dp.map(Zp);
+           for (let pp = 0; pp < Op; pp++) Tp[pp] = Tp[pp].map(ap);
+           let Bp = Zp.mapDesc(Dp, !0);
+           Tp.push(gp.range.map(Bp)), Zp = Zp.compose(ap), zp = Fo.mapEffects(zp, ap).concat(Fo.mapEffects(Mo(gp.effects), Bp))
+         }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L70-L72` → after: `L1515-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1515-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/351.js#L1515-L1613) · [Before (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/351.js#L70-L72)

```diff
-           r: wT[mT * NT * yT + VT * yT + 0],
-           g: wT[mT * NT * yT + VT * yT + 1],
-           b: wT[mT * NT * yT + VT * yT + 2]
+           changes: Zp,
+           selection: Hp.create(Tp, op.mainIndex),
+           effects: zp
+         }
+       }
+       changes() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
+         return pp instanceof np ? pp : np.of(pp, this.doc.length, this.facet(co.lineSeparator))
+       }
+       toText(pp) {
+         return Cp.of(pp.split(this.facet(co.lineSeparator) || Lp))
+       }
+       sliceDoc() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
+         return this.doc.sliceString(pp, op, this.lineBreak)
+ ... (83 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L77-L80` → after: `L1624-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1624-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/351.js#L1624-L1657) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/351.js#L77-L80)

```diff
-     function rT(TT, wT, NT, dT, yT, rT) {
-       yT > 0 ? (yT = function(TT, wT) {
-         return wT > 1023 ? TT * Math.pow(2, 1023) * Math.pow(2, wT - 1023) : wT < -1074 ? TT * Math.pow(2, -1074) * Math.pow(2, wT + 1074) : TT * Math.pow(2, wT)
-       }(1, yT - 136), TT[rT + 0] = wT * yT, TT[rT + 1] = NT * yT, TT[rT + 2] = dT * yT) : (TT[rT + 0] = 0, TT[rT + 1] = 0, TT[rT + 2] = 0)
+     function Go(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         Zp = {};
+       for (let Tp of pp)
+         for (let pp of Object.keys(Tp)) {
+           let op = Tp[pp],
+             zp = Zp[pp];
+           if (void 0 === zp) Zp[pp] = op;
+           else if (zp === op || void 0 === op);
+           else {
+             if (!Object.hasOwnProperty.call(gp, pp)) throw new Error("Config merge conflict for field " + pp);
+             Zp[pp] = gp[pp](zp, op)
+           }
+         }
+       for (let Tp in op) void 0 === Zp[Tp] && (Zp[Tp] = op[Tp]);
+       return Zp
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L84-L86` → after: `L1661-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1661-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/351.js#L1661-L1670) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/351.js#L84-L86)

```diff
-       let NT, dT = "";
-       for (let yT = wT; yT < TT.length - wT && (NT = String.fromCharCode(TT[yT]), "\n" != NT); yT++) dT += NT;
-       return dT
+       return pp == op || pp.constructor == op.constructor && pp.eq(op)
+     }
+     wo.prototype.startSide = wo.prototype.endSide = 0, wo.prototype.point = !1, wo.prototype.mapMode = kp.TrackDel;
+     class Ho {
+       constructor(pp, op, gp) {
+         this.from = pp, this.to = op, this.value = gp
+       }
+       static create(pp, op, gp) {
+         return new Ho(pp, op, gp)
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L89-L134` → after: `L1673-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1673-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/351.js#L1673-L1846) · [Before (L89-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/351.js#L89-L134)

```diff
-     function YT(TT) {
-       let wT = xT(TT, 0);
-       if ("#" != wT[0] || "?" != wT[1]) throw "Bad HDR Format.";
-       let NT = !1,
-         dT = !1,
-         yT = 0;
-       do {
-         yT += wT.length + 1, wT = xT(TT, yT), "FORMAT=32-bit_rle_rgbe" == wT ? dT = !0 : 0 == wT.length && (NT = !0)
-       } while (!NT);
-       if (!dT) throw "HDR Bad header format, unsupported FORMAT";
-       yT += wT.length + 1, wT = xT(TT, yT);
-       const rT = /^-Y (.*) \+X (.*)$/g.exec(wT);
-       if (!rT || rT.length < 3) throw "HDR Bad header format, no size";
-       const YT = parseInt(rT[2]),
-         GT = parseInt(rT[1]);
-       if (YT < 8 || YT > 32767) throw "HDR Bad header format, unsupported size";
- ... (30 more removed lines; see GitHub link above)
+     function uo(pp, op) {
+       return pp.from - op.from || pp.value.startSide - op.value.startSide
+     }
+     class Yo {
+       constructor(pp, op, gp, Zp) {
+         this.from = pp, this.to = op, this.value = gp, this.agp = Zp
+       }
+       get length() {
+         return this.to[this.to.length - 1]
+       }
+       findIndex(pp, op, gp) {
+         let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           Tp = gp ? this.to : this.from;
+         for (let zp = Zp, Op = Tp.length;;) {
+           if (zp == Op) return zp;
+           let Zp = zp + Op >> 1,
+ ... (158 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L137` → after: `L1869-L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1869-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/351.js#L1869-L2004) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/351.js#L137)

```diff
-       }(TT, wT)
+       }
+     }
+     xo.empty = new xo([], [], null, -1), xo.empty.nextLayer = xo.empty;
+     class Qo {
+       finishChunk(pp) {
+         this.chunks.push(new Yo(this.from, this.to, this.value, this.agp)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.agp), this.agp = -1, pp && (this.from = [], this.to = [], this.value = [])
+       }
+       constructor() {
+         this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.agp = -1, this.setMaxPoint = -1, this.nextLayer = null
+       }
+       add(pp, op, gp) {
+         this.addInner(pp, op, gp) || (this.nextLayer || (this.nextLayer = new Qo)).add(pp, op, gp)
+       }
+       addInner(pp, op, gp) {
+         let Zp = pp - this.lastTo || gp.startSide - this.last.endSide;
+         if (Zp <= 0 && (pp - this.lastFrom || gp.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
+ ... (120 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L141-L148` → after: `L2008-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L2008-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/351.js#L2008-L2013) · [Before (L141-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/351.js#L141-L148)

```diff
-       let NT = wT.height;
-       const dT = wT.width;
-       let yT, xT, YT, GT, oT, VT = wT.dataPosition;
-       const hT = new ArrayBuffer(wT.width * wT.height * 4 * 3),
-         mT = new Float32Array(hT);
-       for (; NT > 0;) {
-         for (oT = 0; oT < wT.width; oT++) yT = TT[VT++], xT = TT[VT++], YT = TT[VT++], GT = TT[VT++], rT(mT, yT, xT, YT, GT, (wT.height - NT) * dT * 3 + 3 * oT);
-         NT--
+       for (let gp = pp[op];;) {
+         let Zp = 1 + (op << 1);
+         if (Zp >= pp.length) break;
+         let Tp = pp[Zp];
+         if (Zp + 1 < pp.length && Tp.compare(pp[Zp + 1]) >= 0 && (Tp = pp[Zp + 1], Zp++), gp.compare(Tp) < 0) break;
+         pp[Zp] = gp, pp[op] = Tp, op = Zp
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L154-L170` → after: `L2017-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L2017-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/351.js#L2017-L2143) · [Before (L154-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/351.js#L154-L170)

```diff
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
-       }
-       loadData(TT, wT, NT) {
-         const dT = new Uint8Array(TT.buffer, TT.byteOffset, TT.byteLength),
-           yT = YT(dT),
-           rT = GT(dT, yT),
-           xT = yT.width * yT.height,
-           oT = new Float32Array(4 * xT);
-         for (let YT = 0; YT < xT; YT += 1) oT[4 * YT] = rT[3 * YT], oT[4 * YT + 1] = rT[3 * YT + 1], oT[4 * YT + 2] = rT[3 * YT + 2], oT[4 * YT + 3] = 1;
-         NT(yT.width, yT.height, wT.generateMipMaps, !1, (() => {
-           const TT = wT.bS();
-           wT.type = 1, wT.format = 5, wT._gammaSpace = !1, TT._uploadDataToTextureDirectly(wT, oT)
- ... (1 more removed lines; see GitHub link above)
+       constructor(pp, op, gp) {
+         this.Bgp = gp, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = to.from(pp, op, gp)
+       }
+       goto(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.cursor.goto(pp, op), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = pp, this.endSide = op, this.openStart = -1, this.next(), this
+       }
+       forward(pp, op) {
+         for (; this.minActive > -1 && (this.activeTo[this.minActive] - pp || this.active[this.minActive].endSide - op) < 0;) this.removeActive(this.minActive);
+         this.cursor.forward(pp, op)
+       }
+       removeActive(pp) {
+         pg(this.active, pp), pg(this.activeTo, pp), pg(this.activeRank, pp), this.minActive = gg(this.active, this.activeTo)
+       }
+       addActive(pp) {
+         let op = 0,
+ ... (111 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/352.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/352.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L4-L78` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/352.js#L4-L7) · [Before (L4-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/352.js#L4-L78)

```diff
-   53967: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       _KTXTextureLoader: () => FT
-     });
-     var dT = NT(41165);
-     class yT {
-       constructor(TT, wT) {
-         if (this.data = TT, this.isInvalid = !1, !yT.IsValid(TT)) return this.isInvalid = !0, void dT.b.Error("texture missing KTX identifier");
-         const NT = Uint32Array.BYTES_PER_ELEMENT,
-           rT = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * NT),
-           xT = 67305985 === rT.getUint32(0, !0);
-         return this.glType = rT.getUint32(1 * NT, xT), this.glTypeSize = rT.getUint32(2 * NT, xT), this.glFormat = rT.getUint32(3 * NT, xT), this.glInternalFormat = rT.getUint32(4 * NT, xT), this.glBaseInternalFormat = rT.getUint32(5 * NT, xT), this.pixelWidth = rT.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(TT, wT) {
-         switch (this.loadType) {
-           case yT.COMPRESSED_2D:
- ... (59 more removed lines; see GitHub link above)
+   54691: pp => {
+     function op(pp) {
+       var op = new Error("Cannot find module '" + pp + "'");
+       throw op.code = "MODULE_NOT_FOUND", op
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L80-L105` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/352.js#L9-L19) · [Before (L80-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/352.js#L80-L105)

```diff
-     class xT extends rT {
-       constructor(TT, wT) {
-         let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xT.DefaultOptions;
-         super([]), this._maxWorkers = TT, this._createWorkerAsync = wT, this._options = NT
-       }
-       push(TT) {
-         if (!this._executeOnIdleWorker(TT))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const wT = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(wT), this._execute(wT, TT)
-           } else this._pendingActions.push(TT)
-       }
-       _execute(TT, wT) {
- ... (10 more removed lines; see GitHub link above)
+     op.keys = () => [], op.resolve = op, op.id = 54691, pp.exports = op
+   },
+   54761: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Zp,
+       d: () => Tp
+     });
+     const Zp = "Sends one question to the AI",
+       Tp = {
+         title: Zp,
+         "data-asks-ai": !0
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L107-L111` → after: `L21-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/352.js#L21-L35) · [Before (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/352.js#L107-L111)

```diff
-     }
-     xT.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
-     };
-     var YT, GT, oT, VT = NT(41408);
+   },
+   54669: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Zp
+     });
+     const Zp = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	declare const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	declare const lobbyOwnerId: string | null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L113-L116` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/352.js#L37-L41) · [Before (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/352.js#L113-L116)

```diff
-     function hT(TT, wT) {
-       const NT = wT?.jsDecoderModule || KTX2DECODER;
-       TT && (TT.wasmBaseUrl && (NT.Transcoder.WasmBaseUrl = TT.wasmBaseUrl), TT.wasmUASTCToASTC && (NT.LiteTranscoder_UASTC_ASTC.WasmModuleURL = TT.wasmUASTCToASTC), TT.wasmUASTCToBC7 && (NT.LiteTranscoder_UASTC_BC7.WasmModuleURL = TT.wasmUASTCToBC7), TT.wasmUASTCToRGBA_UNORM &&  … [truncated]
-     }
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L118-L303` → after: `L43-L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L43-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/352.js#L43-L2289) · [Before (L118-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/352.js#L118-L303)

```diff
-     function mT(TT) {
-       let wT;
-       "undefined" === typeof TT && "undefined" !== typeof KTX2DECODER && (TT = KTX2DECODER), onmessage = NT => {
-         if (NT.data) switch (NT.data.action) {
-           case "init": {
-             const dT = NT.data.urls;
-             dT && (dT.jsDecoderModule && "undefined" === typeof TT && (importScripts(dT.jsDecoderModule), TT = KTX2DECODER), hT(dT)), NT.data.wasmBinaries && hT(void 0, {
-               ...NT.data.wasmBinaries,
-               jsDecoderModule: TT
-             }), wT = new TT.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             TT.KTX2Decoder.DefaultDecoderOptions = NT.data.options;
- ... (170 more removed lines; see GitHub link above)
+ 	interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (2231 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L306-L451` → after: `L4348-L4349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L4348-L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/352.js#L4348-L4349) · [Before (L306-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/352.js#L306-L451)

```diff
-       switch (TT) {
-         case 35916:
-           return 33776;
-         case 35918:
-           return 33778;
-         case 35919:
-           return 33779;
-         case 37493:
-           return 37492;
-         case 37497:
-           return 37496;
-         case 37495:
-           return 37494;
-         case 37840:
-           return 37808;
-         case 37841:
- ... (130 more removed lines; see GitHub link above)
+       var op = new Error("Cannot find module '" + pp + "'");
+       throw op.code = "MODULE_NOT_FOUND", op
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L453` → after: `L4351-L4360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R4351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L4351-L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/352.js#L4351-L4360) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/352.js#L453)

```diff
-   }
+     op.keys = () => [], op.resolve = op, op.id = 54737, pp.exports = op
+   },
+   54688: () => {},
+   54723: () => {},
+   54708: () => {},
+   54746: () => {},
+   54715: () => {},
+   54711: () => {},
+   54699: () => {},
+   54730: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/353.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/353.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575)

#### 1. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/353.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/353.js#L4-L6)

```diff
-   53972: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       _TGATextureLoader: () => YT
+   54674: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Zp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L8-L156` → after: `L8-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L8-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/353.js#L8-L1413) · [Before (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/353.js#L8-L156)

```diff
-     var dT = NT(41165);
- 
-     function yT(TT) {
-       let wT = 0;
-       return {
-         id_length: TT[wT++],
-         colormap_type: TT[wT++],
-         image_type: TT[wT++],
-         colormap_index: TT[wT++] | TT[wT++] << 8,
-         colormap_length: TT[wT++] | TT[wT++] << 8,
-         colormap_size: TT[wT++],
-         origin: [TT[wT++] | TT[wT++] << 8, TT[wT++] | TT[wT++] << 8],
-         width: TT[wT++] | TT[wT++] << 8,
-         height: TT[wT++] | TT[wT++] << 8,
-         pixel_size: TT[wT++],
-         flags: TT[17]
- ... (133 more removed lines; see GitHub link above)
+     const Zp = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
+      */
+     get(key: K): V | undefined;
+     /**
+ ... (1390 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L158-L172` → after: `L1415-L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L1415-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/353.js#L1415-L7378) · [Before (L158-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/353.js#L158-L172)

```diff
-     class YT {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData() {
-         throw ".env not supported in Cube."
-       }
-       loadData(TT, wT, NT) {
-         const dT = new Uint8Array(TT.buffer, TT.byteOffset, TT.byteLength),
-           xT = yT(dT);
-         NT(xT.width, xT.height, wT.generateMipMaps, !1, (() => {
-           rT(wT, dT)
-         }))
-       }
-     }
+ }
+ 
+ interface Map<K, V> {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface Set<T> {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface JSON {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface Function {
+     /**
+ ... (5948 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/354.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/354.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L4-L7` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/354.js#L4-L16) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/354.js#L4-L7)

```diff
-   53976: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       ReadExrDataAsync: () => hw,
-       _ExrTextureLoader: () => Vw
+   54680: (pp, op, gp) => {
+     function Zp() {
+       return Zp = Object.assign ? Object.assign.bind() : function(pp) {
+         for (var op = 1; op < arguments.length; op++) {
+           var gp = arguments[op];
+           for (var Zp in gp)({}).hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
+         }
+         return pp
+       }, Zp.apply(null, arguments)
+     }
+     gp.d(op, {
+       e: () => bp,
+       h: () => Dp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L9-L26` → after: `L18-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L18-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/354.js#L18-L121) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/354.js#L9-L26)

```diff
-     var dT = NT(41165),
-       yT = NT(41297),
-       rT = NT(41383);
-     const xT = 4,
-       YT = 4,
-       GT = 1,
-       oT = 2,
-       VT = 8,
-       hT = 65536,
-       mT = hT >> 3,
-       WT = 14,
-       BT = 65537,
-       FT = 1 << WT,
-       RT = FT - 1,
-       ST = 59,
-       AT = 63,
- ... (2 more removed lines; see GitHub link above)
+     var Tp = !1;
+     try {
+       Tp = "undefined" !== typeof localStorage
+     } catch (qp) {}
+     var zp = "undefined" !== typeof process,
+       Op = Tp && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || zp && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(pp) {
+         return ""
+       };
+ ... (88 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L29-L165` → after: `L124-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L124-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/354.js#L124-L148) · [Before (L29-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/354.js#L29-L165)

```diff
-       const NT = new Uint8Array(TT);
-       let dT = 0;
-       for (; 0 != NT[wT.value + dT];) dT += 1;
-       const yT = (new TextDecoder).decode(NT.slice(wT.value, wT.value + dT));
-       return wT.value = wT.value + dT + 1, yT
-     }
- 
-     function kT(TT, wT) {
-       const NT = TT.getInt32(wT.value, !0);
-       return wT.value += xT, NT
-     }
- 
-     function XT(TT, wT) {
-       const NT = TT.getUint32(wT.value, !0);
-       return wT.value += xT, NT
-     }
- ... (121 more removed lines; see GitHub link above)
+       return function() {
+         for (var gp = arguments.length, Zp = new Array(gp), Tp = 0; Tp < gp; Tp++) Zp[Tp] = arguments[Tp];
+         var zp = op.apply(void 0, Zp),
+           Dp = "string" === typeof zp ? zp.slice(0, 80) + "..." : zp;
+         return Op.apply(void 0, ["> " + pp].concat(Zp)), Op("< " + Dp), zp
+       }
+     }
+     var Ip = function(pp) {
+         return Zp({}, pp.getDefaultCompilerOptions(), {
+           jsx: pp.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+           module: pp.ModuleKind.ESNext,
+           suppressOutputPathCheck: !0,
+           skipLibCheck: !0,
+           skipDefaultLibCheck: !0
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L211-L220` → after: `L152-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L152-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/354.js#L152-L201) · [Before (L211-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/354.js#L211-L220)

```diff
-         version: NT,
-         spec: rT,
-         ...xT
-       }
-     }
-     const qT = 32768,
-       zT = 65535;
- 
-     function sT(TT, wT, NT, dT, yT) {
-       for (; NT < TT;) wT = wT << 8 | bT(dT, yT), NT += 8;
+         args: [],
+         createDirectory: function() {
+           return ap("createDirectory")
+         },
+         directoryExists: Bp("directoryExists", (function(op) {
+           return Array.from(pp.keys()).some((function(pp) {
+             return pp.startsWith(op)
+           }))
+         })),
+         exit: function() {
+           return ap("exit")
+         },
+         fileExists: Bp("fileExists", (function(op) {
+           return pp.has(op) || pp.has(lp(op))
+         })),
+         getCurrentDirectory: function() {
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L222-L333` → after: `L203-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L203-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/354.js#L203-L218) · [Before (L222-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/354.js#L222-L333)

```diff
-         l: wT >> (NT -= TT) & (1 << TT) - 1,
-         c: wT,
-         lc: NT
-       }
-     }
- 
-     function aT(TT, wT, NT, dT) {
-       return {
-         c: TT = TT << 8 | bT(NT, dT),
-         lc: wT += 8
-       }
-     }
- 
-     function pT(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
-       if (TT == wT) {
-         if (dT < 8) {
- ... (96 more removed lines; see GitHub link above)
+         compilerHost: Zp({}, pp, {
+           getCanonicalFileName: function(pp) {
+             return pp
+           },
+           getDefaultLibFileName: function() {
+             return "/" + gp.getDefaultLibFileName(op)
+           },
+           getNewLine: function() {
+             return pp.newLine
+           },
+           getSourceFile: function(Zp, zp) {
+             var Op, Dp;
+             return Tp.get(Zp) || (Dp = gp.createSourceFile(Zp, pp.readFile(Zp), null != (Op = null != zp ? zp : op.target) ? Op : Ip(gp).target, !1), Tp.set(Dp.fileName, Dp), Dp)
+           },
+           useCaseSensitiveFileNames: function() {
+             return pp.useCaseSensitiveFileNames
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L335-L770` → after: `L220-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/354.js#L220-L228) · [Before (L335-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/354.js#L335-L770)

```diff
-         }
-       }(VT, YT, GT, hT),
-       function(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
-         let oT = 0,
-           VT = 0;
-         const hT = xT,
-           mT = Math.trunc(dT.value + (yT + 7) / 8);
-         for (; dT.value < mT;) {
-           let yT = aT(oT, VT, NT, dT);
-           for (oT = yT.c, VT = yT.lc; VT >= WT;) {
-             const xT = wT[oT >> VT - WT & RT];
-             if (xT.len) {
-               VT -= xT.len;
-               const TT = pT(xT.lit, rT, oT, VT, NT, dT, YT, GT, hT);
-               TT && (oT = TT.c, VT = TT.lc)
-             } else {
- ... (420 more removed lines; see GitHub link above)
+         }),
+         updateFile: function(op) {
+           var gp = Tp.has(op.fileName);
+           return pp.writeFile(op.fileName, op.text), Tp.set(op.fileName, op), gp
+         },
+         deleteFile: function(op) {
+           var gp = Tp.has(op.fileName);
+           return Tp.delete(op.fileName), pp.deleteFile(op.fileName), gp
+         }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/355.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/355.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L4-L249` → after: `L4-L125581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L4-L125581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/355.js#L4-L125581) · [Before (L4-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/355.js#L4-L249)

```diff
-   54047: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => xT
-     });
-     var dT = NT(41167);
-     const yT = "bakedVertexAnimation",
-       rT = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     dT.e.IncludesShadersStore[yT] || (dT.e.IncludesShadersStore[yT] = rT);
-     const xT = {
-       name: yT,
-       shader: rT
-     }
-   },
-   54011: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => xT
- ... (230 more removed lines; see GitHub link above)
+   54693: (pp, op, gp) => {
+     var Zp = "/index.js",
+       Tp = {};
+     (pp => {
+       var op = Object.defineProperty,
+         Tp = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (pp, gp) => {
+           for (var Zp in gp) op(pp, Zp, {
+             get: gp[Zp],
+             enumerable: !0
+           })
+         }),
+         zp = {};
+       Tp(zp, {
+         ANONYMOUS: () => E9,
+         AccessFlags: () => Bz,
+         AssertionLevel: () => Sg,
+ ... (125562 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L251-L396` → after: `L125583-L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR125583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L125583-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/355.js#L125583-L125586) · [Before (L251-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/355.js#L251-L396)

```diff
-       YT = "defaultVertexDeclaration",
-       GT = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
-     dT.e.IncludesShadersStore[YT] || (dT.e.IncludesShadersStore[YT] = GT);
-     const oT = {
-       name: YT,
-       shader: GT
-     };
-     var VT = NT(53984),
-       hT = NT(53987),
-       mT = NT(53993);
-     const WT = "uvAttributeDeclaration",
-       BT = "#ifdef UV{X}\nattribute vec2 uv{X};\n#endif\n";
-     dT.e.IncludesShadersStore[WT] || (dT.e.IncludesShadersStore[WT] = BT);
-     const FT = {
-       name: WT,
-       shader: BT
- ... (130 more removed lines; see GitHub link above)
+       set exports(op) {
+         Tp = op, pp.exports && (pp.exports = op)
+       }
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/356.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/356.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/356.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/356.js#L4)

```diff
-   53993: (TT, wT, NT) => {
+   54972: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/356.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/356.js#L6)

```diff
-       c: () => xT
+       collectImportedWorldCodePluginNames: () => Bp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L8-L15` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/356.js#L8-L22) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/356.js#L8-L15)

```diff
-     var dT = NT(41167);
-     NT(53984), NT(53987);
-     const yT = "defaultUboDeclaration",
-       rT = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     dT.e.IncludesShadersStore[yT] || (dT.e.IncludesShadersStore[yT] = rT);
-     const xT = {
-       name: yT,
-       shader: rT
+     var Zp = gp(4234),
+       Tp = gp(41674),
+       zp = gp(54693),
+       Op = gp.n(zp);
+ 
+     function Dp(pp) {
+       return Op().isImportDeclaration(pp) && Op().isStringLiteral(pp.moduleSpecifier) && function(pp) {
+         const op = pp.importClause;
+         if (!op) return !0;
+         if (op.isTypeOnly) return !1;
+         const gp = op.namedBindings;
+         return !(gp && !Op().isNamespaceImport(gp)) || !!op.name || gp.elements.some((pp => !pp.isTypeOnly))
+       }(pp) || Op().isExportDeclaration(pp) && pp.moduleSpecifier && Op().isStringLiteral(pp.moduleSpecifier) && function(pp) {
+         return !pp.isTypeOnly && (!pp.exportClause || !Op().isNamedExports(pp.exportClause) || 0 === pp.exportClause.elements.length || pp.exportClause.elements.some((pp => !pp.isTypeOnly)))
+       }(pp) ? pp.moduleSpecifier.text : Op().isImportEqualsDeclaration(pp) && !pp.isTypeOnly && Op().isExternalModuleReference(pp.moduleReference) && pp.moduleReference.expression && Op().isStringLiteral(pp.moduleReference.expression) ? pp.moduleReference.expression.text : Op().i … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L17-L28` → after: `L24-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L24-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/356.js#L24-L37) · [Before (L17-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/356.js#L17-L28)

```diff
-   },
-   54020: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => xT
-     });
-     var dT = NT(41167);
-     const yT = "mainUVVaryingDeclaration",
-       rT = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
-     dT.e.IncludesShadersStore[yT] || (dT.e.IncludesShadersStore[yT] = rT);
-     const xT = {
-       name: yT,
-       shader: rT
+ 
+     function ap(pp, op, gp) {
+       if (!op.startsWith("./") && !op.startsWith("../")) return;
+       const Tp = ((pp.includes("/") ? pp.slice(0, pp.lastIndexOf("/") + 1) : "") + op).split("/"),
+         zp = [];
+       for (const Zp of Tp)
+         if ("" !== Zp && "." !== Zp)
+           if (".." !== Zp) zp.push(Zp);
+           else {
+             if (0 === zp.length) return;
+             zp.pop()
+           } const Op = zp.join("/");
+       for (const Dp of [Op, `${Op}.ts`, `${Op}.js`])
+         if (Dp in gp && !(0, Zp.k)(Dp)) return Dp
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L30-L41` → after: `L39-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L39-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/356.js#L39-L63) · [Before (L30-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/356.js#L30-L41)

```diff
-   },
-   53987: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => xT
-     });
-     var dT = NT(41167);
-     const yT = "meshUboDeclaration",
-       rT = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     dT.e.IncludesShadersStore[yT] || (dT.e.IncludesShadersStore[yT] = rT);
-     const xT = {
-       name: yT,
-       shader: rT
+ 
+     function Bp(pp) {
+       const op = new Set,
+         gp = (0, Tp.b)(pp);
+       if (!gp) return [];
+       const Zp = [gp],
+         zp = new Set;
+       for (; Zp.length > 0;) {
+         const gp = Zp.pop();
+         if (!gp || zp.has(gp)) continue;
+         zp.add(gp);
+         const Bp = Op().createSourceFile(gp, pp[gp], Op().ScriptTarget.Latest, !1),
+           Ip = Bp => {
+             const lp = Dp(Bp),
+               bp = lp ? (0, Tp.p)(lp) : null;
+             if (bp) op.add(bp);
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L44-L54` → after: `L66-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/356.js#L66-L69) · [Before (L44-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/356.js#L44-L54)

```diff
-   53984: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => xT
-     });
-     var dT = NT(41167);
-     const yT = "sceneUboDeclaration",
-       rT = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     dT.e.IncludesShadersStore[yT] || (dT.e.IncludesShadersStore[yT] = rT);
-     const xT = {
-       name: yT,
-       shader: rT
+   54737: pp => {
+     function op(pp) {
+       var op = new Error("Cannot find module '" + pp + "'");
+       throw op.code = "MODULE_NOT_FOUND", op
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L57-L233` → after: `L73-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/356.js#L73-L79) · [Before (L57-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/356.js#L57-L233)

```diff
-   54072: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       defaultPixelShader: () => Kw
-     });
-     var dT = NT(41167);
-     const yT = "decalFragmentDeclaration",
-       rT = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     dT.e.IncludesShadersStore[yT] || (dT.e.IncludesShadersStore[yT] = rT);
-     const xT = {
-         name: yT,
-         shader: rT
-       },
-       YT = "defaultFragmentDeclaration",
-       GT = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     dT.e.IncludesShadersStore[YT] || (dT.e.IncludesShadersStore[YT] = GT);
-     const oT = {
- ... (161 more removed lines; see GitHub link above)
+   54723: () => {},
+   54708: () => {},
+   54746: () => {},
+   54715: () => {},
+   54711: () => {},
+   54699: () => {},
+   54730: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/357.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/357.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/357.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/357.js#L4-L6)

```diff
-   54116: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => xT
+   54764: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       default: () => Sp
```
