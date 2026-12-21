# Changed — Bundle Modifications Report (Part 013 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `13 / 73` (**296** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L145-L156` → after: `L19-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L19-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/272.js#L19-L35) · [Before (L145-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/272.js#L145-L156)

```diff
-       let {
-         text: Rk
-       } = kk;
-       const jk = (0, rk.useRef)(null);
-       return (0, wk.e)(jk, {
-         minScale: .7,
-         tooLong: "hide"
-       }), (0, ck.jsx)("h1", {
-         ref: jk,
-         className: "HomeDesignPageTitle",
-         children: Rk
-       })
+       var mE;
+       const XE = EE.get("shaderPackUrl"),
+         OE = null !== (mE = EE.get("shaderPackMode")) && void 0 !== mE ? mE : "strict";
+       if (null === XE) {
+         if (EE.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
+       }
+       if ("lite" !== EE.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
+       if (! function(EE) {
+           return "strict" === EE || "allow" === EE
+         }(OE)) throw new Error(`Unknown shaderPackMode "${OE}" - use strict or allow`);
+       const pE = (0, uE.n)(EE);
+       if (void 0 !== pE) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${pE.trim()}`);
+       return {
+         url: XE,
+         mode: OE
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L158-L159` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/272.js#L37) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/272.js#L158-L159)

```diff
-   },
-   38610: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 1. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/273.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/273.js#L2)

```diff
- export const ids = [273];
+ export const ids = [273, 274];
```

#### 2. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/273.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/273.js#L4)

```diff
-   38625: (kk, Rk, jk) => {
+   38512: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       reportJsMainStall: () => UE,
+       resetJsMainStallReport: () => DE
+     });
+     var uE = XE(38517),
+       OE = XE(2433),
+       pE = XE(38522);
+     let lE = !1;
+ 
+     function UE(EE, mE, XE, UE) {
+       lE || (lE = !0, (0, OE.reportClientError)("wasm_load", (0, pE.b)(EE, mE, XE, UE, (0, pE.c)()), "JS-mainStall", !0, uE.CAPPED_COUNTS_VISIT_CAP))
+     }
+ 
+     function DE() {
+       lE = !1
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L6-L7` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/273.js#L24-L25) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/273.js#L6-L7)

```diff
-       c: () => bk,
-       d: () => Ek
+       b: () => lE,
+       c: () => pE
```

#### 4. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9-L18` → after: `L27-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L27-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/273.js#L27-L48) · [Before (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/273.js#L9-L18)

```diff
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(38636),
-       Tk = jk(4484),
-       ck = jk(38628),
-       yk = jk(1867),
-       Uk = jk(3242),
-       Ak = jk(1413);
-     const Ck = new Map;
+     var uE = XE(981),
+       OE = XE(38527);
+ 
+     function pE() {
+       var EE;
+       return null !== (EE = (0, uE.z)()) && void 0 !== EE ? EE : "unknown"
+     }
+ 
+     function lE(EE, mE, XE, uE, pE) {
+       const lE = null === mE ? "untimed" : `${Math.round(mE)} ms`;
+       return `frames stalled, ${XE}, gpu ${(0,OE.d)(pE)}, blocking ${lE}, drawn ${Math.round(EE)} ms apart, timers ${uE.timers}, timer gap ${Math.round(uE.longestGapMs)} ms`
+     }
+   },
+   38517: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       CAPPED_COUNTS_VISIT_CAP: () => pE,
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L21-L26` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/273.js#L51) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/273.js#L21-L26)

```diff
-       return (0, ck.h)(kk).then((Rk => {
-         if (null !== Rk) {
-           Ck.set(kk, Rk);
-           for (const kk of Object.values(Rk))(0, Uk.j)(kk)
-         }
-       }))
+       (0, uE.reportClientError)("wasm_load", EE.message, EE.code)
```

#### 6. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L28-L29` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/273.js#L53) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/273.js#L28-L29)

```diff
-     const Gk = 128;
-     let Lk = 0;
+     const pE = uE.MAX_ERRORS_PER_VISIT - 4;
```

#### 7. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L31-L208` → after: `L55-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L55-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/273.js#L55-L57) · [Before (L31-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/273.js#L31-L208)

```diff
-     function Dk(kk) {
-       let {
-         src: Rk,
-         silhouette: jk
-       } = kk;
-       const [Yk] = (0, rk.useState)((() => Lk++)), [Qk, wk] = (0, rk.useState)(!1);
-       if (Qk) return null;
-       const Tk = `AchievementArtOutline${Yk}${jk?"Silhouette":""}`;
-       return (0, Ak.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, Ak.jsxs)("filter", {
-           id: Tk,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, Ak.jsx)("feComponentTransfer", {
-             in: jk ? "SourceAlpha" : "SourceGraphic",
- ... (162 more removed lines; see GitHub link above)
+     function lE(EE, mE, XE, OE) {
+       (0, uE.reportClientError)(EE, mE, XE, !1, uE.MAX_ERRORS_PER_VISIT, {
+         context: OE
```

#### 8. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L213-L225` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/273.js#L62-L63) · [Before (L213-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/273.js#L213-L225)

```diff
-       const wk = Qk.filter((kk => {
-         var Rk;
-         return (null === (Rk = (0, Yk.i)(kk)) || void 0 === Rk ? void 0 : Rk.scope) === jk
-       })).length;
-       if (jk === rk.V) return 1 === wk ? kk("achievements:toastBackfillAccountOne") : kk("achievements:toastBackfillAccountMany", {
-         count: wk.toLocaleString(Rk)
-       });
-       const ck = Tk(kk, jk);
-       return 1 === wk ? kk("achievements:toastBackfillOne", {
-         game: ck
-       }) : kk("achievements:toastBackfillMany", {
-         count: wk.toLocaleString(Rk),
-         game: ck
+       (0, uE.reportClientError)(EE, mE, XE, !1, 1 / 0, {
+         context: OE
```

#### 9. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L254-L350` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/273.js#L68-L69) · [Before (L254-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/273.js#L254-L350)

```diff
-       const Yk = null === jk ? [] : [jk];
-       for (const Qk of rk) Yk.push(Ak(kk, Rk, Qk));
-       return Yk
-     }
- 
-     function Dk(kk, Rk, jk, rk) {
-       return Lk(kk, Rk, Ek(kk, Rk, jk), rk)
-     }
- 
-     function bk(kk, Rk, jk, rk) {
-       return Lk(kk, Rk, Gk(kk, Rk, jk), rk)
-     }
- 
-     function Bk(kk, Rk, jk, rk, Yk) {
-       const Qk = Dk(kk, Rk, jk, rk);
-       if (0 === Qk.length) return null;
- ... (81 more removed lines; see GitHub link above)
+       (0, uE.reportClientError)(EE, mE, XE, !1, pE, {
+         context: OE
```

#### 10. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L354-L356` → after: `L73-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/273.js#L73-L79) · [Before (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/273.js#L354-L356)

```diff
-   41814: (kk, Rk, jk) => {
-     const rk = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
-     (0, jk(1528).b)(rk)
+   38527: (EE, mE, XE) => {
+     function uE(EE) {
+       return String(EE).replace(/\d/g, (EE => String.fromCharCode(97 + Number(EE))))
+     }
+     XE.d(mE, {
+       d: () => uE
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L7` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/274.js#L4-L10) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/274.js#L4-L7)

```diff
-   38625: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => bk,
-       d: () => Ek
+   38517: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       CAPPED_COUNTS_VISIT_CAP: () => pE,
+       reportCappedWasmFailure: () => DE,
+       reportUncappedWasmFailure: () => UE,
+       reportWasmCrash: () => OE,
+       reportWasmFailure: () => lE
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L9-L18` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/274.js#L12) · [Before (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/274.js#L9-L18)

```diff
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(38636),
-       Tk = jk(4484),
-       ck = jk(38628),
-       yk = jk(1867),
-       Uk = jk(3242),
-       Ak = jk(1413);
-     const Ck = new Map;
+     var uE = XE(2433);
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L21-L26` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/274.js#L15) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/274.js#L21-L26)

```diff
-       return (0, ck.h)(kk).then((Rk => {
-         if (null !== Rk) {
-           Ck.set(kk, Rk);
-           for (const kk of Object.values(Rk))(0, Uk.j)(kk)
-         }
-       }))
+       (0, uE.reportClientError)("wasm_load", EE.message, EE.code)
```

#### 4. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L28-L29` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/274.js#L17) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/274.js#L28-L29)

```diff
-     const Gk = 128;
-     let Lk = 0;
+     const pE = uE.MAX_ERRORS_PER_VISIT - 4;
```

#### 5. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L31-L86` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/274.js#L19-L21) · [Before (L31-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/274.js#L31-L86)

```diff
-     function Dk(kk) {
-       let {
-         src: Rk,
-         silhouette: jk
-       } = kk;
-       const [Yk] = (0, rk.useState)((() => Lk++)), [Qk, wk] = (0, rk.useState)(!1);
-       if (Qk) return null;
-       const Tk = `AchievementArtOutline${Yk}${jk?"Silhouette":""}`;
-       return (0, Ak.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, Ak.jsxs)("filter", {
-           id: Tk,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, Ak.jsx)("feComponentTransfer", {
-             in: jk ? "SourceAlpha" : "SourceGraphic",
- ... (40 more removed lines; see GitHub link above)
+     function lE(EE, mE, XE, OE) {
+       (0, uE.reportClientError)(EE, mE, XE, !1, uE.MAX_ERRORS_PER_VISIT, {
+         context: OE
```

#### 6. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L89-L138` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/274.js#L24-L27) · [Before (L89-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/274.js#L89-L138)

```diff
-     const bk = (0, rk.memo)((function(kk) {
-       let {
-         scope: Rk,
-         id: jk,
-         locked: Yk,
-         hidden: Uk = !1,
-         lockBadge: Ek = !0,
-         className: Gk
-       } = kk;
-       const Lk = function(kk) {
-           var Rk;
-           const [jk, Yk] = (0, rk.useState)(null);
-           return (0, rk.useEffect)((() => {
-             if (null === kk || Ck.has(kk) || !(0, ck.e)(kk)) return;
-             let Rk = !0;
-             return (0, ck.h)(kk).then((jk => {
- ... (34 more removed lines; see GitHub link above)
+ 
+     function UE(EE, mE, XE, OE) {
+       (0, uE.reportClientError)(EE, mE, XE, !1, 1 / 0, {
+         context: OE
```

#### 7. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L178-L197` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/274.js#L31-L34) · [Before (L178-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/274.js#L178-L197)

```diff
-     function yk(kk) {
-       var Rk, jk;
-       return null !== (Rk = null === (jk = rk.f.getDefinition(kk)) || void 0 === jk ? void 0 : jk.description) && void 0 !== Rk ? Rk : null
-     }
- 
-     function Uk(kk) {
-       const Rk = (0, Yk.i)(kk);
-       return null !== Rk && void 0 !== rk.f.getDefinition(kk) && (0, wk.e)(Rk.scope)
-     }
- 
-     function Ak(kk) {
-       let {
-         achievementKey: Rk
-       } = kk;
-       const jk = (0, Yk.i)(Rk);
-       return jk && rk.f.getDefinition(Rk) ? (0, Tk.jsx)(Qk.c, {
- ... (4 more removed lines; see GitHub link above)
+     function DE(EE, mE, XE, OE) {
+       (0, uE.reportClientError)(EE, mE, XE, !1, pE, {
+         context: OE
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/275.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/275.js#L4-L8)

```diff
-   38645: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Uk,
-       e: () => Ck,
-       g: () => Ak
+   38621: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       coreDevTools: () => OE,
+       devTools: () => pE
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L10-L29` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/275.js#L9-L22) · [Before (L10-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/275.js#L10-L29)

```diff
-     var rk = jk(4490);
- 
-     function Yk(kk) {
-       return Number.isInteger(kk) && kk > 0 && kk <= rk.n
-     }
- 
-     function Qk(kk, Rk, jk, Qk) {
-       const ck = (0, rk.cb)(Rk);
-       return void 0 === Rk.reward || Qk && Yk(Rk.reward) || ck.push(`reward must be an integer 1-${rk.n}, in a set with a reward`), (0, rk.Z)(kk) || ck.push(`id must match ${rk.i} and not be a prototype key`), Rk.progress && (Object.hasOwn(jk, Rk.progress.counter) || ck.push(`pro … [truncated]
-     }
-     const wk = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
- 
-     function Tk(kk) {
-       return void 0 === kk || /(Z|[+-]\d\d:\d\d)$/.test(kk) && !Number.isNaN(Date.parse(kk))
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+     var uE = XE(1661);
+     const OE = {
+       tools: XE(38627).c,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 3. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L31-L754` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/275.js#L24-L27) · [Before (L31-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/275.js#L31-L754)

```diff
-     }
-     const yk = function(kk) {
-         var Rk, jk, yk, Uk, Ak;
-         const Ck = null !== (Rk = kk.counters) && void 0 !== Rk ? Rk : {},
-           Ek = function(kk) {
-             const Rk = [],
-               jk = kk.scope === rk.V;
-             (0, rk.Z)(kk.scope) || Rk.push(`scope must match ${rk.i} and not be a prototype key`), jk !== (kk.games === rk.r) ? Rk.push(`games is "${rk.r}" exactly for the ${rk.V} set`) : 0 === kk.games.length && Rk.push("games must list at least one analytics id"), Number.isNaN( … [truncated]
-             const {
-               seedVersion: Yk = null
-             } = kk;
-             null === Yk || Number.isInteger(Yk) && Yk > 0 || Rk.push("seedVersion must be a positive integer");
-             for (const Qk in kk.counters) {
-               (0, rk.Z)(Qk) || Rk.push(`counter ${Qk} must match ${rk.i} and not be a prototype key`);
-               const {
-                 kind: Yk = "sum",
- ... (708 more removed lines; see GitHub link above)
+     };
+     const pE = new class {
+       constructor() {
+         this.host = OE
```

#### 4. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L756-L763` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/275.js#L29-L30) · [Before (L756-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/275.js#L756-L763)

```diff
-       add(kk) {
-         if (this.setByScope.has(kk.scope) || (0, rk.h)(kk.scope)) throw new Error(`Achievement set scope ${kk.scope} is taken by another set or reads as a custom game's`);
-         if (this.setByScope.set(kk.scope, kk), kk.games !== Yk.r)
-           for (const jk of kk.games) {
-             var Rk;
-             const rk = null !== (Rk = this.setsByGame.get(jk)) && void 0 !== Rk ? Rk : [];
-             rk.push(kk), this.setsByGame.set(jk, rk)
-           }
+       setHost(EE) {
+         this.host = null !== EE && void 0 !== EE ? EE : OE
```

#### 5. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L765-L767` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/275.js#L32-L33) · [Before (L765-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/275.js#L765-L767)

```diff
-       getAchievementSet(kk) {
-         var Rk;
-         return null !== (Rk = this.setByScope.get(kk)) && void 0 !== Rk ? Rk : null
+       supports(EE) {
+         return this.host.tools.has(EE)
```

#### 6. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L769-L771` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/275.js#L35-L36) · [Before (L769-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/275.js#L769-L771)

```diff
-       getAchievementSetsForGame(kk) {
-         var Rk;
-         return null !== (Rk = this.setsByGame.get(kk)) && void 0 !== Rk ? Rk : []
+       downloadScene(EE, mE) {
+         return this.host.downloadScene(EE, mE)
```

#### 7. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L773-L775` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/275.js#L38-L39) · [Before (L773-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/275.js#L773-L775)

```diff
-       getModeKey(kk) {
-         var Rk, jk;
-         return null !== (Rk = null === (jk = this.getAchievementSetsForGame(kk)[0]) || void 0 === jk ? void 0 : jk.scope) && void 0 !== Rk ? Rk : kk
+       setAmbientLightIntensity(EE) {
+         return this.host.setAmbientLightIntensity(EE)
```

#### 8. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L777-L780` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/275.js#L41-L42) · [Before (L777-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/275.js#L777-L780)

```diff
-       getDefinition(kk) {
-         const Rk = (0, rk.i)(kk),
-           jk = Rk && this.getAchievementSet(Rk.scope);
-         return jk && Object.hasOwn(jk.achievements, Rk.name) ? jk.achievements[Rk.name] : null
+       capturePhoto(EE, mE, XE) {
+         return this.host.capturePhoto(EE, mE, XE)
```

#### 9. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L782-L785` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/275.js#L44-L45) · [Before (L782-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/275.js#L782-L785)

```diff
-       getReward(kk) {
-         const Rk = (0, rk.i)(kk),
-           jk = Rk && this.getAchievementSet(Rk.scope);
-         return jk ? (0, Yk.K)(jk, Rk.name) : null
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
```

#### 10. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L787-L806` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/275.js#L47-L50) · [Before (L787-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/275.js#L787-L806)

```diff
-       givesClaimAt(kk, Rk) {
-         const jk = this.getDefinition(kk);
-         return null !== jk && (0, wk.e)(jk, this.getReward(kk), Rk)
-       }
-       isClaimableIn(kk, Rk) {
-         var jk;
-         if (null === this.getReward(kk)) return !0;
-         const Yk = null === (jk = (0, rk.i)(kk)) || void 0 === jk ? void 0 : jk.scope;
-         return void 0 !== Yk && Rk.includes(Yk)
-       }
-       getKnownKeys(kk) {
-         return kk.filter((kk => null !== this.getDefinition(kk)))
-       }
-     }
-     const ck = new Tk(Qk.d.map((kk => {
-       let {
- ... (4 more removed lines; see GitHub link above)
+     };
+     (0, uE._)((() => {
+       pE.setHost(OE)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 1. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/276.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/276.js#L2)

```diff
- export const ids = [276];
+ export const ids = [275, 276];
```

#### 2. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/276.js#L4)

```diff
-   38653: (kk, Rk, jk) => {
+   38627: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/276.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/276.js#L6)

```diff
-       showInterestPopup: () => yk
+       c: () => uE
```

#### 4. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8-L49` → after: `L8-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/276.js#L8-L56) · [Before (L8-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/276.js#L8-L49)

```diff
-     jk(7108);
-     var rk = jk(76),
-       Yk = jk(1828),
-       Qk = jk(4553),
-       wk = jk(7114),
-       Tk = jk(6733),
-       ck = jk(1413);
- 
-     function yk() {
-       var kk;
-       const Rk = {
-         saved: !1
-       };
-       return Yk.NotificationProvider.showCustomPopup({
-         body: kk => (0, ck.jsx)(Uk, {
-           onSave: jk => {
- ... (26 more removed lines; see GitHub link above)
+     const uE = new Set(["chunkBorders"])
+   },
+   38621: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       coreDevTools: () => OE,
+       devTools: () => pE
+     });
+     var uE = XE(1661);
+     const OE = {
+       tools: XE(38627).c,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+ ... (33 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 1. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L2)

```diff
- export const ids = [277, 278];
+ export const ids = [277];
```

#### 2. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L4-L6)

```diff
-   38677: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       GemsBought: () => Pk
+   38639: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => BE
```

#### 3. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L8-L37` → after: `L8-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L8-L56) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L8-L37)

```diff
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(1528),
-       Tk = jk(4824),
-       ck = jk(38685),
-       yk = jk(6988),
-       Uk = jk(4277),
-       Ak = jk(5041),
-       Ck = jk(3228),
-       Ek = jk(6115),
-       Gk = jk(4779),
-       Lk = jk(4660),
-       Dk = jk(4655),
-       bk = jk(4667),
-       Bk = jk(1413);
- ... (14 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(38664),
+       pE = XE(25),
+       lE = XE(1530),
+       UE = XE(4636),
+       DE = XE(7252),
+       qE = XE(1993),
+       CE = XE(2930),
+       IE = XE(2001),
+       cE = XE(4216),
+       LE = XE(1991),
+       ME = XE(1640),
+       eE = XE(2306),
+       AE = XE(2936),
+       PE = XE(2978),
+       oE = XE(1441),
+ ... (33 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L50` → after: `L59-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L59-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L59-L65) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L50)

```diff
-         console.warn("[gems-bought] a sound failed to play", rk)
+         return lE instanceof JE.d && 435 === lE.httpCode && lE.errorMessageForUser === bE.i ? {
+           ok: !1,
+           reason: "tooFast"
+         } : (console.error("Redeeming a gift card failed:", lE), {
+           ok: !1,
+           reason: "failed"
+         })
```

#### 5. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L52-L71` → after: `L67-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L67-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L67-L115) · [Before (L52-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L52-L71)

```diff
-     }
- 
-     function nk(kk) {
-       const Rk = kk.getBoundingClientRect();
-       if (0 === Rk.width || 0 === Rk.height) return !1;
-       for (const jk of document.elementsFromPoint(Rk.left + Rk.width / 2, Rk.top + Rk.height / 2))
-         if (null === jk.closest(".GemsBoughtScreen")) {
-           if (kk.contains(jk)) return !0;
-           if (!ak(jk)) return !1
-         } return !1
-     }
-     const Kk = .9;
- 
-     function ak(kk) {
-       return !(kk instanceof HTMLImageElement || kk instanceof HTMLCanvasElement || kk instanceof HTMLVideoElement || kk instanceof HTMLIFrameElement || kk instanceof SVGElement) && [null, "::before", "::after"].every((Rk => function(kk) {
-         var Rk;
- ... (4 more removed lines; see GitHub link above)
+       const pE = function(EE) {
+         if ("object" !== typeof EE || null === EE) return null;
+         const mE = EE;
+         if (!0 === mE.ok) {
+           if ("number" !== typeof mE.gems || "number" !== typeof mE.balance) return null;
+           const EE = {
+             ok: !0,
+             gems: mE.gems,
+             balance: mE.balance
+           };
+           return !0 === mE.alreadyRedeemed ? {
+             ...EE,
+             alreadyRedeemed: !0
+           } : EE
+         }
+         if (!1 !== mE.ok || "string" !== typeof mE.reason) return null;
+ ... (33 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L76-L239` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L120-L121) · [Before (L76-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L76-L239)

```diff
-         flight: Rk,
-         count: jk,
-         total: Yk,
-         endAfterMs: Qk = Sk,
-         takeHeld: wk,
-         onDone: Tk
-       } = kk;
-       const ck = (0, rk.useRef)([]),
-         yk = (0, rk.useRef)(Tk);
-       yk.current = Tk;
-       const Ak = (0, rk.useRef)(wk);
-       Ak.current = wk;
-       const Ck = (0, rk.useRef)(null);
-       return (0, rk.useEffect)((() => {
-         if (null === Rk) return;
-         const {
- ... (148 more removed lines; see GitHub link above)
+         initialCode: mE,
+         onSpend: XE
```

#### 7. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L243-L325` → after: `L125-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L125-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L125-L130) · [Before (L243-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L243-L325)

```diff
-       } = (0, wk.D)(), [Lk, Dk] = (0, rk.useState)("load"), [dk, lk] = (0, rk.useState)(null), [Sk, Kk] = (0, rk.useState)(!1), [ak] = (0, rk.useState)(Tk.b), Pk = (0, rk.useRef)(null), mk = (0, rk.useRef)(null), hk = (0, rk.useRef)(Lk);
-       hk.current = Lk;
-       const gk = null !== (Rk = uk[jk.tier]) && void 0 !== Rk ? Rk : uk[0],
-         ek = Ck.b[jk.tier],
-         Wk = jk.bonus > 0 && null !== jk.bonusTrack,
-         [Ok, Mk] = (0, rk.useState)(ak);
-       (0, Ek.g)(Ok ? "unseen" : null), (0, rk.useEffect)((() => {
-         const kk = setTimeout((() => {
-           Mk(!0)
-         }), vk + 100);
-         return () => {
-           clearTimeout(kk)
-         }
-       }), []);
-       const kR = !ak && void 0 !== jk.heldInWallet,
-         RR = (0, rk.useRef)(null),
- ... (67 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), HE = function() {
+         const EE = (0, zE.c)(),
+           [mE, XE] = (0, uE.useState)(!1);
+         return (0, uE.useEffect)((() => {
+           if (null !== EE) return;
+           const mE = setTimeout((() => {
```

#### 8. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L327-L341` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L132) · [Before (L327-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L327-L341)

```diff
-           }), Vk), setTimeout((() => {
-             Wk && qk("harp_pling", .35)
-           }), ik), setTimeout((() => {
-             kR && TR.current()
-           }), Hk), setTimeout((() => {
-             Dk("exit")
-           }), Fk)];
-           return () => {
-             for (const Rk of kk) clearTimeout(Rk)
-           }
-         }
-         if ("exit" === Lk) {
-           const kk = setTimeout((() => {
-             (0, Gk.g)(jk)
-           }), ak ? 0 : Zk);
+           }), sE);
```

#### 9. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L345-L363` → after: `L136-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L136-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L136-L209) · [Before (L345-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L345-L363)

```diff
-         }
-       }), [Lk, gk, Wk, jk, ak, kR]);
-       const UR = jk.amount + jk.bonus;
-       return (0, Bk.jsx)(yk.e, {
-         className: "GemsBoughtScreen",
-         close: QR,
-         togglePointerLock: !0,
-         forcePointerUnlock: !0,
-         globallyUniqueKey: "gemsBought",
-         closeOnPressBackground: !1,
-         escDoesExit: !1,
-         children: (0, Bk.jsxs)("div", {
-           className: Qk()("GemsBought", `GemsBought_${Lk}`, `GemsBought_tier${jk.tier}`, {
-             GemsBoughtBig: gk.big,
-             GemsBoughtOwnWallet: jR
-           }),
- ... (3 more removed lines; see GitHub link above)
+         }), [EE]), null !== EE && void 0 !== EE ? EE : mE ? "on" : null
+       }(), {
+         userContext: hE,
+         isUserContextUpdating: BE
+       } = (0, oE.d)(), {
+         gameState: fE
+       } = (0, pE.m)(["gameState"]), KE = (0, PE.c)(), [gE, WE] = (0, uE.useState)((() => function(EE) {
+         if (null === EE) return "";
+         const mE = (0, OE.j)(EE);
+         return null === mE ? EE : (0, OE.f)(mE)
+       }(mE))), [xE, NE] = (0, uE.useState)({
+         kind: "enter"
+       }), [FE, wE] = (0, uE.useState)(!1), [GE, vE] = (0, uE.useState)(null), [nE, VE] = (0, uE.useState)(null), [YE, kE] = (0, uE.useState)(0), rE = (0, uE.useRef)(null), ZE = (0, uE.useRef)(new Set), dE = (0, OE.j)(gE), aE = hE.isLoggedIn();
+       (0, uE.useEffect)((() => {
+         vE(null)
+       }), [aE]), (0, uE.useEffect)((() => {
+ ... (58 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L365-L369` → after: `L211-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L211-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L211-L255) · [Before (L365-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L365-L369)

```diff
-           role: "dialog",
-           "aria-modal": "true",
-           "aria-label": Yk("gemsBought:label", {
-             amount: UR.toLocaleString()
-           }),
+           children: bE("giftCardRedeem:changeCode")
+         });
+       if ("done" === xE.kind) return (0, SE.jsxs)("div", {
+         className: "GiftCardRedeemStep GiftCardRedeemDone",
+         children: [(0, SE.jsx)(qE.b, {
+           showSignal: YE
+         }), xE.alreadyRedeemed ? (0, SE.jsxs)(SE.Fragment, {
+           children: [(0, SE.jsx)(ME.b, {
+             children: bE("giftCardRedeem:title")
+           }), (0, SE.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: bE("giftCardRedeem:alreadyRedeemed")
+           })]
+         }) : (0, SE.jsxs)(SE.Fragment, {
+           children: [(0, SE.jsx)(ME.b, {
+             children: bE("giftCardRedeem:doneTitle")
+ ... (29 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L371-L374` → after: `L257-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L257-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L257-L285) · [Before (L371-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L371-L374)

```diff
-             className: "GemsBoughtBackdrop",
-             onAnimationEnd: kk => {
-               kk.target === kk.currentTarget && Mk(!0)
-             }
+             className: "GiftCardRedeemText",
+             children: bE("giftCardRedeem:loginText")
+           }), (0, SE.jsx)(CE.e, {
+             showProgressUpdateMessage: !1
+           })]
+         }), Xm]
+       });
+       if ("confirm" === xE.kind && null !== dE) {
+         const EE = hE.getPlayerName();
+         return (0, SE.jsxs)("div", {
+           className: "GiftCardRedeemStep",
+           children: [(0, SE.jsx)(ME.b, {
+             children: bE("giftCardRedeem:title")
+           }), (0, SE.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: bE("giftCardRedeem:confirmTo", {
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L376-L406` → after: `L287-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L287-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L287-L294) · [Before (L376-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L376-L406)

```diff
-             className: "GemsBoughtStage",
-             children: [(0, Bk.jsx)("div", {
-               className: "GemsBoughtRays"
-             }), (0, Bk.jsx)("div", {
-               className: "GemsBoughtGlow"
-             }), (0, Bk.jsx)("div", {
-               className: "GemsBoughtRing"
-             }), gk.big && (0, Bk.jsx)("div", {
-               className: "GemsBoughtRing GemsBoughtRingSecond"
-             }), (0, Bk.jsx)("div", {
-               className: "GemsBoughtShards",
-               children: sk.slice(0, gk.shards).map(((kk, Rk) => {
-                 let [jk, rk] = kk;
-                 return (0, Bk.jsx)("div", {
-                   className: "GemsBoughtShard",
-                   style: {
- ... (15 more removed lines; see GitHub link above)
+             className: "GiftCardRedeemLinks",
+             children: [Xm, !(0, pE.h)(fE) && (0, SE.jsx)(AE.e, {
+               disabled: FE,
+               onClick: () => {
+                 (0, DE.d)(hE.whamm)
+               },
+               children: bE("giftCardRedeem:switchAccount", {
+                 name: EE
```

#### 13. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L460` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L337) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L460)

```diff
-   38696: (kk, Rk, jk) => {
+   38634: (EE, mE, XE) => {
```

#### 14. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L462` → after: `L339-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L339-L340) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L462)

```diff
-       e: () => Yk
+       c: () => pE,
+       d: () => lE
```

#### 15. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L464-L467` → after: `L342-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L342-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L342-L352) · [Before (L464-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L464-L467)

```diff
-     var rk = jk(3354);
- 
-     function Yk(kk) {
-       return kk === (0, rk.g)().kN ? (0, rk.g)().yN : kk
+     var uE = XE(129),
+       OE = XE(4188);
+ 
+     function pE() {
+       const EE = uE.featureFlags.isOwnTopLevelSite,
+         mE = OE.c.useAnswer(EE);
+       return EE ? null === mE ? null : mE ? "on" : "off" : "offSite"
+     }
+ 
+     function lE() {
+       return "on" === pE()
```

#### 16. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L470-L473` → after: `L355-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L355-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L355-L359) · [Before (L470-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L470-L473)

```diff
-   38685: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       soundManager: () => zk,
-       soundVolumes: () => Kk
+   38656: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE,
+       e: () => OE,
+       h: () => UE
```

#### 17. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L475-L503` → after: `L361-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L361-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L361-L419) · [Before (L475-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L475-L503)

```diff
-     var rk = jk(13244),
-       Yk = jk(933),
-       Qk = jk(7872),
-       wk = jk(13239),
-       Tk = jk(38692),
-       ck = jk(38761),
-       yk = jk(38696),
-       Uk = jk(484),
-       Ak = jk.n(Uk),
-       Ck = jk(3354),
-       Ek = jk(38757),
-       Gk = jk(29),
-       Lk = jk(21),
-       Dk = jk(38705),
-       bk = jk(38711),
-       Bk = jk(38715),
- ... (13 more removed lines; see GitHub link above)
+     var uE = XE(38648);
+ 
+     function OE(EE) {
+       return new Date(EE).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
+     }
+ 
+     function pE(EE) {
+       const mE = new Date(EE);
+       return mE.toDateString() === (new Date).toDateString() ? mE.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : OE(EE)
+     }
+ 
+ ... (43 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L505-L735` → after: `L421-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L421-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/277.js#L421-L445) · [Before (L505-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/277.js#L505-L735)

```diff
-       stop: () => ak,
-       fade: () => ak,
-       rate: () => ak,
-       stopsAtOnce: () => !1,
-       isAlive: () => !1,
-       getDurationMs: () => 0,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => ak,
-       setPannerAttr: () => ak,
-       setPosition: () => ak,
-       setMuffle: () => ak
-     };
-     class pk {
-       constructor(kk, Rk) {
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ck.g, this._volumeMultiplier.setMultiplierType("globalVolume", Rk), this._howl = (0, Tk.countDecodesAs)(new Qk.Howl({
- ... (215 more removed lines; see GitHub link above)
+       cancellationWaiver: "1"
+     }
+   },
+   38664: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => OE,
+       f: () => UE,
+       j: () => lE
+     });
+     const uE = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
+       OE = 16,
+       pE = 4;
+ 
+     function lE(EE) {
+       const mE = EE.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (mE.length !== OE) return null;
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/278.js#L4-L811) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/278.js#L4)

```diff
-   38696: (kk, Rk, jk) => {
+   42317: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => Hm
+     });
+     XE(42319);
+     var uE = XE(2151),
+       OE = XE(1530),
+       pE = XE(7327),
+       lE = XE(6179),
+       UE = XE(2050),
+       DE = XE(38921),
+       qE = XE(1607),
+       CE = (XE(5006), XE(86)),
+       IE = XE(1392),
+       cE = XE.n(IE),
+       LE = XE(5016),
+ ... (792 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L8-L11` → after: `L815-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L815-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/278.js#L815-L827) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/278.js#L8-L11)

```diff
-     var rk = jk(3354);
- 
-     function Yk(kk) {
-       return kk === (0, rk.g)().kN ? (0, rk.g)().yN : kk
+     var uE = XE(1412);
+ 
+     function OE(EE) {
+       let {
+         title: mE
+       } = EE;
+       return (0, uE.jsx)("h2", {
+         className: "StoreSectionDivider",
+         children: (0, uE.jsx)("span", {
+           className: "StoreSectionDividerTitle",
+           children: mE
+         })
+       })
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L14-L17` → after: `L830-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L830-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/278.js#L830-L832) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/278.js#L14-L17)

```diff
-   38685: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       soundManager: () => zk,
-       soundVolumes: () => Kk
+   38681: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => DE
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L19-L47` → after: `L834-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L834-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/278.js#L834-L901) · [Before (L19-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/278.js#L19-L47)

```diff
-     var rk = jk(13244),
-       Yk = jk(933),
-       Qk = jk(7872),
-       wk = jk(13239),
-       Tk = jk(38692),
-       ck = jk(38761),
-       yk = jk(38696),
-       Uk = jk(484),
-       Ak = jk.n(Uk),
-       Ck = jk(3354),
-       Ek = jk(38757),
-       Gk = jk(29),
-       Lk = jk(21),
-       Dk = jk(38705),
-       bk = jk(38711),
-       Bk = jk(38715),
- ... (13 more removed lines; see GitHub link above)
+     var uE = XE(5388),
+       OE = XE(1530),
+       pE = XE(5421),
+       lE = XE(1991),
+       UE = XE(1412);
+ 
+     function DE(EE) {
+       let {
+         text: mE,
+         shareLabel: XE
+       } = EE;
+       const {
+         t: DE
+       } = (0, OE.F)(), [qE, CE] = (0, pE.k)(), IE = void 0 !== XE && (0, pE.e)();
+       return (0, UE.jsxs)("div", {
+         className: "CopyTextRow",
+ ... (52 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L49-L281` → after: `L903-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L903-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/278.js#L903-L930) · [Before (L49-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/278.js#L49-L281)

```diff
-       stop: () => ak,
-       fade: () => ak,
-       rate: () => ak,
-       stopsAtOnce: () => !1,
-       isAlive: () => !1,
-       getDurationMs: () => 0,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => ak,
-       setPannerAttr: () => ak,
-       setPosition: () => ak,
-       setMuffle: () => ak
-     };
-     class pk {
-       constructor(kk, Rk) {
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ck.g, this._volumeMultiplier.setMultiplierType("globalVolume", Rk), this._howl = (0, Tk.countDecodesAs)(new Qk.Howl({
- ... (217 more removed lines; see GitHub link above)
+       cancellationWaiver: "1"
+     }
+   },
+   38664: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => OE,
+       f: () => UE,
+       j: () => lE
+     });
+     const uE = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
+       OE = 16,
+       pE = 4;
+ 
+     function lE(EE) {
+       const mE = EE.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (mE.length !== OE) return null;
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L2)

```diff
- export const ids = [278, 279];
+ export const ids = [279];
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L4-L6)

```diff
-   41876: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       GiftOpening: () => TR
+   38731: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => Mm,
+       g: () => Wm,
+       k: () => uX,
+       m: () => XX,
+       p: () => pX,
+       s: () => Rm,
+       t: () => Km,
+       u: () => gm,
+       x: () => Nm,
+       A: () => OX,
+       B: () => xm
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L8-L27` → after: `L18-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L18-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L18-L57) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L8-L27)

```diff
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(1528),
-       Tk = jk(21),
-       ck = jk(1995),
-       yk = jk(4904),
-       Uk = jk(6988),
-       Ak = jk(1970),
-       Ck = jk(1867),
-       Ek = jk(4277),
-       Gk = jk(4895),
-       Lk = jk(4260),
-       Dk = jk(1454),
-       bk = jk(6115),
-       Bk = jk(1413);
- ... (4 more removed lines; see GitHub link above)
+     var uE = XE(981),
+       OE = XE(25),
+       pE = XE(129),
+       lE = XE(2200),
+       UE = XE(6960),
+       DE = XE(5862),
+       qE = XE(5866),
+       CE = XE(6041),
+       IE = XE(6037),
+       cE = XE(6053),
+       LE = XE(6060),
+       ME = XE(6069),
+       eE = XE(51);
+     const {
+       windows: AE,
+       target: PE,
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L29-L36` → after: `L59-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L59-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L59-L64) · [Before (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L29-L36)

```diff
-     function dk(kk) {
-       let {
-         wrap: Rk,
-         className: jk,
-         rootRef: rk,
-         bodyRef: Yk,
-         lidRef: wk,
-         seamRef: Tk
+     function SE(EE, mE, XE) {
+       const {
+         fast: uE,
+         masked: OE,
+         longFrame: pE,
+         paced: lE
```

#### 5. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L38-L93` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L66) · [Before (L38-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L38-L93)

```diff
-       const ck = Ik[Rk];
-       return (0, Bk.jsxs)("div", {
-         className: Qk()("GiftBox", `GiftBoxWrap_${Rk}`, jk),
-         ref: rk,
-         children: [(0, Bk.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, Bk.jsxs)("div", {
-           className: "GiftBoxBody",
-           ref: Yk,
-           children: [(0, Bk.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, Bk.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [ck && (0, Bk.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: ck
- ... (40 more removed lines; see GitHub link above)
+       return !pE && (uE && !lE || mE) ? OE && !XE ? "hold" : "rise" : OE ? EE.dropping ? "break" : "hold" : (pE ? uE || mE : uE && !XE) ? "hold" : "break"
```

#### 6. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L95-L109` → after: `L68-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L68-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L68-L336) · [Before (L95-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L95-L109)

```diff
-     var lk = jk(6787),
-       Sk = jk(5067),
-       qk = jk(4070);
- 
-     function nk(kk, Rk) {
-       const [jk] = Rk.cosmeticPacks;
-       return void 0 !== jk ? (0, qk.e)(jk) : Rk.superDays > 0 ? kk("paymentHistory:superRankDays", {
-         count: Rk.superDays
-       }) : Rk.hyperDays > 0 ? kk("paymentHistory:hyperRankDays", {
-         count: Rk.hyperDays
-       }) : void 0 !== Rk.seasonPassLevel ? kk("paymentHistory:seasonPassLevel", {
-         level: Rk.seasonPassLevel
-       }) : kk("paymentHistory:premiumCurrency", {
-         count: Rk.premiumCurrency
-       })
+     const iE = AE.windowMs,
+       sE = AE.settleMs,
+       RE = AE.graceMs,
+       BE = AE.minIntervals,
+       fE = 1e3 * BE / iE,
+       KE = Math.floor(1e4 / iE),
+       gE = TE.backoffMs,
+       WE = TE.maxMs;
+     class xE {
+       constructor(EE, mE) {
+         let {
+           lowest: XE,
+           startStep: uE = 0,
+           noGain: OE = null,
+           storesNoGain: pE = !0,
+           upWait: lE = null,
+ ... (253 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L113-L120` → after: `L344-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L344-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L344-L347) · [Before (L113-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L113-L120)

```diff
-       var Rk, jk;
-       const {
-         t: rk
-       } = (0, wk.D)(), Yk = (0, Sk.e)(null !== (Rk = kk.message) && void 0 !== Rk ? Rk : "");
-       return null === Yk ? null : rk(Yk.key, {
-         name: kk.recipientName,
-         tier: null !== (jk = kk.tierLabel) && void 0 !== jk ? jk : ""
-       })
+       var mE;
+       const XE = Math.floor(EE + 1e-6),
+         uE = null !== (mE = GE[XE]) && void 0 !== mE ? mE : "many";
+       return EE - XE < .001 ? uE : `${uE} plus`
```

#### 8. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L125-L126` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L352-L353) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L125-L126)

```diff
-         gift: Rk,
-         shown: jk
+         fps: mE,
+         targetFps: XE
```

#### 9. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L129-L145` → after: `L357-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L357-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L357-L360) · [Before (L129-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L129-L145)

```diff
-         t: rk
-       } = (0, wk.D)(), Yk = Kk(Rk);
-       return (0, Bk.jsxs)("div", {
-         className: Qk()("GiftOpeningCard", {
-           GiftOpeningCardShown: jk
-         }),
-         children: [(0, Bk.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: nk(rk, Rk.items)
-         }), null !== Yk && (0, Bk.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
-           children: Yk
-         }), (0, Bk.jsx)("div", {
-           className: "GiftOpeningFrom SmallTextLight",
-           children: Rk.senderName
-         })]
- ... (1 more removed lines; see GitHub link above)
+         cleanShare: uE,
+         dropShare: OE
+       } = qE.b.target;
+       return mE >= XE * uE ? "fps at target" : mE < XE * OE ? "fps dropping" : "fps near target"
```

#### 10. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L150` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L365-L366) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L150)

```diff
-         gift: Rk
+         dpr: mE,
+         displayScale: XE
```

#### 11. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L152-L156` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L368) · [Before (L152-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L152-L156)

```diff
-       const jk = Kk(Rk);
-       return null === jk ? null : (0, Bk.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${jk}"`
-       })
+       return null === XE ? "display scale none" : Math.abs(mE - XE) < .001 ? "display scale same" : "display scale zoomed"
```

#### 12. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L159-L199` → after: `L371-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L371-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L371-L375) · [Before (L159-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L159-L199)

```diff
-     function zk(kk) {
-       let {
-         gift: Rk,
-         preview: jk,
-         analyticsValue: rk,
-         onReplay: Yk,
-         onClose: Qk
-       } = kk;
-       const {
-         t: yk
-       } = (0, wk.D)(), {
-         gameState: Uk
-       } = (0, Tk.p)(["gameState"]), Ek = !jk && Rk.items.cosmeticPacks.length > 0 && !(0, Tk.f)(Uk);
-       return (0, Bk.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [jk && (0, Bk.jsxs)(Ak.d, {
- ... (25 more removed lines; see GitHub link above)
+     function YE() {
+       var EE, mE;
+       if ("undefined" === typeof document) return !1;
+       const XE = document;
+       return null !== (null !== (EE = null !== (mE = XE.fullscreenElement) && void 0 !== mE ? mE : XE.webkitFullscreenElement) && void 0 !== EE ? EE : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
```

#### 13. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L201-L217` → after: `L377-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L377-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L377-L393) · [Before (L201-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L201-L217)

```diff
-     var Fk = jk(38685);
-     const Hk = {
-         1: "harp_pling",
-         2: "exp_levelup",
-         3: "trumpetFlare"
-       },
-       Zk = {
-         wobble: "chestClose",
-         pop: "chestOpen",
-         sparkle: "exp_collect"
-       },
-       tk = {
-         wobble: .55,
-         pop: .8,
-         sparkle: .4,
-         sting: .7
- ... (1 more removed lines; see GitHub link above)
+     const kE = new class {
+       constructor() {
+         this.sent = new Set, this.governorSent = 0
+       }
+       take(EE) {
+         const mE = !wE.includes(EE);
+         return !(this.sent.has(EE) || mE && this.governorSent >= 3) && (this.sent.add(EE), mE && this.governorSent++, !0)
+       }
+     };
+     var rE = XE(38740),
+       ZE = XE(3107),
+       dE = XE(6136),
+       aE = XE(6932);
+     const tE = "autoGraphics",
+       Em = "autoGraphicsProbe",
+       mm = 6048e5,
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L219-L220` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L395-L396) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L219-L220)

```diff
-     function Xk(kk, Rk) {
-       return "sting" === kk ? Hk[Rk] : Zk[kk]
+     function um() {
+       return (0, DE.I)(OE.e.get("clientEscMenuOptions").pixelScale) * (0, DE.E)()
```

#### 15. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L223-L229` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L399-L400) · [Before (L223-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L223-L229)

```diff
-     function xk(kk, Rk) {
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       try {
-         Fk.soundManager.play(Xk(kk, Rk), tk[kk]).rate(Math.pow(2, 2 * jk / 12))
-       } catch (rk) {
-         console.warn("[gift-opening] a sound failed to play", rk)
-       }
+     function Om() {
+       return (0, IE.c)() || (0, ME.j)()
```

#### 16. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L231-L489` → after: `L402-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L402-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L402-L430) · [Before (L231-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L231-L489)

```diff
-     const Jk = "cubic-bezier(0.22, 1, 0.36, 1)";
-     class Nk {
-       constructor(kk, Rk) {
-         this.parts = kk, this.options = Rk, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(kk) {
-         this.phase = kk, this.options.onPhase(kk)
-       }
-       at(kk, Rk) {
-         this.timers.push(setTimeout(Rk, kk))
-       }
-       animate(kk, Rk, jk) {
-         this.animations.push(kk.animate(Rk, {
-           fill: "forwards",
-           ...jk
-         }))
- ... (243 more removed lines; see GitHub link above)
+ 
+     function pm() {
+       const EE = um(),
+         mE = (0, DE.p)(EE);
+       return Om() ? function(EE, mE) {
+         const XE = bm(EE, mE) + 1;
+         return EE.slice(XE < EE.length ? XE : 0)
+       }(mE, EE) : (0, cE.i)() && !(0, LE.i)() ? (0, cE.h)(mE, EE) : null === (0, IE.h)() ? mE : mE.slice(bm(mE, EE))
+     }
+     let lm = null;
+ 
+     function Um() {
+       if (null === lm) {
+         const EE = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: mE,
+ ... (13 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L505-L547` → after: `L433-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L433-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L433-L453) · [Before (L505-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L505-L547)

```diff
-       reveal() {
-         const {
-           timeline: kk,
-           tier: Rk,
-           fx: jk
-         } = this.options;
-         this.setPhase("reveal"), this.animate(this.parts.character, [{
-           opacity: 0,
-           transform: "translateY(30%) scale(0.5)"
-         }, {
-           opacity: 1,
-           transform: "translateY(-4%) scale(1.08)",
-           offset: .6
-         }, {
-           opacity: 1,
-           transform: "none"
- ... (27 more removed lines; see GitHub link above)
+       return lm
+     }
+ 
+     function Dm() {
+       return Um().share
+     }
+ 
+     function qm() {
+       return Um().byUrl ? Em : tE
+     }
+ 
+     function Cm() {
+       const EE = eE.f.getItem(qm());
+       return "object" !== typeof EE || null === EE || "string" !== typeof EE.gpu ? null : EE
+     }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L549-L550` → after: `L455-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L455-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L455-L461) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L549-L550)

```diff
-       dispose() {
-         this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
+     }
+ 
+     function cm(EE) {
+       return void 0 === EE || "number" !== typeof EE.fps ? null : {
+         untilMs: performance.now() + (EE.untilEpochMs - Date.now()),
+         backoffMs: EE.backoffMs,
+         fps: EE.fps
```

#### 19. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L553-L596` → after: `L464-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L464-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L464-L469) · [Before (L553-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L553-L596)

```diff
-     var vk = jk(5073);
-     const fk = {
-       2: 500,
-       3: 1200
-     };
-     const ik = {
-       1: {
-         arriveMs: 450,
-         wobbles: [5, 9],
-         chargeMs: 500,
-         hitStopMs: 80,
-         revealAt: 700,
-         cardAt: 1050,
-         buttonsAt: 2400,
-         burstParticles: 50,
-         flashAlpha: .25,
- ... (28 more removed lines; see GitHub link above)
+     let Lm = null;
+ 
+     function Mm() {
+       if (null === Lm) {
+         const EE = new URLSearchParams(window.location.search).get("msaa");
+         Lm = OE.e.get("clientEscMenuOptions").antiAliasing && ("0" === EE || "1" !== EE && (!(0, UE.e)("antiAliasing") && (0, ZE.f)() || !(0, UE.e)("antiAliasing") && (0, ME.j)()))
```

#### 20. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L598` → after: `L471-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L471-L472) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L598)

```diff
-     };
+       return Lm
+     }
```

#### 21. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L601-L605` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L475-L476) · [Before (L601-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L601-L605)

```diff
-       const Rk = ik[kk];
-       return {
-         ...Rk,
-         burstAt: Rk.chargeMs + Rk.hitStopMs
-       }
+       const mE = "number" === typeof EE ? Date.now() - EE : -1;
+       return mE >= 0 && mE < mm
```

#### 22. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L607-L611` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L478) · [Before (L607-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L607-L611)

```diff
-     const sk = {
-       1: "#5ab8ff",
-       2: "#b673ff",
-       3: "#ffc83d"
-     };
+     let Am = null;
```

#### 23. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L613-L619` → after: `L480-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L480-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L480-L503) · [Before (L613-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L613-L619)

```diff
-     function uk(kk, Rk, jk) {
-       const rk = document.createElement("canvas"),
-         Yk = Math.ceil(kk * Rk);
-       rk.width = Yk, rk.height = Yk;
-       const Qk = rk.getContext("2d");
-       return Qk && jk(Qk, Yk), {
-         image: rk
+     function Pm() {
+       return Am ??= (0, pE.getDeviceDefaultPixelScale)(), om(Am)
+     }
+ 
+     function om(EE) {
+       const mE = OE.e.get("clientEscMenuOptions");
+       return mE.pixelSmoothing && !(0, UE.e)("pixelScale") && mE.pixelScale === EE
+     }
+     let Jm = null,
+       Tm = 0;
+ 
+     function ym() {
+       if (null === Jm || Tm !== um()) {
+         var EE;
+         Tm = um();
+         const mE = Number(null !== (EE = new URLSearchParams(window.location.search).get(Xm)) && void 0 !== EE ? EE : ""),
+ ... (8 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L624-L626` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L509) · [Before (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L624-L626)

```diff
-       return uk(16, Rk, ((Rk, jk) => {
-         Rk.fillStyle = kk, Rk.fillRect(.3 * jk, 0, .4 * jk, jk)
-       }))
+       return (0, DE.z)(EE, (0, DE.C)(mE))
```

#### 25. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L630-L632` → after: `L513-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L513-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L513-L516) · [Before (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L630-L632)

```diff
-       return uk(14, jk, ((jk, rk) => {
-         jk.fillStyle = Rk, jk.fillRect(0, 0, rk, rk), jk.fillStyle = kk, jk.fillRect(0, 0, rk, .35 * rk)
-       }))
+       const uE = EE.length - 1;
+       if (!(0, pE.isMobile)()) return (0, LE.i)() ? uE : Math.max(XE, (0, DE.n)(EE, mE));
+       const OE = (0, DE.z)(EE, (0, DE.C)(mE));
+       return Dm() > 0 && ((0, ZE.f)() || (0, CE.e)()) ? uE : Math.min(uE, Math.max(XE, OE + qE.b.pixels.mobileRungsBelowStart))
```

#### 26. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L636-L645` → after: `L520-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L520-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L520-L525) · [Before (L636-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L636-L645)

```diff
-       return uk(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Rk, ((Rk, jk) => {
-         const rk = jk / 2;
-         Rk.fillStyle = kk, Rk.beginPath();
-         for (let kk = 0; kk < 10; kk++) {
-           const jk = kk % 2 === 0 ? rk : .45 * rk,
-             Yk = -Math.PI / 2 + kk * Math.PI / 5;
-           Rk.lineTo(rk + Math.cos(Yk) * jk, rk + Math.sin(Yk) * jk)
-         }
-         Rk.closePath(), Rk.fill()
-       }))
+       var XE;
+       const uE = mE.indexOf(null !== (XE = EE.failedUpN) && void 0 !== XE ? XE : -1);
+       return uE >= 0 && em(EE.failedUpAt) ? {
+         step: uE,
+         untilMs: performance.now() + qE.b.stepUp.failWaitsMs[0]
+       } : null
```

#### 27. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L648-L652` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L532-L533) · [Before (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L648-L652)

```diff
-     function gk(kk, Rk) {
-       return uk(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Rk, ((Rk, jk) => {
-         const rk = Rk.createRadialGradient(jk / 2, jk / 2, 0, jk / 2, jk / 2, jk / 2);
-         rk.addColorStop(0, "rgba(255,255,255,1)"), rk.addColorStop(.25, kk), rk.addColorStop(1, "rgba(0,0,0,0)"), Rk.fillStyle = rk, Rk.fillRect(0, 0, jk, jk)
-       }))
+     function im() {
+       for (const EE of Sm) EE()
```

#### 28. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L699-L701` → after: `L536-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L536-L537) · [Before (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L699-L701)

```diff
-     function Ok(kk) {
-       let [Rk, jk] = kk;
-       return Rk + Math.random() * (jk - Rk)
+     function sm() {
+       return zm ? null : (Ym(), null === jm ? (null !== Am || null !== (0, pE.peekGpuVendor)() ? Pm() : om(1)) ? ym() : null : Pm() ? jm.currentStep() : null)
```

#### 29. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L704-L705` → after: `L540-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L540-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L540-L545) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L704-L705)

```diff
-     function Mk(kk) {
-       return kk[Math.floor(Math.random() * kk.length)]
+     function Rm() {
+       const EE = sm();
+       if (null === EE) return null;
+       const mE = pm(),
+         XE = mE[Math.min(EE, mE.length - 1)];
+       return XE === Bm() ? null : XE
```

#### 30. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L707-L885` → after: `L547-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L547-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L547-L569) · [Before (L707-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L707-L885)

```diff
-     class kR {
-       constructor(kk, Rk) {
-         var jk, rk, Yk;
-         this.canvas = kk, this.options = Rk, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const Rk = Math.min(kk - this.lastAt, 50);
-           this.lastAt = kk, this.spawnLingering(Rk), this.step(Rk), this.draw();
-           const jk = kk < this.embersUntil || kk < this.rainUntil;
-           this.frame = this.particles.length > 0 || jk ? requestAnimationFrame(this.vA) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = kk.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Rk.phone ? 1.5 : 2), this.sprites = (jk = Rk.wrap, rk = sk[Rk.tier], Yk = this.scale, {
-           burst: ek[jk](Yk),
-           spark: gk(rk, Yk),
-           rain: [hk("#ffc83d", Yk, 16), Pk("#ffc83d", Yk), Pk("#fff1b8", Yk)]
-         }), this.resize()
-       }
-       resize() {
-         const {
- ... (163 more removed lines; see GitHub link above)
+ 
+     function Bm() {
+       return (0, DE.v)(OE.e.get("clientEscMenuOptions").pixelScale, (0, DE.E)())
+     }
+ 
+     function fm() {
+       if (!Om()) return Bm();
+       const EE = pm();
+       return EE[bm(EE, um())]
+     }
+ 
+     function Km() {
+       const EE = null === jm ? null : Rm();
+       return null !== EE && EE !== fm()
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L895-L911` → after: `L573-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L573-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L573-L578) · [Before (L895-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L895-L911)

```diff
-       let {
-         request: Rk
-       } = kk;
-       const {
-         t: jk
-       } = (0, wk.D)(), {
-         userContext: Yk
-       } = (0, Dk.d)(), {
-         gift: Ik,
-         preview: Sk
-       } = Rk, {
-         isTouchScreen: qk
-       } = (0, Tk.p)(["isTouchScreen"]), nk = function(kk) {
-         var Rk;
-         const jk = vk.h.find((Rk => Rk.id === kk));
-         return null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.id) && void 0 !== Rk ? Rk : "classic"
- ... (1 more removed lines; see GitHub link above)
+       return Sm.add(EE), () => {
+         Sm.delete(EE)
+       }
+     }
+ 
+     function Nm(EE, mE, XE) {
```

#### 32. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L913-L1023` → after: `L580-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L580-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L580-L585) · [Before (L913-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L913-L1023)

```diff
-       const Zk = `${nk}:t${Kk}`,
-         [tk] = (0, rk.useState)((() => function(kk, Rk) {
-           const [jk] = kk.cosmeticPacks;
-           let rk = null;
-           if ((0, RR.h)(kk) ? rk = "rank" : void 0 === jk && kk.premiumCurrency > 0 && (rk = "gems"), void 0 === jk) return {
-             cosmetics: Rk,
-             badge: rk
-           };
-           const Yk = (0, jR.g)(jk),
-             Qk = void 0 === Yk ? void 0 : rR.d[Yk];
-           if (void 0 !== Qk) return {
-             cosmetics: Qk.cosmetics,
-             badge: rk
-           };
-           const wk = {
-               ...Rk
- ... (95 more removed lines; see GitHub link above)
+       if (null !== jm || zm || (0, ZE.l)()) return;
+       const pE = (0, rE.d)(EE, mE, XE);
+       null !== pE && ((0, ZE.n)(pE.vendor), (0, ME.o)(), "" !== pE.renderer && (0, uE.A)(pE.vendor, pE.renderer)), Qm = `${EE}:${(null===pE||void 0===pE?void 0:pE.renderer)||(null===pE||void 0===pE?void 0:pE.vendor)||""}`, (null === (OE = Cm()) || void 0 === OE ? void 0 : OE.gpu) … [truncated]
+         gpu: Qm
+       }), Jm = null), Vm(), km.start(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
```

#### 33. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1025-L1145` → after: `L587-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L587-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L587-L591) · [Before (L1025-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1025-L1145)

```diff
-           Sk || (0, ck.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${Zk}:${xk}`
-           }), null === (kk = Mk.current) || void 0 === kk || kk.skip()
-         },
-         UR = Pk || ek,
-         AR = "arrive" === xk || "wait" === xk || "charge" === xk,
-         CR = "charge" === xk || "reveal" === xk || "card" === xk || "wait" === xk && UR,
-         ER = {
-           "--gift-tier": sk[Kk]
-         };
-       return (0, Bk.jsx)(Uk.e, {
-         className: "GiftOpeningScreen",
-         close: "done" === xk ? cR : CR ? yR : () => {},
-         togglePointerLock: !0,
-         forcePointerUnlock: !0,
- ... (105 more removed lines; see GitHub link above)
+           null === (EE = jm) || void 0 === EE || EE.hidden()
+         } catch (mE) {
+           OX(), console.error("The quality steps stopped", mE)
+         }
+       }))
```

#### 34. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1147-L1152` → after: `L593-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L593-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L593-L595) · [Before (L1147-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1147-L1152)

```diff
-   },
-   38696: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Yk
-     });
-     var rk = jk(3354);
+     let Fm = 0,
+       wm = !0,
+       Gm = !0;
```

#### 35. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1155` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L598) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1155)

```diff
-       return kk === (0, rk.g)().kN ? (0, rk.g)().yN : kk
+       Gm && dm(EE)
```

#### 36. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1157-L1224` → after: `L600-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L600-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L600-L614) · [Before (L1157-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1157-L1224)

```diff
-   },
-   38685: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       soundManager: () => zk,
-       soundVolumes: () => Kk
-     });
-     var rk = jk(13244),
-       Yk = jk(933),
-       Qk = jk(7872),
-       wk = jk(13239),
-       Tk = jk(38692),
-       ck = jk(38761),
-       yk = jk(38696),
-       Uk = jk(484),
-       Ak = jk.n(Uk),
-       Ck = jk(3354),
- ... (52 more removed lines; see GitHub link above)
+ 
+     function Vm() {
+       var EE;
+       const mE = null !== (EE = Cm()) && void 0 !== EE ? EE : {
+           gpu: Qm
+         },
+         XE = pm();
+       Fm = um();
+       const uE = ym();
+       wm = XE[0] === (0, DE.p)(Fm)[0] && null === (0, IE.h)(), Gm = !(0, ME.j)(), jm = new xE({
+           changed: (EE, mE) => {
+             im(), Zm(mE.why, {
+               fps: "left" === mE.why ? null : mE.fps,
+               targetFps: mE.targetFps
+             })
```

#### 37. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1226-L1228` → after: `L616-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L616-L619) · [Before (L1226-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1226-L1228)

```diff
-           fade: (kk, jk, Yk) => {
-             var Qk;
-             return null === (Qk = this.liveHowl()) || void 0 === Qk || Qk.fade(kk, jk, Yk, Rk), rk
+           II: () => {
+             nm({
+               heldN: void 0
+             })
```

#### 38. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1230` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L621) · [Before (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1230)

```diff
-           rate: kk => {
+           held: EE => {
```

#### 39. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1232-L1269` → after: `L623-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L623-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L623-L629) · [Before (L1232-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1232-L1269)

```diff
-             return null === (jk = this.liveHowl()) || void 0 === jk || jk.rate(kk, Rk), rk
-           },
-           stopsAtOnce: () => this._howl.playing(Rk) && !this._howl._playLock,
-           isAlive: () => {
-             const kk = this._howl._soundById(Rk);
-             return !this._loadFailed && !!kk && !kk._ended
-           },
-           getDurationMs: () => this._howl._soundById(Rk) ? 1e3 * this._howl.duration(Rk) / this._howl.rate(Rk) : 0,
-           getVolume: () => jk * this._volumeMultiplier.getTotalMultipliedVal(),
-           getRelativeVolume: () => jk,
-           setRelativeVolume: kk => {
-             if (kk > 1) throw new Error("Volume should be <= 1");
-             jk = Lk.c.get("soundOnFromAd") ? kk : 0;
-             const Yk = this.liveHowl();
-             return Yk && (0, wk.f)(Yk, Math.min(1, jk * this._volumeMultiplier.getTotalMultipliedVal()), Rk), rk
-           },
- ... (22 more removed lines; see GitHub link above)
+             const XE = pm()[EE],
+               uE = {
+                 heldN: XE,
+                 heldAt: Date.now(),
+                 heldTarget: um()
+               };
+             (null === (mE = Cm()) || void 0 === mE ? void 0 : mE.failedUpN) === XE && (uE.failedUpN = void 0), nm(uE)
```

#### 40. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1271-L1273` → after: `L631-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L631-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L631-L635) · [Before (L1271-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1271-L1273)

```diff
-           setPosition: kk => {
-             var jk;
-             return null === (jk = this.liveHowl()) || void 0 === jk || jk.pos(kk[2], kk[1], kk[0], Rk), rk
+           upFailed: EE => {
+             nm({
+               failedUpN: pm()[EE],
+               failedUpAt: Date.now()
+             })
```

#### 41. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1275-L1277` → after: `L637-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L637-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L637-L640) · [Before (L1275-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1275-L1277)

```diff
-           setMuffle: kk => {
-             const jk = this.liveHowl();
-             return jk && (0, qk.d)(jk, Rk, kk), rk
+           noGain: EE => {
+             dm({
+               noGain: null === EE ? void 0 : Im(EE)
+             })
```

#### 42. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1279-L1283` → after: `L642-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L642-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L642-L683) · [Before (L1279-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1279-L1283)

```diff
-         };
-         return rk
-       }
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+         }, {
+           lowest: Hm(XE, Fm, uE),
+           startStep: uE,
+           noGain: wm ? cm(mE.noGain) : null,
+           storesNoGain: wm,
+           upWait: hm(mE, XE),
+           probeShare: Dm(),
+           fpsCap: (0, IE.h)()
+         }),
+         function(EE) {
+           const mE = {
+             get step() {
+               return EE.currentStep()
+             },
+             get n() {
+               var EE;
+ ... (26 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1285-L1286` → after: `L685-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L685-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L685-L688) · [Before (L1285-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1285-L1286)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+     }
+     const km = new class {
+       constructor(EE, mE) {
+         this.send = EE, this.read = mE, this.last = null
```

#### 44. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1288-L1290` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L690-L692) · [Before (L1288-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1288-L1290)

```diff
-       unloadOnceIdle() {
-         (0, wk.i)(this._howl, (() => {
-           this._unloaded = !0
+       start() {
+         this.guarded((() => {
+           this.last = this.read()
```

#### 45. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1293-L1330` → after: `L695-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L695-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L695-L714) · [Before (L1293-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1293-L1330)

```diff
-       setGlobalVolume(kk) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
-       }
-       _setPannerAttr(kk) {
-         let {
-           id: Rk,
-           coneInnerAngle: jk = 360,
-           coneOuterAngle: rk = 360,
-           coneOuterGain: Yk = 0,
-           distanceModel: Qk = "inverse",
-           maxDistance: wk = 1e3,
-           panningModel: Tk = "HRTF",
-           refDistance: ck = Ek.g,
-           rolloffFactor: yk = 1
-         } = kk;
-         const Uk = this.liveHowl();
- ... (22 more removed lines; see GitHub link above)
+       lastAuto() {
+         return null === this.last ? null : this.last.auto
+       }
+       note(EE, mE) {
+         const XE = this.last;
+         null !== XE && this.guarded((() => {
+           const uE = this.read();
+           if (uE.n !== XE.n || uE.target !== XE.target) {
+             const OE = "target" === EE && uE.pixelScale !== XE.pixelScale ? "chosen" : EE;
+             this.send({
+               fromN: XE.n,
+               toN: uE.n,
+               fromTarget: XE.target,
+               toTarget: uE.target,
+               pixelScale: uE.pixelScale,
+               why: OE,
+ ... (4 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1333-L1345` → after: `L717-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L717-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L717-L721) · [Before (L1333-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1333-L1345)

```diff
-       play(kk, Rk) {
-         var jk;
-         let Qk, wk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (jk = (0, Ck.g)()) || void 0 === jk ? void 0 : jk.yN,
-           Tk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ek.d,
-           ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ek.g,
-           Uk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var Gk;
-         (0, Ck.g)() ? Qk = !!Array.isArray(wk) || (0, yk.e)(wk) !== (null === (Gk = (0, Ck.g)()) || void 0 === Gk ? void 0 : Gk.yN): Qk = !1;
-         const Lk = (0, rk.l)(kk),
-           bk = this.loadSound(Qk ? this.spatialSounds : this.stereoSounds, kk);
-         if (!Qk) {
-           const kk = bk.play(Uk);
-           return kk.setRelativeVolume(Rk), kk
+       guarded(EE) {
+         try {
+           EE()
+         } catch (mE) {
+           console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", mE)
```

#### 47. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1384-L1397` → after: `L724-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L724-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L724-L735) · [Before (L1384-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1384-L1397)

```diff
-       preloadAtIdle(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ik.f;
-         const jk = kk.filter((kk => !this.idlePreloads.has(kk)));
-         for (const Yk of jk) this.idlePreloads.add(Yk);
-         const rk = this.idlePreloadGeneration;
-         (0, Bk.e)(jk, {
-           ...Rk,
-           ij: () => rk !== this.idlePreloadGeneration,
-           fetchFile: kk => {
-             this.idlePreloads.delete(kk);
-             try {
-               return this.preload(kk), Promise.resolve()
-             } catch (Rk) {
-               return Promise.reject(Rk)
+     }((function(EE) {
+       try {
+         if (!kE.take(EE.why)) return;
+         const mE = function(EE) {
+             var mE;
+             return {
+               ...EE,
+               dpr: (0, DE.m)(),
+               displayScale: null !== (mE = (0, NE.e)()) && void 0 !== mE ? mE : null,
+               fullscreen: YE(),
+               iframe: (0, FE.i)(),
+               pageMs: performance.now()
```

#### 48. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1399-L1410` → after: `L737-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L737-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L737-L778) · [Before (L1399-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1399-L1410)

```diff
-           }
-         })
-       }
-       loadSound(kk, Rk) {
-         const jk = kk[Rk];
-         if (jk) return jk;
-         const Yk = this.makeSound(kk, Rk);
-         for (const wk of null !== (Qk = (0, rk.r)(Rk)) && void 0 !== Qk ? Qk : []) {
-           var Qk;
-           kk[wk] || this.makeSound(kk, wk)
-         }
-         return Yk
+           }(EE),
+           uE = function(EE) {
+             const {
+               fromN: mE,
+               toN: XE,
+               why: uE,
+               fullscreen: OE,
+               iframe: pE
+             } = EE;
+             return [`pixel n ${vE(mE)} to ${vE(XE)}`, uE, nE(EE), VE(EE), "fullscreen " + (OE ? "yes" : "no"), "iframe " + (pE ? "yes" : "no")].join(", ")
+           }(mE),
+           OE = function(EE) {
+             return {
+               why: EE.why,
+               fps: null === EE.fps ? "unread" : "read",
+               displayScale: null === EE.displayScale ? "none" : "measured",
+ ... (26 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1412-L1415` → after: `L780-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L780-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L780-L787) · [Before (L1412-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1412-L1415)

```diff
-       makeSound(kk, Rk) {
-         (0, dk.b)(Rk);
-         const jk = new pk(Rk, Lk.c.get("soundVolume"));
-         return kk[Rk] = jk, jk
+     }), (() => {
+       var EE;
+       const mE = (0, DE.I)(OE.e.get("clientEscMenuOptions").pixelScale);
+       return {
+         n: null !== (EE = Rm()) && void 0 !== EE ? EE : Bm(),
+         target: um(),
+         pixelScale: mE,
+         auto: Pm()
```

#### 50. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1417-L1418` → after: `L789-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L789-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L789-L795) · [Before (L1417-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1417-L1418)

```diff
-       freeSoundsAfterGame() {
-         (0, lk.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+     }));
+ 
+     function rm() {
+       var EE, mE, XE, uE, OE;
+       return {
+         fps: null !== (EE = null === (mE = jm) || void 0 === mE || null === (XE = mE.windows.at(-1)) || void 0 === XE ? void 0 : XE.fps) && void 0 !== EE ? EE : null,
+         targetFps: null !== (uE = null === (OE = jm) || void 0 === OE ? void 0 : OE.lastTarget()) && void 0 !== uE ? uE : null
```

#### 51. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1420-L1422` → after: `L797-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L797-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/279.js#L797-L838) · [Before (L1420-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/279.js#L1420-L1422)

```diff
-       freeSounds() {
-         for (const kk of [this.stereoSounds, this.spatialSounds])
-           for (const [Rk, jk] of Object.entries(kk)) !bk.e.has((0, rk.l)(Rk)) && jk.loaded() && (jk.unloadOnceIdle(), delete kk[Rk])
+     }
+ 
+     function Zm(EE, mE) {
+       null !== jm && um() !== Fm || km.note(EE, mE)
+     }
+ 
+     function dm(EE) {
+       eE.f.setItem(qm(), {
+         ...Cm(),
+         ...EE,
+         gpu: Qm
+       })
+     }
+     let am = 0,
+       tm = 0,
+       EX = 0,
+ ... (26 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L2)

```diff
- export const ids = [278, 280];
+ export const ids = [280];
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L4-L7)

```diff
-   41905: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       openTeamRace: () => dR,
-       showTeamRaceResult: () => lR
+   41273: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => uE,
+       f: () => OE
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9-L37` → after: `L9-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L9-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L9-L282) · [Before (L9-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L9-L37)

```diff
-     jk(4699), jk(39262), jk(39268);
-     var rk = jk(1383),
-       Yk = jk.n(rk),
-       Qk = jk(76),
-       wk = jk(1528),
-       Tk = jk(1828),
-       ck = jk(38685),
-       yk = jk(4178),
-       Uk = jk(1867),
-       Ak = jk(3224),
-       Ck = jk(1970),
-       Ek = (jk(5193), jk(2691)),
-       Gk = jk(4018),
-       Lk = jk(4871),
-       Dk = jk(2978),
-       bk = jk(2082),
- ... (13 more removed lines; see GitHub link above)
+     const uE = "renderer",
+       OE = "bloxdRenderer"
+   },
+   41268: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => MX,
+       f: () => Am,
+       i: () => Um,
+       j: () => oX,
+       m: () => hm,
+       n: () => gm,
+       p: () => Km,
+       q: () => DX,
+       r: () => ym,
+       t: () => Tm,
+       v: () => cX,
+ ... (258 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L39-L41` → after: `L284-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L284-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L284-L317) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L39-L41)

```diff
- 
-     function Fk(kk) {
-       return `TeamRaceTeam-${kk}`
+     async function ZE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NE,
+         uE = null,
+         OE = !1;
+       const pE = async () => {
+         const XE = await EE.requestAdapter({
+           powerPreference: zE.b
+         });
+         if (null === XE) return "error";
+         const pE = await XE.requestDevice();
+         if (OE) return pE.destroy(), "timeout";
+         uE = pE;
+         const lE = uE.lost.then((() => "error")),
+           UE = await Promise.race([rE(uE, mE), lE]);
+         return "error" === UE ? "error" : function(EE) {
+           return !(EE.length < GE * xE) && YE.every((mE => {
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L44-L56` → after: `L321-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L321-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L321-L326) · [Before (L44-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L44-L56)

```diff
-     function Hk(kk) {
-       let {
-         team: Rk
-       } = kk;
-       const {
-         t: jk
-       } = (0, wk.D)();
-       return (0, pk.jsxs)("span", {
-         className: Yk()("TeamRaceTeamName", Fk(Rk)),
-         children: [(0, pk.jsx)(ak.d, {
-           team: Rk
-         }), " ", zk(jk, Rk)]
-       })
+     function aE() {
+       try {
+         return new URLSearchParams(window.location.search).has(dE)
+       } catch {
+         return !1
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L60-L65` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L339) · [Before (L60-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L60-L65)

```diff
-       const [Rk, jk] = kk.teams, rk = Rk.superGems + jk.superGems;
-       if (rk <= 0 || Rk.superGems === jk.superGems) return [50, 50];
-       const Yk = Rk.superGems > jk.superGems,
-         [Qk, wk] = Yk ? [Rk.superGems, jk.superGems] : [jk.superGems, Rk.superGems],
-         Tk = wk > 0 ? Math.min(Math.ceil(100 * Qk / rk), 99) : 100;
-       return Yk ? [Tk, 100 - Tk] : [100 - Tk, Tk]
+       return EE.includes("Web page caused context loss and was blocked")
```

#### 7. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L68-L140` → after: `L342-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L342-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L342-L354) · [Before (L68-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L68-L140)

```diff
-     function tk(kk) {
-       let {
-         race: Rk
-       } = kk;
-       const {
-         t: jk
-       } = (0, wk.D)(), [rk, Tk] = Rk.teams, ck = Zk(Rk), yk = ck[0], [Uk, Ak] = (0, Qk.useState)(50);
-       return (0, Qk.useEffect)((() => {
-         const kk = requestAnimationFrame((() => {
-           Ak(yk)
-         }));
-         return () => {
-           cancelAnimationFrame(kk)
-         }
-       }), [yk]), (0, pk.jsxs)("div", {
-         className: "TeamRaceVersus",
- ... (57 more removed lines; see GitHub link above)
+     function pm() {
+       const EE = document.createElement("canvas");
+       let mE = "";
+       EE.addEventListener("webglcontextcreationerror", (EE => {
+         mE = EE.statusMessage
+       }));
+       try {
+         var XE, uE;
+         null === (XE = EE.getContext("webgl")) || void 0 === XE || null === (uE = XE.getExtension("WEBGL_lose_context")) || void 0 === uE || uE.loseContext()
+       } catch (OE) {
+         return String(OE)
+       }
+       return mE
```

#### 8. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L144-L160` → after: `L358-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L358-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L358-L361) · [Before (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L144-L160)

```diff
-       let {
-         race: Rk
-       } = kk;
-       const {
-         t: jk,
-         selectedLanguage: rk
-       } = (0, wk.D)();
-       if (Date.now() >= Rk.endsAtMs) {
-         const kk = (0, wk.e)(rk.code, "teamRace:raceOver", Rk.fixAtMs, {
-           day: "numeric",
-           month: "short"
-         });
-         return (0, pk.jsx)("span", {
-           className: "TeamRaceOver SmallTextBold",
-           children: jk("teamRace:raceOver", {
-             date: kk
- ... (1 more removed lines; see GitHub link above)
+       let mE;
+       try {
+         mE = EE.getContext("webgl", {
+           powerPreference: zE.b
```

#### 9. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L163-L190` → after: `L366-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L366-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L366-L372) · [Before (L163-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L163-L190)

```diff
-       return (0, pk.jsxs)("span", {
-         className: "TeamRaceClock",
-         children: [(0, pk.jsx)(Uk.e, {
-           name: "hourglass"
-         }), (0, pk.jsx)(nk.e, {
-           toTime: Rk.endsAtMs,
-           short: !0
-         })]
-       })
-     }
-     const xk = "nova",
-       Jk = "hands_0";
- 
-     function Nk(kk) {
-       var Rk;
-       return null !== (Rk = kk.hyperPack) && void 0 !== Rk ? Rk : null
- ... (12 more removed lines; see GitHub link above)
+       if (null === mE) return null;
+       let XE = null;
+       try {
+         const EE = mE.getParameter(mE.MAX_TEXTURE_SIZE);
+         XE = "number" === typeof EE && EE > 0 ? EE : null
+       } catch {
+         XE = null
```

#### 10. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L195` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L393) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L195)

```diff
-       return null === vk(kk, Rk).pack
+       return Lm.has(mE) || "chrome_os" === EE && Mm.has(mE)
```

#### 11. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L199-L213` → after: `L405-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L405-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L405-L407) · [Before (L199-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L199-L213)

```diff
-       var jk, rk;
-       if ("gloves" === Rk) {
-         var Yk, Qk;
-         const Rk = Nk(kk);
-         return null !== (Yk = null === Rk ? null : null === (Qk = (0, Ik.m)(Rk)) || void 0 === Qk ? void 0 : Qk.cosmetics) && void 0 !== Yk ? Yk : {
-           hands: Jk
-         }
-       }
-       const {
-         pack: wk,
-         cut: Tk
-       } = vk(kk, Rk), ck = null !== (jk = null === wk ? null : null === (rk = (0, Ik.m)(wk)) || void 0 === rk ? void 0 : rk.cosmetics) && void 0 !== jk ? jk : bk.d[xk].cosmetics;
-       return Tk ? {
-         shoes: ck.shoes
-       } : ck
+       if ("chrome_os" !== EE) return !1;
+       const XE = mE();
+       return null !== XE && om.has((0, lE.l)(XE.vendor, XE.renderer))
```

#### 12. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L217-L252` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L411) · [Before (L217-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L217-L252)

```diff
-       var Rk;
-       let {
-         prizes: jk,
-         piece: rk,
-         className: Qk,
-         onOpen: Tk
-       } = kk;
-       const {
-         t: ck
-       } = (0, wk.D)(), {
-         pack: yk,
-         cut: Ak
-       } = vk(jk, rk), Ck = "gloves" === rk ? function(kk) {
-         var Rk, jk;
-         const rk = Nk(kk);
-         return null !== (Rk = null !== (jk = null === rk ? null : (0, Bk.c)(rk)) && void 0 !== jk ? jk : (0, Bk.f)("hands", Jk)) && void 0 !== Rk ? Rk : (0, qk.f)(xk)
- ... (20 more removed lines; see GitHub link above)
+       return cm.has(EE)
```

#### 13. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L255-L267` → after: `L414-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L414-L420) · [Before (L255-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L255-L267)

```diff
-     function sk(kk, Rk) {
-       const {
-         topPack: jk,
-         restPack: rk
-       } = kk, Yk = Nk(kk);
-       return (0, Qk.useMemo)((() => ({
-         cosmetics: ik({
-           topPack: jk,
-           restPack: rk,
-           hyperPack: Yk
-         }, Rk),
-         emote: null
-       })), [jk, rk, Yk, Rk])
+     function ym(EE, mE, XE) {
+       if ("android_qualcomm" === EE && mE === Cm && "mobileAndroid" === XE) return "adreno6_webgl2";
+       if (!Um.has(EE)) return null;
+       if ("android_arm" === EE && mE === qm) return "bifrost_webgl2";
+       if ("chromeos_intel" === EE) return "cros_intel_webgl2";
+       const uE = "windows_intel_low" === EE ? Im.get(mE) : void 0;
+       return void 0 !== uE ? uE : "android_arm" === EE && mE === Dm && "mobileAndroid" !== XE ? "webgpu_default" : "webgl_default"
```

#### 14. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L271-L293` → after: `L424-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L424-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L424-L430) · [Before (L271-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L271-L293)

```diff
-       let {
-         prizes: Rk,
-         piece: jk,
-         name: rk
-       } = kk;
-       const Yk = sk(Rk, jk);
-       return (0, pk.jsx)("div", {
-         className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
-         role: "img",
-         "aria-label": rk,
-         children: (0, pk.jsx)(Sk.d, {
-           outfit: Yk,
-           fallback: (0, pk.jsx)(Vk, {
-             prizes: Rk,
-             piece: jk,
-             className: "TeamRaceHeroWornFallback"
- ... (7 more removed lines; see GitHub link above)
+       return im((() => {
+         var mE, XE, uE, OE;
+         const UE = null !== (mE = null === (XE = EE.info) || void 0 === XE ? void 0 : XE.vendor) && void 0 !== mE ? mE : "";
+         return "windows" === (0, LE.getOperatingSystem)() && "" !== UE && "intel" !== (0, LE.normaliseGpuVendor)(UE) ? null : ((0, LE.seedGpuVendor)(UE), (0, bE.k)() ? "webgl_default" : ym((0, pE.j)(), function(EE, mE, XE) {
+           return XE !== qm || "" !== EE && !(0, lE.s)(EE, qm) ? (0, lE.h)(EE, mE) : qm
+         }(UE, null !== (uE = null === (OE = EE.info) || void 0 === OE ? void 0 : OE.architecture) && void 0 !== uE ? uE : "", (0, lE.u)()), eE.siteUsed))
+       }))
```

#### 15. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L297-L329` → after: `L434-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L434-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L434-L451) · [Before (L297-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L297-L329)

```diff
-       let {
-         prizes: Rk,
-         piece: jk,
-         reveal: rk = !1,
-         onOpen: Tk,
-         name: ck = "",
-         children: yk
-       } = kk;
-       const {
-         t: Uk
-       } = (0, wk.D)(), Ak = (0, Qk.useRef)(null);
-       return (0, Kk.d)(Ak), (0, pk.jsxs)("div", {
-         className: Yk()("TeamRaceHero", {
-           TeamRaceHeroReveal: rk
-         }),
-         children: [(0, pk.jsx)("div", {
- ... (17 more removed lines; see GitHub link above)
+       return im((() => {
+         var mE;
+         const XE = function(EE, mE, XE) {
+           const uE = mE.architecture.toLowerCase(),
+             OE = EE => "" === uE || EE.includes(uE);
+           if ("windows" !== EE || "amd" !== (0, LE.normaliseGpuVendor)(mE.vendor) || ![...Am.values()].some(OE)) return !1;
+           const lE = XE(),
+             UE = null === lE ? void 0 : (0, pE.o)(lE.renderer),
+             DE = void 0 === UE ? void 0 : Am.get(UE);
+           return void 0 !== DE && OE(DE)
+         }(null !== (mE = (0, LE.pageOperatingSystem)()) && void 0 !== mE ? mE : "other", EE, (() => {
+           var EE;
+           return null !== (EE = (0, zE.j)()) && void 0 !== EE ? EE : (0, zE.t)()
+         }));
+         if (!XE) return null;
+         const OE = ME.b.vega_igpu_webgpu_v1;
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L333-L340` → after: `L455-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L455-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L455-L464) · [Before (L333-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L333-L340)

```diff
-       return (0, pk.jsx)("div", {
-         className: "TeamRaceBurst",
-         "aria-hidden": !0,
-         children: Array.from({
-           length: 8
-         }, ((kk, Rk) => (0, pk.jsx)("span", {
-           style: {
-             transform: `rotate(${45*Rk}deg)`
+       var EE;
+       return {
+         gpu: null !== (EE = navigator.gpu) && void 0 !== EE ? EE : null,
+         webgl2: WE.i,
+         webgl1: () => function(EE) {
+           let mE, XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iE.c;
+           try {
+             mE = EE.getContext("webgl")
+           } catch {
+             mE = null
```

#### 17. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L342-L343` → after: `L466-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L466-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L466-L554) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L342-L343)

```diff
-         }, Rk)))
-       })
+           if (null === mE) return [Xm];
+           const uE = [];
+           try {
+             for (const OE of XE.extensions) null === mE.getExtension(OE) && uE.push(OE);
+             for (const [OE, pE] of Object.entries(XE.limits)) {
+               const EE = mE[OE],
+                 XE = "number" === typeof EE ? mE.getParameter(EE) : null;
+               ("number" !== typeof XE || XE < pE) && uE.push(`limit:${OE}`)
+             }
+             const EE = mE.getShaderPrecisionFormat(mE.VERTEX_SHADER, mE.HIGH_FLOAT);
+             (null === EE || EE.precision < XE.vertexHighFloatBits) && uE.push("precision:vertex_high_float")
+           } catch {
+             uE.push(um)
+           }
+           try {
+             var OE;
+ ... (73 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L346-L358` → after: `L557-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L557-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L557-L559) · [Before (L346-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L346-L358)

```diff
-     function gk(kk) {
-       let {
-         team: Rk
-       } = kk;
-       const {
-         t: jk
-       } = (0, wk.D)();
-       return (0, pk.jsxs)("span", {
-         className: Yk()("TeamRaceBadge", Fk(Rk)),
-         children: [(0, pk.jsx)(Uk.e, {
-           name: "award"
-         }), jk("teamRace:profileBadge")]
-       })
+     function jm() {
+       var EE, mE;
+       return null !== (EE = null === (mE = Sm(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === mE ? void 0 : mE.asked) && void 0 !== EE ? EE : null
```

#### 19. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L361-L362` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L563-L564) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L361-L362)

```diff
-     function ek(kk) {
-       return "rest" === kk ? "boots" : "skin"
+     function Qm() {
+       return zm
```

#### 20. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L365-L372` → after: `L567-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L567-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L567-L591) · [Before (L365-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L365-L372)

```diff
-     function Wk(kk, Rk, jk) {
-       return "gloves" === jk ? function(kk, Rk) {
-         return null === Rk ? kk("teamRace:skinGloves") : (0, lk.e)(Rk)
-       }(kk, Nk(Rk)) : "boots" === jk ? function(kk, Rk) {
-         return null === Rk ? kk("teamRace:skinBoots") : (0, lk.e)(Rk)
-       }(kk, Rk.restPack) : function(kk, Rk) {
-         return null === Rk ? kk("teamRace:fullSkin") : (0, lk.e)(Rk)
-       }(kk, Rk.topPack)
+     function Sm() {
+       let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if ((0, DE.k)("render") && "webgl1" === (0, DE.g)("renderer")) return {
+         asked: "webgl1",
+         from: "debug"
+       };
+       const mE = [
+         ["url", () => new URLSearchParams(window.location.search).get(IE.c)],
+         ["key", () => PE.f.getItem(IE.f)],
+         ["legacy", () => {
+           const mE = localStorage.getItem(mm);
+           return null !== mE && EE && localStorage.removeItem(mm), "1" === mE ? "webgl2" : null
+         }]
+       ];
+       for (const [XE, uE] of mE) {
+         let EE = null;
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L377-L392` → after: `L595-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L595-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L595-L599) · [Before (L377-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L377-L392)

```diff
-       let {
-         labelKey: Rk,
-         gems: jk,
-         options: rk
-       } = kk;
-       const {
-         t: Yk
-       } = (0, wk.D)(), [Qk, Tk = ""] = Yk(Rk, {
-         ...rk,
-         gems: Ok
-       }).split(Ok).map((kk => kk.replace(/^ | $/g, "\xa0")));
-       return (0, pk.jsxs)(pk.Fragment, {
-         children: [Qk, void 0 === jk ? (0, pk.jsx)(dk.h, {}) : (0, pk.jsx)(dk.g, {
-           amount: jk
-         }), Tk]
-       })
+       try {
+         return EE()
+       } catch {
+         return null
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L395-L396` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L602-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L602-L607) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L395-L396)

```diff
-     function kR(kk, Rk) {
-       return null !== Rk && Rk <= kk.topPlaces ? "top" : null !== Rk && Rk <= kk.prizePlaces ? "skin" : "rest"
+     function sm(EE) {
+       try {
+         return EE()
+       } catch {
+         return !1
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L400-L449` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L611) · [Before (L400-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L400-L449)

```diff
-       let {
-         race: Rk,
-         team: jk,
-         openPrize: rk
-       } = kk;
-       const {
-         t: Yk
-       } = (0, wk.D)(), Qk = Rk.prizes[jk], Tk = zk(Yk, jk), ck = null === Rk.result && Rk.own.team === jk && Rk.own.superGems > 0 ? ek(kR(Rk, Rk.own.place)) : null, yk = [{
-         piece: "skin",
-         title: Yk("teamRace:topPlayers", {
-           places: Rk.prizePlaces,
-           team: Tk
-         })
-       }, {
-         piece: "boots",
-         title: Yk("teamRace:everyoneElse")
- ... (34 more removed lines; see GitHub link above)
+       return "lite" === EE ? "webgpu" : "webgl2" === EE || "babylon" === EE ? "webgl" : null
```

#### 24. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L453-L492` → after: `L615-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L615-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L615-L712) · [Before (L453-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L453-L492)

```diff
-       let {
-         prizes: Rk,
-         piece: jk,
-         title: rk,
-         own: Qk = !1,
-         className: Tk,
-         onOpen: ck
-       } = kk;
-       const {
-         t: yk
-       } = (0, wk.D)(), Ak = Wk(yk, Rk, jk);
-       return (0, pk.jsxs)("button", {
-         type: "button",
-         className: Yk()("TeamRaceTier", `TeamRaceTier-${jk}`, Tk, {
-           TeamRaceTierOwn: Qk
-         }),
- ... (24 more removed lines; see GitHub link above)
+       return "none" === EE || "compatibility_mode" === EE
+     }
+     async function fm() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hm();
+       const mE = await async function(EE) {
+         var mE, XE, uE, OE, pE, UE, DE, qE, CE, IE;
+         const cE = Wm(EE),
+           {
+             source: LE
+           } = cE,
+           ME = !cE.asked,
+           eE = "gpu" in cE && cE.heldBack,
+           AE = function(EE) {
+             let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+             return eE && !Bm(EE) ? {
+               reason: "webgl_holdback",
+ ... (82 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L495-L496` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L715) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L495-L496)

```diff
-     function rR(kk) {
-       var Rk;
+     function Km(EE, mE, XE) {
```

#### 26. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L498-L499` → after: `L717-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L717-L719) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L498-L499)

```diff
-         race: jk,
-         close: rk
+         intelGen9: uE,
+         webGlArm: OE,
+         webGlDefaultFamily: pE
```

#### 27. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L501-L521` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L721) · [Before (L501-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L501-L521)

```diff
-       (0, Ek.usePurchasesAllowed)(), (0, Lk.i)();
-       const Yk = null !== (Rk = jk.hyperBonus) && void 0 !== Rk ? Rk : null;
-       return null === Yk || Date.now() >= jk.endsAtMs ? null : Yk.subscribed ? (0, pk.jsx)("div", {
-         className: "TeamRaceHyperLine",
-         children: (0, pk.jsx)(Mk, {
-           labelKey: "teamRace:hyperYours",
-           gems: Yk.dailySuperGems
-         })
-       }) : (0, Gk.i)() && (0, Ek.subscriptionsSold)() ? (0, pk.jsx)(Dk.e, {
-         className: "HyperRankOneOff TeamRaceHyperLine",
-         analyticsClick: {
-           id: "team_race.hyper_rank_subscribe"
-         },
-         onClick: () => {
-           rk(), (0, Gk.s)(void 0, "teamRaceHyperRank")
-         },
- ... (5 more removed lines; see GitHub link above)
+       return "default" !== EE ? null : uE && XE.intelGen9OnWebGl() ? "intel_gen9" : null !== OE && XE.gpuClassOnWebGl(OE) ? "gpu_class_webgl" : pE ? "gpu_wasm_arm" : null
```

#### 28. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L524` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L724) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L524)

```diff
-     function YR(kk) {
+     function gm(EE, mE) {
```

#### 29. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L526-L527` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L726) · [Before (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L526-L527)

```diff
-         prizes: Rk,
-         openPrize: jk
+         source: XE
```

#### 30. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L529-L542` → after: `L728-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L728-L729) · [Before (L529-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L529-L542)

```diff
-       const {
-         t: rk
-       } = (0, wk.D)();
-       return (0, pk.jsx)(jR, {
-         prizes: Rk,
-         piece: "gloves",
-         title: rk("teamRace:hyperPiece"),
-         className: "TeamRaceHyperPiece",
-         onOpen: jk
-       })
-     }
-     var QR = jk(1982),
-       wR = jk(4940),
-       TR = jk(5055);
+       return "pack" === XE || "claim" === XE ? void 0 : (0, gE.l)(XE, EE.defaultCompatibility)
+     }
```

#### 31. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L545-L595` → after: `L732-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L732-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L732-L786) · [Before (L545-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L545-L595)

```diff
-       let {
-         race: Rk,
-         team: jk,
-         piece: rk,
-         back: Qk
-       } = kk;
-       const {
-         t: Tk
-       } = (0, wk.D)(), ck = Rk.prizes[jk], yk = zk(Tk, jk), Ak = sk(ck, rk);
-       return (0, pk.jsxs)("div", {
-         className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
-         children: [(0, pk.jsx)("div", {
-           className: "PremiumCurrencyPurchaseTitle SmallTextBold",
-           children: Wk(Tk, ck, rk)
-         }), (0, pk.jsxs)("div", {
-           className: "TeamRacePrizeDetailStage",
- ... (35 more removed lines; see GitHub link above)
+       const mE = EE.override(),
+         XE = EE.webGpuSetting(),
+         uE = null === mE && !0 !== XE && EE.rc(),
+         OE = null !== mE || null !== XE || uE ? null : EE.claimed(),
+         pE = null !== mE ? "override" : !0 === XE ? "setting" : uE ? "pack" : !1 === XE ? "setting" : null !== OE ? "claim" : "default",
+         lE = function(EE) {
+           return "override" === EE || "setting" === EE
+         }(pE);
+       if ("webgl" === mE || "webgl1" === mE || "webgl" === OE || "setting" === pE && !1 === XE) return {
+         source: pE,
+         asked: lE,
+         refused: "not_requested"
+       };
+       if (!EE.gpu) return {
+         source: pE,
+         asked: lE,
+ ... (39 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L599-L612` → after: `L790-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L790-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L790-L806) · [Before (L599-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L599-L612)

```diff
-       const [jk, rk] = (0, Qk.useState)(null);
-       return [null === jk ? null : (0, pk.jsx)(cR, {
-         race: kk,
-         team: jk.team,
-         piece: jk.piece,
-         back: () => {
-           rk(null)
-         }
-       }), function(kk) {
-         rk({
-           team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rk,
-           piece: kk
-         })
-       }]
+       return "vega_webgpu_no_indirect" === EE.vegaArm || (!(null === EE.adapter || !(0, JE.u)(EE.adapter, mE) || "gen9_no_indirect" !== ME.b.intel_gen9_indirect_v1) || (!(null === EE.adapter || !(0, JE.s)(EE.adapter, mE)) || null))
+     }
+     async function Gm(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hm().gpu,
+         uE = arguments.length > 3 ? arguments[3] : void 0;
+       const OE = Fm(EE, mE, uE);
+       if (null !== OE) return OE;
+       if (null === XE) return !1;
+       try {
+         var pE;
+         const EE = await (0, sE.j)(XE.requestAdapter({
+           powerPreference: "low-power"
+         }).then((async EE => (null !== EE && await (0, QE.g)(EE), EE))), eX, `the low-power requestAdapter didn't settle in ${eX/1e3} s`);
+         return (0, JE.s)(null !== (pE = null === EE || void 0 === EE ? void 0 : EE.info) && void 0 !== pE ? pE : {}, uE)
+       } catch (lE) {
+         return lE instanceof sE.f
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L615-L640` → after: `L809-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L809-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L809-L813) · [Before (L615-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L615-L640)

```diff
-     function UR(kk) {
-       let {
-         race: Rk
-       } = kk;
-       const {
-         t: jk
-       } = (0, wk.D)(), {
-         team: rk,
-         place: Yk,
-         prizeCutoff: Qk,
-         superGems: Tk
-       } = Rk.own, ck = zk(jk, rk);
-       if (null !== Rk.result) return null;
-       if (Tk > 0 && "rest" !== kR(Rk, Yk) || null === Qk) return null;
-       const yk = Math.max(Qk - Tk + 1, 1);
-       return (0, pk.jsx)("span", {
- ... (10 more removed lines; see GitHub link above)
+     function nm(EE, mE, XE) {
+       let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, LE.pageOperatingSystem)();
+       if ("webgpu" !== EE.backend) return !1;
+       const OE = uX(EE, mE, "terrainFetch", "texture", "storage");
+       return null !== OE ? OE : null !== EE.adapter && ((0, JE.m)(EE.adapter, XE) || (0, JE.k)(EE.adapter, uE))
```

#### 34. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L645-L745` → after: `L816-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L816-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L816-L820) · [Before (L645-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L645-L745)

```diff
-     function ER(kk) {
-       let {
-         race: Rk,
-         team: jk,
-         row: rk,
-         rowKey: Qk,
-         open: Tk,
-         toggle: ck,
-         openPrize: yk,
-         rowRef: Ak
-       } = kk;
-       const {
-         t: Ck
-       } = (0, wk.D)(), {
-         place: Ek,
-         superGems: Gk,
- ... (85 more removed lines; see GitHub link above)
+     function Vm(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, LE.pageOperatingSystem)();
+       if ("webgpu" !== EE.backend) return !1;
+       const uE = uX(EE, mE, "terrainSlots", "offset", "instance");
+       return null !== uE ? uE : null !== EE.adapter && null !== XE && (0, JE.g)(EE.adapter, XE)
```

#### 35. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L748-L835` → after: `L823-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L823-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L823-L826) · [Before (L748-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L748-L835)

```diff
-     function GR(kk) {
-       let {
-         race: Rk,
-         teamState: jk,
-         share: rk,
-         lists: Tk,
-         shown: ck,
-         openPrize: yk,
-         openKey: Uk,
-         setOpenKey: Ak,
-         scrollMemory: Ck
-       } = kk;
-       const {
-         t: Ek
-       } = (0, wk.D)(), {
-         team: Gk,
- ... (72 more removed lines; see GitHub link above)
+     function Ym(EE, mE) {
+       if ("webgpu" !== EE.backend) return !1;
+       const XE = uX(EE, mE, "skyOrder", "early", "last");
+       return null !== XE ? XE : null !== EE.adapter && (0, lE.h)(EE.adapter.vendor, EE.adapter.architecture) === Dm
```

#### 36. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L838-L906` → after: `L830-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L830-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L830-L834) · [Before (L838-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L838-L906)

```diff
-     function LR(kk) {
-       let {
-         race: Rk,
-         lists: jk
-       } = kk;
-       const {
-         t: rk
-       } = (0, wk.D)(), [Tk, ck] = (0, Qk.useState)(Rk.own.team), [yk, Uk] = yR(Rk, Rk.own.team), [Ak, Ck] = (0, Qk.useState)({
-         sun: null,
-         moon: null
-       }), Ek = (kk, Rk) => {
-         Ck((jk => ({
-           ...jk,
-           [kk]: Rk
-         })))
-       }, Gk = (0, Qk.useRef)({
- ... (53 more removed lines; see GitHub link above)
+     function rm(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, LE.pageOperatingSystem)();
+       if ("webgpu" !== EE.backend) return !1;
+       const uE = uX(EE, mE, "uploadCopies", "off", "on");
+       return null !== uE ? uE : !("compatibility_mode" !== EE.reason || null === XE || !km.has(XE)) || null !== EE.adapter && "powervr_rogue" === (0, lE.h)(EE.adapter.vendor, EE.adapter.architecture)
```

#### 37. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L911-L914` → after: `L837-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L837-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L837-L840) · [Before (L911-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L911-L914)

```diff
-     function BR(kk) {
-       (0, Qk.useEffect)((() => {
-         kk && ck.soundManager.play("exp_levelup", .6)
-       }), [kk])
+     function Zm(EE, mE, XE) {
+       if ("webgpu" !== EE.backend) return !1;
+       const uE = uX(EE, mE, "sceneDepth", "off", "on");
+       return null !== uE ? uE : null !== EE.adapter && (0, JE.o)(EE.adapter, XE)
```

#### 38. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L917-L925` → after: `L843-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L843-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L843-L863) · [Before (L917-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L917-L925)

```diff
-     function IR(kk) {
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       Tk.NotificationProvider.showCustomPopup({
-         body: kk,
-         middleScreenPopupClassName: Yk()("PremiumCurrencyPurchasePopup TeamRacePopup", {
-           TeamRacePopupWide: Rk
-         }),
-         unlockPointerKey: "teamRace"
-       })
+     function dm(EE, mE) {
+       return "webgl" === EE.backend || "webgl1" === EE.backend ? uX(EE, mE, "instancedTerrain", "1", "0") : null
+     }
+ 
+     function am(EE, mE, XE) {
+       var uE;
+       return "webgl" !== EE.backend ? null : null !== (uE = uX(EE, mE, "lifeformFold", "1", "0")) && void 0 !== uE ? uE : !XE && null
+     }
+ 
+     function tm(EE, mE) {
+       if ("webgl" === EE.backend) {
+         var XE;
+         const uE = !0 === uX(EE, mE, "glFenceTrim", "on", "off"),
+           OE = !0 === uX(EE, mE, "constantArrays", "on", "off"),
+           pE = null !== (XE = uX(EE, mE, "particleRecords", "inst", "tex")) && void 0 !== XE ? XE : "inst" === ME.b.infernal_records_inst_v1;
+         return (uE ? KE.d : 0) | (OE ? KE.c : 0) | (pE ? KE.f : 0)
+ ... (5 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L929-L932` → after: `L867-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L867-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L867-L872) · [Before (L929-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L929-L932)

```diff
-       null !== kk.result ? ((0, DR.e)("result", kk.raceId, Rk), lR(kk, kk.result, !0)) : (0, DR.c)("intro", kk.raceId, Rk) ? SR(kk) : ((0, DR.e)("intro", kk.raceId, Rk), IR((Rk => (0, pk.jsx)(nR, {
-         race: kk,
-         close: Rk
-       }))))
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, LE.pageOperatingSystem)();
+       if ("webgl" !== EE.backend) return 0;
+       const uE = uX(EE, mE, "vaoPool", "1", "0");
+       if (!(null !== uE && void 0 !== uE ? uE : "ios" === XE)) return 0;
+       const OE = !0 === uX(EE, mE, "vaoPoolSize", "256", "64");
+       return KE.n | (OE ? KE.k : 0)
```

#### 40. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L936-L942` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L876) · [Before (L936-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L936-L942)

```diff
-       let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       IR((rk => (0, pk.jsx)(FR, {
-         race: kk,
-         result: Rk,
-         close: rk,
-         sting: jk
-       })))
+       return "webgpu" !== EE.backend || mE && (null === EE.adapter || !(0, oE.R)(EE.adapter))
```

#### 41. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L945-L949` → after: `L879-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L879-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L879-L887) · [Before (L945-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L945-L949)

```diff
-     function SR(kk) {
-       IR((Rk => (0, pk.jsx)(pR, {
-         opened: kk,
-         close: Rk
-       })))
+     function XX(EE, mE, XE, uE) {
+       const OE = new URLSearchParams(mE).get(XE),
+         pE = null !== OE && void 0 !== OE ? OE : null === EE ? null : (0, qE.g)(XE);
+       return null !== pE && uE(pE) ? (xm ||= null === OE && "webgpu" === (null === EE || void 0 === EE ? void 0 : EE.backend), pE) : null
+     }
+ 
+     function uX(EE, mE, XE, uE, OE) {
+       const pE = XX(EE, mE, XE, (EE => EE === uE || EE === OE));
+       return null === pE ? null : pE === uE
```

#### 42. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L953-L961` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L891) · [Before (L953-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L953-L961)

```diff
-       let {
-         opened: Rk
-       } = kk;
-       const jk = (0, bR.c)(!0, !0),
-         rk = "loaded" === jk.status && jk.race.raceId === Rk.raceId;
-       return (0, pk.jsx)(LR, {
-         race: rk ? jk.race : Rk,
-         lists: rk ? "loaded" : "loading" === jk.status ? "loading" : "error"
-       })
+       return null !== EE && "missing" in EE
```

#### 43. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L965-L1023` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L895) · [Before (L965-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L965-L1023)

```diff
-       let {
-         race: Rk,
-         close: jk
-       } = kk;
-       const {
-         t: rk,
-         selectedLanguage: Qk
-       } = (0, wk.D)(), Tk = Rk.own.team, ck = zk(rk, Tk), [yk, Uk] = yR(Rk, Tk);
-       if (BR(!0), null !== yk) return yk;
-       const Ak = kk => (0, wk.e)(Qk.code, "teamRace:dates", kk, {
-         day: "numeric",
-         month: "short"
-       });
-       return (0, pk.jsxs)("div", {
-         className: "PremiumCurrencyPurchase TeamRace",
-         children: [(0, pk.jsx)("div", {
- ... (43 more removed lines; see GitHub link above)
+       return 1 === EE.missing.length && EE.missing[0] === Xm
```

#### 44. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1027-L1052` → after: `L899-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L899-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L899-L930) · [Before (L1027-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1027-L1052)

```diff
-       let {
-         race: Rk,
-         close: jk,
-         from: rk
-       } = kk;
-       const {
-         t: Yk
-       } = (0, wk.D)();
-       return (0, pk.jsxs)(Ck._, {
-         className: "TeamRaceLeaderboardLink",
-         analyticsClick: {
-           id: "team_race.leaderboard",
-           value: rk
-         },
-         onClick: () => {
-           jk(),
- ... (10 more removed lines; see GitHub link above)
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !qX(),
+         XE = arguments.length > 2 ? arguments[2] : void 0;
+       return mE ? function(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UE.e,
+           XE = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const uE = "start_failed" === EE || "pipeline_failed" === EE,
+             OE = (0, Em.j)(EE, XE),
+             pE = mE.turnOffWebGpuAfterDeviceLoss(uE ? "visible" : (0, oE.k)((0, AE.j)()), uE, OE);
+           return xm && (0, qE.v)("webgpuLoss"), mE.isWebGpuOffAfterLoss() && "webgpu" === Rm(PE.f.getItem(IE.f)) && PE.f.removeItem(IE.f), (0, DE.k)("webgpuloss") && (0, CE.d)((mE => {
+             var XE;
+             mE.noteWebGpuLoss("wasm", pE ? EE : `${EE}, which storage didn't keep`, null !== (XE = OE.message) && void 0 !== XE ? XE : null)
+           })), pE
+         } catch {
+           return !1
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1056-L1094` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L934) · [Before (L1056-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1056-L1094)

```diff
-       let {
-         race: Rk,
-         close: jk
-       } = kk;
-       const {
-         t: rk
-       } = (0, wk.D)(), {
-         team: Qk,
-         superGems: Tk,
-         place: ck
-       } = Rk.own, yk = zk(rk, Qk);
-       return (0, pk.jsxs)("div", {
-         className: Yk()("TeamRaceYou SmallTextBold", Fk(Qk)),
-         children: [(0, pk.jsxs)("span", {
-           className: "TeamRaceYouScore",
-           children: [(0, pk.jsx)(ak.d, {
- ... (23 more removed lines; see GitHub link above)
+       return !!IX(EE) || EE instanceof Error && !(EE instanceof WebAssembly.RuntimeError) && EE.message.startsWith(`${SE.E.RenderSurfaceUnusable}:`)
```

#### 46. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1103-L1148` → after: `L939-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L939-L942) · [Before (L1103-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1103-L1148)

```diff
-         t: rk
-       } = (0, wk.D)(), Yk = function(kk) {
-         const Rk = (0, bR.c)(!0);
-         return "loaded" === Rk.status && Rk.race.raceId === kk.raceId ? Rk.race : kk
-       }(Rk), [Qk, Tk] = yR(Yk, Yk.own.team);
-       return null !== Qk ? Qk : (0, pk.jsxs)("div", {
-         className: "PremiumCurrencyPurchase TeamRace",
-         children: [(0, pk.jsxs)("div", {
-           className: "TeamRaceHead",
-           children: [(0, pk.jsx)("div", {
-             className: "PremiumCurrencyPurchaseTitle SmallTextBold",
-             children: rk("teamRace:title")
-           }), (0, pk.jsx)(Xk, {
-             race: Yk
-           })]
-         }), (0, pk.jsx)(tk, {
- ... (30 more removed lines; see GitHub link above)
+         name: mE,
+         message: XE
+       } = null !== EE && void 0 !== EE ? EE : {};
+       return "InvalidStateError" === mE && "string" === typeof XE && XE.startsWith("GPUDevice.")
```

#### 47. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1152-L1176` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L946-L947) · [Before (L1152-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1152-L1176)

```diff
-       let {
-         race: Rk,
-         result: jk,
-         className: rk
-       } = kk;
-       const {
-         t: Qk
-       } = (0, wk.D)(), {
-         team: Tk,
-         superGems: ck,
-         place: yk
-       } = Rk.own, Uk = jk.winningTeam === Tk && "top" !== jk.ownPrize && "skin" !== jk.ownPrize && null !== yk && yk <= Rk.prizePlaces, Ak = null !== yk && !Uk;
-       return (0, pk.jsxs)("span", {
-         className: Yk()("TeamRaceFinalScore", rk, Fk(Tk)),
-         children: [(0, pk.jsx)(Mk, {
-           labelKey: "teamRace:yourScore",
- ... (9 more removed lines; see GitHub link above)
+       const mE = EE;
+       return "function" === typeof mE.M_ && "function" === typeof mE.J_ ? mE : null
```

#### 48. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1180-L1285` → after: `L951-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L951-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L951-L989) · [Before (L1180-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1180-L1285)

```diff
-       let {
-         race: Rk,
-         result: jk,
-         close: rk,
-         sting: Qk
-       } = kk;
-       const {
-         t: Tk
-       } = (0, wk.D)(), {
-         winningTeam: ck,
-         ownPrize: Ak,
-         restPrizeTo: Ek
-       } = jk, {
-         team: Gk,
-         superGems: Lk
-       } = Rk.own, Dk = ck === Gk, bk = Rk.prizes[Gk], Bk = zk(Tk, Gk), Ik = ek(null !== Ak && void 0 !== Ak ? Ak : "skin"), dk = Wk(Tk, bk, Ik), lk = null === Ak ? null : "rest" === Ak ? bk.restPack : bk.topPack, Sk = "rest" === Ak && !0 === jk.ownHyperPiece, [qk, nk] = yR(Rk, Gk … [truncated]
- ... (90 more removed lines; see GitHub link above)
+       return "function" === typeof EE.hL ? EE : null
+     }
+     const MX = "openRenderer";
+     const eX = 5e3,
+       AX = 15e3;
+     async function PX(EE, mE, XE, uE, OE, pE) {
+       const lE = () => (0, sE.j)(function(EE, mE, XE, uE, OE, pE) {
+           const lE = (0, RE.f)(EE, mE, (() => EE.hL(XE, uE, OE, pE.indirectHangs, pE.storagePullBreaks, pE.splitPassBreaks, pE.earlySky, pE.instancedTerrain, pE.cellLight, pE.framesAhead, pE.webGpuRestores, pE.bufferCopiesCrash, pE.khrWarmLinks, pE.heldFrames, pE.lifeformFold, pE … [truncated]
+             {
+               firstVertex: UE
+             } = pE;
+           return void 0 === UE ? lE : lE.then((EE => ((0, fE.b)(XE, UE), EE)))
+         }(EE, mE, XE, uE, OE, pE), AX, `${SE.E.RenderSurfaceUnusable}: the renderer didn't open in ${AX/1e3} s`, JX),
+         UE = new BE.d(XE);
+       try {
+         return await lE()
+ ... (23 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1288` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L992) · [Before (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1288)

```diff
-   38696: (kk, Rk, jk) => {
+   41275: (EE, mE, XE) => {
```

#### 50. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1290` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L994) · [Before (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1290)

```diff
-       e: () => Yk
+       c: () => uE
```

#### 51. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1292-L1295` → after: `L996-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L996-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L996-L1006) · [Before (L1292-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1292-L1295)

```diff
-     var rk = jk(3354);
- 
-     function Yk(kk) {
-       return kk === (0, rk.g)().kN ? (0, rk.g)().yN : kk
+     const uE = {
+       extensions: ["ANGLE_instanced_arrays", "OES_vertex_array_object", "OES_element_index_uint", "OES_standard_derivatives"],
+       limits: {
+         MAX_VERTEX_ATTRIBS: 16,
+         MAX_TEXTURE_SIZE: 2048,
+         MAX_TEXTURE_IMAGE_UNITS: 8,
+         MAX_VARYING_VECTORS: 8,
+         MAX_VERTEX_UNIFORM_VECTORS: 128,
+         MAX_FRAGMENT_UNIFORM_VECTORS: 34
+       },
+       vertexHighFloatBits: 23
```

#### 52. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1298-L1301` → after: `L1009-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1009-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1009-L1013) · [Before (L1298-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1298-L1301)

```diff
-   38685: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       soundManager: () => zk,
-       soundVolumes: () => Kk
+   41317: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => eE,
+       c: () => PE,
+       d: () => UE
```

#### 53. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1303-L1331` → after: `L1015-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1015-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1015-L1022) · [Before (L1303-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1303-L1331)

```diff
-     var rk = jk(13244),
-       Yk = jk(933),
-       Qk = jk(7872),
-       wk = jk(13239),
-       Tk = jk(38692),
-       ck = jk(38761),
-       yk = jk(38696),
-       Uk = jk(484),
-       Ak = jk.n(Uk),
-       Ck = jk(3354),
-       Ek = jk(38757),
-       Gk = jk(29),
-       Lk = jk(21),
-       Dk = jk(38705),
-       bk = jk(38711),
-       Bk = jk(38715),
- ... (13 more removed lines; see GitHub link above)
+     var uE = XE(7630),
+       OE = XE(5735),
+       pE = XE(1120),
+       lE = XE(5801);
+ 
+     function UE() {
+       return (0, OE.j)() || (0, lE.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, pE.h)() ? "low" : "classic"
+     }
```

#### 54. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1333-L1345` → after: `L1024-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1024-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1024-L1048) · [Before (L1333-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1333-L1345)

```diff
-       stop: () => ak,
-       fade: () => ak,
-       rate: () => ak,
-       stopsAtOnce: () => !1,
-       isAlive: () => !1,
-       getDurationMs: () => 0,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => ak,
-       setPannerAttr: () => ak,
-       setPosition: () => ak,
-       setMuffle: () => ak
-     };
+         classic: 0,
+         low: 1
+       },
+       qE = 0,
+       CE = 1,
+       IE = 2,
+       cE = 3,
+       LE = {
+         [CE]: "another build's",
+         [IE]: "altered",
+         [cE]: "not a look's file"
+       },
+       ME = {};
+ 
+     function eE(EE) {
+       const mE = ME[EE] ??= ("low" === EE ? XE.e(46).then((() => XE.t(44757, 17))) : XE.e(45).then((() => XE.t(44766, 17)))).then((EE => {
+ ... (9 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1347-L1353` → after: `L1050-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1050-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1050-L1051) · [Before (L1347-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1347-L1353)

```diff
-       constructor(kk, Rk) {
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ck.g, this._volumeMultiplier.setMultiplierType("globalVolume", Rk), this._howl = (0, Tk.countDecodesAs)(new Qk.Howl({
-           src: [...(0, rk.u)(kk).src],
-           pool: 15
-         }), "sound"), this._howl.once("loaderror", (() => {
-           this._loadFailed = !0
-         }))
+       constructor(EE) {
+         this.module = EE, this.loading = {}
```

#### 56. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1355-L1420` → after: `L1053-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1053-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1053-L1054) · [Before (L1355-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1355-L1420)

```diff
-       play() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Rk = this._howl.play(wk.d);
-         kk && this._howl.loop(!0, Rk);
-         let jk = 1;
-         (0, wk.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Rk);
-         const rk = {
-           stop: () => {
-             var kk;
-             return null === (kk = this.liveHowl()) || void 0 === kk || kk.stop(Rk), rk
-           },
-           fade: (kk, jk, Yk) => {
-             var Qk;
-             return null === (Qk = this.liveHowl()) || void 0 === Qk || Qk.fade(kk, jk, Yk, Rk), rk
-           },
-           rate: kk => {
- ... (50 more removed lines; see GitHub link above)
+       rT() {
+         return this.module.rT()
```

#### 57. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1422-L1423` → after: `L1056-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1056-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1056-L1057) · [Before (L1422-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1422-L1423)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       loaded(EE) {
+         return this.module.zmE(DE[EE])
```

#### 58. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1425-L1426` → after: `L1059-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1059-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1059-L1104) · [Before (L1425-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1425-L1426)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       ensure(EE) {
+         if (this.loaded(EE)) return Promise.resolve();
+         const mE = this.loading[EE] ??= eE(EE).then((mE => {
+           var XE;
+           const OE = this.module.QmE(DE[EE], mE);
+           if (OE !== qE) throw OE === IE && (0, uE.m)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${EE} look's file was refused (${null!==(XE=LE[OE])&&void 0!==XE?XE:OE})`)
+         }));
+         return mE.catch((() => {
+           this.loading[EE] === mE && delete this.loading[EE]
+         })), mE
+       }
+     }
+ 
+     function PE(EE) {
+       const mE = EE;
+       return "function" !== typeof mE.QmE || "function" !== typeof mE.zmE ? null : new AE(mE)
+ ... (30 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1428-L1430` → after: `L1106-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1106-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1106-L1121) · [Before (L1428-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1428-L1430)

```diff
-       unloadOnceIdle() {
-         (0, wk.i)(this._howl, (() => {
-           this._unloaded = !0
+       waitForRestore() {
+         if (null === this.target) return Promise.resolve("no_loss_event");
+         const EE = Date.now();
+         return new Promise((mE => {
+           let XE = null;
+           const OE = EE => {
+               this.wake = null, null !== XE && clearTimeout(XE), mE(EE)
+             },
+             pE = () => {
+               if (this.restoredSeen) return void OE("restored");
+               null !== XE && clearTimeout(XE);
+               const mE = Date.now() - EE,
+                 lE = this.lossSeen ? uE : 1e3;
+               mE >= lE ? OE(this.lossSeen ? "not_restored" : "no_loss_event") : XE = setTimeout(pE, lE - mE)
+             };
+           this.wake = pE, pE()
```

#### 60. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1433-L1434` → after: `L1124-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1124-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1124-L1126) · [Before (L1433-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1433-L1434)

```diff
-       setGlobalVolume(kk) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
+       stop() {
+         var EE, mE;
+         this.wake = null, null === (EE = this.target) || void 0 === EE || EE.removeEventListener("webglcontextlost", this.onLost), null === (mE = this.target) || void 0 === mE || mE.removeEventListener("webglcontextrestored", this.onRestored)
```

#### 61. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1436-L1463` → after: `L1128-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1128-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1128-L1260) · [Before (L1436-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1436-L1463)

```diff
-       _setPannerAttr(kk) {
-         let {
-           id: Rk,
-           coneInnerAngle: jk = 360,
-           coneOuterAngle: rk = 360,
-           coneOuterGain: Yk = 0,
-           distanceModel: Qk = "inverse",
-           maxDistance: wk = 1e3,
-           panningModel: Tk = "HRTF",
-           refDistance: ck = Ek.g,
-           rolloffFactor: yk = 1
-         } = kk;
-         const Uk = this.liveHowl();
-         if (null === Uk) return;
-         Uk.pannerAttr({
-           coneOuterAngle: rk
- ... (12 more removed lines; see GitHub link above)
+     }
+   },
+   41296: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => CE,
+       d: () => DE,
+       e: () => qE,
+       f: () => ME,
+       h: () => LE,
+       k: () => cE,
+       n: () => IE,
+       p: () => AE,
+       t: () => eE
+     });
+     var uE = XE(831),
+       OE = XE(129);
+ ... (117 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1466-L1471` → after: `L1263-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1263-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1263-L1284) · [Before (L1466-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1466-L1471)

```diff
-     const zk = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Dk.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
-           const Rk = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const jk of Rk) jk.setGlobalVolume(kk)
-         }))
+ 
+     function WE() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           ...(0, eE.m)(),
+           override: () => (0, eE.T)(!1)
+         },
+         mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gE;
+       try {
+         const XE = mE();
+         if (null === XE) return !1;
+         const uE = (0, eE.Rb)(EE);
+         if (!("gpu" in uE) || uE.heldBack && (!EE.windows() || !(0, eE.t)(XE.family))) return !1;
+         if ("windows" === XE.os && "qualcomm" === XE.vendor && void 0 === (0, eE.n)(EE, uE)) return !1;
+         const OE = "windows" === XE.os && "intel_gen9" === XE.family,
+           pE = {
+             intelGen9: OE,
+ ... (6 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1473-L1517` → after: `L1286-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1286-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1286-L1304) · [Before (L1473-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1473-L1517)

```diff
-       play(kk, Rk) {
-         var jk;
-         let Qk, wk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (jk = (0, Ck.g)()) || void 0 === jk ? void 0 : jk.yN,
-           Tk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ek.d,
-           ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ek.g,
-           Uk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var Gk;
-         (0, Ck.g)() ? Qk = !!Array.isArray(wk) || (0, yk.e)(wk) !== (null === (Gk = (0, Ck.g)()) || void 0 === Gk ? void 0 : Gk.yN): Qk = !1;
-         const Lk = (0, rk.l)(kk),
-           bk = this.loadSound(Qk ? this.spatialSounds : this.stereoSounds, kk);
-         if (!Qk) {
-           const kk = bk.play(Uk);
-           return kk.setRelativeVolume(Rk), kk
-         }
-         const Bk = (0, Ck.g)(),
-           Ik = Array.isArray(wk) ? wk : Bk.jH.kS(wk),
- ... (29 more removed lines; see GitHub link above)
+     }
+     var xE = XE(41378),
+       NE = XE(2280),
+       FE = XE(1074);
+ 
+     function wE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       switch (EE) {
+         case "override":
+           return `override:${null!==mE&&void 0!==mE?mE:"unknown"}`;
+         case "setting":
+           return `setting:${(0,FE.g)(!1,XE)}`;
+         case "claim":
+           return "claim:diag";
+         case "pack":
+         case "default":
+ ... (3 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1519-L1522` → after: `L1306-L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1306-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1306-L1382) · [Before (L1519-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1519-L1522)

```diff
-       preload(kk) {
-         const Rk = (0, rk.p)(kk) ? [kk] : (0, rk.x)(kk);
-         if (0 === Rk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
-         for (const jk of Rk) this.loadSound(this.stereoSounds, jk)
+     }
+     var GE = XE(41301);
+     const vE = "wasmJoinBuild";
+     let nE = null,
+       VE = null,
+       YE = null;
+ 
+     function kE(EE) {
+       YE = EE
+     }
+     let rE = !1;
+ 
+     function ZE() {
+       rE = !0
+     }
+ 
+ ... (61 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1524-L1538` → after: `L1384-L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1384-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1384-L1415) · [Before (L1524-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1524-L1538)

```diff
-       preloadAtIdle(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ik.f;
-         const jk = kk.filter((kk => !this.idlePreloads.has(kk)));
-         for (const Yk of jk) this.idlePreloads.add(Yk);
-         const rk = this.idlePreloadGeneration;
-         (0, Bk.e)(jk, {
-           ...Rk,
-           ij: () => rk !== this.idlePreloadGeneration,
-           fetchFile: kk => {
-             this.idlePreloads.delete(kk);
-             try {
-               return this.preload(kk), Promise.resolve()
-             } catch (Rk) {
-               return Promise.reject(Rk)
-             }
+       return nE
+     }
+ 
+     function Cm() {
+       return VE
+     }
+ 
+     function Im(EE) {
+       return EE ? EE.load() : Promise.resolve().then((function() {
+         var EE = new Error("Cannot find module '@bloxd/wasm/client'");
+         throw EE.code = "MODULE_NOT_FOUND", EE
+       })).then((EE => EE.bloxdWasmClient))
+     }
+ 
+     function cm(EE) {
+       cE.f.setItem(vE, EE)
+ ... (16 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1540` → after: `L1417-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1417-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1417-L1519) · [Before (L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1540)

```diff
-         })
+         }() ? "webgl1" : "webgl"
+       }(EE) : "none" === XE ? null : "string" === typeof XE && void 0 !== (0, uE.e)(EE, XE) ? XE : (mE && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(XE)}, is none of this client's: guessing WebGL2's`), "webgl")
+     }
+     async function em() {
+       if (null === SE.f) return Im(null);
+       const EE = Mm(SE.f, !0);
+       return "webgl" === EE && (0, AE.b)((0, AE.d)()).catch((() => {})), null === EE ? null : SE.f[EE]()
+     }
+ 
+     function Am() {
+       if (null !== nE || null === SE.f) return;
+       const EE = Mm(SE.f, !1);
+       ("webgl" === EE || "webgpu" === EE && (0, UE.m)()) && (0, GE.e)()
+     }
+     let Pm = null,
+       om = null,
+ ... (87 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1542-L1550` → after: `L1521-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1521-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1521-L1545) · [Before (L1542-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1542-L1550)

```diff
-       loadSound(kk, Rk) {
-         const jk = kk[Rk];
-         if (jk) return jk;
-         const Yk = this.makeSound(kk, Rk);
-         for (const wk of null !== (Qk = (0, rk.r)(Rk)) && void 0 !== Qk ? Qk : []) {
-           var Qk;
-           kk[wk] || this.makeSound(kk, wk)
-         }
-         return Yk
+     }
+   },
+   41308: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => qE,
+       i: () => UE,
+       j: () => CE,
+       n: () => lE
+     });
+     var uE = XE(1056),
+       OE = XE(1065);
+     let pE;
+ 
+     function lE(EE) {
+       var mE;
+       const XE = pE;
+ ... (9 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1552-L1555` → after: `L1547-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1547-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1547-L1663) · [Before (L1552-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1552-L1555)

```diff
-       makeSound(kk, Rk) {
-         (0, dk.b)(Rk);
-         const jk = new pk(Rk, Lk.c.get("soundVolume"));
-         return kk[Rk] = jk, jk
+       return mE
+     }
+ 
+     function DE(EE) {
+       var mE;
+       const XE = null === EE || void 0 === EE || null === (mE = EE.Q_) || void 0 === mE ? void 0 : mE.call(EE),
+         uE = null === EE || void 0 === EE ? void 0 : EE.j_();
+       if (void 0 === uE) return;
+       const OE = new Error(uE);
+       return void 0 !== XE && (OE.reason = XE), OE
+     }
+ 
+     function qE(EE) {
+       return EE instanceof Error ? EE : void 0
+     }
+ 
+ ... (101 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1557-L1558` → after: `L1665-L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1665-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1665-L1683) · [Before (L1557-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1557-L1558)

```diff
-       freeSoundsAfterGame() {
-         (0, lk.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       const XE = (0, uE.u)();
+       return null !== XE && EE.has(XE) ? EE => (0, uE.s)((0, pE.e)(EE).vendor, XE) : void 0
+     }
+ 
+     function qE(EE, mE) {
+       return "override" === EE ? () => !0 : mE()
+     }
+     async function CE() {
+       try {
+         const EE = DE(),
+           mE = navigator.gpu;
+         if (void 0 === EE || void 0 === mE) return !1;
+         const XE = await (0, pE.p)(mE, {
+           seed: !1,
+           compatibility: EE
+         });
+ ... (3 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1560-L1562` → after: `L1685-L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1685-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/280.js#L1685-L1705) · [Before (L1560-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/280.js#L1560-L1562)

```diff
-       freeSounds() {
-         for (const kk of [this.stereoSounds, this.spatialSounds])
-           for (const [Rk, jk] of Object.entries(kk)) !bk.e.has((0, rk.l)(Rk)) && jk.loaded() && (jk.unloadOnceIdle(), delete kk[Rk])
+     }
+   },
+   41301: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => UE,
+       i: () => DE
+     });
+     var uE = XE(817);
+     let OE = !1;
+ 
+     function pE() {
+       let EE = null;
+       try {
+         return EE = document.createElement("canvas").getContext("webgl2"), null !== EE
+       } catch {
+         return !1
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4-L6` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L4-L31) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L4-L6)

```diff
-   38764: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       encode: () => xk
+   38848: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       MAX_BLOCK_ID: () => uE,
+       armourReductionOf: () => vE,
+       clipSizeOf: () => GE,
+       creativeAltNames: () => Im,
+       creativeCategoryOf: () => um,
+       creativeItemCategories: () => DE,
+       creativeItemCategoryIcons: () => qE,
+       creativeItemIds: () => Em,
+       dashImpulseOf: () => nE,
+       descriptionOf: () => NE,
+       displayNameOf: () => xE,
+       dropsNothing: () => kE,
+       enchantmentPerksOf: () => aE,
+       gunTypeOf: () => YE,
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L8-L11` → after: `L33-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L33-L38) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L8-L11)

```diff
-     var rk = (kk => (kk[kk.Border = -1] = "Border", kk[kk.Data = 0] = "Data", kk[kk.Function = 1] = "Function", kk[kk.Position = 2] = "Position", kk[kk.Timing = 3] = "Timing", kk[kk.Alignment = 4] = "Alignment", kk))(rk || {});
-     const Yk = [1, 0],
-       Qk = [2, 3],
-       wk = [3, 2],
+     const uE = 8836,
+       OE = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       pE = "SL4%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$cP4Eb4]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
+       lE = "S-$SW$$R&$bN2$[-$MU$$aT0$+$Ub.$)$'$)$4$)$X*$I6$-$%$%$NU1$CV1$%%%$]5$b7$_Y4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$[P1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%Z_6$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S … [truncated]
+       UE = "Crafting Table|Cauldron|Sign|One-Way Glass|Bowl Of Cranberries|Root Flounder Fish|Gray Directional Arrow|Light Gray Directional Arrow|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|C … [truncated]
+       DE = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L13-L237` → after: `L40-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L40-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L40-L60) · [Before (L13-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L13-L237)

```diff
-         L: [0, 1],
-         M: Yk,
-         Q: Qk,
-         H: wk
-       },
-       ck = /^\d*$/,
-       yk = /^[A-Z0-9 $%*+./:-]*$/,
-       Uk = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
-       Ak = 1,
-       Ck = 40,
-       Ek = [
-         [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
-         [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
-         [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
-         [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
-       ],
- ... (209 more removed lines; see GitHub link above)
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+         materials: "Iron Bar",
+         worldTools: "Code Block"
+       };
+     var CE = XE(6334),
+       IE = XE(6343);
+     const cE = Object.freeze([]);
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L239-L240` → after: `L62-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L62-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L62-L70) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L239-L240)

```diff
-       finderPenaltyAddHistory(kk, Rk) {
-         0 === Rk[0] && (kk += this.size), Rk.pop(), Rk.unshift(kk)
+     }
+ 
+     function ME(EE, mE, XE) {
+       const uE = LE(EE);
+       let OE = null,
+         pE = [];
+       return EE => {
+         const lE = uE(EE);
+         if (0 !== lE) return null === OE && (OE = mE.split(IE.m), pE = new Array(OE.length)), pE[lE - 1] ??= XE(OE[lE - 1])
```

#### 5. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L245-L246` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L88-L90) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L245-L246)

```diff
-       if (Rk < 0 || Rk > 31 || kk >>> Rk !== 0) throw new RangeError("Value out of range");
-       for (let rk = Rk - 1; rk >= 0; rk--) jk.push(kk >>> rk & 1)
+       yE !== (0, CE.g)() && (yE = (0, CE.g)(), JE.clear(), TE.clear());
+       let uE = EE.get(mE);
+       return void 0 === uE && (uE = XE(), void 0 !== uE && EE.set(mE, uE)), uE
```

#### 6. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L249-L250` → after: `L107-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L107-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L107-L112) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L249-L250)

```diff
-     function bk(kk, Rk) {
-       return 0 !== (kk >>> Rk & 1)
+     function xE(EE) {
+       const mE = PE(EE);
+       return null !== mE ? mE : bE(JE, EE, (() => {
+         const mE = (0, CE.d)(EE);
+         return void 0 === mE ? void 0 : (0, IE.x)(mE)
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L252-L259` → after: `L114-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L114-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L114-L120) · [Before (L252-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L252-L259)

```diff
-     class Bk {
-       constructor(kk, Rk, jk) {
-         if (this.mode = kk, this.numChars = Rk, this.bitData = jk, Rk < 0) throw new RangeError("Invalid argument");
-         this.bitData = jk.slice()
-       }
-       getData() {
-         return this.bitData.slice()
-       }
+ 
+     function NE(EE) {
+       const mE = oE(EE);
+       return null !== mE ? mE : bE(TE, EE, (() => {
+         var mE;
+         return null !== (mE = (0, IE.v)(xE(EE))) && void 0 !== mE ? mE : void 0
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L265-L266` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L123-L124) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L265-L266)

```diff
-     function Sk(kk, Rk) {
-       return kk[Math.floor((Rk + 7) / 17) + 1]
+     function FE(EE) {
+       return HE(EE)
```

#### 9. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L270-L272` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L128) · [Before (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L270-L272)

```diff
-       const Rk = [];
-       for (const jk of kk) Dk(jk, 8, Rk);
-       return new Bk(lk, kk.length, Rk)
+       return hE(EE)
```

#### 10. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L276-L282` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L132) · [Before (L276-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L276-L282)

```diff
-       if (!ak(kk)) throw new RangeError("String contains non-numeric characters");
-       const Rk = [];
-       for (let jk = 0; jk < kk.length;) {
-         const rk = Math.min(kk.length - jk, 3);
-         Dk(Number.parseInt(kk.substring(jk, jk + rk), 10), 3 * rk + 1, Rk), jk += rk
-       }
-       return new Bk(Ik, kk.length, Rk)
+       return jE(EE)
```

#### 11. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L286-L293` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L136) · [Before (L286-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L286-L293)

```diff
-       if (!pk(kk)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
-       const Rk = [];
-       let jk;
-       for (jk = 0; jk + 2 <= kk.length; jk += 2) {
-         let rk = 45 * Uk.indexOf(kk.charAt(jk));
-         rk += Uk.indexOf(kk.charAt(jk + 1)), Dk(rk, 11, Rk)
-       }
-       return jk < kk.length && Dk(Uk.indexOf(kk.charAt(jk)), 6, Rk), new Bk(dk, kk.length, Rk)
+       return zE(EE)
```

#### 12. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L297` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L140) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L297)

```diff
-       return ck.test(kk)
+       return QE(EE)
```

#### 13. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L301` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L144) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L301)

```diff
-       return yk.test(kk)
+       return SE(EE)
```

#### 14. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L304-L311` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L147-L148) · [Before (L304-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L304-L311)

```diff
-     function zk(kk, Rk) {
-       let jk = 0;
-       for (const rk of kk) {
-         const kk = Sk(rk.mode, Rk);
-         if (rk.numChars >= 1 << kk) return Number.POSITIVE_INFINITY;
-         jk += 4 + kk + rk.bitData.length
-       }
-       return jk
+     function YE(EE) {
+       return iE(EE)
```

#### 15. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L315-L318` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L152) · [Before (L315-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L315-L318)

```diff
-       kk = encodeURI(kk);
-       const Rk = [];
-       for (let jk = 0; jk < kk.length; jk++) "%" !== kk.charAt(jk) ? Rk.push(kk.charCodeAt(jk)) : (Rk.push(Number.parseInt(kk.substring(jk + 1, jk + 3), 16)), jk += 2);
-       return Rk
+       return 0 !== RE(EE)
```

#### 16. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L322-L328` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L156) · [Before (L322-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L322-L328)

```diff
-       if (kk < Ak || kk > Ck) throw new RangeError("Version number out of range");
-       let Rk = (16 * kk + 128) * kk + 64;
-       if (kk >= 2) {
-         const jk = Math.floor(kk / 7) + 2;
-         Rk -= (25 * jk - 10) * jk - 55, kk >= 7 && (Rk -= 36)
-       }
-       return Rk
+       return BE(EE)
```

#### 17. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L331-L332` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L159-L160) · [Before (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L331-L332)

```diff
-     function Zk(kk, Rk) {
-       return Math.floor(Hk(kk) / 8) - Ek[Rk[0]][kk] * Gk[Rk[0]][kk]
+     function ZE(EE) {
+       return 0 !== sE(EE)
```

#### 18. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L335-L339` → after: `L163-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L163-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L163-L182) · [Before (L335-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L335-L339)

```diff
-     function tk(kk, Rk) {
-       const jk = Rk.map((kk => 0));
-       for (const rk of kk) {
-         const kk = rk ^ jk.shift();
-         jk.push(0), Rk.forEach(((Rk, rk) => jk[rk] ^= Xk(Rk, kk)))
+     function dE(EE) {
+       const mE = fE(EE);
+       if (void 0 === mE || mE.startsWith(IE.k)) return null === mE || void 0 === mE ? void 0 : mE.slice(IE.k.length);
+       const XE = (0, CE.d)(EE);
+       return void 0 === XE ? void 0 : `${XE}${IE.m}${mE}`
+     }
+ 
+     function aE(EE) {
+       var mE;
+       return null !== (mE = KE(EE)) && void 0 !== mE ? mE : cE
+     }
+     let tE = null;
+ 
+     function Em() {
+       if (null === tE) {
+         const EE = [],
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L344-L348` → after: `L188-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L188-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L188-L207) · [Before (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L344-L348)

```diff
-     function Xk(kk, Rk) {
-       if (kk >>> 8 !== 0 || Rk >>> 8 !== 0) throw new RangeError("Byte out of range");
-       let jk = 0;
-       for (let rk = 7; rk >= 0; rk--) jk = jk << 1 ^ 285 * (jk >>> 7), jk ^= (Rk >>> rk & 1) * kk;
-       return jk
+     function Xm(EE) {
+       const mE = Em(),
+         XE = function() {
+           if (null === mm) {
+             const EE = new Map,
+               mE = new IE.n(pE);
+             let XE = 0;
+             for (; !mE.done;) XE += (0, IE.z)(mE.next()), EE.set(XE, EE.size);
+             mm = EE
+           }
+           return mm
+         }();
+       return EE.some((EE => XE.has(mE[EE]))) ? EE.sort(((EE, uE) => {
+         var OE, pE;
+         return (null !== (OE = XE.get(mE[EE])) && void 0 !== OE ? OE : 0) - (null !== (pE = XE.get(mE[uE])) && void 0 !== pE ? pE : 0)
+       })) : EE
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L361-L422` → after: `L212-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L212-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/281.js#L212-L252) · [Before (L361-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/281.js#L361-L422)

```diff
-       if (!bk) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof kk);
-       const Ik = function(kk, Rk) {
-           let jk, rk, Tk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-             ck = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
-             yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-             Uk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-           if (!(Ak <= Tk && Tk <= ck && ck <= Ck) || yk < -1 || yk > 7) throw new RangeError("Invalid value");
-           for (jk = Tk;; jk++) {
-             const Yk = 8 * Zk(jk, Rk),
-               Qk = zk(kk, jk);
-             if (Qk <= Yk) {
-               rk = Qk;
-               break
-             }
-             if (jk >= ck) throw new RangeError("Data too long")
-           }
- ... (46 more removed lines; see GitHub link above)
+       return 0 !== ((null !== (XE = WE(EE)) && void 0 !== XE ? XE : 0) & mE)
+     }
+ 
+     function pm(EE) {
+       return Om(EE, IE.b.OnlyInSearch)
+     }
+ 
+     function lm(EE) {
+       return Om(EE, IE.b.OnlyInCategory)
+     }
+ 
+     function Um(EE) {
+       return Om(EE, IE.b.DevOnly)
+     }
+ 
+     function Dm(EE) {
+ ... (25 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L2)

```diff
- export const ids = [281, 282];
+ export const ids = [282];
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L4)

```diff
-   38983: (kk, Rk, jk) => {
+   39021: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L6)

```diff
-       e: () => ck
+       d: () => bE,
+       g: () => hE,
+       j: () => HE
```

#### 4. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L8-L12` → after: `L10-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L10-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L10-L93) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L8-L12)

```diff
-     var rk = jk(5378),
-       Yk = jk(1528),
-       Qk = jk(5415),
-       wk = jk(1970),
-       Tk = jk(1413);
+     var uE = XE(86),
+       OE = XE(452),
+       pE = XE(4247),
+       lE = XE(1607),
+       UE = XE(1991),
+       DE = XE(1897),
+       qE = XE(1530),
+       CE = XE(25),
+       IE = XE(1401),
+       cE = XE(39030),
+       LE = XE(39038),
+       ME = XE(39072);
+     const eE = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
+ 
+     function AE(EE, mE) {
+       const XE = 0 === EE.kills ? null : mE(1 === EE.kills && EE.finalKill ? "postMatch:potgFinalKill" : eE[Math.min(EE.kills, eE.length - 1)]);
+ ... (68 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L16-L17` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L97-L98) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L16-L17)

```diff
-         text: Rk,
-         shareLabel: jk
+         offer: mE,
+         close: XE
```

#### 6. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L21-L28` → after: `L102-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L102-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L102-L119) · [Before (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L21-L28)

```diff
-       } = (0, Yk.D)(), [yk, Uk] = (0, Qk.j)(), Ak = void 0 !== jk && (0, Qk.e)();
-       return (0, Tk.jsxs)("div", {
-         className: "CopyTextRow",
-         children: [(0, Tk.jsx)("div", {
-           className: "CopyTextRowText",
-           children: Rk
-         }), (0, Tk.jsx)(wk.d, {
-           className: "CopyTextRowButton",
+       } = (0, qE.F)();
+       return (0, oE.jsxs)(lE.e, {
+         level: 2,
+         surface: "hud",
+         className: "MatchReplayCard",
+         children: [null !== mE.play && (0, oE.jsxs)("div", {
+           className: "MatchReplayCardText",
+           children: [(0, oE.jsx)("div", {
+             className: "MatchReplayCardTitle SmallTextBold",
+             children: uE("postMatch:playOfTheGame", {
+               name: mE.play.name
+             })
+           }), (0, oE.jsx)("div", {
+             className: "MatchReplayCardPlay SmallTextLight",
+             children: AE(mE.play, uE)
+           })]
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L30-L37` → after: `L121-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L121-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L121-L125) · [Before (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L30-L37)

```diff
-             Ak ? (0, Qk.g)(Rk, {
-               useShareSheet: !0,
-               onOutcome: kk => {
-                 "copied" === kk && Uk()
-               }
-             }) : ((0, rk.j)(Rk).catch((kk => {
-               console.error("Failed to copy text:", kk)
-             })), Uk())
+             var EE, XE;
+             (0, LE.k)(mE.key, null !== (EE = null === (XE = mE.play) || void 0 === XE ? void 0 : XE.playerEntityId) && void 0 !== EE ? EE : null).catch(ME.f)
+           },
+           analyticsClick: {
+             id: "post_match.watch_replay"
```

#### 8. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L39-L40` → after: `L127-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L127-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L127-L134) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L39-L40)

```diff
-           disabled: yk,
-           children: yk ? ck("general:copied") : Ak ? jk : ck("general:copy")
+           touchPressOn: "pointerup",
+           children: [(0, oE.jsx)(DE.d, {
+             name: "play"
+           }), " ", null !== mE.play ? uE("postMatch:watch") : uE("postMatch:watchMatch")]
+         }), void 0 !== XE && (0, oE.jsx)(UE.l, {
+           className: "MatchReplayCardClose",
+           onClick: XE,
+           touchPressOn: "pointerup"
```

#### 9. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L45-L47` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L139-L141) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L45-L47)

```diff
-   39339: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       DevPhoneTestOverlay: () => Dk
+   42e3: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
```

#### 10. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L49-L59` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L143-L161) · [Before (L49-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L49-L59)

```diff
-     var rk = jk(76),
-       Yk = jk(38764),
-       Qk = jk(878),
-       wk = jk(429),
-       Tk = jk(38983),
-       ck = jk(6115),
-       yk = jk(1650),
-       Uk = jk(6145),
-       Ak = jk(6149),
-       Ck = jk(1413);
-     const Ek = "DevPhoneTest";
+     var uE = XE(12553),
+       OE = XE(2682),
+       pE = XE(1979);
+ 
+     function lE(EE) {
+       (0, OE.e)("shotDamageToShow", EE);
+       const mE = (0, uE.f)(EE);
+       (0, pE.c)("yourAttackHit", mE), (0, pE.c)("localGunHitmarker", EE), (0, pE.c)("damagedByOtherPlayer", mE)
+     }
+   },
+   41935: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => DE
+     });
+     var uE = XE(146),
+       OE = XE(25),
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L62-L88` → after: `L164-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L164-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L164-L232) · [Before (L62-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L62-L88)

```diff
-       const [kk, Rk] = (0, rk.useState)((() => {
-         if ((0, Ak.k)(window.location.hostname, (0, Uk.q)())) return window.location.href;
-         const kk = (0, Uk.w)();
-         return null !== kk ? (0, Ak.t)(window.location.href, kk) : void 0
-       }));
-       return (0, rk.useEffect)((() => {
-         if (void 0 !== kk) return;
-         let jk = !0;
-         return async function() {
-           if ((0, Qk.o)(wk.b.localDomain)) return wk.b.localDomain;
-           try {
-             const kk = await fetch(Qk.b, {
-                 cache: "no-store"
-               }),
-               {
-                 addresses: Rk
- ... (11 more removed lines; see GitHub link above)
+       const EE = (0, UE.useNavigatePreserveSearch)(),
+         {
+           gameNameWithVariation: mE,
+           review: XE
+         } = (0, pE.k)("connectedGame");
+       return () => {
+         XE ? (0, UE.navigateToHomePage)() : (0, lE.jb)((() => {
+           (0, OE.l)("inGameReplay"), EE((0, uE.c)(mE))
+         }), "video_start")
+       }
+     }
+   },
+   64468: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => EX
+     });
+ ... (53 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L93` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L237) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L93)

```diff
-         text: Rk
+         result: mE
```

#### 13. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L96-L114` → after: `L240-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L240-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L240-L254) · [Before (L96-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L96-L114)

```diff
-         data: jk,
-         size: Qk
-       } = (0, rk.useMemo)((() => (0, Yk.encode)(Rk, {
-         ecc: "M",
-         border: 4
-       })), [Rk]), wk = jk.flatMap(((kk, Rk) => kk.map(((kk, jk) => kk ? `M${jk} ${Rk}h1v1h-1z` : "")))).join("");
-       return (0, Ck.jsxs)("svg", {
-         className: "DevPhoneTestQr",
-         viewBox: `0 0 ${Qk} ${Qk}`,
-         shapeRendering: "crispEdges",
-         role: "img",
-         "aria-label": Rk,
-         children: [(0, Ck.jsx)("rect", {
-           width: Qk,
-           height: Qk,
-           fill: "white"
- ... (3 more removed lines; see GitHub link above)
+         t: XE
+       } = (0, oE.F)(), uE = mE[3];
+       return (0, jE.jsxs)("div", {
+         className: DE()("BedwarsResultHeading", {
+           Won: "win" === mE[1]
+         }),
+         children: [(0, jE.jsx)("div", {
+           className: "BedwarsResultHeadingTitle FullyFancyText",
+           children: iE(XE, mE)
+         }), "" !== uE && (0, jE.jsx)("div", {
+           className: "BedwarsResultHeadingWinner SmallTextBold",
+           style: (0, hE.q)(uE),
+           children: XE(`${zE}teamWins`, {
+             team: (0, hE.m)(XE, uE)
+           })
```

#### 14. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L121` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L261-L262) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L121)

```diff
-         onDismiss: Rk
+         team: mE,
+         gone: XE = !1
```

#### 15. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L123-L137` → after: `L264-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L264-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L264-L320) · [Before (L123-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L123-L137)

```diff
-       const jk = Gk(),
-         Yk = (0, rk.useRef)({
-           run: 0,
-           at: -1 / 0
-         });
-       (0, ck.g)("skipped"), (0, rk.useEffect)((() => ((0, yk.w)(Ek, {
-         overridesPause: !0
-       }), () => {
-         (0, yk.t)(Ek)
-       })), []);
-       return (0, Ck.jsxs)("div", {
-         className: "DevPhoneTestOverlay",
-         children: [(0, Ck.jsxs)("h1", {
-           className: "DevPhoneTestTitle",
-           children: ["Test on your ", (0, Ck.jsx)("span", {
+       return (0, jE.jsx)("span", {
+         className: DE()("BedwarsBedIcon", {
+           Gone: XE
+         }),
+         children: (0, jE.jsx)(yE.e, {
+           itemName: (0, hE.i)(mE),
+           amount: 0
+         })
+       })
+     }
+ 
+     function fE(EE) {
+       var mE;
+       let {
+         store: XE,
+         titleKey: uE
+ ... (41 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L139-L143` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L322) · [Before (L139-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L139-L143)

```diff
-               const kk = performance.now();
-               Yk.current = {
-                 run: (0, Ak.j)(Yk.current.run, Yk.current.at, kk),
-                 at: kk
-               }, Yk.current.run >= Ak.e && ((0, Uk.e)(), Rk())
+               (0, pE.q)(), cE.f.openPage(qE.o.LOBBY_LEADERBOARD)
```

#### 17. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L145-L158` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L324) · [Before (L145-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L145-L158)

```diff
-             children: "p"
-           }), "hone"]
-         }), null === jk && (0, Ck.jsx)("p", {
-           className: "DevPhoneTestBody",
-           children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
-         }), null !== jk && void 0 !== jk && (0, Ck.jsxs)(Ck.Fragment, {
-           children: [(0, Ck.jsx)("p", {
-             className: "DevPhoneTestBody",
-             children: "Scan to open this page."
-           }), (0, Ck.jsx)(Lk, {
-             text: jk
-           }), (0, Ck.jsx)(Tk.e, {
-             text: jk,
-             shareLabel: "Send to phone"
+             children: OE(`${zE}lobbyAndPlayers`)
```

#### 18. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L163-L211` → after: `L434-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L434-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L434-L484) · [Before (L163-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L163-L211)

```diff
-   },
-   38764: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       encode: () => xk
-     });
-     var rk = (kk => (kk[kk.Border = -1] = "Border", kk[kk.Data = 0] = "Data", kk[kk.Function = 1] = "Function", kk[kk.Position = 2] = "Position", kk[kk.Timing = 3] = "Timing", kk[kk.Alignment = 4] = "Alignment", kk))(rk || {});
-     const Yk = [1, 0],
-       Qk = [2, 3],
-       wk = [3, 2],
-       Tk = {
-         L: [0, 1],
-         M: Yk,
-         Q: Qk,
-         H: wk
-       },
-       ck = /^\d*$/,
- ... (33 more removed lines; see GitHub link above)
+     var NE = XE(64500);
+     const FE = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];
+ 
+     function wE(EE) {
+       return `bedwars:${EE}`
+     }
+     class GE extends HE.d {
+       constructor() {
+         super(wE, {
+           hud: {
+             wire: null,
+             scheduleAt: [],
+             shrinkAt: 0,
+             matchEventAt: 0
+           },
+           lobby: {
+ ... (35 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L232-L253` → after: `L496-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L496-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L496-L502) · [Before (L232-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L232-L253)

```diff
-       drawFormatBits(kk) {
-         const Rk = this.ecc[1] << 3 | kk;
-         let jk = Rk;
-         for (let Yk = 0; Yk < 10; Yk++) jk = jk << 1 ^ 1335 * (jk >>> 9);
-         const rk = 21522 ^ (Rk << 10 | jk);
-         for (let Yk = 0; Yk <= 5; Yk++) this.setFunctionModule(8, Yk, bk(rk, Yk));
-         this.setFunctionModule(8, 7, bk(rk, 6)), this.setFunctionModule(8, 8, bk(rk, 7)), this.setFunctionModule(7, 8, bk(rk, 8));
-         for (let Yk = 9; Yk < 15; Yk++) this.setFunctionModule(14 - Yk, 8, bk(rk, Yk));
-         for (let Yk = 0; Yk < 8; Yk++) this.setFunctionModule(this.size - 1 - Yk, 8, bk(rk, Yk));
-         for (let Yk = 8; Yk < 15; Yk++) this.setFunctionModule(8, this.size - 15 + Yk, bk(rk, Yk));
-         this.setFunctionModule(8, this.size - 8, !0)
-       }
-       drawVersion() {
-         if (this.version < 7) return;
-         let kk = this.version;
-         for (let jk = 0; jk < 12; jk++) kk = kk << 1 ^ 7973 * (kk >>> 11);
- ... (6 more removed lines; see GitHub link above)
+       receiveHud(EE) {
+         var mE, XE;
+         const uE = this.get("hud"),
+           OE = (null === (mE = uE.wire) || void 0 === mE ? void 0 : mE[0]) === EE[0];
+         if (uE.wire && !OE && "lobby" === EE[0]) {
+           for (const EE of FE) this.set(EE, null);
+           this.set("eliminations", [])
```

#### 20. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L256-L262` → after: `L523-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L523-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L523-L534) · [Before (L256-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L256-L262)

```diff
-       drawFinderPattern(kk, Rk) {
-         for (let jk = -4; jk <= 4; jk++)
-           for (let Yk = -4; Yk <= 4; Yk++) {
-             const Qk = Math.max(Math.abs(Yk), Math.abs(jk)),
-               wk = kk + Yk,
-               Tk = Rk + jk;
-             wk >= 0 && wk < this.size && Tk >= 0 && Tk < this.size && this.setFunctionModule(wk, Tk, 2 !== Qk && 4 !== Qk, rk.Position)
+       receiveEvent(EE) {
+         switch (EE[0]) {
+           case "finalKill":
+             this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(EE)]);
+             break;
+           case "bedDestroyed":
+             this.set("bedDestroyed", this.entry(EE));
+             break;
+           case "teamEliminated": {
+             const mE = this.entry(EE);
+             this.set("teamEliminated", mE), this.set("eliminations", [...this.get("eliminations"), mE]);
+             break
```

#### 21. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L264-L299` → after: `L536-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L536-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L536-L543) · [Before (L264-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L264-L299)

```diff
-       }
-       drawAlignmentPattern(kk, Rk) {
-         for (let jk = -2; jk <= 2; jk++)
-           for (let Yk = -2; Yk <= 2; Yk++) this.setFunctionModule(kk + Yk, Rk + jk, 1 !== Math.max(Math.abs(Yk), Math.abs(jk)), rk.Alignment)
-       }
-       setFunctionModule(kk, Rk, jk) {
-         let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rk.Function;
-         this.modules[Rk][kk] = jk, this.types[Rk][kk] = Yk
-       }
-       addEccAndInterleave(kk) {
-         const Rk = this.version,
-           jk = this.ecc;
-         if (kk.length !== Zk(Rk, jk)) throw new RangeError("Invalid argument");
-         const rk = Gk[jk[0]][Rk],
-           Yk = Ek[jk[0]][Rk],
-           Qk = Math.floor(Hk(Rk) / 8),
- ... (20 more removed lines; see GitHub link above)
+           case "upgrade":
+             this.set("upgrade", this.entry(EE));
+             break;
+           case "alarm":
+             this.set("alarm", this.entry(EE));
+             break;
+           case "death":
+             this.set("death", this.entry(EE))
```

#### 22. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L307-L316` → after: `L546-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L546-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L546-L848) · [Before (L307-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L307-L316)

```diff
-       drawCodewords(kk) {
-         if (kk.length !== Math.floor(Hk(this.version) / 8)) throw new RangeError("Invalid argument");
-         let Rk = 0;
-         for (let jk = this.size - 1; jk >= 1; jk -= 2) {
-           6 === jk && (jk = 5);
-           for (let rk = 0; rk < this.size; rk++)
-             for (let Yk = 0; Yk < 2; Yk++) {
-               const Qk = jk - Yk,
-                 wk = 0 === (jk + 1 & 2) ? this.size - 1 - rk : rk;
-               !this.types[wk][Qk] && Rk < 8 * kk.length && (this.modules[wk][Qk] = bk(kk[Rk >>> 3], 7 - (7 & Rk)), Rk++)
+     }
+     var vE = XE(64507),
+       nE = XE(64512),
+       VE = XE(64527);
+ 
+     function YE(EE) {
+       let {
+         store: mE,
+         votes: XE,
+         mode: uE
+       } = EE;
+       const OE = (0, HE.f)(mE, "lobby");
+       if ("lobby" !== OE.wire[0]) return null;
+       const pE = OE.wire;
+       return (0, jE.jsx)(vE.e, {
+         status: (0, jE.jsx)(kE, {
+ ... (287 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L318-L352` → after: `L850-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L850-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L850-L984) · [Before (L318-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L318-L352)

```diff
-         }
-       }
-       applyMask(kk) {
-         if (kk < 0 || kk > 7) throw new RangeError("Mask value out of range");
-         for (let Rk = 0; Rk < this.size; Rk++)
-           for (let jk = 0; jk < this.size; jk++) {
-             let rk;
-             switch (kk) {
-               case 0:
-                 rk = (jk + Rk) % 2 === 0;
-                 break;
-               case 1:
-                 rk = Rk % 2 === 0;
-                 break;
-               case 2:
-                 rk = jk % 3 === 0;
- ... (19 more removed lines; see GitHub link above)
+           })
+         }), !IE && (0, jE.jsx)("span", {
+           children: uE(`${hE.e}matchEventIn`, {
+             name: CE
+           })
+         }), IE && (0, jE.jsxs)(jE.Fragment, {
+           children: [(0, jE.jsx)("span", {
+             className: "BedwarsEventName",
+             children: CE
+           }), (0, jE.jsx)(eE.d, {
+             name: "shield-halved",
+             className: "BedwarsEventSafeIcon"
+           }), (0, jE.jsx)("span", {
+             className: "BedwarsEventSafe",
+             children: uE(`${hE.e}bedsSafe`)
+           })]
+ ... (119 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L354-L369` → after: `L986-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L986-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L986-L1097) · [Before (L354-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L354-L369)

```diff
-       }
-       getPenaltyScore() {
-         let kk = 0;
-         for (let rk = 0; rk < this.size; rk++) {
-           let Rk = !1,
-             jk = 0;
-           const Yk = [0, 0, 0, 0, 0, 0, 0];
-           for (let Qk = 0; Qk < this.size; Qk++) this.modules[rk][Qk] === Rk ? (jk++, 5 === jk ? kk += 3 : jk > 5 && kk++) : (this.finderPenaltyAddHistory(jk, Yk), Rk || (kk += 40 * this.finderPenaltyCountPatterns(Yk)), Rk = this.modules[rk][Qk], jk = 1);
-           kk += 40 * this.finderPenaltyTerminateAndCount(Rk, jk, Yk)
-         }
-         for (let rk = 0; rk < this.size; rk++) {
-           let Rk = !1,
-             jk = 0;
-           const Yk = [0, 0, 0, 0, 0, 0, 0];
-           for (let Qk = 0; Qk < this.size; Qk++) this.modules[Qk][rk] === Rk ? (jk++, 5 === jk ? kk += 3 : jk > 5 && kk++) : (this.finderPenaltyAddHistory(jk, Yk), Rk || (kk += 40 * this.finderPenaltyCountPatterns(Yk)), Rk = this.modules[Qk][rk], jk = 1);
-           kk += 40 * this.finderPenaltyTerminateAndCount(Rk, jk, Yk)
+         }), [EE, mE]), (0, uE.useEffect)((() => (document.body.classList.toggle(Jm, XE), () => {
+           document.body.classList.remove(Jm)
+         })), [XE]), XE
+       }(XE, pE), CE = function(EE) {
+         const mE = (0, ME.j)("inventory", hE.w),
+           XE = (0, uE.useRef)(!1);
+         null === mE ? XE.current = !1 : !XE.current && (0, hE.z)(EE, mE) && (XE.current = !0);
+         const OE = XE.current ? mE : null;
+         return (0, uE.useMemo)((() => (0, hE.K)(EE, OE)), [EE, OE])
+       }(mE), IE = function(EE) {
+         var mE, XE;
+         const OE = (0, em.l)((0, cE.j)(), qE.o.SHOP),
+           [pE, lE] = (0, uE.useState)([]),
+           UE = (0, uE.useRef)({}),
+           DE = (0, uE.useRef)({}),
+           CE = (0, uE.useRef)(0);
+ ... (96 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L371-L374` → after: `L1099-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1099-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1099-L1107) · [Before (L371-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L371-L374)

```diff
-         for (let rk = 0; rk < this.size - 1; rk++)
-           for (let Rk = 0; Rk < this.size - 1; Rk++) {
-             const jk = this.modules[rk][Rk];
-             jk === this.modules[rk][Rk + 1] && jk === this.modules[rk + 1][Rk] && jk === this.modules[rk + 1][Rk + 1] && (kk += 3)
+       }), [mE]);
+       const [, cE] = (0, uE.useReducer)((EE => EE + 1), 0), [LE, eE] = (0, uE.useState)(new Map), [AE, PE] = (0, uE.useState)(null), [JE, yE] = (0, uE.useState)(null), bE = (0, uE.useRef)(null);
+       bE.current ??= im(EE.get("hud"));
+       const HE = EE => {
+         const mE = performance.now();
+         qE((XE => function(EE, mE) {
+           return {
+             ...EE,
+             waiting: zm([...EE.waiting, mE])
```

#### 26. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L376-L379` → after: `L1109-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1109-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1109-L1282) · [Before (L376-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L376-L379)

```diff
-         let Rk = 0;
-         for (const rk of this.modules) Rk = rk.reduce(((kk, Rk) => kk + (Rk ? 1 : 0)), Rk);
-         const jk = this.size * this.size;
-         return kk += 10 * (Math.ceil(Math.abs(20 * Rk - 10 * jk) / jk) - 1), kk
+         }(XE, {
+           ...EE,
+           id: Qm++,
+           at: mE
+         })))
+       };
+       (0, Hm.e)((() => {
+         const EE = performance.now(),
+           mE = CE.current <= EE;
+         CE.current = EE + 4e3, mE && cE()
+       }));
+       const jE = EE => {
+           eE((mE => new Map(mE).set(EE, performance.now() + 1600)))
+         },
+         QE = (0, uE.useRef)(null);
+       (0, ME.e)("localPlayerAliveSet", (mE => {
+ ... (158 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L381-L382` → after: `L1284-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1284-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1284-L1302) · [Before (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L381-L382)

```diff
-       getAlignmentPatternPositions() {
-         if (1 === this.version) return [];
+     }
+ 
+     function im(EE) {
+       var mE, XE;
+       return new Map((null !== (mE = null === (XE = EE.wire) || void 0 === XE ? void 0 : XE[6]) && void 0 !== mE ? mE : []).map(((mE, XE) => {
+         let [uE] = mE;
+         return [uE, EE.scheduleAt[XE]]
+       })))
+     }
+ 
+     function sm(EE) {
+       let {
+         store: mE,
+         mode: XE
+       } = EE;
+       const OE = (0, HE.f)(mE, "hud"),
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L384-L388` → after: `L1304-L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1304-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1304-L1483) · [Before (L384-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L384-L388)

```diff
-           const kk = Math.floor(this.version / 7) + 2,
-             Rk = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * kk - 2)),
-             jk = [6];
-           for (let rk = this.size - 7; jk.length < kk; rk -= Rk) jk.splice(1, 0, rk);
-           return jk
+           t: qE
+         } = (0, oE.F)();
+       ! function(EE, mE) {
+         (0, uE.useEffect)((() => (0, ZE.v)({
+           mark: (XE, uE) => function(EE, mE, XE, uE) {
+             const OE = null === mE.victim.id ? (0, hE.F)(mE.withItem) : null;
+             if (null !== OE) return {
+               tag: null,
+               className: "BedwarsBedRow",
+               victimName: uE(`${hE.e}bedRow`, {
+                 team: (0, hE.m)(uE, OE)
+               })
+             };
+             const pE = mE.killer.id !== mE.victim.id && EE.get("leaderboard").some((EE => {
+               let [XE] = EE;
+               return XE === mE.killer.id
+ ... (164 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L390-L401` → after: `L1485-L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1485-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1485-L1540) · [Before (L390-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L390-L401)

```diff
-       }
-       finderPenaltyCountPatterns(kk) {
-         const Rk = kk[1],
-           jk = Rk > 0 && kk[2] === Rk && kk[3] === 3 * Rk && kk[4] === Rk && kk[5] === Rk;
-         return (jk && kk[0] >= 4 * Rk && kk[6] >= Rk ? 1 : 0) + (jk && kk[6] >= 4 * Rk && kk[0] >= Rk ? 1 : 0)
-       }
-       finderPenaltyTerminateAndCount(kk, Rk, jk) {
-         return kk && (this.finderPenaltyAddHistory(Rk, jk), Rk = 0), Rk += this.size, this.finderPenaltyAddHistory(Rk, jk), this.finderPenaltyCountPatterns(jk)
-       }
-       finderPenaltyAddHistory(kk, Rk) {
-         0 === Rk[0] && (kk += this.size), Rk.pop(), Rk.unshift(kk)
-       }
+       }), [cE]);
+       const ME = null !== UE && (null !== CE || "match" === UE[0] && UE[4]) && "" !== UE[3];
+       if ((0, Bm.c)(pE && ME), !UE || !ME) return (0, jE.jsx)(jE.Fragment, {
+         children: OE
+       });
+       const AE = UE[3],
+         PE = null === (mE = DE.find((EE => EE.wire[1] === AE))) || void 0 === mE ? void 0 : mE.wire,
+         JE = qE.find((EE => EE[0] === IE));
+       return (0, jE.jsxs)("div", {
+         className: "BedwarsEliminated",
+         children: [(0, jE.jsxs)(tE.e, {
+           level: 3,
+           surface: "panel",
+           ref: LE,
+           className: "BedwarsEliminatedCard",
+           children: [CE && (0, jE.jsx)(RE, {
+ ... (40 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L404-L406` → after: `L1550-L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1550-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1550-L1577) · [Before (L404-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L404-L406)

```diff
-     function Dk(kk, Rk, jk) {
-       if (Rk < 0 || Rk > 31 || kk >>> Rk !== 0) throw new RangeError("Value out of range");
-       for (let rk = Rk - 1; rk >= 0; rk--) jk.push(kk >>> rk & 1)
+     function Ym(EE) {
+       var mE;
+       let {
+         store: XE
+       } = EE;
+       const OE = (0, HE.f)(XE, "roundEnd"),
+         [pE, , , lE = ""] = null !== (mE = (0, HE.f)(XE, "hud").wire) && void 0 !== mE ? mE : [],
+         UE = (0, ME.k)("localPlayerAlive"),
+         DE = (0, bE.f)(OE.lobbyAt),
+         qE = (0, TE.k)(),
+         [CE, IE] = (0, uE.useState)(0),
+         {
+           isUiHidden: cE
+         } = (0, dE.m)(["isUiHidden"]),
+         LE = !1 === (0, Fm.m)(),
+         eE = "roundEnd" === OE.wire[0] && "ended" === pE && UE && DE > 0 && !qE && CE !== OE.lobbyAt && !cE && LE;
+ ... (12 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L409-L410` → after: `L1580-L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1580-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1580-L1668) · [Before (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L409-L410)

```diff
-     function bk(kk, Rk) {
-       return 0 !== (kk >>> Rk & 1)
+     function km(EE) {
+       let {
+         wire: mE,
+         myTeam: XE,
+         secondsLeft: OE,
+         close: pE
+       } = EE;
+       const {
+         t: lE
+       } = (0, oE.F)(), UE = (0, wm.d)(), qE = (0, Nm.j)(), [CE] = (0, uE.useState)((() => performance.now())), IE = (0, Bm.h)(CE), [, cE, , LE, ME, AE, JE, yE, bE, HE] = mE;
+       return (0, jE.jsx)(nm.b, {
+         close: pE,
+         togglePointerLock: !1,
+         closeOnPressBackground: !1,
+         className: "BedwarsResultsScreen MatchResultsScreen",
+         children: (0, jE.jsxs)("section", {
+ ... (73 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L412-L419` → after: `L1670-L1706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1670-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1670-L1706) · [Before (L412-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L412-L419)

```diff
-     class Bk {
-       constructor(kk, Rk, jk) {
-         if (this.mode = kk, this.numChars = Rk, this.bitData = jk, Rk < 0) throw new RangeError("Invalid argument");
-         this.bitData = jk.slice()
-       }
-       getData() {
-         return this.bitData.slice()
-       }
+ 
+     function rm(EE) {
+       let {
+         mvp: [mE, XE, uE, , , OE, pE]
+       } = EE;
+       const {
+         t: lE
+       } = (0, oE.F)(), UE = (0, TE.l)();
+       return (0, jE.jsxs)(tE.e, {
+         level: 3,
+         surface: "panel",
+         className: "BedwarsResultsMvp",
+         style: (0, hE.q)(uE),
+         children: [(0, jE.jsx)("span", {
+           className: "BedwarsResultsCrown",
+           children: (0, jE.jsx)(eE.d, {
+ ... (21 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L425-L426` → after: `L1709-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1709-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1709-L1731) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L425-L426)

```diff
-     function Sk(kk, Rk) {
-       return kk[Math.floor((Rk + 7) / 17) + 1]
+     function Zm(EE) {
+       let {
+         entry: [mE, XE],
+         mine: uE
+       } = EE;
+       const {
+         t: OE
+       } = (0, oE.F)();
+       return (0, jE.jsxs)("li", {
+         className: DE()("BedwarsResultsPlace SmallTextBold", {
+           Mine: uE
+         }),
+         style: (0, hE.q)(mE),
+         children: [(0, jE.jsxs)("span", {
+           className: "BedwarsResultsPlaceNumber",
+           children: ["#", XE]
+ ... (7 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L430-L432` → after: `L1735-L1759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1735-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1735-L1759) · [Before (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L430-L432)

```diff
-       const Rk = [];
-       for (const jk of kk) Dk(jk, 8, Rk);
-       return new Bk(lk, kk.length, Rk)
+       var mE, XE;
+       let {
+         store: OE,
+         mode: lE
+       } = EE;
+       const UE = "lobby" !== (null !== (mE = null === (XE = (0, HE.f)(OE, "hud").wire) || void 0 === XE ? void 0 : XE[0]) && void 0 !== mE ? mE : "lobby");
+       return (0, Rm.d)(UE), (0, uE.useEffect)((() => {
+         const EE = (0, pE.M)((EE => (0, jE.jsx)(Km, {
+             store: OE,
+             state: EE,
+             noTierLossKey: lE.noTierLossKey
+           })), {
+             closesOnRespawn: !0
+           }),
+           mE = (0, pE.G)(((EE, mE) => (0, jE.jsx)(Wm, {
+             store: OE,
+ ... (9 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L436-L440` → after: `L1763-L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1763-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1763-L1802) · [Before (L436-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L436-L440)

```diff
-       if (!ak(kk)) throw new RangeError("String contains non-numeric characters");
-       const Rk = [];
-       for (let jk = 0; jk < kk.length;) {
-         const rk = Math.min(kk.length - jk, 3);
-         Dk(Number.parseInt(kk.substring(jk, jk + rk), 10), 3 * rk + 1, Rk), jk += rk
+       return (0, jE.jsxs)(jE.Fragment, {
+         children: [(0, jE.jsx)(sm, {
+           ...EE
+         }), (0, jE.jsx)(dm, {
+           ...EE
+         }), (0, jE.jsx)(YE, {
+           ...EE
+         })]
+       })
+     }
+     const tm = "BedwarsUi";
+     class EX {
+       constructor(EE) {
+         this.mode = EE, this.store = new GE, this.votes = null, this.unregisterUi = null
+       }
+       open(EE) {
+ ... (24 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L446-L451` → after: `L1828-L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1828-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1828-L1830) · [Before (L446-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L446-L451)

```diff
-       if (!pk(kk)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
-       const Rk = [];
-       let jk;
-       for (jk = 0; jk + 2 <= kk.length; jk += 2) {
-         let rk = 45 * Uk.indexOf(kk.charAt(jk));
-         rk += Uk.indexOf(kk.charAt(jk + 1)), Dk(rk, 11, Rk)
+       if ("" !== EE) return {
+         "--team": (0, uE.D)(EE),
+         "--teamText": (0, uE.G)(EE)
```

#### 37. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L457` → after: `L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1835) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L457)

```diff
-       return ck.test(kk)
+       return `${(0,uE.C)(EE)} Bed`
```

#### 38. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L461` → after: `L1839-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1839-L1840) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L461)

```diff
-       return yk.test(kk)
+       const mE = /^_?(\w+) Bed$/.exec(EE);
+       return mE ? (0, uE.u)(mE[1]) : null
```

#### 39. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L465-L469` → after: `L1844-L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1844-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1844-L1877) · [Before (L465-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L465-L469)

```diff
-       let jk = 0;
-       for (const rk of kk) {
-         const kk = Sk(rk.mode, Rk);
-         if (rk.numChars >= 1 << kk) return Number.POSITIVE_INFINITY;
-         jk += 4 + kk + rk.bitData.length
+       return EE(`${OE}team_${mE}`)
+     }
+ 
+     function CE(EE, mE) {
+       return [...EE.filter((EE => {
+         let [XE] = EE;
+         return XE === mE
+       })), ...EE.filter((EE => {
+         let [XE] = EE;
+         return XE !== mE
+       }))]
+     }
+ 
+     function IE(EE, mE) {
+       return EE(`${OE}phase_${mE}`)
+     }
+ ... (18 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L475-L478` → after: `L1882-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1882-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1882-L1889) · [Before (L475-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L475-L478)

```diff
-       kk = encodeURI(kk);
-       const Rk = [];
-       for (let jk = 0; jk < kk.length; jk++) "%" !== kk.charAt(jk) ? Rk.push(kk.charCodeAt(jk)) : (Rk.push(Number.parseInt(kk.substring(jk + 1, jk + 3), 16)), jk += 2);
-       return Rk
+       return "slowerRespawns" === EE ? "hourglass" : "shield-halved"
+     }
+     const ME = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);
+ 
+     function eE(EE, mE, XE) {
+       return ME.has(mE) ? EE(`${OE}upgrade_${mE}`, {
+         level: (0, uE.v)(XE)
+       }) : EE("alarm" === mE && XE >= 2 ? `${OE}upgrade_recallAlarm` : `${OE}upgrade_${mE}`)
```

#### 41. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L482-L488` → after: `L1893-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1893-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1893-L1904) · [Before (L482-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L482-L488)

```diff
-       if (kk < Ak || kk > Ck) throw new RangeError("Version number out of range");
-       let Rk = (16 * kk + 128) * kk + 64;
-       if (kk >= 2) {
-         const jk = Math.floor(kk / 7) + 2;
-         Rk -= (25 * jk - 10) * jk - 55, kk >= 7 && (Rk -= 36)
-       }
-       return Rk
+       return EE.chest ? null : pE.map((mE => {
+         let XE = 0;
+         for (const OE of EE.player) {
+           var uE;
+           if ((null === OE || void 0 === OE ? void 0 : OE.name) === mE) XE += null !== (uE = OE.amount) && void 0 !== uE ? uE : 1
+         }
+         return XE
+       })).join(",")
+     }
+ 
+     function PE(EE) {
+       return EE.split(",").map(Number)
```

#### 42. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L492` → after: `L1908-L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1908-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1908-L1915) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L492)

```diff
-       return Math.floor(Hk(kk) / 8) - Ek[Rk[0]][kk] * Gk[Rk[0]][kk]
+       const XE = null === mE ? void 0 : PE(mE);
+       return Object.fromEntries(pE.map(((mE, uE) => {
+         var OE;
+         const pE = EE[mE],
+           lE = null !== (OE = null === pE || void 0 === pE ? void 0 : pE.amount) && void 0 !== OE ? OE : 0,
+           UE = null === pE || void 0 === pE ? void 0 : pE.inventoryAmount;
+         return [mE, XE && void 0 !== UE ? Math.max(0, lE + XE[uE] - UE) : lE]
+       })))
```

#### 43. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L496-L499` → after: `L1919-L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1919-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1919-L1946) · [Before (L496-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L496-L499)

```diff
-       const jk = Rk.map((kk => 0));
-       for (const rk of kk) {
-         const kk = rk ^ jk.shift();
-         jk.push(0), Rk.forEach(((Rk, rk) => jk[rk] ^= Xk(Rk, kk)))
+       const XE = PE(mE);
+       return pE.every(((mE, uE) => {
+         var OE;
+         return (null === (OE = EE[mE]) || void 0 === OE ? void 0 : OE.inventoryAmount) === XE[uE]
+       }))
+     }
+   },
+   64459: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE
+     });
+     var uE = XE(460),
+       OE = XE(42247);
+     const pE = ["Leaf Bed", "_Leaf Bed Head", ...uE.oc.flatMap((EE => [`${EE} Bed`, `_${EE} Bed Head`, `${EE} Strongbed`, `_${EE} Strongbed Head`]))];
+ 
+     function lE() {
+ ... (12 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L501` → after: `L1948-L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1948-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1948-L1952) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L501)

```diff
-       return jk
+     }
+   },
+   42247: (EE, mE, XE) => {
+     function uE(EE) {
+       return EE.includes("Leaf Bed")
```

#### 45. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L504-L508` → after: `L1955-L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1955-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1955-L1956) · [Before (L504-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L504-L508)

```diff
-     function Xk(kk, Rk) {
-       if (kk >>> 8 !== 0 || Rk >>> 8 !== 0) throw new RangeError("Byte out of range");
-       let jk = 0;
-       for (let rk = 7; rk >= 0; rk--) jk = jk << 1 ^ 285 * (jk >>> 7), jk ^= (Rk >>> rk & 1) * kk;
-       return jk
+     function OE(EE) {
+       return / Bed(?: Head)?(?:\||$)/.test(EE) && !uE(EE)
```

#### 46. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L511-L582` → after: `L1959-L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1959-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/282.js#L1959-L1964) · [Before (L511-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/282.js#L511-L582)

```diff
-     function xk(kk, Rk) {
-       const {
-         ecc: jk = "L",
-         boostEcc: ck = !1,
-         minVersion: yk = 1,
-         maxVersion: Uk = 40,
-         maskPattern: Ek = -1,
-         border: Gk = 1
-       } = Rk || {}, bk = "string" === typeof kk ? "" === (Bk = kk) ? [] : ak(Bk) ? [nk(Bk)] : pk(Bk) ? [Kk(Bk)] : [qk(Fk(Bk))] : Array.isArray(kk) ? [qk(kk)] : void 0;
-       var Bk;
-       if (!bk) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof kk);
-       const Ik = function(kk, Rk) {
-           let jk, rk, Tk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-             ck = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
-             yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-             Uk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
- ... (56 more removed lines; see GitHub link above)
+     function pE(EE) {
+       return EE.includes(" Strongbed")
+     }
+ 
+     function lE(EE) {
+       return uE(EE) || OE(EE) || pE(EE)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L8` → after: `L4-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L4-L26) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L4-L8)

```diff
-   38766: function(kk) {
-     var Rk;
-     "undefined" !== typeof self && self, Rk = function() {
-       return function(kk) {
-         var Rk = {};
+   41125: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => HE,
+       e: () => hE,
+       i: () => zE
+     });
+     var uE = XE(41116),
+       OE = XE(6498),
+       pE = XE(41134),
+       lE = XE(6502);
+     const UE = new(XE(41141).c)(new URL(XE.p + XE.u(43), XE.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var DE = XE(1168),
+       qE = XE(129);
+ ... (7 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10-L158` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L28-L30) · [Before (L10-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L10-L158)

```diff
-         function jk(rk) {
-           if (Rk[rk]) return Rk[rk].exports;
-           var Yk = Rk[rk] = {
-             i: rk,
-             l: !1,
-             exports: {}
-           };
-           return kk[rk].call(Yk.exports, Yk, Yk.exports, jk), Yk.l = !0, Yk.exports
-         }
-         return jk.m = kk, jk.c = Rk, jk.d = function(kk, Rk, rk) {
-           jk.o(kk, Rk) || Object.defineProperty(kk, Rk, {
-             configurable: !1,
-             enumerable: !0,
-             get: rk
-           })
-         }, jk.n = function(kk) {
- ... (133 more removed lines; see GitHub link above)
+     function PE() {
+       return !LE && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, qE.isWebKit)()
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L160-L182` → after: `L32-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L32-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L32-L55) · [Before (L160-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L160-L182)

```diff
-         function Tk(kk) {
-           var Rk = wk.locate(kk);
-           if (!Rk) return null;
-           for (var jk = 0, rk = Rk; jk < rk.length; jk++) {
-             var Tk = rk[jk],
-               ck = Qk.extract(kk, Tk),
-               yk = Yk.decode(ck.matrix);
-             if (yk) return {
-               binaryData: yk.bytes,
-               data: yk.text,
-               chunks: yk.chunks,
-               version: yk.version,
-               location: {
-                 topRightCorner: ck.mappingFunction(Tk.dimension, 0),
-                 topLeftCorner: ck.mappingFunction(0, 0),
-                 bottomRightCorner: ck.mappingFunction(Tk.dimension, Tk.dimension),
- ... (7 more removed lines; see GitHub link above)
+     function oE(EE) {
+       var mE;
+       LE || console.warn(`[loading-character] pictures are taken on the page, as their worker ${EE}`), LE = !0, null === (mE = cE) || void 0 === mE || mE.then((EE => {
+         EE.terminate()
+       }), (() => {})), cE = null;
+       for (const XE of eE.values()) XE("failed");
+       eE.clear()
+     }
+ 
+     function JE() {
+       return cE ??= (async () => {
+         const EE = await async function() {
+           return await UE.ready(), UE.start()
+         }(), mE = new Promise(((mE, XE) => {
+           EE.onmessage = XE => {
+             var uE;
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L184-L188` → after: `L57-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L57-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L57-L69) · [Before (L184-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L184-L188)

```diff
-           return null
-         }
-         var ck = {
-           inversionAttempts: "attemptBoth"
-         };
+         }));
+         return (0, DE.j)(mE, CE, `did not start in ${CE/1e3} s`).catch((mE => {
+           throw EE.terminate(), mE
+         }))
+       })(), cE
+     }
+     const TE = 480,
+       yE = {
+         page: "bloxd-figure-picture-page",
+         snapshot: "bloxd-figure-picture-snapshot",
+         worker: "bloxd-figure-picture-worker",
+         keep: "bloxd-figure-picture-keep"
+       };
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L190-L209` → after: `L71-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L71-L78) · [Before (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L190-L209)

```diff
-         function yk(kk, Rk, jk, Yk) {
-           void 0 === Yk && (Yk = {});
-           var Qk = ck;
-           Object.keys(Qk || {}).forEach((function(kk) {
-             Qk[kk] = Yk[kk] || Qk[kk]
-           }));
-           var wk = "attemptBoth" === Qk.inversionAttempts || "invertFirst" === Qk.inversionAttempts,
-             yk = "onlyInvert" === Qk.inversionAttempts || "invertFirst" === Qk.inversionAttempts,
-             Uk = rk.binarize(kk, Rk, jk, wk),
-             Ak = Uk.binarized,
-             Ck = Uk.inverted,
-             Ek = Tk(yk ? Ck : Ak);
-           return Ek || "attemptBoth" !== Qk.inversionAttempts && "invertFirst" !== Qk.inversionAttempts || (Ek = Tk(yk ? Ak : Ck)), Ek
-         }
-         yk.default = yk, Rk.default = yk
-       }, function(kk, Rk, jk) {
- ... (4 more removed lines; see GitHub link above)
+     function bE(EE, mE) {
+       try {
+         performance.measure(EE, {
+           start: mE,
+           end: performance.now()
+         })
+       } catch {}
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L211-L241` → after: `L80-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L80-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L80-L139) · [Before (L211-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L211-L241)

```diff
-         function Yk(kk, Rk, jk) {
-           return kk < Rk ? Rk : kk > jk ? jk : kk
-         }
-         var Qk = function() {
-           function kk(kk, Rk) {
-             this.width = kk, this.data = new Uint8ClampedArray(kk * Rk)
-           }
-           return kk.prototype.get = function(kk, Rk) {
-             return this.data[Rk * this.width + kk]
-           }, kk.prototype.set = function(kk, Rk, jk) {
-             this.data[Rk * this.width + kk] = jk
-           }, kk
-         }();
-         Rk.binarize = function(kk, Rk, jk, wk) {
-           if (kk.length !== Rk * jk * 4) throw new Error("Malformed data passed to binarizer.");
-           for (var Tk = new Qk(Rk, jk), ck = 0; ck < Rk; ck++)
- ... (15 more removed lines; see GitHub link above)
+     function HE(EE) {
+       const mE = Math.min(EE.width, Math.round(EE.height * OE.g));
+       return {
+         canvas: EE,
+         x: Math.round((EE.width - mE) / 2),
+         width: mE,
+         y: 0,
+         height: EE.height
+       }
+     }
+ 
+     function hE(EE, mE, XE, OE) {
+       return new Promise((pE => {
+         let UE = !1;
+         const CE = OE => {
+           (0, uE.b)((() => {
+ ... (44 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L243-L246` → after: `L141-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L141-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L141-L152) · [Before (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L243-L246)

```diff
-               var Sk = Bk / Math.pow(8, 2);
-               if (dk - Ik <= 24 && (Sk = Ik / 2, Dk > 0 && bk > 0)) {
-                 var qk = (Lk.get(bk, Dk - 1) + 2 * Lk.get(bk - 1, Dk) + Lk.get(bk - 1, Dk - 1)) / 4;
-                 Ik < qk && (Sk = qk)
+               }(uE, cE) : null;
+             if (null === iE) {
+               const EE = zE(uE);
+               return bE(yE.page, SE), null === EE ? void hE() : (QE(EE), void pE())
+             }
+             bE(yE.snapshot, SE);
+             (async () => {
+               let EE;
+               try {
+                 EE = await iE
+               } catch {
+                 return UE = !0, void hE()
```

#### 8. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L248-L261` → after: `L154-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L154-L159) · [Before (L248-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L248-L261)

```diff
-               Lk.set(bk, Dk, Sk)
-             }
-           var nk = rk.BitMatrix.createEmpty(Rk, jk),
-             Kk = null;
-           for (wk && (Kk = rk.BitMatrix.createEmpty(Rk, jk)), Dk = 0; Dk < Gk; Dk++)
-             for (bk = 0; bk < Ek; bk++) {
-               for (var ak = Yk(bk, 2, Ek - 3), pk = Yk(Dk, 2, Gk - 3), zk = (Bk = 0, -2); zk <= 2; zk++)
-                 for (var Fk = -2; Fk <= 2; Fk++) Bk += Lk.get(ak + zk, pk + Fk);
-               var Hk = Bk / 25;
-               for (zk = 0; zk < 8; zk++)
-                 for (Fk = 0; Fk < 8; Fk++) {
-                   ck = 8 * bk + zk, yk = 8 * Dk + Fk;
-                   var Zk = Tk.get(ck, yk);
-                   nk.set(ck, yk, Zk <= Hk), wk && Kk.set(ck, yk, !(Zk <= Hk))
+               const mE = await async function(EE, mE, XE, uE) {
+                 let OE = null;
+                 if (!LE) try {
+                   OE = await JE()
+                 } catch (CE) {
+                   oE(`did not start (${String(CE)})`)
```

#### 9. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L263-L278` → after: `L161-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L161-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L161-L188) · [Before (L263-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L263-L278)

```diff
-             }
-           return wk ? {
-             binarized: nk,
-             inverted: Kk
-           } : {
-             binarized: nk
-           }
-         }
-       }, function(kk, Rk, jk) {
-         Object.defineProperty(Rk, "__esModule", {
-           value: !0
-         });
-         var rk = jk(0),
-           Yk = jk(6),
-           Qk = jk(9),
-           wk = jk(10);
+                 if (null === OE || LE) return EE.close(), "failed";
+                 const pE = ++ME,
+                   lE = new Promise((EE => {
+                     eE.set(pE, EE)
+                   })),
+                   UE = {
+                     type: "picture",
+                     id: pE,
+                     bitmap: EE,
+                     crop: mE,
+                     width: XE,
+                     height: uE
+                   };
+                 try {
+                   OE.postMessage(UE, [EE])
+                 } catch (CE) {
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L280-L283` → after: `L190-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L190-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L190-L201) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L280-L283)

```diff
-         function Tk(kk, Rk) {
-           for (var jk = kk ^ Rk, rk = 0; jk;) rk++, jk &= jk - 1;
-           return rk
-         }
+     function jE(EE) {
+       let {
+         width: mE,
+         height: XE
+       } = EE;
+       if (mE <= 0 || XE <= 0) return null;
+       const uE = Math.min(1, TE / XE);
+       return {
+         width: Math.max(1, Math.round(mE * uE)),
+         height: Math.max(1, Math.round(XE * uE))
+       }
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L285-L497` → after: `L203-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L203-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L203-L236) · [Before (L285-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L285-L497)

```diff
-         function ck(kk, Rk) {
-           return Rk << 1 | kk
-         }
-         var yk = [{
-             bits: 21522,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 0
-             }
-           }, {
-             bits: 20773,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 1
-             }
-           }, {
- ... (197 more removed lines; see GitHub link above)
+     function zE(EE) {
+       const mE = jE(EE);
+       if (null === mE) return null;
+       const {
+         canvas: XE,
+         x: uE,
+         width: OE,
+         y: lE,
+         height: UE
+       } = EE, DE = document.createElement("canvas");
+       DE.width = mE.width, DE.height = mE.height;
+       const qE = DE.getContext("2d", {
+         willReadFrequently: !0
+       });
+       return qE ? (qE.drawImage(XE, uE, lE, OE, UE, 0, 0, DE.width, DE.height), (0, pE.c)(qE.getImageData(0, 0, DE.width, DE.height).data) ? DE.toDataURL("image/webp", .85) : null) : null
+     }
+ ... (18 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L499-L527` → after: `L238-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L238-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L238-L244) · [Before (L499-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L499-L527)

```diff
-         function Ak(kk, Rk, jk) {
-           for (var Yk = Uk[jk.dataMask], Qk = kk.height, wk = function(kk) {
-               var Rk = 17 + 4 * kk.versionNumber,
-                 jk = rk.BitMatrix.createEmpty(Rk, Rk);
-               jk.setRegion(0, 0, 9, 9, !0), jk.setRegion(Rk - 8, 0, 8, 9, !0), jk.setRegion(0, Rk - 8, 9, 8, !0);
-               for (var Yk = 0, Qk = kk.alignmentPatternCenters; Yk < Qk.length; Yk++)
-                 for (var wk = Qk[Yk], Tk = 0, ck = kk.alignmentPatternCenters; Tk < ck.length; Tk++) {
-                   var yk = ck[Tk];
-                   6 === wk && 6 === yk || 6 === wk && yk === Rk - 7 || wk === Rk - 7 && 6 === yk || jk.setRegion(wk - 2, yk - 2, 5, 5, !0)
-                 }
-               return jk.setRegion(6, 9, 1, Rk - 17, !0), jk.setRegion(9, 6, Rk - 17, 1, !0), kk.versionNumber > 6 && (jk.setRegion(Rk - 11, 0, 3, 6, !0), jk.setRegion(0, Rk - 11, 6, 3, !0)), jk
-             }(Rk), Tk = [], yk = 0, Ak = 0, Ck = !0, Ek = Qk - 1; Ek > 0; Ek -= 2) {
-             6 === Ek && Ek--;
-             for (var Gk = 0; Gk < Qk; Gk++)
-               for (var Lk = Ck ? Qk - 1 - Gk : Gk, Dk = 0; Dk < 2; Dk++) {
-                 var bk = Ek - Dk;
- ... (13 more removed lines; see GitHub link above)
+     function pE(EE) {
+       var mE;
+       return {
+         ...OE.c.store,
+         yaw: OE.c.store.yaw + (null !== (mE = uE.d[EE].previewYaw) && void 0 !== mE ? mE : 0)
+       }
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L529-L600` → after: `L246-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L246-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L246-L280) · [Before (L529-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L529-L600)

```diff
-         function Ck(kk) {
-           var Rk = function(kk) {
-             var Rk = kk.height,
-               jk = Math.floor((Rk - 17) / 4);
-             if (jk <= 6) return wk.VERSIONS[jk - 1];
-             for (var rk = 0, Yk = 5; Yk >= 0; Yk--)
-               for (var Qk = Rk - 9; Qk >= Rk - 11; Qk--) rk = ck(kk.get(Qk, Yk), rk);
-             var yk = 0;
-             for (Qk = 5; Qk >= 0; Qk--)
-               for (Yk = Rk - 9; Yk >= Rk - 11; Yk--) yk = ck(kk.get(Qk, Yk), yk);
-             for (var Uk, Ak = 1 / 0, Ck = 0, Ek = wk.VERSIONS; Ck < Ek.length; Ck++) {
-               var Gk = Ek[Ck];
-               if (Gk.infoBits === rk || Gk.infoBits === yk) return Gk;
-               var Lk = Tk(rk, Gk.infoBits);
-               Lk < Ak && (Uk = Gk, Ak = Lk), (Lk = Tk(yk, Gk.infoBits)) < Ak && (Uk = Gk, Ak = Lk)
-             }
- ... (56 more removed lines; see GitHub link above)
+     function lE(EE, mE) {
+       EE instanceof Promise ? EE.then(mE).catch((EE => {
+         console.error("Couldn't open the preview", EE)
+       })) : mE(EE)
+     }
+     class UE {
+       constructor(EE) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, lE(EE, (EE => {
+           this.closed ? EE.close() : (this.opened = EE, null !== this.size && EE.resize(this.size.width, this.size.height), null !== this.view && EE.show(this.view))
+         }))
+       }
+       show(EE) {
+         var mE;
+         this.view = EE, null === (mE = this.opened) || void 0 === mE || mE.show(EE)
+       }
+       resize(EE, mE) {
+ ... (19 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L603-L608` → after: `L376-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L376-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L376-L409) · [Before (L603-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L603-L608)

```diff
-         Rk.decode = function(kk) {
-           if (null == kk) return null;
-           var Rk = Ck(kk);
-           if (Rk) return Rk;
-           for (var jk = 0; jk < kk.width; jk++)
-             for (var rk = jk + 1; rk < kk.height; rk++) kk.get(jk, rk) !== kk.get(rk, jk) && (kk.set(jk, rk, !kk.get(jk, rk)), kk.set(rk, jk, !kk.get(rk, jk)));
+         return this.host
+       }
+       openMob(EE) {
+         return new UE(this.current().openMob(EE))
+       }
+       openPet(EE) {
+         return new UE(this.current().openPet(EE))
+       }
+       openMobLineup(EE) {
+         return new UE(this.current().openMobLineup(EE))
+       }
+       client() {
+         return this.current().client
+       }
+       openCharacter(EE, mE) {
+         return new DE(this.current().openCharacter(EE, mE))
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L610-L616` → after: `L411-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L411-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L411-L425) · [Before (L610-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L610-L616)

```diff
-         }
-       }, function(kk, Rk, jk) {
-         Object.defineProperty(Rk, "__esModule", {
-           value: !0
-         });
-         var rk, Yk, Qk = jk(7),
-           wk = jk(8);
+         }))
+       }
+       openMob(EE) {
+         return this.open((mE => mE.openMob(EE)))
+       }
+       openPet(EE) {
+         return this.open((mE => mE.openPet(EE)))
+       }
+       openMobLineup(EE) {
+         return this.open((mE => mE.openMobLineup(EE)))
+       }
+       openCharacter(EE, mE) {
+         return this.open((XE => XE.openCharacter(EE, mE)))
+       }
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L618-L644` → after: `L427-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L427-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L427-L462) · [Before (L618-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L618-L644)

```diff
-         function Tk(kk, Rk) {
-           for (var jk = [], rk = "", Yk = [10, 12, 14][Rk], Qk = kk.readBits(Yk); Qk >= 3;) {
-             if ((yk = kk.readBits(10)) >= 1e3) throw new Error("Invalid numeric value above 999");
-             var wk = Math.floor(yk / 100),
-               Tk = Math.floor(yk / 10) % 10,
-               ck = yk % 10;
-             jk.push(48 + wk, 48 + Tk, 48 + ck), rk += wk.toString() + Tk.toString() + ck.toString(), Qk -= 3
-           }
-           if (2 === Qk) {
-             if ((yk = kk.readBits(7)) >= 100) throw new Error("Invalid numeric value above 99");
-             wk = Math.floor(yk / 10), Tk = yk % 10, jk.push(48 + wk, 48 + Tk), rk += wk.toString() + Tk.toString()
-           } else if (1 === Qk) {
-             var yk;
-             if ((yk = kk.readBits(4)) >= 10) throw new Error("Invalid numeric value above 9");
-             jk.push(48 + yk), rk += yk.toString()
-           }
- ... (11 more removed lines; see GitHub link above)
+     function pE(EE) {
+       return uE.e.openMobLineup(EE)
+     }
+     uE.e.setDefaultHost((() => new OE))
+   },
+   41116: (EE, mE, XE) => {
+     XE.d(mE, {
+       A: () => bE,
+       D: () => hE,
+       b: () => RE,
+       f: () => JE,
+       j: () => sE,
+       l: () => jE,
+       n: () => yE,
+       p: () => HE,
+       q: () => TE,
+ ... (20 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L646-L657` → after: `L464-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L464-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L464-L470) · [Before (L646-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L646-L657)

```diff
-         function yk(kk, Rk) {
-           for (var jk = [], rk = "", Yk = [9, 11, 13][Rk], Qk = kk.readBits(Yk); Qk >= 2;) {
-             var wk = kk.readBits(11),
-               Tk = Math.floor(wk / 45),
-               yk = wk % 45;
-             jk.push(ck[Tk].charCodeAt(0), ck[yk].charCodeAt(0)), rk += ck[Tk] + ck[yk], Qk -= 2
-           }
-           return 1 === Qk && (Tk = kk.readBits(6), jk.push(ck[Tk].charCodeAt(0)), rk += ck[Tk]), {
-             bytes: jk,
-             text: rk
-           }
-         }
+     function JE() {
+       0 === qE && (IE = !1, cE = !1, LE = null, ME = !1), qE++;
+       let EE = !1;
+       return () => {
+         EE || (EE = !0, qE--)
+       }
+     }
```

#### 18. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L659-L673` → after: `L472-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L472-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L472-L485) · [Before (L659-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L659-L673)

```diff
-         function Uk(kk, Rk) {
-           for (var jk = [], rk = "", Yk = [8, 16, 16][Rk], Qk = kk.readBits(Yk), wk = 0; wk < Qk; wk++) {
-             var Tk = kk.readBits(8);
-             jk.push(Tk)
-           }
-           try {
-             rk += decodeURIComponent(jk.map((function(kk) {
-               return "%" + ("0" + kk.toString(16)).substr(-2)
-             })).join(""))
-           } catch (ck) {}
-           return {
-             bytes: jk,
-             text: rk
-           }
-         }
+     function TE() {
+       var EE;
+       let mE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OE,
+         XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       qE + CE.length === 0 && (IE = !1);
+       const uE = {
+         fps: mE,
+         costAware: null !== (EE = XE.costAware) && void 0 !== EE && EE
+       };
+       return uE.costAware && !CE.some(SE) && (PE = []), CE.push(uE), () => {
+         const EE = CE.indexOf(uE);
+         EE >= 0 && CE.splice(EE, 1)
+       }
+     }
```

#### 19. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L675-L9416` → after: `L487-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L487-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L487-L489) · [Before (L675-L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L675-L9416)

```diff
-         function Ak(kk, Rk) {
-           for (var jk = [], rk = "", Yk = [8, 10, 12][Rk], Qk = kk.readBits(Yk), Tk = 0; Tk < Qk; Tk++) {
-             var ck = kk.readBits(13),
-               yk = Math.floor(ck / 192) << 8 | ck % 192;
-             yk += yk < 7936 ? 33088 : 49472, jk.push(yk >> 8, 255 & yk), rk += String.fromCharCode(wk.shiftJISTable[yk])
-           }
-           return {
-             bytes: jk,
-             text: rk
-           }
-         }
-         Rk.decode = function(kk, Rk) {
-           for (var jk, wk, ck, Ck, Ek = new Qk.BitStream(kk), Gk = Rk <= 9 ? 0 : Rk <= 26 ? 1 : 2, Lk = {
-               text: "",
-               bytes: [],
-               chunks: [],
- ... (8726 more removed lines; see GitHub link above)
+     function yE(EE) {
+       EE && !cE && (cE = !0, LE = performance.now())
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9418-L9509` → after: `L491-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L491-L493) · [Before (L9418-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L9418-L9509)

```diff
-         function Yk(kk, Rk, jk, rk) {
-           var Yk = kk.x - Rk.x + jk.x - rk.x,
-             Qk = kk.y - Rk.y + jk.y - rk.y;
-           if (0 === Yk && 0 === Qk) return {
-             a11: Rk.x - kk.x,
-             a12: Rk.y - kk.y,
-             a13: 0,
-             a21: jk.x - Rk.x,
-             a22: jk.y - Rk.y,
-             a23: 0,
-             a31: kk.x,
-             a32: kk.y,
-             a33: 1
-           };
-           var wk = Rk.x - jk.x,
-             Tk = rk.x - jk.x,
- ... (76 more removed lines; see GitHub link above)
+     function bE() {
+       return LE
+     }
```

#### 21. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9511-L9515` → after: `L495-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L495-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L495-L497) · [Before (L9511-L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L9511-L9515)

```diff
-         function Yk(kk) {
-           return kk.reduce((function(kk, Rk) {
-             return kk + Rk
-           }))
-         }
+     function HE(EE) {
+       ME = EE
+     }
```

#### 22. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9517-L9538` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L499-L501) · [Before (L9517-L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L9517-L9538)

```diff
-         function Qk(kk, Rk, jk, Yk) {
-           var Qk, wk, Tk, ck, yk = [{
-               x: Math.floor(kk.x),
-               y: Math.floor(kk.y)
-             }],
-             Uk = Math.abs(Rk.y - kk.y) > Math.abs(Rk.x - kk.x);
-           Uk ? (Qk = Math.floor(kk.y), wk = Math.floor(kk.x), Tk = Math.floor(Rk.y), ck = Math.floor(Rk.x)) : (Qk = Math.floor(kk.x), wk = Math.floor(kk.y), Tk = Math.floor(Rk.x), ck = Math.floor(Rk.y));
-           for (var Ak = Math.abs(Tk - Qk), Ck = Math.abs(ck - wk), Ek = Math.floor(-Ak / 2), Gk = Qk < Tk ? 1 : -1, Lk = wk < ck ? 1 : -1, Dk = !0, bk = Qk, Bk = wk; bk !== Tk + Gk; bk += Gk) {
-             var Ik = Uk ? Bk : bk,
-               dk = Uk ? bk : Bk;
-             if (jk.get(Ik, dk) !== Dk && (Dk = !Dk, yk.push({
-                 x: Ik,
-                 y: dk
-               }), yk.length === Yk + 1)) break;
-             if ((Ek += Ck) > 0) {
-               if (Bk === ck) break;
- ... (6 more removed lines; see GitHub link above)
+     function hE() {
+       return ME
+     }
```

#### 23. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9540-L9550` → after: `L503-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L503-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L503-L505) · [Before (L9540-L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L9540-L9550)

```diff
-         function wk(kk, Rk, jk, rk) {
-           var Yk, wk = Rk.y - kk.y,
-             Tk = Rk.x - kk.x,
-             ck = Qk(kk, Rk, jk, Math.ceil(rk / 2)),
-             yk = Qk(kk, {
-               x: kk.x - Tk,
-               y: kk.y - wk
-             }, jk, Math.ceil(rk / 2)),
-             Uk = ck.shift() + yk.shift() - 1;
-           return (Yk = yk.concat(Uk)).concat.apply(Yk, ck)
-         }
+     function jE(EE) {
+       IE = EE
+     }
```

#### 24. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9552-L9561` → after: `L507-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L507-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L507-L509) · [Before (L9552-L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L9552-L9561)

```diff
-         function Tk(kk, Rk) {
-           var jk = Yk(kk) / Yk(Rk),
-             rk = 0;
-           return Rk.forEach((function(Rk, Yk) {
-             rk += Math.pow(kk[Yk] - Rk * jk, 2)
-           })), {
-             averageSize: jk,
-             error: rk
-           }
-         }
+     function zE() {
+       return qE > 0
+     }
```

#### 25. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9563-L9591` → after: `L511-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L511-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L511-L519) · [Before (L9563-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L9563-L9591)

```diff
-         function ck(kk, Rk, jk) {
-           try {
-             var rk = wk(kk, {
-                 x: -1,
-                 y: kk.y
-               }, jk, Rk.length),
-               Yk = wk(kk, {
-                 x: kk.x,
-                 y: -1
-               }, jk, Rk.length),
-               Qk = wk(kk, {
-                 x: Math.max(0, kk.x - kk.y) - 1,
-                 y: Math.max(0, kk.y - kk.x) - 1
-               }, jk, Rk.length),
-               ck = wk(kk, {
-                 x: Math.min(jk.width, kk.x + kk.y) + 1,
- ... (13 more removed lines; see GitHub link above)
+     function QE(EE) {
+       if ((0, uE.d)(EE), qE + CE.length > 0) {
+         const mE = iE() ? PE.length < DE ? 0 : Math.min(...PE) : 0;
+         if (IE || EE - eE < function(EE, mE) {
+             return Math.max(1e3 / EE, lE * mE)
+           }(Math.min(qE > 0 ? OE : 1 / 0, ...CE.map((EE => EE.fps))), mE) - pE) return !1
+       }
+       return eE = EE, !0
+     }
```

#### 26. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9593-L9602` → after: `L521-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L521-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L521-L523) · [Before (L9593-L9602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L9593-L9602)

```diff
-         function yk(kk, Rk) {
-           for (var jk = Math.round(Rk.x); kk.get(jk, Math.round(Rk.y));) jk--;
-           for (var rk = Math.round(Rk.x); kk.get(rk, Math.round(Rk.y));) rk++;
-           for (var Yk = (jk + rk) / 2, Qk = Math.round(Rk.y); kk.get(Math.round(Yk), Qk);) Qk--;
-           for (var wk = Math.round(Rk.y); kk.get(Math.round(Yk), wk);) wk++;
-           return {
-             x: Yk,
-             y: (Qk + wk) / 2
-           }
-         }
+     function SE(EE) {
+       return EE.costAware
+     }
```

#### 27. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9604-L9661` → after: `L525-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L525-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L525-L578) · [Before (L9604-L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L9604-L9661)

```diff
-         function Uk(kk, Rk, jk, Qk, Tk) {
-           var yk, Uk, Ak;
-           try {
-             yk = function(kk, Rk, jk, Qk) {
-               var Tk = (Yk(wk(kk, jk, Qk, 5)) / 7 + Yk(wk(kk, Rk, Qk, 5)) / 7 + Yk(wk(jk, kk, Qk, 5)) / 7 + Yk(wk(Rk, kk, Qk, 5)) / 7) / 4;
-               if (Tk < 1) throw new Error("Invalid module size");
-               var ck = Math.round(rk(kk, Rk) / Tk),
-                 yk = Math.round(rk(kk, jk) / Tk),
-                 Uk = Math.floor((ck + yk) / 2) + 7;
-               switch (Uk % 4) {
-                 case 0:
-                   Uk++;
-                   break;
-                 case 2:
-                   Uk--
-               }
- ... (42 more removed lines; see GitHub link above)
+     function iE() {
+       return 0 === qE && CE.length > 0 && CE.every(SE)
+     }
+ 
+     function sE() {
+       const EE = {
+         draws: 0,
+         costMs: 0,
+         maxMs: 0
+       };
+       return oE.push(EE), () => (oE = oE.filter((mE => mE !== EE)), EE)
+     }
+ 
+     function RE(EE) {
+       return AE.push(EE), () => {
+         AE = AE.filter((mE => mE !== EE))
+ ... (38 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9663-L9798` → after: `L580-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L580-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L580-L619) · [Before (L9663-L9798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L9663-L9798)

```diff
-         Rk.locate = function(kk) {
-           for (var Rk = [], jk = [], Qk = [], wk = [], Tk = function(rk) {
-               for (var Tk = 0, ck = !1, yk = [0, 0, 0, 0, 0], Uk = function(Rk) {
-                   var Qk = kk.get(Rk, rk);
-                   if (Qk === ck) Tk++;
-                   else {
-                     yk = [yk[1], yk[2], yk[3], yk[4], Tk], Tk = 1, ck = Qk;
-                     var Uk = Yk(yk) / 7,
-                       Ak = Math.abs(yk[0] - Uk) < Uk && Math.abs(yk[1] - Uk) < Uk && Math.abs(yk[2] - 3 * Uk) < 3 * Uk && Math.abs(yk[3] - Uk) < Uk && Math.abs(yk[4] - Uk) < Uk && !Qk,
-                       Ck = Yk(yk.slice(-3)) / 3,
-                       Ek = Math.abs(yk[2] - Ck) < Ck && Math.abs(yk[3] - Ck) < Ck && Math.abs(yk[4] - Ck) < Ck && Qk;
-                     if (Ak) {
-                       var Gk = Rk - yk[3] - yk[4],
-                         Lk = Gk - yk[2],
-                         Dk = {
-                           startX: Lk,
- ... (120 more removed lines; see GitHub link above)
+         return this.fetched
+       }
+       cancel() {
+         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+       }
+       forgetFailedFetch() {
+         this.fetched = null
+       }
+       get href() {
+         return this.url.href
+       }
+       start() {
+         return new Worker(this.scriptUrl, this.options)
+       }
+       async fetchWithRetries(EE) {
+         for (let mE = 0;; mE++) {
+ ... (24 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9800-L9822` → after: `L621-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L621-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L621-L634) · [Before (L9800-L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L9800-L9822)

```diff
-           var Ik = yk(kk, Gk),
-             dk = yk(kk, Lk),
-             lk = yk(kk, Dk),
-             Sk = Uk(kk, Qk, Ik, dk, lk);
-           return Sk && Bk.push({
-             alignmentPattern: {
-               x: Sk.alignmentPattern.x,
-               y: Sk.alignmentPattern.y
-             },
-             bottomLeft: {
-               x: lk.x,
-               y: lk.y
-             },
-             topLeft: {
-               x: dk.x,
-               y: dk.y
- ... (7 more removed lines; see GitHub link above)
+           if (!mE.ok) return !1;
+           const uE = null === (lE = mE.body) || void 0 === lE ? void 0 : lE.getReader();
+           if (!uE) return !1;
+           for (;;) {
+             const {
+               done: EE
+             } = await uE.read();
+             if (EE) return !0;
+             OE()
+           }
+         } catch {
+           return !1
+         } finally {
+           clearTimeout(uE), mE.removeEventListener("abort", pE)
```

#### 30. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9824-L9825` → after: `L636-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/283.js#L636-L637) · [Before (L9824-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/283.js#L9824-L9825)

```diff
-       }]).default
-     }, kk.exports = Rk()
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4-L6` → after: `L4-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/284.js#L4-L91) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/284.js#L4-L6)

```diff
-   38780: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       PRESET_SOURCES: () => rk
+   41655: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => pE
+     });
+     var uE = XE(86),
+       OE = XE(5680);
+ 
+     function pE(EE, mE, XE) {
+       const pE = (0, uE.useRef)(null),
+         {
+           width: lE,
+           height: UE
+         } = (0, OE.d)(EE);
+       (0, uE.useEffect)((() => {
+         const XE = mE(EE.current);
+         return pE.current = XE, () => {
+ ... (72 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8-L37` → after: `L93-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L93-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/284.js#L93-L100) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/284.js#L8-L37)

```diff
-     const rk = {
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
-       },
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
- ... (14 more removed lines; see GitHub link above)
+     var uE = XE(2093),
+       OE = XE(4493);
+ 
+     function pE(EE) {
+       var mE;
+       return {
+         ...OE.c.store,
+         yaw: OE.c.store.yaw + (null !== (mE = uE.d[EE].previewYaw) && void 0 !== mE ? mE : 0)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/285.js#L4)

```diff
-   38785: (kk, Rk, jk) => {
+   67070: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L6-L52` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/285.js#L6-L14) · [Before (L6-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/285.js#L6-L52)

```diff
-       harnessPackFiles: () => wk,
-       harnessPresetPack: () => Tk
-     });
-     const rk = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
-     async function Yk(kk) {
-       return [{
-         path: "pack.wgsl",
-         source: (await kk).default
-       }]
-     }
-     const Qk = {
-       water: () => Yk(Promise.resolve().then((function() {
-         var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw kk.code = "MODULE_NOT_FOUND", kk
-       }))),
-       sway: () => Yk(Promise.resolve().then((function() {
- ... (31 more removed lines; see GitHub link above)
+       MobPreview: () => IE
+     });
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(41655),
+       UE = XE(38912),
+       DE = XE(41642),
+       qE = XE(1412);
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L55-L68` → after: `L17-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L17-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/285.js#L17-L322) · [Before (L55-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/285.js#L55-L68)

```diff
-       return "swizzle" === kk ? Promise.resolve([{
-         path: "surface.wgsl",
-         source: rk
-       }]) : Qk[kk]()
-     }
-     async function Tk() {
-       const [{
-         checkShaderPackPreset: kk
-       }, {
-         loadShaderPackPreset: Rk,
-         toStoredPreset: rk
-       }] = await Promise.all([jk.e(286).then((() => jk(38791))), jk.e(196).then((() => jk(10138)))]);
-       return kk(new URLSearchParams(location.search)), rk(await Rk("low"), null, "low")
-     }
+       return UE.h.openMob(EE)
+     }
+     const IE = (0, uE.memo)((function(EE) {
+       let {
+         mobType: mE,
+         variation: XE = null,
+         animation: OE = DE.i,
+         className: UE
+       } = EE;
+       const IE = (0, uE.useRef)(null),
+         cE = (0, uE.useMemo)((() => ({
+           mobType: mE,
+           variation: XE,
+           animation: OE
+         })), [mE, XE, OE]);
+       return (0, lE.c)(IE, CE, cE), (0, qE.jsx)("div", {
+ ... (290 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/286.js#L4)

```diff
-   38791: (kk, Rk, jk) => {
+   41607: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/286.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/286.js#L6-L10)

```diff
-       RENDERER_STORAGE_KEY: () => ck,
-       checkShaderPackPreset: () => Gk,
-       parseHarnessParams: () => Uk,
-       parseShaderPack: () => Lk,
-       sceneWithWorldParams: () => Bk
+       default: () => lm
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L12-L23` → after: `L8-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L8-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/286.js#L8-L89) · [Before (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/286.js#L12-L23)

```diff
-     const rk = 72e4,
-       Yk = {
-         dawn: 675,
-         sunrise: 697.5,
-         day: 0,
-         midday: 195,
-         afternoon: 195,
-         evening: 390,
-         sunset: 412.5,
-         dusk: 390,
-         night: 435,
-         midnight: 555
+     var uE = XE(86),
+       OE = XE(2059);
+     const pE = "newPlayerDeal",
+       lE = 36e5,
+       UE = [4, 12, 20, 20, 30];
+     const DE = 12 * lE;
+ 
+     function qE(EE) {
+       return EE - DE
+     }
+ 
+     function CE(EE, mE, XE) {
+       const uE = qE(XE);
+       return mE >= uE && mE < XE && (null === EE.lastShownAt || EE.lastShownAt < uE)
+     }
+ 
+ ... (66 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L25-L70` → after: `L91-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L91-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/286.js#L91-L115) · [Before (L25-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/286.js#L25-L70)

```diff
- 
-     function Qk(kk) {
-       if (null === kk) return null;
-       const Rk = kk.trim().toLowerCase();
-       if (Object.hasOwn(Yk, Rk)) return Yk[Rk];
-       const jk = Number(Rk);
-       if ("" === Rk || !Number.isFinite(jk)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(Yk).join(", ")}, got "${kk}"`);
-       const Qk = rk / 1e3;
-       return (jk % Qk + Qk) % Qk
-     }
- 
-     function wk(kk) {
-       const Rk = kk.get("skyTimePerFrame");
-       if (null === Rk) return null;
-       const jk = Number(Rk);
-       if ("" === Rk || !Number.isFinite(jk) || jk <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${Rk}"`);
- ... (30 more removed lines; see GitHub link above)
+       return (0, GE.jsxs)("div", {
+         className: "NewPlayerDealPopup",
+         children: [(0, GE.jsx)(WE.b, {
+           children: pE("newPlayerDeal:title")
+         }), (0, GE.jsx)("div", {
+           className: "NewPlayerDealPopupSub",
+           children: pE("newPlayerDeal:samePrice")
+         }), (0, GE.jsx)(NE.b, {
+           className: "NewPlayerDealClockBig",
+           endsAt: cE.endsAt,
+           children: (0, GE.jsx)("span", {
+             className: "NewPlayerDealClockLimit",
+             children: pE("newPlayerDeal:limit")
+           })
+         }), (0, GE.jsx)(NE.f, {
+           view: cE,
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L72-L92` → after: `L117-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L117-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/286.js#L117-L219) · [Before (L72-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/286.js#L72-L92)

```diff
-         } return {
-         OR: null !== (jk = Gk.get("OR")) && void 0 !== jk ? jk : "smoke",
-         backend: Bk,
-         renderer: bk,
-         width: Ik(Gk.get("w")),
-         height: Ik(Gk.get("h")),
-         oN: Sk(Gk.get("aa")),
-         freeRun: null !== (rk = Sk(Gk.get("freeRun"))) && void 0 !== rk && rk,
-         rigOverlay: null !== (Yk = Sk(Gk.get("rigOverlay"))) && void 0 !== Yk && Yk,
-         meshWorkers: null !== (Tk = Ik(Gk.get("meshWorkers"))) && void 0 !== Tk ? Tk : 1,
-         worldSeed: Gk.get("worldSeed"),
-         worldCenter: dk(Gk.get("worldCenter")),
-         worldDistance: lk(Gk.get("worldDistance")),
-         storageOverrides: qk,
-         ZC: Lk(Gk),
-         packSeconds: Ck(Gk, "packSeconds", bk),
- ... (5 more removed lines; see GitHub link above)
+         }), (0, GE.jsx)(xE.e, {
+           notice: DE,
+           className: "SmallTextBold NewPlayerDealNotice",
+           boxed: !0
+         }), (0, GE.jsx)(gE.j, {
+           className: "NewPlayerDealNoThanks",
+           padDestructive: !0,
+           onClick: () => {
+             LE((() => {
+               XE(!0)
+             }))
+           },
+           children: pE("newPlayerDeal:noThanks")
+         })]
+       })
+     }
+ ... (87 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L94-L110` → after: `L221-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L221-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/286.js#L221-L579) · [Before (L94-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/286.js#L94-L110)

```diff
-     }
- 
-     function Ak(kk) {
-       if (null === kk) return null;
-       const Rk = Number(kk);
-       if ("" === kk || !Number.isFinite(Rk) || Rk <= 0 || Rk > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${kk}"`);
-       return Rk
-     }
- 
-     function Ck(kk, Rk, jk) {
-       const rk = kk.get(Rk);
-       if (null === rk) return null;
-       if ("lite" !== jk) throw new Error(`${Rk}= needs renderer=lite: shader packs run on Lite only`);
-       const Yk = Number(rk);
-       if ("" === rk || !Number.isFinite(Yk) || Yk < 0) throw new Error(`Expected ${Rk}= in seconds, 0 or more, got "${rk}"`);
-       return Yk
- ... (1 more removed lines; see GitHub link above)
+       return (0, BE.E)(XE, OE.newPlayerDeal), OE.counted && null !== OE.newPlayerDeal && (Em = {
+         accountId: uE,
+         shownCount: OE.newPlayerDeal.shownCount
+       }, (0, jE.j)() && Xm(EE, OE.newPlayerDeal, uE)), !0
+     }
+     let Om = null;
+ 
+     function pm(EE, mE, XE, pE, lE) {
+       var UE;
+       const {
+         gameState: DE
+       } = (0, ME.m)(["gameState"]), LE = (0, jE.b)(DE, (0, OE.w)().pathname), {
+         pointing: eE
+       } = (0, zE.h)(), AE = (0, uE.useRef)(eE);
+       AE.current = eE;
+       const PE = (0, uE.useRef)(EE);
+ ... (343 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L113-L131` → after: `L582-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L582-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/286.js#L582-L593) · [Before (L113-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/286.js#L113-L131)

```diff
-       const jk = Ck(kk, "packSecondsPerFrame", Rk);
-       if (null !== jk && !kk.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
-       return jk
-     }
- 
-     function Gk(kk) {
-       if (!kk.has("shaderPackPreset")) return;
-       if (null === (0, Tk.x)(kk)) throw new Error(`Unknown shaderPackPreset "${kk.get("shaderPackPreset")}" - use ${Tk.b.join(", ")}`);
-       const Rk = (0, Tk.m)(kk);
-       if (void 0 !== Rk) throw new Error(`shaderPackPreset= runs its own pack: drop ${Rk}`)
-     }
- 
-     function Lk(kk) {
-       var Rk;
-       const jk = kk.get("shaderPackUrl"),
-         rk = null !== (Rk = kk.get("shaderPackMode")) && void 0 !== Rk ? Rk : "strict";
- ... (3 more removed lines; see GitHub link above)
+       return (null === EE || !(0, oE.p)(EE)) && ((0, OE.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${mE.pack.packageId}`
+       }), null !== EE && (0, oE.u)(EE), (0, PE.y)() || QE(mE.pack.gems), !0)
+     }
+     const hE = "newPlayerDeal";
+ 
+     function jE(EE, mE) {
+       const XE = EE.packs[mE];
+       return void 0 === XE ? null : {
+         pkg: XE.package,
+         hostInput: (0, DE.e)(hE, null)
```

#### 8. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L133-L138` → after: `L595-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L595-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/286.js#L595-L652) · [Before (L133-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/286.js#L133-L138)

```diff
-       if ("lite" !== kk.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
-       if (! function(kk) {
-           return "strict" === kk || "allow" === kk
-         }(rk)) throw new Error(`Unknown shaderPackMode "${rk}" - use strict or allow`);
-       const Yk = (0, Tk.q)(kk);
-       if (void 0 !== Yk) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Yk.trim()}`);
+     }
+ 
+     function zE(EE, mE) {
+       const XE = null === (0, JE.k)() && !mE;
+       (0, DE.h)(XE ? jE(EE, 0) : null), (0, DE.h)(XE ? jE(EE, 1) : null)
+     }
+ 
+     function QE(EE) {
+       IE.NotificationProvider.showCustomPopup({
+         body: mE => (0, yE.jsx)(SE, {
+           gems: EE,
+           close: mE
+         }),
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
+       })
+ ... (42 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L140-L162` → after: `L654-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L654-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/286.js#L654-L695) · [Before (L140-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/286.js#L140-L162)

```diff
-         url: jk,
-         mode: rk
-       }
-     }
-     const Dk = [2, 10],
-       bk = [2, 3];
- 
-     function Bk(kk, Rk) {
-       var jk, rk, Yk, Qk;
-       const wk = Rk.worldDistance;
-       if (null !== wk) {
-         if ("worldgen" !== kk.uA.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${kk.name}'s world is ${kk.uA.type}`);
-         const [Rk, jk] = wk, [rk, Yk] = Dk, [Qk, Tk] = bk;
-         if (Rk < rk || Rk > Yk || jk < Qk || jk > Tk) throw new Error(`worldDistance=${Rk},${jk} is outside the client's clamp (horizontal ${rk}-${Yk}, vertical ${Qk}-${Tk})`)
-       }
-       return "worldgen" !== kk.uA.type || null === Rk.worldSeed && null === Rk.worldCenter && null === wk ? kk : {
- ... (7 more removed lines; see GitHub link above)
+         purchaseUnderWay: UE,
+         notice: DE,
+         needsLogin: ME,
+         buyPack: function(mE, pE) {
+           (0, oE.y)("new_player_deal.buy", (0, TE.e)(mE.arm, EE, pE.pack.packageId)), null === LE ? CE(function(EE) {
+             return {
+               sku: EE.pack.packageId,
+               tier: EE.tier,
+               amount: EE.pack.gems,
+               bonusPercent: 0,
+               package: EE.package
+             }
+           }(pE), null, hE, {
+             followPending: !1
+           }).then((EE => {
+             ! function(EE, mE, XE) {
+ ... (26 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L166-L191` → after: `L699-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L699-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/286.js#L699-L700) · [Before (L166-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/286.js#L166-L191)

```diff
- 
-     function Ik(kk) {
-       if (null === kk) return null;
-       const Rk = Number(kk);
-       if (!Number.isInteger(Rk) || Rk <= 0) throw new Error(`Expected a positive integer, got "${kk}"`);
-       return Rk
-     }
- 
-     function dk(kk) {
-       if (null === kk) return null;
-       const Rk = kk.split(",").map(Number);
-       if (3 !== Rk.length || Rk.some((kk => !Number.isFinite(kk)))) throw new Error(`Expected x,y,z, got "${kk}"`);
-       return [Rk[0], Rk[1], Rk[2]]
-     }
- 
-     function lk(kk) {
- ... (10 more removed lines; see GitHub link above)
+   },
+   38957: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/287.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/287.js#L2)

```diff
- export const ids = [287, 288];
+ export const ids = [287];
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/287.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/287.js#L4-L7)

```diff
-   38810: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       reportJsMainStall: () => Tk,
-       resetJsMainStallReport: () => ck
+   38971: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => uE
```

#### 3. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L9-L79` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/287.js#L8) · [Before (L9-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/287.js#L9-L79)

```diff
-     var rk = jk(38815),
-       Yk = jk(2421),
-       Qk = jk(38822);
-     let wk = !1;
- 
-     function Tk(kk, Rk, jk, Tk) {
-       wk || (wk = !0, (0, Yk.reportClientError)("wasm_load", (0, Qk.d)(kk, Rk, jk, Tk, (0, Qk.e)()), "JS-mainStall", !0, rk.CAPPED_COUNTS_VISIT_CAP))
-     }
- 
-     function ck() {
-       wk = !1
-     }
-   },
-   38822: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk,
- ... (55 more removed lines; see GitHub link above)
+     const uE = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/288.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/288.js#L2)

```diff
- export const ids = [288];
+ export const ids = [287, 288, 308];
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/288.js#L4-L131) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/288.js#L4)

```diff
-   38815: (kk, Rk, jk) => {
+   41531: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => AE,
+       f: () => LE,
+       i: () => eE
+     });
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(4435),
+       lE = XE(41542),
+       UE = XE(41570),
+       DE = XE(1530),
+       qE = XE(41536),
+       CE = XE(41565),
+       IE = XE(1412);
+ 
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6-L21` → after: `L133-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L133-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/288.js#L133-L183) · [Before (L6-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/288.js#L6-L21)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => Qk,
-       reportCappedWasmFailure: () => ck,
-       reportUncappedWasmFailure: () => Tk,
-       reportWasmCrash: () => Yk,
-       reportWasmFailure: () => wk
-     });
-     var rk = jk(2421);
- 
-     function Yk(kk) {
-       (0, rk.reportClientError)("wasm_load", kk.message, kk.code)
-     }
-     const Qk = rk.MAX_ERRORS_PER_VISIT - 4;
- 
-     function wk(kk, Rk, jk, Yk) {
-       (0, rk.reportClientError)(kk, Rk, jk, !1, rk.MAX_ERRORS_PER_VISIT, {
-         context: Yk
+       ProfileCardAchievements: () => cE,
+       default: () => IE
+     });
+     XE(41524);
+     var uE = XE(41164),
+       OE = XE(1530),
+       pE = XE(1897),
+       lE = XE(41531),
+       UE = XE(41565),
+       DE = XE(41578),
+       qE = XE(41582),
+       CE = XE(1412);
+ 
+     function IE(EE) {
+       let {
+         player: mE
+ ... (35 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L24-L35` → after: `L186-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L186-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/288.js#L186-L501) · [Before (L24-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/288.js#L24-L35)

```diff
- 
-     function Tk(kk, Rk, jk, Yk) {
-       (0, rk.reportClientError)(kk, Rk, jk, !1, 1 / 0, {
-         context: Yk
-       })
-     }
- 
-     function ck(kk, Rk, jk, Yk) {
-       (0, rk.reportClientError)(kk, Rk, jk, !1, Qk, {
-         context: Yk
-       })
-     }
+   },
+   41578: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       getPlayerAchievementsRequest: () => yE,
+       invalidatePlayerAchievements: () => eE,
+       prefetchPlayerAchievements: () => bE,
+       usePlayerAchievements: () => HE
+     });
+     var uE = XE(86),
+       OE = XE(2246),
+       pE = XE.n(OE),
+       lE = XE(739),
+       UE = XE(756),
+       DE = XE(2433),
+       qE = XE(2032),
+       CE = XE(2266),
+ ... (300 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/289.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/289.js#L2)

```diff
- export const ids = [289];
+ export const ids = [287, 289];
```
