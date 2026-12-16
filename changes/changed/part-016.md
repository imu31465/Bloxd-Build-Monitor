# Changed — Bundle Modifications Report (Part 016 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `16 / 80` (**299** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 32. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L643-L649` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L497-L498) · [Before (L643-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L643-L649)

```diff
-       for (var JD = 1; arguments.length > JD; JD++) {
-         var FD = null != arguments[JD] ? arguments[JD] : {};
-         JD % 2 ? Ss(Object(FD), !0).forEach((function(JD) {
-           Ls(DD, JD, FD[JD])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : Ss(Object(FD)).forEach((function(JD) {
-           Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
-         }))
+       return mI.add(II), () => {
+         mI.delete(II)
```

#### 33. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L653` → after: `L501-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L501-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L501-L507) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L653)

```diff
-     let ns, qs, Is, cs;
+   },
+   42450: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => EI
+     });
+     var pI = iI(66);
+     const rI = new Set;
```

#### 34. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L656-L681` → after: `L510-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L510-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L510-L515) · [Before (L656-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L656-L681)

```diff
-       var JD;
-       const FD = globalThis._posthogChunkIds,
-         kD = globalThis._debugIds;
-       if (!FD && !kD) return;
-       const sD = FD ? Object.keys(FD) : [],
-         UD = kD ? Object.keys(kD) : [];
-       if (cs && Zs(FD, sD, qs) && Zs(kD, UD, Is)) return cs;
-       qs = FD ? fs({}, FD) : void 0, Is = kD ? fs({}, kD) : void 0, cs = {}, null !== (JD = ns) && void 0 !== JD || (ns = {});
-       const xD = (JD, FD) => {
-         for (const sD of JD) {
-           const JD = FD[sD];
-           if (!JD) continue;
-           const UD = null == ns ? void 0 : ns[sD];
-           if (UD) {
-             cs[UD] = JD;
-             continue
- ... (10 more removed lines; see GitHub link above)
+       const JI = new Set(Array.from(II.touches, (II => II.identifier)));
+       for (const iI of rI) {
+         for (const II of iI.ids) JI.has(II) || iI.ids.delete(II);
+         if (0 === iI.ids.size) {
+           rI.delete(iI);
+           iI.pressesOnPointerDown && "touchstart" === II.type && Array.from(II.changedTouches).some((II => II.target instanceof Node && iI.element.contains(II.target))) || iI.release()
```

#### 35. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L683-L684` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L517) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L683-L684)

```diff
-       };
-       return kD && xD(UD, kD), FD && xD(sD, FD), cs
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L687-L722` → after: `L525-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L525-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L525-L536) · [Before (L687-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L687-L722)

```diff
-     function Zs(DD, JD, FD) {
-       return DD && FD ? JD.length === Object.keys(FD).length && JD.every((JD => DD[JD] === FD[JD])) : DD === FD
-     }
-     var Vs = class {
-       constructor(DD, JD) {
-         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = DD, this.stackParser = JD, this.modifiers = FD
-       }
-       buildFromUnknown(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const FD = JD && JD.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           kD = this.buildCoercingContext(FD, JD, 0).apply(DD),
-           sD = this.buildParsingContext(JD),
- ... (20 more removed lines; see GitHub link above)
+     function EI(II) {
+       let {
+         pressesOnPointerDown: JI = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const iI = (0, pI.useRef)(II);
+       iI.current = II;
+       const mI = (0, pI.useRef)({
+         ids: new Set,
+         element: null,
+         pressesOnPointerDown: JI,
+         release: () => {
+           iI.current()
```

#### 37. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L724-L791` → after: `L538-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L538-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L538-L542) · [Before (L724-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L724-L791)

```diff
-       }
-       parseStacktrace(DD, JD) {
-         var FD;
-         let kD, sD;
-         if (null != DD.cause && (kD = this.parseStacktrace(DD.cause, JD)), "" != DD.stack && null != DD.stack) try {
-           sD = this.applyChunkIds(this.stackParser(DD.stack, DD.synthetic ? JD.skipFirstLines : 0), JD.chunkIdMap)
-         } catch (DD) {}
-         return fs(fs({}, DD), {}, {
-           cause: kD,
-           stack: sD,
-           errors: null === (FD = DD.errors) || void 0 === FD ? void 0 : FD.map((DD => this.parseStacktrace(DD, JD)))
-         })
-       }
-       applyChunkIds(DD, JD) {
-         return DD.map((DD => (DD.filename && JD && (DD.chunk_id = JD[DD.filename]), DD)))
-       }
- ... (52 more removed lines; see GitHub link above)
+       });
+       (0, pI.useEffect)((() => {
+         const II = mI.current;
+         return () => {
+           rI.delete(II), II.ids.clear()
```

#### 38. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L793-L902` → after: `L544-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L544-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L544-L548) · [Before (L793-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L793-L902)

```diff
-       }
-       getAggregateErrors(DD) {
-         try {
-           if (YF(DD)) {
-             let FD = Object.getPrototypeOf(DD);
-             for (let kD = 0; FD && 100 > kD; kD++) {
-               var JD;
-               const kD = null === (JD = Object.getOwnPropertyDescriptor(FD, "constructor")) || void 0 === JD ? void 0 : JD.value;
-               if ("function" == typeof kD && "AggregateError" === kD.name) {
-                 const JD = DD.errors;
-                 return LF(JD) ? JD : void 0
-               }
-               FD = Object.getPrototypeOf(FD)
-             }
-           }
-         } catch (DD) {}
- ... (94 more removed lines; see GitHub link above)
+       }), []);
+       const EI = II => {
+         const JI = mI.current;
+         for (const iI of Array.from(II.changedTouches)) JI.ids.delete(iI.identifier);
+         0 === JI.ids.size && rI.delete(JI)
```

#### 39. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L904` → after: `L550-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L550-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L550-L559) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L904)

```diff
-       return qF(kD) || (UD.lineno = kD), qF(sD) || (UD.colno = sD), UD
+       return {
+         onTouchStart: II => {
+           const JI = mI.current;
+           JI.element = II.currentTarget;
+           for (const iI of Array.from(II.changedTouches)) iI.target instanceof Node && II.currentTarget.contains(iI.target) && JI.ids.add(iI.identifier);
+           JI.ids.size > 0 && rI.add(JI)
+         },
+         onTouchEnd: EI,
+         onTouchCancel: EI
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L906-L941` → after: `L561-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L561-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L561-L605) · [Before (L906-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L906-L941)

```diff
-     const Ks = (DD, JD) => {
-         const FD = -1 !== DD.indexOf("safari-extension"),
-           kD = -1 !== DD.indexOf("safari-web-extension");
-         return FD || kD ? [-1 !== DD.indexOf("@") ? DD.split("@")[0] : "?", FD ? `safari-extension:${JD}` : `safari-web-extension:${JD}`] : [DD, JD]
-       },
-       Es = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
-       Ys = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
-       Ms = /\((\S*)(?::(\d+))(?::(\d+))\)/,
-       Ns = (DD, JD) => {
-         const FD = Es.exec(DD);
-         if (FD) {
-           const [, DD, kD, sD] = FD;
-           return ms(JD, DD, "?", +kD, +sD)
-         }
-         const kD = Ys.exec(DD);
-         if (kD) {
- ... (20 more removed lines; see GitHub link above)
+   },
+   42503: (II, JI, iI) => {
+     iI.d(JI, {
+       B: () => kI,
+       E: () => nI,
+       c: () => HI,
+       e: () => XI,
+       i: () => DI,
+       l: () => LI,
+       n: () => wI,
+       p: () => MI,
+       q: () => uI,
+       s: () => xI,
+       u: () => qI,
+       v: () => hI,
+       x: () => ZI
+ ... (29 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L943-L947` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L607) · [Before (L943-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L943-L947)

```diff
-       },
-       os = /\(error: (.*)\)/;
- 
-     function gs(DD, JD) {
-       return DD.filename === JD.filename && DD.function === JD.function && DD.module === JD.module && DD.lineno === JD.lineno && DD.colno === JD.colno
+       }), [II, JI]), iI
```

#### 42. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L950-L966` → after: `L616-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L616-L619) · [Before (L950-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L950-L966)

```diff
-     function vs(DD) {
-       for (let JD = 1; 10 >= JD; JD++) {
-         const FD = DD.length - 2 * JD;
-         if (0 > FD) break;
-         let kD = !0;
-         for (let sD = 0; JD > sD; sD++)
-           if (!gs(DD[FD + sD], DD[FD + JD + sD])) {
-             kD = !1;
-             break
-           } if (kD) {
-           for (let kD = 0; JD > kD; kD++) DD[FD + kD] = DD[FD + JD + kD];
-           return DD.length = FD + JD, {
-             start: FD,
-             length: JD
-           }
-         }
- ... (1 more removed lines; see GitHub link above)
+     function qI(II, JI, iI) {
+       for (const pI of iI) JI.includes(pI) || II.observe(pI);
+       for (const pI of JI) iI.includes(pI) || II.unobserve(pI);
+       return iI
```

#### 43. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L970-L972` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L623) · [Before (L970-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L970-L972)

```diff
-       const FD = JD.start + JD.length,
-         kD = Os(DD, JD);
-       kD && DD.splice(FD + kD === DD.length ? FD : JD.start, kD)
+       return KI(II).some((II => yI(II, JI)))
```

#### 44. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L976-L978` → after: `L627-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L627-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L627-L630) · [Before (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L976-L978)

```diff
-       let FD = JD.start;
-       for (; FD > 0 && gs(DD[FD - 1], DD[FD - 1 + JD.length]);) FD--;
-       return JD.start - FD
+       return KI(II).some((II => {
+         var iI;
+         return II.getBoundingClientRect().bottom > JI.top && 0 !== (null === (iI = II.closest(`.${gI.l}-exit`)) || void 0 === iI ? void 0 : iI.getBoundingClientRect().height) && yI(II, JI)
+       }))
```

#### 45. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L981-L985` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L633-L634) · [Before (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L981-L985)

```diff
-     function Os(DD, JD) {
-       const FD = JD.start + JD.length;
-       let kD = FD;
-       for (; DD.length > kD && gs(DD[kD], DD[kD - JD.length]);) kD++;
-       return kD - FD
+     function KI(II) {
+       return Array.from(II.querySelectorAll(`:scope > .${gI.l} .NotificationToast`))
```

#### 46. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L989-L992` → after: `L638-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L638-L640) · [Before (L989-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L989-L992)

```diff
-       const FD = JD[0];
-       let kD = DD.length - (FD ? ls(DD, FD) : 0);
-       for (const sD of JD) kD -= Os(DD, sD);
-       return kD
+       const iI = II.getBoundingClientRect(),
+         pI = new DOMMatrixReadOnly(getComputedStyle(II).transform).m41;
+       return iI.width > 0 && JI.left < iI.right - pI + wI && JI.right > iI.left - pI - wI
```

#### 47. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L995-L1025` → after: `L648-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L648-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L648-L667) · [Before (L995-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L995-L1025)

```diff
-     function Xs(DD, JD, FD) {
-       for (let kD = 0; DD.length > kD; kD++) {
-         const sD = DD[(JD + kD) % DD.length],
-           UD = DD[(FD + kD) % DD.length];
-         if (sD !== UD) return UD > sD
-       }
-       return !1
-     }
-     var ws = class {
-         match(DD) {
-           return this.isDOMException(DD) || this.isDOMError(DD)
-         }
-         coerce(DD, JD) {
-           const FD = IF(DD.stack);
-           return {
-             type: this.getType(DD),
- ... (15 more removed lines; see GitHub link above)
+     function nI(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
+         iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         rI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [gI, MI] = (0, pI.useState)(cI), uI = (0, pI.useRef)(null);
+       return (0, pI.useLayoutEffect)((() => {
+         if (!II) return;
+         const pI = new ResizeObserver((() => {
+           KI()
+         }));
+         pI.observe(II), JI && JI !== II && pI.observe(JI);
+         let gI = [],
+           kI = null;
+ 
+         function XI(II, JI, iI) {
+           MI((pI => pI.top === II && pI.bottom === JI && pI.belowToasts === iI ? pI : {
+ ... (4 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1027-L1028` → after: `L669-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L669-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L669-L673) · [Before (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L1027-L1028)

```diff
-         isDOMError(DD) {
-           return EF(DD, "DOMError")
+ 
+         function ZI(II) {
+           var iI, pI;
+           const rI = null !== (iI = null === JI || void 0 === JI || null === (pI = JI.offsetParent) || void 0 === pI ? void 0 : pI.getBoundingClientRect().top) && void 0 !== iI ? iI : 0;
+           return Math.ceil(II + wI / 2) - Math.round(rI)
```

#### 49. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1114-L1221` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L676) · [Before (L1114-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L1114-L1221)

```diff
-     function kU(DD) {
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
-       const FD = Object.keys(DD);
-       if (FD.sort(), !FD.length) return "[object has no keys]";
-       for (let kD = FD.length; kD > 0; kD--) {
-         const DD = FD.slice(0, kD).join(", ");
-         if (JD >= DD.length) return kD === FD.length ? DD : DD.length > JD ? `${DD.slice(0,JD)}...` : DD
-       }
-       return ""
-     }
-     var sU = class {
-         match(DD) {
-           return "object" == typeof DD && null !== DD
-         }
-         coerce(DD, JD) {
-           var FD, kD;
- ... (92 more removed lines; see GitHub link above)
+         function KI() {
```

#### 50. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1223-L1310` → after: `L678-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L678-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L678-L706) · [Before (L1223-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L1223-L1310)

```diff
-           const kD = this.getUnhandledRejectionReason(DD);
-           return KF(kD) ? {
-             type: "UnhandledRejection",
-             value: `Non-Error promise rejection captured with value: ${String(kD)}`,
-             stack: null === (FD = JD.syntheticException) || void 0 === FD ? void 0 : FD.stack,
-             synthetic: !0
-           } : JD.apply(kD)
-         }
-         getUnhandledRejectionReason(DD) {
-           try {
-             if ("reason" in DD) return DD.reason;
-             if ("detail" in DD && null != DD.detail && "object" == typeof DD.detail && "reason" in DD.detail) return DD.detail.reason
-           } catch (DD) {}
-           return DD
-         }
-       };
- ... (72 more removed lines; see GitHub link above)
+           const mI = II.getBoundingClientRect(),
+             EI = Math.ceil(mI.bottom),
+             MI = function() {
+               var II, JI;
+               const iI = PI.map((II => document.querySelector(II))).filter((II => null !== II));
+               kI = rI ? document.querySelector(LI) : null;
+               const mI = null === (II = kI) || void 0 === II ? void 0 : II.closest(DI),
+                 EI = null === (JI = kI) || void 0 === JI ? void 0 : JI.closest(`.${xI}`);
+               return gI = qI(pI, gI, kI && mI && EI ? [...iI, kI, mI, EI] : iI), iI
+             }(),
+             uI = function(II) {
+               if (!kI) return null;
+               const JI = kI.getBoundingClientRect();
+               return JI.height <= 0 ? null : hI(kI, II) ? ZI(JI.bottom) : null
+             }(mI),
+             HI = MI.filter((II => {
+ ... (13 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1312-L1330` → after: `L708-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L708-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L708-L711) · [Before (L1312-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L1312-L1330)

```diff
-       }
-     };
- 
-     function yU(DD, JD) {
-       if (!VF(DD) || 1 / 0 === DD || -1 / 0 === DD) return JD;
-       const FD = Math.floor(DD);
-       return 0 > FD ? JD : FD
-     }
-     const hU = DD => {
-       if ("string" != typeof DD) return DD;
-       try {
-         return JSON.parse(DD)
-       } catch (sD) {
-         return DD
-       }
-     };
- ... (3 more removed lines; see GitHub link above)
+       }), [II, JI, iI, rI]), (0, pI.useLayoutEffect)((() => {
+         var II;
+         null === (II = uI.current) || void 0 === II || II.call(uI)
+       }), [gI.top, gI.belowToasts]), gI
```

#### 52. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1334-L1414` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L723) · [Before (L1334-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L1334-L1414)

```diff
-       return "string" == typeof DD ? DD : void 0
-     }
-     const BU = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       LU = "NativeGzipValidationError",
-       SU = DD => DD.length >= 2 && 31 === DD[0] && 139 === DD[1],
-       fU = (DD, JD) => DD === pF.GZipJS || JD === pF.GZipJS || "gzip" === JD,
-       nU = DD => !(!DD || "object" != typeof DD) && "NotReadableError" === ("name" in DD ? String(DD.name) : "");
-     let qU;
-     const IU = DD => {
-         throw ts(LU, `Native gzip produced invalid output: ${DD}`)
-       },
-       cU = (CU = gF((function*(DD, JD) {
-         18 > DD.size && IU("too-short");
-         const FD = new Uint8Array(yield DD.slice(0, 10).arrayBuffer());
-         SU(FD) && 8 === FD[2] || IU("invalid-header");
-         const kD = new DataView(yield DD.slice(DD.size - 8).arrayBuffer());
- ... (65 more removed lines; see GitHub link above)
+       return gI(II, wI)
```

#### 53. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1443-L1445` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L727) · [Before (L1443-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L1443-L1445)

```diff
-       return function(DD) {
-         return MU.test(DD)
-       }(DD) || vU.test(DD) || PU.test(DD)
+       return gI(II, MI)
```

#### 54. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1449-L1499` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L731) · [Before (L1449-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L1449-L1499)

```diff
-       return DD.split("&", 129).length > 128
-     }
- 
-     function sx(DD, JD, FD) {
-       return Fx(DD) || JD.includes(";") && function(DD) {
-         return DD.split(";").some((DD => Fx(DD.split("=", 1)[0])))
-       }(JD) ? bU : RU.test(JD) ? FD ? zx(JD, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : bU : JD
-     }
- 
-     function Ux(DD, JD) {
-       const FD = new URLSearchParams;
-       let kD = !1,
-         sD = !1;
- ... (35 more removed lines; see GitHub link above)
+       return `${Math.floor(II/60)}:${String(II%60).padStart(2,"0")}`
```

#### 55. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1503-L1513` → after: `L735-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L735-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L735-L746) · [Before (L1503-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L1503-L1513)

```diff
-       var FD;
-       if (DD.length > 8192 && oU.test(DD)) return bU;
-       const {
-         address: kD,
-         suffix: sD
-       } = JD.stripPunctuation ? function(DD) {
-         let JD = DD.length;
-         for (; JD > 0 && ".,;:!?)]}'".includes(DD[JD - 1]);) JD--;
-         return {
-           address: DD.slice(0, JD),
-           suffix: DD.slice(JD)
+       const [, iI] = (0, pI.useState)(null);
+       return (0, pI.useEffect)((() => {
+         if (0 === II) return;
+         const pI = window.setInterval((() => {
+           const pI = JI(II);
+           iI((JI => (null === JI || void 0 === JI ? void 0 : JI.endsAt) === II && JI.value === pI ? JI : {
+             endsAt: II,
+             value: pI
+           }))
+         }), 250);
+         return () => {
+           window.clearInterval(pI)
```

#### 56. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1515-L1600` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L748) · [Before (L1515-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L1515-L1600)

```diff
-       }(DD) : {
-         address: DD,
-         suffix: ""
-       };
-       let UD;
-       try {
-         UD = new URL(kD)
-       } catch (DD) {
-         return bU + sD
-       }
-       const xD = UD.search.slice(1),
-         dD = "" !== UD.hash,
-         uD = function(DD) {
-           const JD = DD.slice(1),
-             FD = JD.indexOf("?");
-           return 0 > FD ? {
- ... (70 more removed lines; see GitHub link above)
+       }), [II, JI]), JI(II)
```

#### 57. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1604-L1764` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L752) · [Before (L1604-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L1604-L1764)

```diff
-       const JD = [];
-       for (let UD = AU.exec(DD); null !== UD; UD = AU.exec(DD)) JD.push({
-         digits: UD[0],
-         start: UD.index,
-         end: UD.index + UD[0].length
-       });
-       let FD = "",
-         kD = 0,
-         sD = 0;
-       for (; JD.length > sD;) {
-         let UD = "",
-           xD = -1;
-         for (let DD = sD; JD.length > DD && (UD += JD[DD].digits, 19 >= UD.length); DD++) UD.length >= 13 && tx(UD) && (xD = DD);
-         0 > xD ? sD++ : (FD += DD.slice(kD, JD[sD].start) + bU, kD = JD[xD].end, sD = xD + 1)
-       }
-       return FD + DD.slice(kD)
- ... (145 more removed lines; see GitHub link above)
+       return (II - performance.now()) / 1e3
```

#### 58. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1830-L1933` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L756) · [Before (L1830-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L1830-L1933)

```diff
-       try {
-         return Us(String(DD))
-       } catch (DD) {
-         return ss
-       }
-     }
- 
-     function Cx(DD, JD, FD, kD) {
-       const sD = DD.level || "info",
-         {
-           text: UD,
-           number: xD
-         } = qx[sD] || Ix,
-         dD = function() {
-           let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-           return String(DD) + "000000"
- ... (88 more removed lines; see GitHub link above)
+       return Math.max(0, Math.ceil(wI(II)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/331.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/331.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430)

#### 1. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L4-L24` → after: `L4-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L4-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/331.js#L4-L112) · [Before (L4-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/331.js#L4-L24)

```diff
-   42732: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       getBlockFaces: () => tD,
-       getBlockTextureUrl: () => eD,
-       getIngameIconUrl: () => rD,
-       getItemIconUrl: () => hD,
-       getItemTextureUrl: () => yD,
-       getParticleTextureUrl: () => GD
-     });
-     var kD = FD(12758),
-       sD = FD(42738),
-       UD = FD(12677),
-       xD = FD(5916);
-     const dD = new Set,
-       uD = new Set;
-     let pD = null;
- ... (5 more removed lines; see GitHub link above)
+   42299: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => uI,
+       d: () => wI
+     });
+     var pI = iI(2048),
+       rI = iI(2706),
+       mI = iI(2679);
+     const EI = 1e4;
+     let gI = 0;
+ 
+     function wI(II) {
+       const JI = ++gI;
+       return new Promise((iI => {
+         const gI = JI => {
+             wI(), clearTimeout(MI), !1 === (null === JI || void 0 === JI ? void 0 : JI.ok) && (0, pI.reportAnalyticsClick)({
+ ... (93 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L28-L38` → after: `L116-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L116-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/331.js#L116-L178) · [Before (L28-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/331.js#L28-L38)

```diff
-       try {
-         return (0, UD.getDefaultTexture)(DD, JD).url
-       } catch {
-         return zD(DD), null
-       }
-     }
- 
-     function tD(DD) {
-       var JD, FD;
-       const UD = sD.l[DD];
-       if (!UD || UD.itemTexture || !UD.textureInfo) return null;
+       const iI = II.banned.map((II => II.name)),
+         pI = new Set(iI);
+       return {
+         here: rI(II.here, JI, II.roles.map((II => II.role))),
+         away: II.away.filter((II => !pI.has(II.name))).map((II => II.name)),
+         banned: iI
+       }
+     }
+ 
+     function EI(II, JI, iI) {
+       const pI = new Set([...II.here, ...II.away, ...II.banned]),
+         rI = mI(JI, iI),
+         EI = JI => {
+           const iI = rI[JI].filter((II => !pI.has(II)));
+           for (const II of iI) pI.add(II);
+           return [...II[JI], ...iI]
+ ... (47 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L40-L57` → after: `L180-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L180-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/331.js#L180-L546) · [Before (L40-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/331.js#L40-L57)

```diff
-         textureInfo: dD,
-         texturePerSide: uD
-       } = UD, pD = DD => {
-         return "string" === typeof(JD = uD && Array.isArray(dD) ? dD[uD[DD]] : dD) ? jD(JD, xD.f.BLOCK) : JD && "object" === typeof JD && "animTextures" in JD ? jD((0, kD.j)(JD), xD.f.BLOCK) : null;
-         var JD
-       }, zD = pD(2);
-       return zD ? {
-         top: zD,
-         left: null !== (JD = pD(4)) && void 0 !== JD ? JD : zD,
-         right: null !== (FD = pD(0)) && void 0 !== FD ? FD : zD
-       } : null
-     }
- 
-     function eD(DD) {
-       return jD(DD.replace(/\.png$/, ""), xD.f.BLOCK)
-     }
- ... (2 more removed lines; see GitHub link above)
+         player: iI
+       } = II, pI = "here" === II.section, rI = MI(iI), mI = pI && JI && null !== iI.gamemode && iI.can.gamemode;
+       return {
+         gamemode: mI,
+         roles: rI,
+         fixedRole: 0 !== rI.length || "none" === iI.role && !mI ? null : iI.role,
+         kick: pI && iI.can.kick,
+         ban: iI.can.ban,
+         unban: !1
+       }
+     }
+ 
+     function xI(II, JI) {
+       return II.here.filter((II => II.name !== JI && "none" === II.role && II.can.kick)).length
+     }
+   },
+ ... (351 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L59-L183` → after: `L548-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L548-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/331.js#L548-L555) · [Before (L59-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/331.js#L59-L183)

```diff
-       const FD = sD.l[DD];
-       return jD(null !== (JD = null === FD || void 0 === FD ? void 0 : FD.itemTexture) && void 0 !== JD ? JD : "string" === typeof(null === FD || void 0 === FD ? void 0 : FD.textureInfo) ? FD.textureInfo : DD, xD.f.ITEM)
-     }
- 
-     function hD(DD) {
-       var JD, FD;
-       return sD.l[DD] ? null !== (JD = null === (FD = tD(DD)) || void 0 === FD ? void 0 : FD.top) && void 0 !== JD ? JD : yD(DD) : null
-     }
- 
-     function rD(DD) {
-       return jD(DD, xD.f.ICON)
-     }
- 
-     function GD(DD) {
-       try {
-         return FD(6050)(`./${DD}.png`)
- ... (109 more removed lines; see GitHub link above)
+       return {
+         isError: !1,
+         name: II,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== JI && void 0 !== JI ? JI : {},
+         nameColour: null !== (iI = null === JI || void 0 === JI ? void 0 : JI.nameColour) && void 0 !== iI ? iI : pI.e,
+         location: {
+           status: "offline"
```

#### 5. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L185-L200` → after: `L557-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L557-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/331.js#L557-L720) · [Before (L185-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/331.js#L185-L200)

```diff
-       },
-       "skyblock:forged:diamond-moonstone-gold": {
-         name: "Jeweller's Pride",
-         lore: "Too pretty to fight with. Fight with it anyway.",
-         damageMultiplier: 1.24,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge"
-       },
-       "skyblock:forged:gold-gold-gold": {
-         name: "King's Ransom",
-         lore: "Worth more than the treasure it guards.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2.5
+       }
+     }
+ 
+     function kI(II) {
+       let {
+         player: JI,
+         isFriend: iI = !1,
+         status: pI,
+         showLocation: wI = void 0 === pI,
+         Tx: xI,
+         onSendFriendRequest: kI,
+         actions: eI,
+         zIndex: PI
+       } = II;
+       const {
+         t: DI
+ ... (148 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L202-L211` → after: `L722-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L722-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/331.js#L722-L774) · [Before (L202-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/331.js#L202-L211)

```diff
-       },
-       "skyblock:forged:gold-moonstone-gold": {
-         name: "Midas Moon",
-         lore: "Mobs it fells seem to rattle with coins.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .92,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2,
-           bossBane: .6
+       }
+     }
+   },
+   42530: (II, JI, iI) => {
+     function pI(II, JI) {
+       const iI = JI.toLowerCase();
+       for (const pI of II)
+         if (pI.toLowerCase() === iI) return !0;
+       return !1
+     }
+ 
+     function rI(II, JI, iI) {
+       const rI = [],
+         mI = [],
+         EI = [];
+       for (const gI of II) !gI.isError && gI.name && ("inGame" === gI.location.status && gI.location.inLobbyName === JI || pI(iI, gI.name) ? mI.push({
+ ... (37 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L213-L241` → after: `L776-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L776-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/331.js#L776-L818) · [Before (L213-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/331.js#L213-L241)

```diff
-       },
-       "skyblock:forged:iron-iron-iron": {
-         name: "Old Faithful",
-         lore: "It has never let anyone down. It never will.",
-         damageMultiplier: 1.15,
-         cooldownMultiplier: .94,
-         ability: "warcry"
-       },
-       "skyblock:forged:iron-wood-wood": {
-         name: "Militia Blade",
-         lore: "Handed out at the outpost gate when the rift first opened.",
-         damageMultiplier: 1.09,
-         cooldownMultiplier: .97,
-         ability: "warcry"
-       },
-       "skyblock:forged:stone-stone-stone": {
- ... (13 more removed lines; see GitHub link above)
+       }
+       return {
+         ...II,
+         whitelist: II.whitelist.filter((II => !pI(JI, II)))
+       }
+     }
+ 
+     function MI(II, JI) {
+       const iI = [];
+       for (let pI = 0; pI < II.length; pI += JI) iI.push(II.slice(pI, pI + JI));
+       return iI
+     }
+     iI.d(JI, {
+       d: () => gI,
+       e: () => mI,
+       h: () => rI,
+ ... (27 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 1. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/332.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/332.js#L4)

```diff
-   42781: (DD, JD, FD) => {
+   43426: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/332.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/332.js#L6)

```diff
-       playDocsSound: () => uD
+       default: () => MJ
```

#### 3. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L8-L26` → after: `L8-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L8-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/332.js#L8-L55) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/332.js#L8-L26)

```diff
-     var kD = FD(7616),
-       sD = FD(12619),
-       UD = FD(1455),
-       xD = FD(12612);
-     const dD = new Map;
- 
-     function uD(DD, JD, FD, uD, pD) {
-       let zD, jD = 0;
-       if (JD) zD = new kD.Howl({
-         src: [`${UD.clientSideServerUrls.staticUrl}/sounds/music/${DD}.mp3`],
-         html5: !0,
-         volume: FD
-       });
-       else {
-         const JD = (0, sD.z)(DD);
-         jD = JD.ms / 1e3, zD = dD.get(DD), zD || (zD = new kD.Howl({
- ... (3 more removed lines; see GitHub link above)
+     iI(9594);
+     var pI = iI(66),
+       rI = iI(43428),
+       mI = iI(43726),
+       EI = iI(43857),
+       gI = iI(43910),
+       wI = iI(43918),
+       MI = iI(44014),
+       uI = iI(44021),
+       xI = iI(43596),
+       kI = iI(43672),
+       eI = iI(44028),
+       PI = iI(44034),
+       DI = iI(44053);
+ 
+     function LI(II) {
+ ... (32 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L28-L48` → after: `L57-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L57-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/332.js#L57-L201) · [Before (L28-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/332.js#L28-L48)

```diff
-       const tD = JD ? zD.play() : zD.play(xD.c);
-       (0, xD.e)(zD, FD, tD), uD > 0 && zD.seek(uD, tD);
-       const eD = () => {
-         const DD = zD.duration();
-         return JD || DD > 0 ? DD : jD
-       };
-       let yD = !1;
-       const hD = DD => {
-           yD || (yD = !0, zD.off("play", rD, tD), zD.off("end", GD, tD), zD.off("loaderror", LD), zD.off("playerror", BD, tD), JD && zD.unload(), pD.onEnd(DD))
-         },
-         rD = () => {
-           pD.onPlay(eD())
-         },
-         GD = () => {
-           hD(!1)
-         },
- ... (5 more removed lines; see GitHub link above)
+       const XI = [rI / 2, mI / 2, EI / 2],
+         HI = LI.reduce(((II, JI, iI) => II.concat(JI * XI[iI % 3])), []),
+         qI = 0 === II.sideOrientation ? 0 : II.sideOrientation || PI.d.DEFAULTSIDE,
+         hI = II.faceUV || new Array(6),
+         ZI = II.faceColors,
+         KI = [];
+       for (let PI = 0; PI < 6; PI++) void 0 === hI[PI] && (hI[PI] = new xI.x(0, 0, 1, 1)), ZI && void 0 === ZI[PI] && (ZI[PI] = new kI.e(1, 1, 1, 1));
+       for (let xI = 0; xI < 6; xI++)
+         if (pI.push(hI[xI].z, DI.d ? 1 - hI[xI].w : hI[xI].w), pI.push(hI[xI].x, DI.d ? 1 - hI[xI].w : hI[xI].w), pI.push(hI[xI].x, DI.d ? 1 - hI[xI].y : hI[xI].y), pI.push(hI[xI].z, DI.d ? 1 - hI[xI].y : hI[xI].y), ZI)
+           for (let II = 0; II < 4; II++) KI.push(ZI[xI].r, ZI[xI].g, ZI[xI].b, ZI[xI].a);
+       PI.d._ComputeSides(qI, HI, JI, iI, pI, II.frontUVs, II.backUVs);
+       const yI = new PI.d;
+       if (yI.indices = JI, yI.positions = HI, yI.normals = iI, yI.uvs = pI, ZI) {
+         const II = qI === PI.d.DOUBLESIDE ? KI.concat(KI) : KI;
+         yI.colors = II
+       }
+ ... (129 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L50-L55` → after: `L203-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L203-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/332.js#L203-L698) · [Before (L50-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/332.js#L50-L55)

```diff
-       return zD.on("play", rD, tD), zD.once("end", GD, tD), zD.once("loaderror", LD), zD.once("playerror", BD, tD), {
-         pause: () => {
-           zD.pause(tD)
-         },
-         resume: () => {
-           zD.play(tD)
+         return (JI.dashNb || JI.dashSize || JI.gapSize || JI.useVertexAlpha || JI.material) && ZI.e.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), rI.updateMeshPositions(II, !1), rI
+       }
+       const gI = new qI.d(II, iI, null, void 0, void 0, void 0, JI.useVertexAlpha, JI.material);
+       return yI(JI).applyToMesh(gI, JI.updatable), gI._creationDataStorage = new eI.d, gI._creationDataStorage.dashSize = EI, gI._creationDataStorage.gapSize = mI, gI
+     }
+     let FI = !1;
+     FI || (FI = !0, PI.d.CreateLineSystem = KI, PI.d.CreateDashedLines = yI, eI.b.CreateLines = function(II, JI) {
+       return nI(II, {
+         points: JI,
+         updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }, eI.b.CreateDashedLines = function(II, JI, iI, pI, rI) {
+       return CI(II, {
+         points: JI,
+         dashSize: iI,
+ ... (480 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L57-L60` → after: `L700-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L700-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/332.js#L700-L705) · [Before (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/332.js#L57-L60)

```diff
-         seek: DD => {
-           const JD = eD(),
-             FD = Math.max(DD, 0);
-           zD.seek(JD > 0 ? Math.min(FD, JD) : FD, tD)
+         onPointerMove: II => {
+           const JI = wI.current;
+           if (null === JI || JI.pointerId !== II.pointerId) return;
+           const iI = II.clientX - JI.x,
+             pI = II.clientY - JI.y;
+           JI.x = II.clientX, JI.y = II.clientY, JI.travel += Math.abs(iI) + Math.abs(pI), JI.travel >= wJ && mI(iI, pI)
```

#### 7. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L62-L64` → after: `L707-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L707-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/332.js#L707-L709) · [Before (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/332.js#L62-L64)

```diff
-         PB: () => {
-           const DD = zD.seek(tD);
-           return "number" === typeof DD ? Math.max(0, DD) : 0
+         onPointerUp: II => {
+           const JI = wI.current;
+           wI.current = null, null === JI || JI.pointerId !== II.pointerId || JI.travel >= wJ || (null !== JI.side ? rI(JI.side) : JI.isOnMiddle && EI())
```

#### 8. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L66-L68` → after: `L711-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/332.js#L711-L712) · [Before (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/332.js#L66-L68)

```diff
-         getDuration: eD,
-         setVolume: DD => {
-           (0, xD.e)(zD, DD, tD)
+         onPointerCancel: () => {
+           wI.current = null
```

#### 9. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L70-L71` → after: `L714-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L714-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/332.js#L714-L797) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/332.js#L70-L71)

```diff
-         stop: () => {
-           yD || (zD.stop(tD), hD(!1))
+         children: [eI.map(((II, JI) => {
+           const iI = II.sign > 0;
+           return (0, SI.jsxs)("g", {
+             children: [(0, SI.jsx)("line", {
+               x1: kI,
+               y1: kI,
+               x2: II.endX,
+               y2: II.endY,
+               stroke: II.colour,
+               strokeOpacity: iI ? 1 : .5,
+               strokeWidth: 2,
+               strokeLinecap: "round"
+             }), (0, SI.jsx)("circle", {
+               className: "StudioHeatmap3DGizmoEnd",
+               "data-end": JI,
+               cx: II.endX,
+ ... (68 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 1. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5-L1174` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/333.js#L4-L17) · [Before (L5-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/333.js#L5-L1174)

```diff
-   45506: DD => {
-     DD.exports = function(DD) {
-       return null != DD && null != DD.constructor && "function" === typeof DD.constructor.isBuffer && DD.constructor.isBuffer(DD)
-     }
-   },
-   45490: (DD, JD, FD) => {
-     var kD = FD(45492),
-       sD = FD(45500),
-       UD = FD(45506);
-     FD.g.__TYPEDARRAY_POOL || (FD.g.__TYPEDARRAY_POOL = {
-       UINT8: sD([32, 0]),
-       UINT16: sD([32, 0]),
-       UINT32: sD([32, 0]),
-       INT8: sD([32, 0]),
-       INT16: sD([32, 0]),
-       INT32: sD([32, 0]),
- ... (1154 more removed lines; see GitHub link above)
+   42822: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       default: () => LI
+     });
+     iI(42815);
+     var pI = iI(66),
+       rI = iI(2121),
+       mI = iI(1566),
+       EI = iI(1857),
+       gI = iI(1562),
+       wI = iI(7378),
+       MI = iI(2083),
+       uI = iI(1639);
+     let xI;
```

#### 2. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1176-L1226` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/333.js#L19) · [Before (L1176-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/333.js#L1176-L1226)

```diff
-     function VJ(DD) {
-       var JD = -1,
-         FD = DD ? DD.length : 0;
-       for (this.clear(); ++JD < FD;) {
-         var kD = DD[JD];
-         this.set(kD[0], kD[1])
-       }
-     }
- 
-     function bJ(DD) {
-       var JD = -1,
-         FD = DD ? DD.length : 0;
-       for (this.clear(); ++JD < FD;) {
-         var kD = DD[JD];
-         this.set(kD[0], kD[1])
-       }
- ... (35 more removed lines; see GitHub link above)
+     function kI() {
```

#### 3. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1228-L1350` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/333.js#L21) · [Before (L1228-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/333.js#L1228-L1350)

```diff
-       if (kD && (iD = eD ? kD(DD, sD, eD, BD) : kD(DD)), void 0 !== iD) return iD;
-       if (!WJ(DD)) return DD;
-       var mD = OJ(DD);
-       if (mD) {
-         if (iD = function(DD) {
-             var JD = DD.length,
-               FD = DD.constructor(JD);
-             JD && "string" == typeof DD[0] && JJ.call(DD, "index") && (FD.index = DD.index, FD.input = DD.input);
-             return FD
-           }(DD), !JD) return function(DD, JD) {
-           var FD = -1,
-             kD = DD.length;
-           JD || (JD = Array(kD));
-           for (; ++FD < kD;) JD[FD] = DD[FD];
-           return JD
-         }(DD, iD)
- ... (107 more removed lines; see GitHub link above)
+       void 0 === xI && (xI = null !== (II = window.bloxdGiftCardCode) && void 0 !== II ? II : null, delete window.bloxdGiftCardCode);
```

#### 4. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1522-L1671` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/333.js#L26) · [Before (L1522-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/333.js#L1522-L1671)

```diff
-       var DD, JD = this.stride,
-         FD = new Array(JD.length);
-       for (DD = 0; DD < FD.length; ++DD) FD[DD] = [Math.abs(JD[DD]), DD];
-       FD.sort(xD);
-       var kD = new Array(FD.length);
-       for (DD = 0; DD < kD.length; ++DD) kD[DD] = FD[DD][1];
-       return kD
-     }
- 
-     function uD(DD, JD) {
-       var FD = ["View", JD, "d", DD].join("");
-       JD < 0 && (FD = "View_Nil" + DD);
-       var sD = "generic" === DD;
-       if (-1 === JD) {
-         var UD = "function " + FD + "(a){this.data=a;};var proto=" + FD + ".prototype;proto.dtype='" + DD + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return  … [truncated]
-         return new Function(UD)()
- ... (134 more removed lines; see GitHub link above)
+       xI = null
```

#### 5. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1673-L1684` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/333.js#L28-L29) · [Before (L1673-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/333.js#L1673-L1684)

```diff
-     DD.exports = function(DD, FD, kD, sD) {
-       var UD = JD(FD, kD, sD);
-       if (UD === 1 / 0) DD = null;
-       else {
-         DD = DD || [];
-         for (var xD = 0; xD < FD.length; xD++) DD[xD] = FD[xD] + kD[xD] * UD
-       }
-       return DD
-     }, DD.exports.distance = JD
-   },
-   43066: (DD, JD, FD) => {
-     var kD = FD(43075);
+     var PI = iI(38759),
+       DI = iI(1453);
```

#### 6. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1686-L3616` → after: `L31-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L31-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/333.js#L31-L42) · [Before (L1686-L3616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/333.js#L1686-L3616)

```diff
-     function sD(DD) {
-       for (var JD, FD, sD = 0, UD = DD.length, xD = 0; xD < DD.length;) {
-         for (JD = DD[xD], FD = 0; xD < UD && DD[xD] === JD;) ++xD, ++FD;
-         sD += kD.log2(FD) / 7 | 0, sD += kD.log2(JD >>> 0) / 7 | 0, sD += 2
-       }
-       return sD
-     }
-     JD.size = sD, JD.encode = function(DD, JD) {
-       JD || (JD = new Uint8Array(sD(DD)));
-       for (var FD, kD, UD = 0, xD = JD.length, dD = 0; dD < DD.length;) {
-         for (FD = DD[dD], kD = 0; dD < DD.length && DD[dD] === FD;) ++dD, ++kD;
-         for (; UD < xD && kD >= 128;) JD[UD++] = 128 + (127 & kD), kD >>>= 7;
-         if (UD >= xD) throw new Error("RLE buffer overflow");
-         for (JD[UD++] = kD, FD >>>= 0; UD < xD && FD >= 128;) JD[UD++] = 128 + (127 & FD), FD >>>= 7;
-         if (UD >= xD) throw new Error("RLE buffer overflow");
-         JD[UD++] = FD
- ... (1915 more removed lines; see GitHub link above)
+     function LI() {
+       const {
+         t: II
+       } = (0, mI.D)(), [JI] = (0, pI.useState)(kI);
+       return (0, pI.useEffect)((() => eI), []), (0, DI.jsxs)(wI.c, {
+         children: [(0, DI.jsxs)("main", {
+           className: "GiftCardPageBody GiftCardRedeemPage",
+           children: [(0, DI.jsx)("header", {
+             className: "GiftCardPageHeader",
+             children: (0, DI.jsx)("h1", {
+               className: "FullyFancyText",
+               children: II("giftCard:heading")
```

#### 7. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3618-L4245` → after: `L44-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L44-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/333.js#L44-L51) · [Before (L3618-L4245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/333.js#L3618-L4245)

```diff
-           }
-           get _panningMouseButton() {
-             return this._panningMouseButtonInternal
-           }
-           set _panningMouseButton(DD) {
-             this._panningMouseButtonInternal = DD;
-             const JD = this.movement.input.getEntry("pointer", "pan", {
-               modifiers: {}
-             });
-             JD && (JD.button = DD)
-           }
-           get isInterpolating() {
-             return this._isInterpolating
-           }
-           get bouncingBehavior() {
-             return this._bouncingBehavior
- ... (612 more removed lines; see GitHub link above)
+           }), (0, DI.jsx)(uI.d, {
+             level: 2,
+             surface: "panel",
+             className: "GiftCardRedeemPanel",
+             children: (0, DI.jsx)(PI.e, {
+               initialCode: JI,
+               onSpend: () => {
+                 (0, MI.navigatePreserveSearch)(rI.j)
```

#### 8. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4247-L4782` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/333.js#L53-L56) · [Before (L4247-L4782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/333.js#L4247-L4782)

```diff
-             },
-             metadata: xD
-           }, NJ, aJ), (0, sD.h)(null, null, PD, {
-             kind: "field",
-             name: "restoreStateInterpolationFactor",
-             static: !1,
-             private: !1,
-             access: {
-               has: DD => "restoreStateInterpolationFactor" in DD,
-               get: DD => DD.restoreStateInterpolationFactor,
-               set: (DD, JD) => {
-                 DD.restoreStateInterpolationFactor = JD
-               }
-             },
-             metadata: xD
-           }, RJ, HJ), xD && Object.defineProperty(DD, Symbol.metadata, {
- ... (520 more removed lines; see GitHub link above)
+             })
+           })]
+         }), (0, DI.jsx)(EI.PopupHost, {}), gI.b]
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4785-L4815` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/333.js#L59) · [Before (L4785-L4815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/333.js#L4785-L4815)

```diff
-   45712: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => kD.g
-     });
-     var kD = FD(45703);
-     (0, kD.e)()
-   },
-   45719: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => kD.e
-     });
-     var kD = FD(43655);
-     (0, kD.f)()
-   },
-   45672: (DD, JD, FD) => {
-     (0, FD(43739).e)()
- ... (15 more removed lines; see GitHub link above)
+   42815: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L4)

```diff
-   43442: (DD, JD, FD) => {
+   42941: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L6-L9)

```diff
-       e: () => dD,
-       f: () => hD,
-       h: () => pD,
-       k: () => uD
+       d: () => MI
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L11-L14` → after: `L8-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L8-L40) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L11-L14)

```diff
-     var kD = FD(43222),
-       sD = FD(43127),
-       UD = FD(43364),
-       xD = FD(43260);
+     var pI = iI(7359);
+     const rI = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+ 
+     function mI(II) {
+       return new Promise(((JI, iI) => {
+         II.onsuccess = () => {
+           JI(II.result)
+         }, II.onerror = () => {
+           iI(II.error)
+         }
+       }))
+     }
+ 
+     function EI(II) {
+       return new Promise(((JI, iI) => {
+         II.oncomplete = () => {
+ ... (17 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L16-L45` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L42-L43) · [Before (L16-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L16-L45)

```diff
-       get qP() {
-         return this._isDisposed
-       }
-       constructor(DD, JD, FD) {
-         let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           UD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           dD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           uD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           pD = arguments.length > 7 ? arguments[7] : void 0,
-           zD = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, xD.b)(), DD && DD.pW ? this._engine = DD.pW().vG() : this._engine = DD, this._updatable = FD, this._instanced = dD, this._divisor = pD || 1, this._label = zD, JD instanceof kD.c ? (this._data = null, this._buffer = JD) … [truncated]
-       }
-       createVertexBuffer(DD, JD, FD, kD, sD) {
-         let UD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           xD = arguments.length > 6 ? arguments[6] : void 0;
-         const dD = UD ? JD : JD * Float32Array.BYTES_PER_ELEMENT,
- ... (14 more removed lines; see GitHub link above)
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
```

#### 5. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L47-L49` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L45-L46) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L47-L49)

```diff
-       create() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         !DD && this._buffer || (DD = DD || this._data, DD && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, DD), this._data = DD) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(DD, this._label), this._data = DD … [truncated]
+       get working() {
+         return !this.failed
```

#### 6. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L51-L56` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L48-L52) · [Before (L51-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L51-L56)

```diff
-       _rebuild() {
-         if (this._data) this._buffer = null, this.create(this._data);
-         else {
-           if (!this._buffer) return;
-           if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
-           sD.b.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
```

#### 7. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L59-L70` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L55-L58) · [Before (L59-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L59-L70)

```diff
-       update(DD) {
-         this.create(DD)
-       }
-       updateDirectly(DD, JD, FD) {
-         let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, DD, kD ? JD : JD * Float32Array.BYTES_PER_ELEMENT, FD ? FD * this.byteStride : void 0), this._data = 0 === JD && void 0 === FD ? DD : null)
-       }
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
-       }
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
+       putRecording(II) {
+         this.write(["recordings"], (JI => {
+           JI.objectStore("recordings").put(II)
+         }))
```

#### 8. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L72-L75` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L60-L67) · [Before (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L72-L75)

```diff
-     }
-     class uD {
-       get qP() {
-         return this._isDisposed
+       putVideoSequence(II, JI, iI) {
+         this.write(["recordings", "videoSequences"], (pI => {
+           pI.objectStore("recordings").put(II), pI.objectStore("videoSequences").put({
+             recordingId: II.recordingId,
+             segmentId: JI,
+             sequence: iI
+           })
+         }))
```

#### 9. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L77-L78` → after: `L69-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L69-L74) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L77-L78)

```diff
-       get instanceDivisor() {
-         return this._instanceDivisor
+       appendVideo(II, JI) {
+         this.write(["videoHeaders", "videoChunks"], (iI => {
+           iI.objectStore("videoHeaders").put(II);
+           const pI = iI.objectStore("videoChunks");
+           for (const II of JI) pI.put(II)
+         }))
```

#### 10. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L80-L82` → after: `L76-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L76-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L76-L85) · [Before (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L80-L82)

```diff
-       set instanceDivisor(DD) {
-         const JD = 0 != DD;
-         this._instanceDivisor = DD, JD !== this._instanced && (this._instanced = JD, this._computeHashCode())
+       putVideoProgress(II, JI) {
+         this.write(["videoProgress", "videoChunks"], (iI => {
+           if (iI.objectStore("videoProgress").put(II), JI > 0) {
+             const {
+               recordingId: pI,
+               segmentId: rI
+             } = II;
+             iI.objectStore("videoChunks").delete(IDBKeyRange.bound([pI, rI, 0], [pI, rI, JI], !1, !0))
+           }
+         }))
```

#### 11. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L84-L86` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L87-L90) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L84-L86)

```diff
-       get _maxVerticesCount() {
-         const DD = this.getData();
-         return DD ? Array.isArray(DD) ? DD.length / (this.byteStride / 4) - this.byteOffset / 4 : (DD.byteLength - this.byteOffset) / this.byteStride : 0
+       removeVideoChunks(II, JI) {
+         this.write(["videoChunks"], (iI => {
+           iI.objectStore("videoChunks").delete(wI(II, JI))
+         }))
```

#### 12. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L88-L98` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L92-L95) · [Before (L88-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L88-L98)

```diff
-       constructor(DD, JD, FD, kD, sD, xD, jD, tD, eD, yD) {
-         let hD, rD = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
-           GD = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
-           BD = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
-           LD = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
-         if (this._isDisposed = !1, this.engine = DD, "object" === typeof kD && null !== kD ? (hD = kD.updatable ?? !1, sD = kD.postponeInternalCreation, xD = kD.stride, jD = kD.instanced, tD = kD.offset, eD = kD.size, yD = kD.type, rD = kD.normalized ?? !1, GD = kD.useBytes ?? !1 … [truncated]
-           const DD = this.getData();
-           this.type = DD ? zD(DD) : uD.FLOAT
-         } else this.type = yD;
-         const SD = (0, UD.q)(this.type);
-         GD ? (this._size = eD || (xD ? xD / SD : pD(FD)), this.byteStride = xD || this._buffer.byteStride || this._size * SD, this.byteOffset = tD || 0) : (this._size = eD || xD || pD(FD), this.byteStride = xD ? xD * SD : this._buffer.byteStride || this._size * SD, this.byteOffse … [truncated]
+       removeVideo(II, JI) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (iI => {
+           iI.objectStore("videoHeaders").delete([II, JI]), iI.objectStore("videoChunks").delete(wI(II, JI)), iI.objectStore("videoSequences").delete([II, JI]), iI.objectStore("videoProgress").delete([II, JI])
+         }))
```

#### 13. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L100-L120` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L97-L100) · [Before (L100-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L100-L120)

```diff
-       static _GetTypeHashIndex(DD) {
-         switch (DD) {
-           case uD.BYTE:
-             return 0;
-           case uD.UNSIGNED_BYTE:
-             return 1;
-           case uD.SHORT:
-             return 2;
-           case uD.UNSIGNED_SHORT:
-             return 3;
-           case uD.INT:
-             return 4;
-           case uD.UNSIGNED_INT:
-             return 5;
-           case uD.FLOAT:
-             return 6;
- ... (5 more removed lines; see GitHub link above)
+       putTelemetry(II) {
+         this.write(["telemetry"], (JI => {
+           JI.objectStore("telemetry").put(II)
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L122-L123` → after: `L102-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L102-L105) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L122-L123)

```diff
-       _computeHashCode() {
-         this.hashCode = (uD._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
+       removeTelemetry(II, JI) {
+         this.write(["telemetry"], (iI => {
+           iI.objectStore("telemetry").delete([II, JI])
+         }))
```

#### 15. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L125-L126` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L107-L110) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L125-L126)

```diff
-       _rebuild() {
-         this._buffer?._rebuild()
+       putDom(II) {
+         this.write(["dom"], (JI => {
+           JI.objectStore("dom").put(II)
+         }))
```

#### 16. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L128-L129` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L112-L119) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L128-L129)

```diff
-       getKind() {
-         return this._kind
+       queueDom(II, JI, iI) {
+         this.write(["recordings", "dom", "domTail"], (pI => {
+           pI.objectStore("recordings").put(II), pI.objectStore("dom").put(JI), pI.objectStore("domTail").delete(wI(JI.recordingId, iI))
+         }), (pI => {
+           console.warn(`Session replay couldn't journal page recording chunk ${JI.sequence}; a closing tab may lose it.`, pI), this.write(["recordings", "domTail"], (pI => {
+             pI.objectStore("recordings").put(II), pI.objectStore("domTail").delete(wI(JI.recordingId, iI))
+           }))
+         }))
```

#### 17. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L131-L132` → after: `L121-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L121-L124) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L131-L132)

```diff
-       isUpdatable() {
-         return this._buffer.isUpdatable()
+       putDomTail(II) {
+         this.tailRecordings.add(II.recordingId), this.write(["domTail"], (JI => {
+           JI.objectStore("domTail").put(II)
+         }))
```

#### 18. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L134-L135` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L126-L129) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L134-L135)

```diff
-       getData() {
-         return this._buffer.getData()
+       removeDomTail(II, JI) {
+         this.write(["domTail"], (iI => {
+           iI.objectStore("domTail").delete(wI(II, JI))
+         }))
```

#### 19. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L137-L139` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L131-L134) · [Before (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L137-L139)

```diff
-       getFloatData(DD, JD) {
-         const FD = this.getData();
-         return FD ? (0, UD.o)(FD, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, DD, JD) : null
+       removeDom(II, JI) {
+         this.write(["dom"], (iI => {
+           iI.objectStore("dom").delete([II, JI])
+         }))
```

#### 20. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L141-L142` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L136-L139) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L141-L142)

```diff
-       getBuffer() {
-         return this._buffer.getBuffer()
+       putTimeline(II) {
+         this.write(["timeline"], (JI => {
+           JI.objectStore("timeline").put(II)
+         }))
```

#### 21. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L144-L145` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L141-L145) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L144-L145)

```diff
-       getWrapperBuffer() {
-         return this._buffer
+       removeTimeline(II, JI) {
+         0 !== JI.length && this.write(["timeline"], (iI => {
+           const pI = iI.objectStore("timeline");
+           for (const rI of JI) pI.delete([II, rI])
+         }))
```

#### 22. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L147-L148` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L147-L149) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L147-L148)

```diff
-       getStrideSize() {
-         return this.byteStride / (0, UD.q)(this.type)
+       async listRecordings() {
+         const II = await this.open();
+         return await mI(II.transaction("recordings", "readonly").objectStore("recordings").getAll())
```

#### 23. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L150-L151` → after: `L151-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L151-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L151-L171) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L150-L151)

```diff
-       akD() {
-         return this.byteOffset / (0, UD.q)(this.type)
+       async read(II) {
+         const JI = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
+           iI = gI(II.recordingId),
+           pI = II => mI(JI.objectStore(II).getAll(iI)),
+           [rI, EI, wI, MI, uI, xI, kI, eI] = await Promise.all([pI("videoHeaders"), pI("videoChunks"), pI("videoSequences"), pI("videoProgress"), pI("telemetry"), pI("dom"), pI("domTail"), pI("timeline")]);
+         return {
+           recording: II,
+           telemetry: uI,
+           dom: xI,
+           domTails: kI,
+           timeline: eI,
+           video: rI.map((II => {
+             var JI, iI, pI;
+             return {
+               header: II,
+               sequence: null !== (JI = null === (iI = wI.find((JI => JI.segmentId === II.segmentId))) || void 0 === iI ? void 0 : iI.sequence) && void 0 !== JI ? JI : null,
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L153-L154` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L173-L177) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L153-L154)

```diff
-       getSize() {
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, UD.q)(this.type) : this._size
+       async deleteRecording(II) {
+         const JI = (await this.open()).transaction([...rI], "readwrite");
+         JI.objectStore("recordings").delete(II);
+         for (const iI of rI.slice(1)) JI.objectStore(iI).delete(gI(II));
+         await EI(JI)
```

#### 25. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L156-L157` → after: `L179-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L179-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L179-L208) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L156-L157)

```diff
-       getIsInstanced() {
-         return this._instanced
+       async forgetSent(II, JI) {
+         const iI = (await this.open()).transaction([...rI], "readwrite"),
+           {
+             recordingId: pI
+           } = II;
+         iI.objectStore("recordings").put(II);
+         for (const rI of JI.videoSegmentIds) iI.objectStore("videoHeaders").delete([pI, rI]), iI.objectStore("videoChunks").delete(wI(pI, rI)), iI.objectStore("videoSequences").delete([pI, rI]), iI.objectStore("videoProgress").delete([pI, rI]);
+         for (const rI of JI.telemetrySequences) iI.objectStore("telemetry").delete([pI, rI]);
+         for (const rI of JI.domSequences) iI.objectStore("dom").delete([pI, rI]);
+         for (const rI of JI.domTailChunks) iI.objectStore("domTail").delete(wI(pI, rI));
+         for (const rI of JI.timelineUuids) iI.objectStore("timeline").delete([pI, rI]);
+         await EI(iI)
+       }
+       write(II, JI) {
+         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : II => {
+           this.fail(II)
+ ... (14 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L159-L160` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L210-L211) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L159-L160)

```diff
-       getInstanceDivisor() {
-         return this._instanceDivisor
+       fail(II) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", II), this.dropTails())
```

#### 27. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L162-L163` → after: `L213-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L213-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L213-L224) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L162-L163)

```diff
-       create(DD) {
-         this._buffer.create(DD), this._alignBuffer()
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const II = II => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", II)
+         };
+         try {
+           const JI = this.db.transaction(["domTail"], "readwrite");
+           for (const II of this.tailRecordings) JI.objectStore("domTail").delete(gI(II));
+           EI(JI).catch(II)
+         } catch (JI) {
+           II(JI)
+         }
```

#### 28. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L165-L166` → after: `L226-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L226-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L226-L262) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L165-L166)

```diff
-       update(DD) {
-         this._buffer.update(DD), this._alignBuffer()
+       open() {
+         return this.opening ??= new Promise(((II, JI) => {
+           const iI = indexedDB.open(pI.g, 5);
+           iI.onupgradeneeded = II => {
+             const JI = iI.result;
+             II.oldVersion < 1 && (JI.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), JI.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), JI.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), JI.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), JI.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+             })), II.oldVersion < 2 && JI.createObjectStore("videoProgress", {
+ ... (21 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L168-L170` → after: `L264-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L264-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L264-L309) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L168-L170)

```diff
-       updateDirectly(DD, JD) {
-         let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._buffer.updateDirectly(DD, JD, void 0, FD), this._alignBuffer()
+     }
+   },
+   42894: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => wI,
+       g: () => mI,
+       h: () => gI
+     });
+     var pI = iI(42882);
+     const rI = new TextEncoder;
+ 
+     function mI(II, JI) {
+       return new Blob([rI.encode(`${JSON.stringify(II)}\n`), JI], {
+         type: "text/plain"
+       })
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L172-L173` → after: `L311-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L311-L318) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L172-L173)

```diff
-       dispose() {
-         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       beacon(II, JI, iI, pI) {
+         if (this.goesDirect(JI, iI)) return null;
+         const rI = mI({
+           token: this.token,
+           contentType: iI,
+           target: II
+         }, JI);
+         return pI.sendUploadBeacon(this.relay.url, rI, rI.size)
```

#### 31. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L175-L178` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L320-L321) · [Before (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L175-L178)

```diff
-       forEach(DD, JD) {
-         (0, UD.i)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, DD, this.normalized, ((DD, FD) => {
-           for (let kD = 0; kD < this._size; kD++) JD(DD[kD], FD + kD)
-         }))
+       goesDirect(II, JI) {
+         return this.refused || this.nowMs() < this.skipUntilMs || II.byteLength > this.relay.maxBytes || "video/mp4" === JI
```

#### 32. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L184-L204` → after: `L326-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L326-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L326-L334) · [Before (L184-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L184-L204)

```diff
-       switch (DD) {
-         case uD.UVKind:
-         case uD.UV2Kind:
-         case uD.UV3Kind:
-         case uD.UV4Kind:
-         case uD.UV5Kind:
-         case uD.UV6Kind:
-           return 2;
-         case uD.NormalKind:
-         case uD.PositionKind:
-           return 3;
-         case uD.ColorKind:
-         case uD.ColorInstanceKind:
-         case uD.MatricesIndicesKind:
-         case uD.MatricesIndicesExtraKind:
-         case uD.MatricesWeightsKind:
- ... (5 more removed lines; see GitHub link above)
+       return void 0 === (null === II || void 0 === II ? void 0 : II.relay) ? null : new EI(II.token, II.relay)
+     }
+     class wI {
+       constructor() {
+         this.relays = new Map
+       }
+       for (II) {
+         let JI = this.relays.get(II.recordingId);
+         return void 0 === JI && (JI = gI(II.partJoiner), this.relays.set(II.recordingId, JI)), JI
```

#### 33. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L209` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L350) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L209)

```diff
-       return DD instanceof Int8Array ? uD.BYTE : DD instanceof Uint8Array ? uD.UNSIGNED_BYTE : DD instanceof Int16Array ? uD.SHORT : DD instanceof Uint16Array ? uD.UNSIGNED_SHORT : DD instanceof Int32Array ? uD.INT : DD instanceof Uint32Array ? uD.UNSIGNED_INT : uD.FLOAT
+       return 6e4 + Math.ceil(II / 16384 * 1e3)
```

#### 34. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L212-L213` → after: `L353-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L353-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L353-L362) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L212-L213)

```diff
-     function jD(DD) {
-       return (0, UD.q)(DD)
+     function wI(II, JI, iI) {
+       const rI = new FormData;
+       let mI = JI.byteLength + EI;
+       for (const [EI, gI] of Object.entries(II.fields)) rI.append(EI, gI), mI += (0, pI.k)(EI) + (0, pI.k)(gI);
+       return rI.append("file", new Blob([JI], {
+         type: iI
+       })), {
+         form: rI,
+         byteLength: mI
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L216-L219` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L365-L366) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L216-L219)

```diff
-     function tD(DD, JD, FD, kD, sD, xD, dD, uD) {
-       (0, UD.i)(DD, JD, FD, kD, sD, xD, dD, ((DD, JD) => {
-         for (let FD = 0; FD < kD; FD++) uD(DD[FD], JD + FD)
-       }))
+     function MI(II, JI, iI) {
+       return new mI.c(`Segment ${II} failed with ${JI}${null===iI?"":` (${iI})`}`, JI, iI)
```

#### 36. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L222-L223` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L369-L370) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L222-L223)

```diff
-     function eD(DD, JD, FD, kD, sD, xD, dD, uD) {
-       return (0, UD.o)(DD, JD, FD, kD, sD, xD, dD, uD)
+     function uI(II) {
+       if (II < 200 || II > 299) throw MI("POST", II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 37. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L228-L229` → after: `L373-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L373-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L373-L480) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L228-L229)

```diff
-     function hD() {
-       yD || (yD = !0, uD.DeduceStride = pD, uD.GetDataType = zD, uD.GetTypeByteLength = jD, uD.ForEach = tD, uD.GetFloatData = eD)
+     function xI(II, JI) {
+       if ((II < 200 || II > 299) && (!JI || 412 !== II)) throw MI("PUT", II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }
+     async function kI(II) {
+       var JI, iI;
+       if (II.ok) return null;
+       let pI;
+       try {
+         pI = await II.text()
+       } catch (rI) {
+         return console.warn("Session replay couldn't read storage's error answer", rI), null
+       }
+       return null !== (JI = null === (iI = /<Code>([^<]+)<\/Code>/.exec(pI)) || void 0 === iI ? void 0 : iI[1]) && void 0 !== JI ? JI : null
+     }
+     class eI {
+       constructor(II) {
+ ... (92 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L232` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L483) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L232)

```diff
-   43364: (DD, JD, FD) => {
+   42857: (II, JI, iI) => {
```

#### 39. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L234-L239` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L485) · [Before (L234-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L234-L239)

```diff
-       e: () => jD,
-       i: () => uD,
-       l: () => tD,
-       o: () => pD,
-       q: () => dD,
-       r: () => zD
+       c: () => EI
```

#### 40. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L241-L242` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L487-L488) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L241-L242)

```diff
-     var kD = FD(43127),
-       sD = FD(43370);
+     var pI = iI(41562),
+       rI = iI.n(pI);
```

#### 41. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L244-L260` → after: `L490-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L490-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L490-L526) · [Before (L244-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L244-L260)

```diff
-     function UD(DD, JD, FD, kD) {
-       switch (JD) {
-         case 5120: {
-           let JD = DD.getInt8(FD);
-           return kD && (JD = Math.max(JD / 127, -1)), JD
-         }
-         case 5121: {
-           let JD = DD.getUint8(FD);
-           return kD && (JD /= 255), JD
-         }
-         case 5122: {
-           let JD = DD.getInt16(FD, !0);
-           return kD && (JD = Math.max(JD / 32767, -1)), JD
-         }
-         case 5123: {
-           let JD = DD.getUint16(FD, !0);
- ... (1 more removed lines; see GitHub link above)
+     function mI() {
+       return rI()('(()=>{var II={12:(II,JI,iI)=>{function pI(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function rI(II){return II instanceof Uint8Array&&(!pI()||!Buffer.isBuffer(II))}function mI(II){return II  … [truncated]
+     }
+     class EI {
+       constructor() {
+         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = II, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(II) {
+         return new Promise(((JI, iI) => {
+           var pI;
+           const rI = null !== (pI = this.worker) && void 0 !== pI ? pI : this.start();
+           if (null === rI) return void iI(this.failure);
+           const mI = this.nextId++;
+           this.waiting.set(mI, {
+             resolve: JI,
+ ... (21 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L262-L271` → after: `L528-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L528-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L528-L542) · [Before (L262-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L262-L271)

```diff
-         case 5131:
-           return (0, sD.c)(DD.getUint16(FD, !0));
-         case 5124:
-           return DD.getInt32(FD, !0);
-         case 5125:
-           return DD.getUint32(FD, !0);
-         case 5126:
-           return DD.getFloat32(FD, !0);
-         default:
-           throw new Error(`Invalid component type ${JD}`)
+         return this.worker.onmessage = II => {
+           const {
+             id: JI,
+             bytes: iI,
+             inflatedBytes: pI
+           } = II.data, rI = this.waiting.get(JI);
+           this.waiting.delete(JI), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === rI || void 0 === rI || rI.resolve({
+             bytes: iI,
+             inflatedBytes: pI
+           })
+         }, this.worker.onerror = II => {
+           this.broke(II.message || "it didn't load")
+         }, this.worker.onmessageerror = () => {
+           this.broke("a reply couldn't be read")
+         }, this.worker
```

#### 43. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L273-L302` → after: `L544-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L544-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L544-L564) · [Before (L273-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L273-L302)

```diff
-     }
- 
-     function xD(DD, JD, FD, kD, UD) {
-       switch (JD) {
-         case 5120:
-           kD && (UD = Math.round(127 * UD)), DD.setInt8(FD, UD);
-           break;
-         case 5121:
-           kD && (UD = Math.round(255 * UD)), DD.setUint8(FD, UD);
-           break;
-         case 5122:
-           kD && (UD = Math.round(32767 * UD)), DD.setInt16(FD, UD, !0);
-           break;
-         case 5123:
-           kD && (UD = Math.round(65535 * UD)), DD.setUint16(FD, UD, !0);
-           break;
- ... (14 more removed lines; see GitHub link above)
+       startWatchdog() {
+         const II = performance.now();
+         return setTimeout((() => {
+           if (!this.rearmed && performance.now() - II > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
+           this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
+         }), this.quietMs)
+       }
+       stopWatchdog() {
+         this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
+       }
+       broke(II) {
+         console.warn(`Session replay: page recording worker failed, packing on the main thread: ${II}`), this.fail(new Error(`page recording worker failed: ${II}`))
+       }
+       fail(II) {
+         var JI;
+         this.failure ??= II, this.stopWatchdog(), null === (JI = this.worker) || void 0 === JI || JI.terminate(), this.worker = null;
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L307-L320` → after: `L575-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L575-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L575-L578) · [Before (L307-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L307-L320)

```diff
-       switch (DD) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${DD}'`)
+       const JI = (new TextEncoder).encode(II);
+       return {
+         bytes: (0, pI.e)(JI),
+         inflatedBytes: JI.byteLength
```

#### 45. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L324-L343` → after: `L603-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L603-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L603-L610) · [Before (L324-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L324-L343)

```diff
-     function uD(DD, JD, FD, kD, sD, uD, pD, zD) {
-       const jD = new Array(kD),
-         tD = new Array(kD);
-       if (DD instanceof Array) {
-         let sD = JD / 4;
-         const UD = FD / 4;
-         for (let JD = 0; JD < uD; JD += kD) {
-           for (let JD = 0; JD < kD; JD++) jD[JD] = tD[JD] = DD[sD + JD];
-           zD(tD, JD);
-           for (let JD = 0; JD < kD; JD++) jD[JD] !== tD[JD] && (DD[sD + JD] = tD[JD]);
-           sD += UD
-         }
-       } else {
-         const eD = ArrayBuffer.isView(DD) ? new DataView(DD.buffer, DD.byteOffset, DD.byteLength) : new DataView(DD),
-           yD = dD(sD);
-         for (let DD = 0; DD < uD; DD += kD) {
- ... (4 more removed lines; see GitHub link above)
+     function EI() {
+       return {
+         segmentUploadUrl: `${mI.clientSideServerUrls.indexUrl}${pI.p}`,
+         manifestUrl: `${mI.clientSideServerUrls.indexUrl}${pI.k}`,
+         timeline: {
+           url: `${mI.clientSideServerUrls.indexUrl}${rI.l}`,
+           maxEvents: rI.d,
+           maxBodyBytes: rI.c
```

#### 46. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L348-L355` → after: `L624-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L624-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L624-L629) · [Before (L348-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L348-L355)

```diff
-     function pD(DD, JD, FD, sD, UD, xD, pD, zD) {
-       const jD = JD * dD(FD),
-         tD = pD * JD;
-       if (5126 !== FD || UD !== jD) {
-         const kD = new Float32Array(tD);
-         return uD(DD, sD, UD, JD, FD, tD, xD, ((DD, FD) => {
-           for (let sD = 0; sD < JD; sD++) kD[FD + sD] = DD[sD]
-         })), kD
+     function mI(II) {
+       return (new TextEncoder).encode(II).byteLength
+     }
+     const EI = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
```

#### 47. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L357-L364` → after: `L631-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L631-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L631-L646) · [Before (L357-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L357-L364)

```diff
-       if (!(DD instanceof Array || DD instanceof Float32Array) || 0 !== sD || DD.length !== tD) {
-         if (DD instanceof Array) {
-           const JD = sD / 4;
-           return DD.slice(JD, JD + tD)
-         }
-         if (ArrayBuffer.isView(DD)) {
-           const JD = DD.byteOffset + sD;
-           return 0 !== (3 & JD) && (kD.b.Warn("Float array must be aligned to 4-bytes border"), zD = !0), zD ? new Float32Array(DD.buffer.slice(JD, JD + tD * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(DD.buffer, JD, tD)
+       async fetch(II, JI, iI, rI, mI) {
+         if (this.inFlightBytes + iI > 49152) return await fetch(II, JI);
+         this.inFlightBytes += iI, this.countLabel(rI, 1), null === mI || void 0 === mI || mI(!0);
+         const EI = () => {
+           this.inFlightBytes -= iI, this.countLabel(rI, -1)
+         };
+         let gI;
+         try {
+           gI = await fetch(II, {
+             ...JI,
+             keepalive: !0
+           })
+         } catch (MI) {
+           var wI;
+           if (EI(), null !== (wI = JI.signal) && void 0 !== wI && wI.aborted || (0, pI.b)()) throw MI;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", MI), null === mI || void 0 === mI || mI(!1), await fetch(II, JI)
```

#### 48. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L366` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L648) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L366)

```diff
-         return new Float32Array(DD, sD, tD)
+         return EI(), gI
```

#### 49. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L368-L407` → after: `L650-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L650-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L650-L652) · [Before (L368-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L368-L407)

```diff
-       return zD ? DD.slice() : DD
-     }
- 
-     function zD(DD, JD, FD, sD, UD, xD, pD) {
-       const zD = dD(FD),
-         jD = function(DD) {
-           switch (DD) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
- ... (24 more removed lines; see GitHub link above)
+       isInFlight(II) {
+         var JI;
+         return (null !== (JI = this.inFlightLabels.get(II)) && void 0 !== JI ? JI : 0) > 0
```

#### 50. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L409-L420` → after: `L654-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L654-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L654-L670) · [Before (L409-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L409-L420)

```diff
-       let eD, yD = sD;
-       ArrayBuffer.isView(DD) ? (eD = DD.buffer, yD += DD.byteOffset) : eD = DD;
-       if (yD + (xD - 1) * UD + JD * zD > eD.byteLength) throw new Error("Last accessed byte is out of bounds.");
-       const hD = JD * zD;
-       if (UD < hD) throw new Error("Byte stride cannot be smaller than the component's byte size.");
-       if (UD !== hD) {
-         const DD = new jD(tD),
-           FD = new Uint8Array(eD, yD),
-           kD = new Uint8Array(DD.buffer),
-           sD = JD * zD;
-         for (let JD = 0, dD = 0, uD = 0; JD < xD; JD++, dD += UD, uD += sD) kD.set(FD.subarray(dD, dD + sD), uD);
-         return DD
+       sendBeacon(II, JI) {
+         const iI = mI(JI);
+         return !(this.inFlightBytes + iI > 57344) && this.beaconSent(navigator.sendBeacon(II, new Blob([JI], {
+           type: "text/plain"
+         })), iI)
+       }
+       sendUploadBeacon(II, JI, iI) {
+         return !(this.inFlightBytes + iI > 40960) && this.beaconSent(navigator.sendBeacon(II, JI), iI)
+       }
+       countLabel(II, JI) {
+         var iI;
+         void 0 !== II && this.inFlightLabels.set(II, (null !== (iI = this.inFlightLabels.get(II)) && void 0 !== iI ? iI : 0) + JI)
+       }
+       beaconSent(II, JI) {
+         return II && (this.inFlightBytes += JI, setTimeout((() => {
+           this.inFlightBytes -= JI
+ ... (1 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L453` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L674) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L453)

```diff
-   43222: (DD, JD, FD) => {
+   42884: (II, JI, iI) => {
```

#### 52. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L455` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L676) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L455)

```diff
-       c: () => kD
+       e: () => EI
```

#### 53. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L457-L462` → after: `L678-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L678-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L678-L698) · [Before (L457-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L457-L462)

```diff
-     class kD {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = kD._Counter++
+     var pI = iI(42882),
+       rI = iI(1592);
+     const mI = 6e4;
+     async function EI(II, JI) {
+       const iI = JSON.stringify(JI);
+       try {
+         const JI = await pI.h.fetch(II, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+           body: iI,
+           signal: (0, rI.v)(mI)
+         }, (0, pI.k)(iI));
+         return await async function(II) {
+           if (!II.ok) return 413 === II.status ? "refused" : "retryLater";
+ ... (5 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L467` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L702) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L467)

```diff
-   43521: (DD, JD, FD) => {
+   42887: (II, JI, iI) => {
```

#### 55. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L469` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L704-L705) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L469)

```diff
-       b: () => hD
+       d: () => gI,
+       h: () => wI
```

#### 56. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L471-L1165` → after: `L707-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L707-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L707-L743) · [Before (L471-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L471-L1165)

```diff
-     var kD = FD(43307),
-       sD = FD(43310),
-       UD = FD(43410),
-       xD = FD(43112),
-       dD = FD(43276),
-       uD = FD(43528),
-       pD = FD(43127),
-       zD = FD(43163),
-       jD = FD(43532),
-       tD = FD(43487),
-       eD = FD(43252),
-       yD = FD(43329);
-     let hD = (() => {
-       var DD;
-       let JD, FD, hD, rD, GD, BD, LD, SD, fD, nD, qD, ID, cD, CD, ZD, VD, bD, TD, iD = uD.d,
-         mD = [],
- ... (679 more removed lines; see GitHub link above)
+     var pI = iI(42882);
+     const rI = 16384,
+       mI = 100,
+       EI = (0, pI.k)(',"domSegments":[]');
+ 
+     function gI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rI;
+       const {
+         domSegments: gI,
+         ...wI
+       } = II.manifest, MI = () => ({
+         ...II,
+         manifest: {
+           ...wI,
+           videoSegments: [],
+           telemetrySegments: [],
+ ... (21 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1168-L1220` → after: `L747-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L747-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L747-L771) · [Before (L1168-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L1168-L1220)

```diff
-   },
-   43539: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => sD
-     });
-     var kD = FD(43276);
-     class sD {
-       constructor(DD, JD, FD) {
-         this._cameraPosition = JD, this._behavior = FD, this.activeInput = !1, this.speed = 1, this.HkD = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
-       }
-       computeCurrentFrameDeltas() {
-         const DD = this._scene.vG().getDeltaTime(),
-           JD = this._getEffectiveDeltaMs(DD);
-         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
-         this.panDeltaCurrentFrame.JQ(0), this.rotationDeltaCurrentFrame.JQ(0), this.zoomDeltaCurrentFrame = 0;
-         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.LFD(this._calculateCurrentVelocity(this._p … [truncated]
- ... (37 more removed lines; see GitHub link above)
+ 
+     function wI(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rI;
+       return gI(II, function(II) {
+         var JI;
+         return [...II.creatorGrants.map((II => ({
+           list: "creatorGrants",
+           value: II
+         }))), ...II.manifest.games.map((II => ({
+           list: "games",
+           value: II
+         }))), ...II.manifest.videoSegments.map((II => ({
+           list: "videoSegments",
+           value: II
+         }))), ...II.manifest.telemetrySegments.map((II => ({
+           list: "telemetrySegments",
+ ... (9 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1222` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L773) · [Before (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L1222)

```diff
-       }
+       }))
```

#### 59. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1225` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L776) · [Before (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L1225)

```diff
-   43545: (DD, JD, FD) => {
+   42898: (II, JI, iI) => {
```

#### 60. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1227` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L778) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L1227)

```diff
-       d: () => kD
+       c: () => pI
```

#### 61. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1229` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L780) · [Before (L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L1229)

```diff
-     class kD {
+     class pI extends Error {
```

#### 62. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1231-L1335` → after: `L782-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L782-L783) · [Before (L1231-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L1231-L1335)

```diff
-         this.inputMap = [], this.handlers = DD, this._createDefaultEntries = JD, this.resetInputMap()
-       }
-       resolveInteraction(DD, JD) {
-         for (const FD of this.inputMap)
-           if (FD.source === DD && this._entryMatches(FD, JD)) return FD;
-         return null
-       }
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
-       }
-       getEntry(DD, JD, FD) {
-         const kD = this.inputMap;
-         for (let sD = 0; sD < kD.length; sD++) {
-           const UD = kD[sD];
-           if (UD.source === DD && UD.interaction === JD && this._entryConditionsMatch(UD, FD)) return UD
-         }
- ... (89 more removed lines; see GitHub link above)
+         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(II), this.status = JI, this.storageCode = iI
```

#### 63. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1339` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L787) · [Before (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L1339)

```diff
-   43516: (DD, JD, FD) => {
+   42876: (II, JI, iI) => {
```

#### 64. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1341` → after: `L789-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L789-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L789-L793) · [Before (L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L1341)

```diff
-       d: () => yD
+       c: () => rI,
+       d: () => mI,
+       g: () => EI,
+       i: () => gI,
+       l: () => pI
```

#### 65. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1343-L1592` → after: `L795-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L795-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L795-L799) · [Before (L1343-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L1343-L1592)

```diff
-     var kD = FD(43307),
-       sD = FD(43310),
-       UD = FD(43521),
-       xD = FD(43276),
-       dD = FD(43283),
-       uD = FD(43537),
-       pD = FD(43539),
-       zD = FD(43545);
-     class jD extends pD.c {
-       constructor(DD, JD, FD) {
-         super(DD, JD, FD), this.input = new zD.d({
-           translate: (DD, JD, FD) => {
-             this.panAccumulatedPixels.x += DD, this.panAccumulatedPixels.y += JD, this.panAccumulatedPixels.z += FD
-           },
-           rotate: (DD, JD) => {
-             this.rotationAccumulatedPixels.x += DD, this.rotationAccumulatedPixels.y += JD
- ... (234 more removed lines; see GitHub link above)
+     const pI = "/index/replay/timeline",
+       rI = 102400,
+       mI = 100,
+       EI = 64,
+       gI = 32768
```

#### 66. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1594` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L801) · [Before (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L1594)

```diff
-   43604: (DD, JD, FD) => {
+   42872: (II, JI, iI) => {
```

#### 67. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1596-L2432` → after: `L803-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L803-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L803-L808) · [Before (L1596-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L1596-L2432)

```diff
-       d: () => kD
-     });
-     class kD {
-       constructor(DD, JD, FD) {
-         this.bu = DD, this.bv = JD, this.distance = FD, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
-       }
-     }
-   },
-   43434: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => UD
-     });
-     var kD = FD(43276),
-       sD = FD(43442);
-     class UD {
-       constructor() {
- ... (821 more removed lines; see GitHub link above)
+       d: () => gI,
+       g: () => wI,
+       k: () => rI,
+       o: () => mI,
+       p: () => pI,
+       s: () => EI
```

#### 68. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L2434-L2640` → after: `L810-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L810-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L810-L812) · [Before (L2434-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L2434-L2640)

```diff
-     class kD {
-       constructor() {
-         this.children = []
-       }
-       isValid(DD) {
-         return !0
-       }
-       process(DD, JD, FD) {
-         let kD = "";
-         if (this.line) {
-           let FD = this.line;
-           const sD = JD.processor;
-           if (sD) {
-             sD.lineProcessor && (FD = sD.lineProcessor(FD, JD.isFragment, JD.processingContext));
-             const kD = JD.processor?.attributeKeywordName ?? "attribute",
-               UD = JD.isFragment && JD.processor?.varyingFragmentKeywordName ? JD.processor?.varyingFragmentKeywordName : !JD.isFragment && JD.processor?.varyingVertexKeywordName ? JD.processor?.varyingVertexKeywordName : "varying";
- ... (191 more removed lines; see GitHub link above)
+     const pI = "/index/replay/segment-upload-url",
+       rI = "/index/replay/manifest";
+     const mI = 65536;
```

#### 69. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L2643-L2674` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L815-L817) · [Before (L2643-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L2643-L2674)

```diff
-       DD.processor && DD.processor.initializeShaders && DD.processor.initializeShaders(DD.processingContext)
-     }
- 
-     function qD(DD, JD, FD, kD) {
-       JD.processor?.preProcessShaderCode && (DD = JD.processor.preProcessShaderCode(DD, JD.isFragment)), iD(DD, JD, (DD => {
-         JD.processCodeAfterIncludes && (DD = JD.processCodeAfterIncludes(JD.isFragment ? "fragment" : "vertex", DD, JD.defines));
-         const sD = function(DD, JD, FD) {
-           let kD = function(DD, JD) {
-             if (JD.processor?.noPrecision) return DD;
-             const FD = JD.shouldUseHighPrecisionShader; - 1 === DD.indexOf("precision highp float") ? DD = FD ? "precision highp float;\n" + DD : "precision mediump float;\n" + DD : FD || (DD = DD.replace("precision highp float", "precision mediump float"));
-             return DD
-           }(DD, JD);
-           if (!JD.processor) return kD;
-           if (0 === JD.processor.shaderLanguage && -1 !== kD.indexOf("#version 3") && (kD = kD.replace("#version 300 es", ""), !JD.processor.parseGLES3)) return kD;
-           const sD = JD.defines,
-             UD = TD(JD, FD);
- ... (16 more removed lines; see GitHub link above)
+       return {
+         count: Math.ceil(II.segmentDurationMs / II.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * II.bitrate / 8 * (II.partDurationMs / 1e3)) + 32768
```

#### 70. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L2677-L30410` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/334.js#L820-L821) · [Before (L2677-L30410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/334.js#L2677-L30410)

```diff
- 
-     function cD(DD) {
-       const JD = /defined\((.+)\)/.exec(DD);
-       if (JD && JD.length) return new uD(JD[1].trim(), "!" === DD[0]);
-       const FD = ["==", "!=", ">=", "<=", "<", ">"];
-       let kD = "",
-         sD = 0;
-       for (kD of FD)
-         if (sD = DD.indexOf(kD), sD > -1) break;
-       if (-1 === sD) return new uD(DD);
-       const UD = DD.substring(0, sD).trim(),
-         xD = DD.substring(sD + kD.length).trim();
-       return new jD(UD, kD, xD)
-     }
- 
-     function CD(DD, JD) {
- ... (27718 more removed lines; see GitHub link above)
+     const gI = 24576,
+       wI = (Math.ceil(gI / 3), 432e5)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/335.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/335.js#L4)

```diff
-   43510: (DD, JD, FD) => {
+   44377: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6` → after: `L6-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/335.js#L6-L25) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/335.js#L6)

```diff
-       e: () => CD
+       B: () => WI,
+       D: () => oI,
+       G: () => jI,
+       I: () => BI,
+       K: () => SI,
+       N: () => bI,
+       R: () => sI,
+       V: () => fI,
+       W: () => VI,
+       _: () => QI,
+       bb: () => RI,
+       c: () => UI,
+       f: () => dI,
+       fb: () => GI,
+       j: () => NI,
+       k: () => lI,
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8-L811` → after: `L27-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L27-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/335.js#L27-L72) · [Before (L8-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/335.js#L8-L811)

```diff
-     var kD = FD(43307),
-       sD = FD(43310),
-       UD = FD(43276),
-       xD = FD(43516),
-       dD = FD(43548),
-       uD = FD(43470),
-       pD = FD(43397);
-     let zD = (() => {
-       var DD;
-       let JD, FD, xD, dD, zD, jD, tD, eD, yD, hD, rD, GD = [],
-         BD = [],
-         LD = [],
-         SD = [],
-         fD = [],
-         nD = [],
-         qD = [],
- ... (788 more removed lines; see GitHub link above)
+     var pI = iI(1928),
+       rI = iI(19),
+       mI = iI(1680),
+       EI = iI(4343),
+       gI = iI(7724),
+       wI = iI(7844),
+       MI = iI(6477);
+     let uI, xI = !1,
+       kI = !1,
+       eI = !1,
+       PI = !1;
+     const DI = 1300,
+       LI = 3e3;
+     let XI = 0,
+       HI = !1,
+       qI = !1,
+ ... (30 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L813-L814` → after: `L74-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/335.js#L74-L78) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/335.js#L813-L814)

```diff
-       addTouch() {
-         return this.add(new BD), this
+     }
+ 
+     function WI(II) {
+       return CI.add(II), () => {
+         CI.delete(II)
```

#### 5. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L816-L817` → after: `L80-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L80-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/335.js#L80-L92) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/335.js#L816-L817)

```diff
-       clear() {
-         super.clear(), this._mouseInput = null
+     }
+ 
+     function GI() {
+       (0, gI.i)(EI.t.Menu, (0, mI.y)() ? 0 : EI.t.Menu)
+     }
+ 
+     function jI() {
+       qI = !1, hI = 0, GI(), RI()
+     }
+ 
+     function oI(II) {
+       return nI.add(II), () => {
+         nI.delete(II)
```

#### 6. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L819-L1033` → after: `L94-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L94-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/335.js#L94-L209) · [Before (L819-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/335.js#L819-L1033)

```diff
-     }(LD = qD.prototype).addDeviceOrientation ?? (LD.addDeviceOrientation = (0, nD.g)("FreeCameraInputsManager", "addDeviceOrientation")), (SD = qD.prototype).addVirtualJoystick ?? (SD.addVirtualJoystick = (0, nD.g)("FreeCameraInputsManager", "addVirtualJoystick")), (fD = qD.prot … [truncated]
-     var ID = FD(43182),
-       cD = FD(43300);
-     let CD = (() => {
-         var DD;
-         let JD, FD, dD, uD, zD = xD.d,
-           jD = [],
-           tD = [],
-           eD = [],
-           yD = [],
-           hD = [],
-           rD = [],
-           GD = [],
-           BD = [];
-         return DD = class extends zD {
-           get angularSensibility() {
- ... (199 more removed lines; see GitHub link above)
+     }
+ 
+     function fI(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+       kI = !1, II !== xI && (xI = II, PI = !1, clearTimeout(uI), eI = !xI && KI, xI ? (HI = !1, qI = !1, hI = 0) : VI() && !KI && (qI = !0), KI = !1, xI && !VI() && zI(), IJ(JI), eI && RI())
+     }
+ 
+     function sI(II) {
+       yI = II
+     }
+ 
+     function tI() {
+       return yI
+     }
+ 
+     function SI(II) {
+ ... (100 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1035` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/335.js#L211) · [Before (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/335.js#L1035)

```diff
-   43737: (DD, JD, FD) => {
+   44191: (II, JI, iI) => {
```

#### 8. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1037-L1038` → after: `L213-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L213-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/335.js#L213-L236) · [Before (L1037-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/335.js#L1037-L1038)

```diff
-       d: () => fD,
-       h: () => ID
+       A: () => FI,
+       E: () => nI,
+       F: () => yI,
+       J: () => AI,
+       K: () => hI,
+       N: () => ZI,
+       O: () => LI,
+       Q: () => CI,
+       T: () => bI,
+       U: () => PI,
+       V: () => oI,
+       Z: () => HI,
+       ab: () => XI,
+       c: () => rI,
+       db: () => qI,
+       g: () => GI,
+ ... (8 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1040-L1052` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/335.js#L238) · [Before (L1040-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/335.js#L1040-L1052)

```diff
-     var kD = FD(43340),
-       sD = FD(43442),
-       UD = FD(43691),
-       xD = FD(43739),
-       dD = FD(43587),
-       uD = FD(43329),
-       pD = FD(43390),
-       zD = FD(43276),
-       jD = FD(43653),
-       tD = FD(43648),
-       eD = FD(43641),
-       yD = FD(43632),
-       hD = FD(43660);
+     var pI = iI(3996);
```

#### 10. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1054-L1055` → after: `L240-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L240-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/335.js#L240-L267) · [Before (L1054-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/335.js#L1054-L1055)

```diff
-       effect: null,
-       subMesh: null
+       Chat: 49,
+       UiRequestResponded: 91,
+       CodeCollab: 89,
+       SetCustomLobbyBlock: 60,
+       UpdateBook: 56,
+       UpdateBoard: 33,
+       UpdateMyCosmetic: 45,
+       PlayEmote: 90,
+       ReqDiscordReportKey: 9,
+       UserReport: 11,
+       LobbyReport: 12,
+       CustomGameReport: 13,
+       IgnoreUser: 34,
+       ShopMenuChanged: 26,
+       GeneralCookieSet: 72,
+       CompleteTask: 69,
+ ... (12 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1057-L1475` → after: `L269-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/335.js#L269-L271) · [Before (L1057-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/335.js#L1057-L1475)

```diff
-     class GD extends tD.b {
-       constructor(DD, JD, FD) {
-         let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-         super(DD, JD, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this. … [truncated]
-           needAlphaBlending: !1,
-           needAlphaTesting: !1,
-           attributes: ["position", "normal", "uv"],
-           uniforms: ["worldViewProjection"],
-           uniformBuffers: [],
-           samplers: [],
-           externalTextures: [],
-           samplerObjects: [],
-           storageBuffers: [],
-           defines: [],
-           useClipPlane: !1,
-           ...kD
- ... (403 more removed lines; see GitHub link above)
+ 
+     function mI(II, JI) {
+       return !ArrayBuffer.isView(II) || II instanceof DataView ? Array.isArray(II) ? II.map((II => JI(II))) : II : Array.from(II, (II => JI(II)))
```

#### 12. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1477-L1569` → after: `L273-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L273-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/335.js#L273-L278) · [Before (L1477-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/335.js#L1477-L1569)

```diff
-     GD.SnippetUrl = "https://snippet.babylonjs.com";
-     var BD, LD, SD = FD(43163);
-     class fD extends UD.b {
-       _isShaderMaterial(DD) {
-         return !!DD && "ShaderMaterial" === DD.getClassName()
-       }
-       constructor(DD) {
-         let JD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           UD = arguments.length > 5 ? arguments[5] : void 0,
-           xD = arguments.length > 6 ? arguments[6] : void 0,
-           dD = arguments.length > 7 ? arguments[7] : void 0;
-         super(DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, JD, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = UD, this.useVertexAlpha = xD, this.color = new  … [truncated]
-         const uD = {
-           attributes: [sD.k.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
- ... (77 more removed lines; see GitHub link above)
+ 
+     function EI(II) {
+       if ("string" !== typeof II) return II;
+       for (let JI = 0; JI < II.length; JI++) {
+         const iI = II.charCodeAt(JI);
+         if (iI >= 55296 && iI <= 57343) return wI.decode(gI.encode(II))
```

#### 13. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1572-L1579` → after: `L282-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/335.js#L282-L286) · [Before (L1572-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/335.js#L1572-L1579)

```diff
-     fD.ForceGLSL = !1;
-     class nD extends xD.b {
-       constructor(DD, JD) {
-         super(DD, JD), this.intersectionThreshold = JD.intersectionThreshold
-       }
-       getClassName() {
-         return "InstancedLinesMesh"
-       }
+     const gI = new TextEncoder,
+       wI = new TextDecoder;
+ 
+     function MI(II) {
+       return II
```

#### 14. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1581` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/335.js#L288) · [Before (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/335.js#L1581)

```diff
-     let qD = !1;
+     let uI;
```

#### 15. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1583-L1585` → after: `L290-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L290-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/335.js#L290-L405) · [Before (L1583-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/335.js#L1583-L1585)

```diff
-     function ID() {
-       qD || (qD = !0, UD.b._LinesMeshParser = (DD, JD) => fD.Parse(DD, JD))
-     }(BD = fD.prototype).enableEdgesRendering ?? (BD.enableEdgesRendering = (0, SD.g)("LinesMesh", "enableEdgesRendering")), (LD = nD.prototype).enableEdgesRendering ?? (LD.enableEdgesRendering = (0, SD.g)("InstancedLinesMesh", "enableEdgesRendering"))
+     function xI(II) {
+       return null === II || "object" !== typeof II ? II : [EI(II.policy), EI(II.SE)]
+     }
+ 
+     function kI(II) {
+       return null === II || "object" !== typeof II ? II : [mI(II.LI, MI), mI(II.mu, MI)]
+     }
+ 
+     function eI(II) {
+       return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.ME), EI(JI.uE)];
+       var JI
+     }
+ 
+     function PI(II) {
+       return null === (JI = II) || "object" !== typeof JI ? JI : [JI.id, JI.Rg];
+       var JI
+ ... (100 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 1. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L4-L6)

```diff
-   43763: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => NF
+   42958: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => hM,
+       d: () => Qe
```

#### 2. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L8-L12` → after: `L9-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L9-L131) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L8-L12)

```diff
-     var kD = FD(66),
-       sD = FD(1319),
-       UD = FD.n(sD);
-     const xD = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       dD = 3e3;
+     const pI = "0.9.4",
+       rI = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: pI
+       };
+     var mI = rI;
+     const EI = "$early_access_features",
+       gI = "$active_feature_flags",
+       wI = "$feature_flag_details",
+       MI = "$feature_flag_errors",
+       uI = "$feature_flag_evaluated_at",
+       xI = "$feature_flag_request_id",
+       kI = "$minimal_flag_called_events",
+       eI = "$enabled_feature_flags",
+ ... (107 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L14-L15` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L133-L134) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L14-L15)

```diff
-     function uD(DD) {
-       return DD.down && DD.inPlay && !DD.bound
+     function ei(II, JI) {
+       return -1 !== II.indexOf(JI)
```

#### 4. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L18-L25` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L143-L161) · [Before (L18-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L18-L25)

```diff
-     function pD(DD, JD) {
-       let FD = 0,
-         kD = DD.length;
-       for (; FD < kD;) {
-         const sD = FD + kD >> 1;
-         DD[sD].atMs <= JD ? FD = sD + 1 : kD = sD
-       }
-       return FD - 1
+     function Li(II) {
+       var JI;
+       const iI = [];
+       return null !== (JI = JSON.stringify(II, (function(II, JI) {
+         if ("bigint" == typeof JI) return JI.toString();
+         if ("function" != typeof JI && "symbol" != typeof JI) {
+           if (JI instanceof Error) return {
+             name: JI.name,
+             message: JI.message,
+             stack: JI.stack
+           };
+           if (JI && "object" == typeof JI) {
+             for (; iI.length > 0 && iI[iI.length - 1] !== this;) iI.pop();
+             if (iI.includes(JI)) return "[Circular]";
+             iI.push(JI)
+           }
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L29-L33` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L191) · [Before (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L29-L33)

```diff
-       let {
-         code: JD,
-         unbound: FD
-       } = DD;
-       return `${JD}:${FD}`
+       return null === II || "object" != typeof II
```

#### 6. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L37` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L195) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L37)

```diff
-       return JD[1] - DD[1] || (DD[0] < JD[0] ? -1 : 1)
+       return {}.toString.call(II) === `[object ${JI}]`
```

#### 7. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L75-L79` → after: `L199-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L199-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L199-L208) · [Before (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L75-L79)

```diff
-       var JD;
-       const FD = tD[DD];
-       if (void 0 !== FD) return FD;
-       const kD = null !== (JD = /^(?:Key|Digit)(.)$/.exec(DD)) && void 0 !== JD ? JD : /^Numpad(.+)$/.exec(DD);
-       return null !== kD ? DD.startsWith("Numpad") ? `Num ${kD[1]}` : kD[1] : DD
+       switch ({}.toString.call(II)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return Si(II, Error)
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L87-L91` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L212) · [Before (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L87-L91)

```diff
-       const JD = Math.max(0, Math.floor(DD / 1e3)),
-         FD = Math.floor(JD / 3600),
-         kD = Math.floor(JD % 3600 / 60),
-         sD = String(JD % 60).padStart(2, "0");
-       return FD > 0 ? `${FD}:${String(kD).padStart(2,"0")}:${sD}` : `${kD}:${sD}`
+       return "u" > typeof Event && Si(II, Event)
```

#### 9. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L95` → after: `L216-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L216-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L216-L220) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L95)

```diff
-       return getComputedStyle(DD).getPropertyValue(JD).trim()
+       try {
+         return II instanceof JI
+       } catch (II) {
+         return !1
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L98-L105` → after: `L226-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L226-L231) · [Before (L98-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L98-L105)

```diff
-     function SD(DD, JD) {
-       switch (DD.kind) {
-         case "note":
-           return DD.label;
-         case "hidden":
-           return JD.tabHidden;
-         default:
-           return JD[DD.kind]
+     function Oi(II, JI, iI, pI, rI, mI, EI) {
+       try {
+         var gI = II[mI](EI),
+           wI = gI.value
+       } catch (II) {
+         return void iI(II)
```

#### 11. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L110-L128` → after: `L237-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L237-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L237-L241) · [Before (L110-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L110-L128)

```diff
-       let {
-         draw: JD,
-         className: FD
-       } = DD;
-       const sD = (0, kD.useRef)(null);
-       return (0, kD.useEffect)((() => {
-         const DD = sD.current,
-           FD = DD.getContext("2d");
-         if (null === JD || null === FD) return;
-         const {
-           clientWidth: kD,
-           clientHeight: UD
-         } = DD, xD = window.devicePixelRatio;
-         DD.width = Math.round(kD * xD), DD.height = Math.round(UD * xD), FD.setTransform(xD, 0, 0, xD, 0, 0), JD(FD, kD, UD, DD)
-       }), [JD]), (0, rD.jsx)("canvas", {
-         ref: sD,
- ... (3 more removed lines; see GitHub link above)
+       return function() {
+         var JI = this,
+           iI = arguments;
+         return new Promise((function(pI, rI) {
+           var mI = II.apply(JI, iI);
```

#### 12. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L130-L232` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L243-L244) · [Before (L130-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L130-L232)

```diff
-     function nD(DD) {
-       let {
-         controller: JD,
-         frames: FD,
-         input: sD,
-         markers: UD,
-         inactiveRanges: xD,
-         videoGaps: pD,
-         labels: zD
-       } = DD;
-       const {
-         timeline: tD
-       } = JD, nD = (0, kD.useRef)(null), [qD, ID] = (0, kD.useState)(0), [cD, CD] = (0, kD.useState)(null), ZD = (0, kD.useRef)(null), VD = Math.max(1, tD.durationMs);
-       ! function(DD, JD, FD) {
-         (0, kD.useEffect)((() => {
-           let kD = 0,
- ... (87 more removed lines; see GitHub link above)
+           function EI(II) {
+             Oi(mI, pI, rI, EI, gI, "next", II)
```

#### 13. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L234-L253` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L246-L248) · [Before (L234-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L234-L253)

```diff
-           return JD.map((DD => {
-             let {
-               startMs: JD,
-               endMs: FD,
-               counts: kD
-             } = DD;
-             return {
-               startMs: JD,
-               endMs: FD,
-               keys: [...kD].sort(jD)
-             }
-           }))
-         }(sD.keys.filter((DD => tD.contains(DD.atMs))))), [sD.keys, tD]),
-         ED = DD => tD.toPosition(DD) / VD * 100,
-         YD = DD => ED(DD) / 100 * qD,
-         MD = DD => {
- ... (4 more removed lines; see GitHub link above)
+ 
+           function gI(II) {
+             Oi(mI, pI, rI, EI, gI, "throw", II)
```

#### 14. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L255-L350` → after: `L250-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L250-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L250-L252) · [Before (L255-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L255-L350)

```diff
-         },
-         ND = null === cD || 0 === qD ? null : {
-           px: cD,
-           positionMs: Math.max(0, Math.min(qD, cD)) / qD * VD
-         },
-         aD = null === ND || null === bD ? null : function(DD, JD) {
-           const FD = Math.max(0, Math.min(DD.fps.length - 1, Math.floor(JD / DD.bucketMs))),
-             kD = DD.fps[FD];
-           return null === kD ? null : Math.round(kD)
-         }(bD, ND.positionMs),
-         RD = null !== ND && pD.some((DD => ND.px >= YD(DD.startMs) && ND.px < YD(DD.endMs))),
-         HD = null === ND ? void 0 : UD.find((DD => {
-           var JD;
-           return ND.px >= YD(DD.atMs) - GD && ND.px <= YD(null !== (JD = DD.endMs) && void 0 !== JD ? JD : DD.atMs) + GD
-         })),
-         oD = null === ND ? void 0 : KD.find((DD => ND.px >= YD(DD.startMs) - GD && ND.px <= YD(DD.endMs) + GD));
- ... (80 more removed lines; see GitHub link above)
+           EI(void 0)
+         }))
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L352-L362` → after: `L254-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L254-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L254-L272) · [Before (L352-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L352-L362)

```diff
-     var qD = FD(6986),
-       ID = FD(1447),
-       cD = FD(6774),
-       CD = FD(1875),
-       ZD = FD(1862),
-       VD = FD(1788),
-       bD = FD(9336),
-       TD = FD(7815),
-       iD = FD(7806);
-     const mD = [.5, 1, 2, 4, 8, 16];
-     var KD = FD(43765);
+     const Ri = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       Qi = new Map,
+       Ui = function(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!II) return !1;
+         const iI = function(II, JI) {
+             let iI = "";
+             for (let pI = 0; JI.length > pI; pI++) {
+               const II = JI[pI];
+               iI += II.length + ":" + II
+             }
+             return II.length + ":" + II + "|" + JI.length + ":" + iI
+           }(II, JI),
+           pI = Qi.get(iI);
+         if (void 0 !== pI) return pI;
+         const rI = II.toLowerCase(),
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L364-L373` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L274-L275) · [Before (L364-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L364-L373)

```diff
-     function ED(DD) {
-       const JD = DD.filter((DD => DD.endMs > DD.startMs)).sort(((DD, JD) => DD.startMs - JD.startMs)),
-         FD = [];
-       for (const kD of JD) {
-         const DD = FD.at(-1);
-         void 0 !== DD && kD.startMs <= DD.endMs ? DD.endMs = Math.max(DD.endMs, kD.endMs) : FD.push({
-           ...kD
-         })
-       }
-       return FD
+     function li(II, JI, iI, pI, rI) {
+       return JI > iI && (pI.warn("min cannot be greater than max."), JI = iI), Vi(II) ? II > iI ? (pI.warn(" cannot be  greater than max: " + iI + ". Using max value instead."), iI) : JI > II ? (pI.warn(" cannot be less than min: " + JI + ". Using min value instead."), JI) : II : … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L375` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L277) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L375)

```diff
-     class YD {
+     var vi = class {
```

#### 18. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L377-L388` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L279) · [Before (L377-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L377-L388)

```diff
-         this.xt = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.xt = ED(DD), this.positionStarts = [];
-         let JD = 0;
-         for (const FD of this.xt) this.positionStarts.push(JD), JD += FD.endMs - FD.startMs;
-         this.durationMs = JD
-       }
-       get startMs() {
-         var DD, JD;
-         return null !== (DD = null === (JD = this.xt[0]) || void 0 === JD ? void 0 : JD.startMs) && void 0 !== DD ? DD : 0
-       }
-       get endMs() {
-         var DD, JD;
-         return null !== (DD = null === (JD = this.xt.at(-1)) || void 0 === JD ? void 0 : JD.endMs) && void 0 !== DD ? DD : 0
+         this._buckets = {}, this._onBucketRateLimited = II._onBucketRateLimited, this._bucketSize = li(II.bucketSize, 0, 100, II._logger), this._refillRate = li(II.refillRate, 0, this._bucketSize, II._logger), this._refillInterval = li(II.refillInterval, 0, 864e5, II._logger)
```

#### 19. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L390-L395` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L281-L283) · [Before (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L390-L395)

```diff
-       toPosition(DD) {
-         for (let JD = 0; JD < this.xt.length; JD++) {
-           const FD = this.xt[JD];
-           if (DD < FD.endMs) return this.positionStarts[JD] + Math.max(0, DD - FD.startMs)
-         }
-         return this.durationMs
+       _applyRefill(II, JI) {
+         const iI = Math.floor((JI - II.lastAccess) / this._refillInterval);
+         iI > 0 && (II.tokens = Math.min(II.tokens + iI * this._refillRate, this._bucketSize), II.lastAccess = II.lastAccess + iI * this._refillInterval)
```

#### 20. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L397-L401` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L285-L293) · [Before (L397-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L397-L401)

```diff
-       toTime(DD) {
-         const JD = Math.max(0, Math.min(this.durationMs, DD));
-         for (let FD = this.xt.length - 1; FD >= 0; FD--)
-           if (JD >= this.positionStarts[FD]) return this.xt[FD].startMs + (JD - this.positionStarts[FD]);
-         return this.startMs
+       consumeRateLimit(II) {
+         var JI;
+         const iI = Date.now(),
+           pI = String(II);
+         let rI = this._buckets[pI];
+         return rI ? this._applyRefill(rI, iI) : (rI = {
+           tokens: this._bucketSize,
+           lastAccess: iI
+         }, this._buckets[pI] = rI), 0 === rI.tokens || (rI.tokens--, 0 === rI.tokens && (null === (JI = this._onBucketRateLimited) || void 0 === JI || JI.call(this, II)), 0 === rI.tokens)
```

#### 21. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L403-L404` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L295-L296) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L403-L404)

```diff
-       contains(DD) {
-         return this.xt.some((JD => DD >= JD.startMs && DD < JD.endMs))
+       stop() {
+         this._buckets = {}
```

#### 22. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L406-L409` → after: `L298-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L298-L404) · [Before (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L406-L409)

```diff
-       nextPlayableTime(DD) {
-         for (const JD of this.xt) {
-           if (DD < JD.startMs) return JD.startMs;
-           if (DD < JD.endMs) return DD
+     };
+     const zi = "Mobile",
+       Bi = "Android",
+       Ip = "Tablet",
+       Jp = "Android Tablet",
+       ip = "iPad",
+       pp = "Apple Watch",
+       rp = "Safari",
+       mp = "BlackBerry",
+       Ep = "Samsung Internet",
+       gp = "Chrome",
+       wp = "Chrome iOS",
+       Mp = "Internet Explorer",
+       xp = "Internet Explorer Mobile",
+       kp = "Opera",
+       ep = "Microsoft Edge",
+ ... (91 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L412-L413` → after: `L407-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L407-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L407-L474) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L412-L413)

```diff
-       }
-     }
+       },
+       zp = [
+         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), II => [Hp, II && II[1] || ""]],
+         [new RegExp(Lp, "i"), [Lp, ""]],
+         [new RegExp(Xp, "i"), [Xp, ""]],
+         [Rp, [mp, ""]],
+         [new RegExp(Zp, "i"), (II, JI) => {
+           if (/Phone/.test(JI) || /WPDesktop/.test(JI)) return [Kp, ""];
+           if (new RegExp(zi).test(JI) && !/IEMobile\b/.test(JI)) return ["Windows Mobile", ""];
+           const iI = /Windows NT ([0-9.]+)/i.exec(JI);
+           if (iI && iI[1]) {
+             let II = Qp[iI[1]] || "";
+             return /arm/i.test(JI) && (II = "RT"), [Zp, II]
+           }
+           return [Zp, ""]
+         }],
+ ... (52 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L416` → after: `L477-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L477-L486) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L416)

```diff
-       return [...DD].sort(((DD, JD) => DD.startMs - JD.startMs))
+       let JI = "";
+       for (let iI = 0; II.length > iI; iI++) {
+         const pI = II.charCodeAt(iI);
+         if (55296 > pI || pI > 56319) JI += 56320 > pI || pI > 57343 ? II[iI] : "\ufffd";
+         else {
+           const pI = II.charCodeAt(iI + 1);
+           56320 > pI || pI > 57343 ? JI += "\ufffd" : (JI += II[iI] + II[iI + 1], iI++)
+         }
+       }
+       return JI
```

#### 25. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L420-L465` → after: `L490-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L490-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L490-L495) · [Before (L420-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L420-L465)

```diff
-       let FD = 1 / 0,
-         kD = -1 / 0;
-       const sD = DD => {
-         FD = Math.min(FD, DD), kD = Math.max(kD, DD)
-       };
-       for (const UD of [...DD.videoSegments, ...DD.telemetryChunks]) sD(UD.startMs), sD(UD.endMs);
-       for (const UD of DD.domEvents) sD(JD.toEpoch(UD.timestamp));
-       return FD < kD ? {
-         startMs: FD,
-         endMs: kD
-       } : {
-         startMs: 0,
-         endMs: 0
-       }
-     }
-     class aD {
- ... (30 more removed lines; see GitHub link above)
+       if (!JI) return II;
+       let iI = [];
+       try {
+         iI = Object.keys(JI)
+       } catch (II) {
+         iI = []
```

#### 26. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L467-L478` → after: `L497-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L497-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L497-L502) · [Before (L467-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L467-L478)

```diff
-     }
-     const RD = "bloxd-clock";
-     class HD {
-       constructor(DD) {
-         this.samples = void 0, this.samples = [];
-         for (const FD of DD) {
-           var JD;
-           const DD = FD.data;
-           FD.type === KD.b.Custom && (null === DD || void 0 === DD ? void 0 : DD.tag) === RD && "number" === typeof(null === (JD = DD.payload) || void 0 === JD ? void 0 : JD.epochMs) && this.samples.push({
-             domMs: FD.timestamp,
-             offsetMs: DD.payload.epochMs - FD.timestamp
-           })
+       for (const pI of iI) {
+         let iI;
+         try {
+           iI = JI[pI]
+         } catch (II) {
+           iI = mr
```

#### 27. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L480-L483` → after: `L504-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L504-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L504-L509) · [Before (L480-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L480-L483)

```diff
-         this.samples.sort(((DD, JD) => DD.domMs - JD.domMs))
-       }
-       toEpoch(DD) {
-         return DD + this.offsetAtDom(DD)
+         Object.defineProperty(II, pI, {
+           value: iI,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 28. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L485-L486` → after: `L511-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L511-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L511-L536) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L485-L486)

```diff
-       toDom(DD) {
-         return DD - this.offsetAtDom(DD)
+       return II
+     }
+     Date, Date;
+     const wr = 3e5;
+     var Mr = class {
+       record(II) {
+         if ("too-large" === II.kind) return;
+         if ("retry-later" !== II.kind) return void this.reset();
+         if (!II.retryAfterMs) return;
+         const JI = this.isOpen(),
+           iI = Date.now(),
+           pI = Math.min(II.retryAfterMs, wr);
+         if (!JI) return this._installedAt = iI, void(this._until = iI + pI);
+         this._until = Math.max(this._until, Math.min(iI + pI, this._installedAt + wr))
+       }
+       remainingMs() {
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L488-L496` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L538-L539) · [Before (L488-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L488-L496)

```diff
-       offsetAtDom(DD) {
-         var JD, FD;
-         let kD = 0,
-           sD = this.samples.length - 1;
-         for (; kD < sD;) {
-           const JD = Math.ceil((kD + sD) / 2);
-           this.samples[JD].domMs <= DD ? kD = JD : sD = JD - 1
-         }
-         return null !== (JD = null === (FD = this.samples[kD]) || void 0 === FD ? void 0 : FD.offsetMs) && void 0 !== JD ? JD : 0
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 30. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L510-L535` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L549-L559) · [Before (L510-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L510-L535)

```diff
-     function OD(DD, JD, FD) {
-       return function(DD, JD) {
-         const FD = [];
-         for (const kD of DD) {
-           let DD = kD.startMs;
-           for (const sD of JD) sD.endMs <= DD || sD.startMs >= kD.endMs || (sD.startMs > DD && FD.push({
-             startMs: DD,
-             endMs: sD.startMs
-           }), DD = Math.max(DD, sD.endMs));
-           DD < kD.endMs && FD.push({
-             startMs: DD,
-             endMs: kD.endMs
-           })
-         }
-         return FD
-       }(function(DD) {
- ... (10 more removed lines; see GitHub link above)
+     function kr(II, JI) {
+       const iI = new Error(JI);
+       try {
+         Object.defineProperty(iI, "name", {
+           value: II,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (II) {}
+       return iI
```

#### 31. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L539-L540` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L563) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L539-L540)

```diff
-       var JD, FD, kD;
-       return DD.type === KD.b.IncrementalSnapshot ? oD.has(null !== (FD = null === (kD = DD.data) || void 0 === kD ? void 0 : kD.source) && void 0 !== FD ? FD : -1) : DD.type === KD.b.Custom && (null === (JD = DD.data) || void 0 === JD ? void 0 : JD.tag) === gD
+       return II ? II.split("#")[0] : II
```

#### 32. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L553-L560` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L567-L570) · [Before (L553-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L553-L560)

```diff
-       var JD, FD;
-       const kD = DD.data;
-       if (DD.type !== KD.b.IncrementalSnapshot || (null === kD || void 0 === kD ? void 0 : kD.source) !== KD.d.MouseInteraction) return null;
-       const sD = XD[null !== (JD = kD.type) && void 0 !== JD ? JD : -1],
-         UD = null !== sD && void 0 !== sD ? sD : wD[null !== (FD = kD.type) && void 0 !== FD ? FD : -1];
-       return void 0 === UD ? null : {
-         kind: 1 === kD.pointerType ? "touch" : UD,
-         change: void 0 === sD ? -1 : 1
+       try {
+         return II()
+       } catch (II) {
+         return
```

#### 33. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L565-L566` → after: `L603-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L603-L607) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L565-L566)

```diff
-       var JD;
-       return DD.type === KD.b.IncrementalSnapshot && (null === (JD = DD.data) || void 0 === JD ? void 0 : JD.source) === KD.d.Scroll
+       return Hr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
+         return typeof II
+       } : function(II) {
+         return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
+       }, Hr(II)
```

#### 34. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L570-L601` → after: `L611-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L611-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L611-L628) · [Before (L570-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L570-L601)

```diff
-       const kD = [],
-         sD = {},
-         UD = (DD, JD) => {
-           const FD = sD[DD];
-           void 0 !== FD && (kD.push({
-             startMs: FD.sinceMs,
-             endMs: Math.min(JD, FD.sinceMs + 6e4)
-           }), delete sD[DD])
-         };
-       let xD = 0;
-       const dD = DD => {
-         for (; xD < FD.length && FD[xD].startMs <= DD; xD++) UD("mouse", FD[xD].startMs), UD("touch", FD[xD].startMs)
-       };
-       for (const uD of DD) {
-         const DD = JD.toEpoch(uD.timestamp);
-         dD(DD);
- ... (16 more removed lines; see GitHub link above)
+       return (JI = function(II) {
+         var JI = function(II) {
+           if ("object" != Hr(II) || !II) return II;
+           var JI = II[Symbol.toPrimitive];
+           if (void 0 !== JI) {
+             var iI = JI.call(II, "string");
+             if ("object" != Hr(iI)) return iI;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(II)
+         }(II);
+         return "symbol" == Hr(JI) ? JI : JI + ""
+       }(JI)) in II ? Object.defineProperty(II, JI, {
+         value: iI,
+         enumerable: !0,
+         configurable: !0,
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L605-L621` → after: `L632-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L632-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L632-L637) · [Before (L605-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L605-L621)

```diff
-       const FD = [];
-       for (const xD of DD)
-         if (xD.type === KD.b.Custom) {
-           var kD;
-           const DD = null === (kD = xD.data) || void 0 === kD ? void 0 : kD.tag,
-             sD = void 0 === DD ? void 0 : lD[DD];
-           void 0 !== sD && FD.push({
-             kind: sD,
-             atMs: JD.toEpoch(xD.timestamp)
-           })
-         } else if (xD.type === KD.b.Plugin) {
-         var sD, UD;
-         const DD = xD.data;
-         "rrweb/console@1" !== (null === DD || void 0 === DD ? void 0 : DD.plugin) || "error" !== (null === (sD = DD.payload) || void 0 === sD ? void 0 : sD.level) && "assert" !== (null === (UD = DD.payload) || void 0 === UD ? void 0 : UD.level) || FD.push({
-           kind: "error",
-           atMs: JD.toEpoch(xD.timestamp)
- ... (1 more removed lines; see GitHub link above)
+       var iI = Object.keys(II);
+       if (Object.getOwnPropertySymbols) {
+         var pI = Object.getOwnPropertySymbols(II);
+         JI && (pI = pI.filter((function(JI) {
+           return Object.getOwnPropertyDescriptor(II, JI).enumerable
+         }))), iI.push.apply(iI, pI)
```

#### 36. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L625-L708` → after: `L641-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L641-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L641-L648) · [Before (L625-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L625-L708)

```diff
-     const FJ = 3e6;
-     class kJ {
-       constructor(DD, JD) {
-         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FJ;
-         this.fetchUrls = DD, this.onUrls = JD, this.wallNowMs = FD, this.refreshableAfterMs = kD, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = FD()
-       }
-       get refreshing() {
-         return this.inFlight
-       }
-       request() {
-         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
-         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
-         const DD = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
-         DD > 0 ? this.timer = setTimeout((() => {
-           this.timer = null, this.request()
- ... (68 more removed lines; see GitHub link above)
+ 
+     function Zr(II) {
+       for (var JI = 1; arguments.length > JI; JI++) {
+         var iI = null != arguments[JI] ? arguments[JI] : {};
+         JI % 2 ? hr(Object(iI), !0).forEach((function(JI) {
+           qr(II, JI, iI[JI])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(iI)) : hr(Object(iI)).forEach((function(JI) {
+           Object.defineProperty(II, JI, Object.getOwnPropertyDescriptor(iI, JI))
```

#### 37. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L712-L746` → after: `L653-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L653-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L653-L664) · [Before (L712-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L712-L746)

```diff
-     class UJ {
-       constructor(DD, JD, FD, kD) {
-         let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
-           xD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : FJ;
-         this.load = JD, this.onLoaded = FD, this.onFailed = kD, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = xJ([]), this.hidden = [], this.destroyed = !1, this.chunks = [...DD].sort(((DD, JD) => DD.startMs - JD.startMs)).map((DD => ({
-           chunk: DD,
-           status: "idle",
-           attempts: 0,
-           telemetry: null
-         }))), this.urls = new sJ(sD, "telemetry URLs", UD, xD), this.urls.reset(pJ(DD))
-       }
-       get telemetry() {
-         return this.merged
-       }
-       get hiddenRanges() {
- ... (19 more removed lines; see GitHub link above)
+     let Kr, yr, cr, nr;
+ 
+     function Cr(II) {
+       var JI;
+       const iI = globalThis._posthogChunkIds,
+         pI = globalThis._debugIds;
+       if (!iI && !pI) return;
+       const rI = iI ? Object.keys(iI) : [],
+         mI = pI ? Object.keys(pI) : [];
+       if (nr && Fr(iI, rI, yr) && Fr(pI, mI, cr)) return nr;
+       yr = iI ? Zr({}, iI) : void 0, cr = pI ? Zr({}, pI) : void 0, nr = {}, null !== (JI = Kr) && void 0 !== JI || (Kr = {});
+       const EI = (JI, iI) => {
```

#### 38. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L748-L750` → after: `L666-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L666-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L666-L681) · [Before (L748-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L748-L750)

```diff
-           if (this.loading >= 3) return;
-           const DD = uD.chunk.startMs <= UD ? this.getUrl(uD.chunk) : null;
-           null !== DD && this.startLoad(uD, DD, this.load)
+           const JI = iI[rI];
+           if (!JI) continue;
+           const mI = null == Kr ? void 0 : Kr[rI];
+           if (mI) {
+             nr[mI] = JI;
+             continue
+           }
+           const EI = II(rI);
+           for (let II = EI.length - 1; II >= 0; II--) {
+             var pI;
+             const iI = null === (pI = EI[II]) || void 0 === pI ? void 0 : pI.filename;
+             if (iI) {
+               nr[iI] = JI, Kr[rI] = iI;
+               break
+             }
+           }
```

#### 39. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L752-L757` → after: `L683-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L683-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L683-L706) · [Before (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L752-L757)

```diff
-       }
-       replaceUrls(DD) {
-         this.urls.reset(pJ(DD));
-         for (const JD of this.chunks) {
-           const FD = DD.find((DD => DD.startMs === JD.chunk.startMs && DD.endMs === JD.chunk.endMs));
-           void 0 !== FD && (JD.chunk = FD, "failed" === JD.status && (JD.status = "idle"))
+       };
+       return pI && EI(mI, pI), iI && EI(rI, iI), nr
+     }
+ 
+     function Fr(II, JI, iI) {
+       return II && iI ? JI.length === Object.keys(iI).length && JI.every((JI => II[JI] === iI[JI])) : II === iI
+     }
+     var Nr = class {
+       constructor(II, JI) {
+         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = II, this.stackParser = JI, this.modifiers = iI
+       }
+       buildFromUnknown(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const iI = JI && JI.mechanism || {
+             handled: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L760-L761` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L709-L714) · [Before (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L760-L761)

```diff
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
+       modifyFrames(II) {
+         var JI = this;
+         return Yi((function*() {
+           for (const iI of II) iI.stacktrace && iI.stacktrace.frames && Zi(iI.stacktrace.frames) && (iI.stacktrace.frames = yield JI.applyModifiers(iI.stacktrace.frames));
+           return II
+         }))()
```

#### 41. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L763` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L716) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L763)

```diff
-       getUrl(DD) {
+       coerceFallback(II) {
```

#### 42. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L765-L767` → after: `L718-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L718-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L718-L723) · [Before (L765-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L765-L767)

```diff
-         if (void 0 === DD.sequence) return null !== (JD = DD.url) && void 0 !== JD ? JD : null;
-         const FD = this.urls.get(DD.sequence);
-         return "string" === typeof FD ? null : FD.url
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (JI = II.syntheticException) || void 0 === JI ? void 0 : JI.stack,
+           synthetic: !0
+         }
```

#### 43. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L769-L776` → after: `L725-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L725-L735) · [Before (L769-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L769-L776)

```diff
-       startLoad(DD, JD, FD) {
-         DD.status = "loading", DD.attempts++, this.loading++, FD(JD).then((JD => {
-           this.destroyed || (DD.status = "loaded", DD.telemetry = JD, this.merge(), this.onLoaded())
-         })).catch((JD => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${DD.chunk.startMs}-${DD.chunk.endMs}.`, JD), DD.status = DD.attempts < 2 ? "idle" : "failed", this.onFailed())
-         })).finally((() => {
-           this.loading--
-         }))
+       parseStacktrace(II, JI) {
+         var iI;
+         let pI, rI;
+         if (null != II.cause && (pI = this.parseStacktrace(II.cause, JI)), "" != II.stack && null != II.stack) try {
+           rI = this.applyChunkIds(this.stackParser(II.stack, II.synthetic ? JI.skipFirstLines : 0), JI.chunkIdMap)
+         } catch (II) {}
+         return Zr(Zr({}, II), {}, {
+           cause: pI,
+           stack: rI,
+           errors: null === (iI = II.errors) || void 0 === iI ? void 0 : iI.map((II => this.parseStacktrace(II, JI)))
+         })
```

#### 44. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L778-L804` → after: `L737-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L737-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L737-L860) · [Before (L778-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L778-L804)

```diff
-       merge() {
-         const DD = function(DD) {
-           const JD = [];
-           let FD = !1;
-           for (const kD of DD) {
-             const DD = JD.at(-1);
-             if (null === kD.telemetry) {
-               FD = !1;
-               continue
-             }
-             const sD = dJ(kD.telemetry, kD.chunk);
-             void 0 !== DD && FD && kD.chunk.startMs <= DD.endMs + 1e3 ? (DD.telemetry.push(sD), DD.endMs = kD.chunk.endMs) : (JD.push({
-               telemetry: [sD],
-               endMs: kD.chunk.endMs
-             }), FD = !0)
-           }
- ... (11 more removed lines; see GitHub link above)
+       applyChunkIds(II, JI) {
+         return II.map((II => (II.filename && JI && (II.chunk_id = JI[II.filename]), II)))
+       }
+       applyCoercers(II, JI) {
+         for (const iI of this.coercers)
+           if (iI.match(II)) return iI.coerce(II, JI);
+         return this.coerceFallback(JI)
+       }
+       applyModifiers(II) {
+         var JI = this;
+         return Yi((function*() {
+           let iI = II;
+           for (const II of JI.modifiers) iI = yield II(iI);
+           return iI
+         }))()
+       }
+ ... (108 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L806-L814` → after: `L862-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L862-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L862-L885) · [Before (L806-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L806-L814)

```diff
-             of DD.events) "hidden" === UD && null === kD ? kD = sD : "visible" === UD && null !== kD && (FD.push({
-             startMs: kD,
-             endMs: sD
-           }), kD = null);
-           return null !== kD && FD.push({
-             startMs: kD,
-             endMs: JD
-           }), ED(FD)
-         }(DD.telemetry, DD.endMs)))
+             return Zr(Zr({}, DI), {}, {
+               errors: XI
+             })
+           },
+           xI = function(iI) {
+             let pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+             return Zr(Zr({}, JI), {}, {
+               syntheticException: 0 == iI ? JI.syntheticException : void 0,
+               mechanism: 0 == iI ? II : {},
+               apply(II) {
+                 const JI = uI(II, iI, pI + 1);
+                 if (!JI) throw MI;
+                 return JI
+               },
+               next: II => uI(II, iI + 1)
+             })
+ ... (8 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L819-L825` → after: `L951-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L951-L965) · [Before (L819-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L819-L825)

```diff
-       return {
-         inputRecorded: DD.some((DD => DD.keys.length > 0)),
-         frames: DD.flatMap((DD => DD.frames)),
-         states: DD.flatMap((DD => DD.states)),
-         events: DD.flatMap((DD => DD.events)),
-         actions: DD.flatMap((DD => DD.actions)),
-         keys: DD.flatMap((DD => DD.keys))
+       for (let JI = 1; 10 >= JI; JI++) {
+         const iI = II.length - 2 * JI;
+         if (0 > iI) break;
+         let pI = !0;
+         for (let rI = 0; JI > rI; rI++)
+           if (!ar(II[iI + rI], II[iI + JI + rI])) {
+             pI = !1;
+             break
+           } if (pI) {
+           for (let pI = 0; JI > pI; pI++) II[iI + pI] = II[iI + JI + pI];
+           return II.length = iI + JI, {
+             start: iI,
+             length: JI
+           }
+         }
```

#### 47. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L830-L839` → after: `L970-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L970-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L970-L972) · [Before (L830-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L830-L839)

```diff
-       const {
-         actions: FD
-       } = DD;
-       return !DD.inputRecorded || FD.length > 0 && FD[0].atMs <= JD.startMs + 1 ? DD : {
-         ...DD,
-         actions: [{
-           atMs: JD.startMs,
-           bits: 0
-         }, ...FD]
-       }
+       const iI = JI.start + JI.length,
+         pI = Qr(II, JI);
+       pI && II.splice(iI + pI === II.length ? iI : JI.start, pI)
```

#### 48. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L843-L850` → after: `L976-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L976-L978) · [Before (L843-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L843-L850)

```diff
-       const FD = DD.actions.at(-1);
-       return void 0 === FD || 0 === FD.bits ? DD : {
-         ...DD,
-         actions: [...DD.actions, {
-           atMs: JD,
-           bits: 0
-         }]
-       }
+       let iI = JI.start;
+       for (; iI > 0 && ar(II[iI - 1], II[iI - 1 + JI.length]);) iI--;
+       return JI.start - iI
```

#### 49. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L853-L863` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L981-L985) · [Before (L853-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L853-L863)

```diff
-     function pJ(DD) {
-       return DD.flatMap((DD => {
-         let {
-           sequence: JD,
-           url: FD
-         } = DD;
-         return void 0 === JD || void 0 === FD ? [] : [{
-           sequence: JD,
-           url: FD
-         }]
-       }))
+     function Qr(II, JI) {
+       const iI = JI.start + JI.length;
+       let pI = iI;
+       for (; II.length > pI && ar(II[pI], II[pI - JI.length]);) pI++;
+       return pI - iI
```

#### 50. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L867` → after: `L989-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L989-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L989-L992) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L867)

```diff
-       return DD < JD.startMs ? JD.startMs - DD : DD > JD.endMs ? 2 * (DD - JD.endMs) : 0
+       const iI = JI[0];
+       let pI = II.length - (iI ? Rr(II, iI) : 0);
+       for (const rI of JI) pI -= Qr(II, rI);
+       return pI
```

#### 51. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L869-L900` → after: `L994-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L994-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L994-L999) · [Before (L869-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L869-L900)

```diff
-     class jJ {
-       constructor(DD, JD, FD, kD) {
-         this.data = DD, this.domClock = JD, this.timeline = FD, this.options = kD, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new UJ(DD.telemetryChunks, kD.loadTelemetryChunk, (() => … [truncated]
-           this.rebuild()
-         }), kD.onTelemetryFailed, kD.telemetryUrls), this.rebuild()
-       }
-       get markers() {
-         return this.markerList
-       }
-       get inactiveRanges() {
-         return this.inactiveRangeList
-       }
-       get videoGaps() {
-         return this.videoGapRanges
-       }
-       get frames() {
- ... (16 more removed lines; see GitHub link above)
+ 
+     function lr(II, JI, iI) {
+       for (let pI = 0; II.length > pI; pI++) {
+         const rI = II[(JI + pI) % II.length],
+           mI = II[(iI + pI) % II.length];
+         if (rI !== mI) return mI > rI
```

#### 52. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L902-L903` → after: `L1001-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1001-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1001-L1093) · [Before (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L902-L903)

```diff
-       isHiddenAt(DD) {
-         return this.telemetry.hiddenRanges.some(tJ(DD))
+       return !1
+     }
+     var vr = class {
+         match(II) {
+           return this.isDOMException(II) || this.isDOMError(II)
+         }
+         coerce(II, JI) {
+           const iI = Ci(II.stack);
+           return {
+             type: this.getType(II),
+             value: this.getValue(II),
+             stack: iI ? II.stack : void 0,
+             cause: II.cause ? JI.next(II.cause) : void 0,
+             synthetic: !1
+           }
+         }
+ ... (77 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L905-L906` → after: `L1095-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1095-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1095-L1103) · [Before (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L905-L906)

```diff
-       isVideoGapAt(DD) {
-         return this.videoGapRanges.some(tJ(DD))
+       coerce(II, JI) {
+         var iI;
+         const [pI, rI] = this.getInfos(II);
+         return {
+           type: null != pI ? pI : "Error",
+           value: null != rI ? rI : II,
+           stack: null === (iI = JI.syntheticException) || void 0 === iI ? void 0 : iI.stack,
+           synthetic: !0
+         }
```

#### 54. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L908-L960` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1105-L1109) · [Before (L908-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L908-L960)

```diff
-       rebuild() {
-         const DD = this.telemetry.telemetry,
-           JD = this.telemetry.hiddenRanges;
-         var FD, kD;
-         this.videoGapRanges = OD(DD.frames, this.data.videoSegments, JD), null !== this.activity && (FD = this.activity.hidden, kD = JD, FD.length === kD.length && FD.every(((DD, JD) => DD.startMs === kD[JD].startMs && DD.endMs === kD[JD].endMs))) || (this.activity = {
-           hidden: JD,
-           xt: DJ(this.data.domEvents, this.domClock, JD)
-         }), this.inactiveRangeList = function(DD, JD, FD, kD) {
-           const sD = [...JD];
-           if (DD.length > 0) {
-             let JD = FD.startMs;
-             for (const UD of [...DD, {
-                 startMs: FD.endMs,
-                 endMs: FD.endMs
-               }]) {
-               const DD = UD.startMs - 1e3;
- ... (37 more removed lines; see GitHub link above)
+       getInfos(II) {
+         let JI = "Error",
+           iI = II;
+         const pI = II.match(Im);
+         return pI && (JI = pI[1], iI = pI[2]), [JI, iI]
```

#### 55. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L962` → after: `L1111-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1111-L1112) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L962)

```diff
-     }
+     };
+     const im = ["fatal", "error", "warning", "log", "info", "debug"];
```

#### 56. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L965` → after: `L1115-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1115-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1115-L1122) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L965)

```diff
-       return JD => DD >= JD.startMs && DD < JD.endMs
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const iI = Object.keys(II);
+       if (iI.sort(), !iI.length) return "[object has no keys]";
+       for (let pI = iI.length; pI > 0; pI--) {
+         const II = iI.slice(0, pI).join(", ");
+         if (JI >= II.length) return pI === iI.length ? II : II.length > JI ? `${II.slice(0,JI)}...` : II
+       }
+       return ""
```

#### 57. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L967-L976` → after: `L1124-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1124-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1124-L1136) · [Before (L967-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L967-L976)

```diff
-     class eJ {
-       constructor() {
-         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
-           handler: (DD, JD, FD) => {
-             let {
-               replayer: kD
-             } = FD;
-             this.record(DD), JD && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
-               this.settleQueued = !1, this.settle(kD)
-             })))
+     var rm = class {
+         match(II) {
+           return "object" == typeof II && null !== II
+         }
+         coerce(II, JI) {
+           var iI, pI;
+           const rI = this.getErrorPropertyFromObject(II);
+           return rI ? JI.apply(rI) : {
+             type: this.getType(II),
+             value: this.getValue(II),
+             stack: null !== (iI = this.getStack(II)) && void 0 !== iI ? iI : null === (pI = JI.syntheticException) || void 0 === pI ? void 0 : pI.stack,
+             level: this.isSeverityLevel(II.level) ? II.level : "error",
+             synthetic: !0
```

#### 58. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L979-L990` → after: `L1139-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1139-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1139-L1147) · [Before (L979-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L979-L990)

```diff
-       }
-       settle(DD) {
-         const JD = DD.iframe.contentDocument;
-         if (null === JD || void 0 === JD || !JD.documentElement.classList.contains("rrweb-paused")) return;
-         const FD = DD.getMetaData().startTime + DD.getCurrentTime();
-         ! function(DD, JD, FD, kD) {
-           for (const sD of DD) {
-             const DD = sD.effect,
-               UD = FD.get(JD.getId(DD.target)),
-               xD = void 0 === UD ? 1 / 0 : kD - UD,
-               dD = Math.min(Math.max(xD, Number(sD.currentTime)), Number(DD.getComputedTiming().endTime));
-             Number.isFinite(dD) && (sD.currentTime = dD)
+         getType(II) {
+           if (ti(II)) return II.constructor.name;
+           const JI = "name" in II ? II.name : void 0;
+           return Ci(JI) && !Fi(JI) ? JI : "Error"
+         }
+         getValue(II) {
+           if ("name" in II && "string" == typeof II.name) {
+             let JI = `'${II.name}' captured as exception`;
+             return "message" in II && "string" == typeof II.message && (JI += ` with message: '${II.message}'`), JI
```

#### 59. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L992-L998` → after: `L1149-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1149-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1149-L1167) · [Before (L992-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L992-L998)

```diff
-         }(JD.getAnimations(), DD.getMirror(), this.addedAt, FD)
-       }
-       record(DD) {
-         if (DD.type === KD.b.FullSnapshot) this.addedAt.clear();
-         else if (DD.type === KD.b.IncrementalSnapshot && DD.data.source === KD.d.Mutation) {
-           for (const {
-               id: JD
+           if ("message" in II && "string" == typeof II.message) return II.message;
+           const JI = this.getObjectClassName(II);
+           return `${JI&&"Object"!==JI?`'${JI}'`:"Object"} captured as exception with keys: ${pm(II)}`
+         }
+         isSeverityLevel(II) {
+           return Ci(II) && !Fi(II) && im.indexOf(II) >= 0
+         }
+         getStack(II) {
+           try {
+             return Ci(II.stacktrace) && II.stacktrace.length > 0 ? II.stacktrace : Ci(II.stack) && II.stack.length > 0 ? II.stack : void 0
+           } catch (II) {
+             return
+           }
+         }
+         getErrorPropertyFromObject(II) {
+           for (const JI in II)
+ ... (3 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1000-L1002` → after: `L1169-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1169-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1169-L1279) · [Before (L1000-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1000-L1002)

```diff
-             of DD.data.removes) this.addedAt.delete(JD);
-           for (const {
-               node: JD
+         }
+         getObjectClassName(II) {
+           try {
+             const JI = Object.getPrototypeOf(II);
+             return JI ? JI.constructor.name : void 0
+           } catch (II) {
+             return
+           }
+         }
+       },
+       mm = class {
+         match(II) {
+           return ti(II)
+         }
+         coerce(II, JI) {
+           var iI;
+ ... (95 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1004` → after: `L1281-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1281-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1281-L1310) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1004)

```diff
-             of DD.data.adds) this.addedAt.set(JD.id, DD.timestamp)
+           } catch (II) {
+             return
+           }
+         }(II);
+         if (!JI) return;
+         const iI = function(II) {
+           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(II).length;
+           const JI = encodeURIComponent(II);
+           let iI = 0;
+           for (let pI = 0; JI.length > pI; pI++) "%" === JI[pI] ? (iI += 1, pI += 2) : iI += 1;
+           return iI
+         }(JI.json);
+         iI > this._config.max_bytes || (this._entries.push({
+           step: JI.step,
+           bytes: iI
+         }), this._totalBytes += iI, this._trimToMaxBytes())
+ ... (14 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1007-L1018` → after: `L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1313) · [Before (L1007-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1007-L1018)

```diff
-     }
-     const yJ = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
-       hJ = new Set(["srcset", "imagesrcset"]),
-       rJ = new Set(["to", "from", "by", "values"]),
-       GJ = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
-       BJ = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
-       LJ = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
-       SJ = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
-       fJ = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
-       nJ = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
-       qJ = /^data:image\/(?!svg)/i,
-       IJ = "about:invalid";
+     };
```

#### 63. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1021-L1027` → after: `L1316-L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1316-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1316-L1321) · [Before (L1021-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1021-L1027)

```diff
-       let {
-         hosts: FD
-       } = JD, kD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const sD = DD.trim();
-       if (/[\\\u0000-\u001f]/.test(sD)) return !1;
-       if (!nJ.test(sD)) return !0;
-       let UD;
+       if (!Vi(II) || 1 / 0 === II || -1 / 0 === II) return JI;
+       const iI = Math.floor(II);
+       return 0 > iI ? JI : iI
+     }
+     const Dm = II => {
+       if ("string" != typeof II) return II;
```

#### 64. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1029-L1031` → after: `L1323-L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1323-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1323-L1325) · [Before (L1029-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1029-L1031)

```diff
-         UD = new URL(sD.startsWith("//") ? `https:${sD}` : sD)
-       } catch {
-         return !1
+         return JSON.parse(II)
+       } catch (rI) {
+         return II
```

#### 65. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1033-L1034` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1327) · [Before (L1033-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1033-L1034)

```diff
-       return "data:" === UD.protocol ? kD ? "text/css" !== sD.slice(5).split(/[,;]/)[0].trim().toLowerCase() : qJ.test(sD) : "blob:" === UD.protocol || ("http:" === UD.protocol || "https:" === UD.protocol) && FD.some((DD => UD.hostname === DD || UD.hostname.endsWith(`.${DD}`)))
-     }
+     };
```

#### 66. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1036-L1042` → after: `L1329-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1329-L1330) · [Before (L1036-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1036-L1042)

```diff
-     function CJ(DD, JD) {
-       return DD.replace(BJ, (function(DD) {
-         for (var FD = arguments.length, kD = new Array(FD > 1 ? FD - 1 : 0), sD = 1; sD < FD; sD++) kD[sD - 1] = arguments[sD];
-         if (cJ(kD.slice(0, 7).find((DD => "string" === typeof DD)), JD, !0)) return DD;
-         const UD = DD.slice(0, 4).toLowerCase();
-         return "url(" === UD ? `url("${IJ}")` : "@imp" === UD ? `@import "${IJ}"` : `"${IJ}"`
-       }))
+     function Lm(II) {
+       return "string" == typeof II || II
```

#### 67. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1046` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1334) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1046)

```diff
-       return fJ.test(DD.replace(BJ, '""'))
+       return "string" == typeof II ? II : void 0
```

#### 68. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1049-L1060` → after: `L1372-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1372-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1372-L1412) · [Before (L1049-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1049-L1060)

```diff
-     function VJ(DD) {
-       let JD = "between";
-       for (let FD = 0; FD < DD.length; FD++) {
-         const kD = DD[FD];
-         if ("/" === kD && "*" === DD[FD + 1]) {
-           if (FD = DD.indexOf("*/", FD + 2), -1 === FD) return "open";
-           FD++, JD = "between"
-         } else if ('"' === kD || "'" === kD) {
-           for (FD++; FD < DD.length && DD[FD] !== kD && !/[\n\r\f]/.test(DD[FD]); FD++) "\\" === DD[FD] && FD++;
-           if (FD >= DD.length) return "open";
-           JD = "token"
-         } else "\\" === kD ? (FD++, JD = "token") : ";" === kD || "{" === kD || "}" === kD ? JD = "between" : /\s/.test(kD) || (JD = "token")
+     function Fm() {
+       return Fm = Yi((function*(II) {
+         let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           iI = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const JI = (new TextEncoder).encode(II),
+             iI = new globalThis.CompressionStream("gzip"),
+             rI = iI.writable.getWriter(),
+             mI = rI.write(JI).then((() => rI.close())).catch((pI = Yi((function*(II) {
+               try {
+                 yield rI.abort(II)
+               } catch (II) {}
+               throw II
+             })), function(II) {
+               return pI.apply(this, arguments)
+             })),
+ ... (25 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1065-L1072` → after: `L1442-L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1442-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1442-L1445) · [Before (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1065-L1072)

```diff
-     function bJ(DD, JD) {
-       const FD = CJ(DD, JD);
-       if (ZJ(FD) || "open" === VJ(FD)) return "";
-       if (!FD.includes("\\")) return FD;
-       const kD = function(DD) {
-         return DD.replace(SJ, ((DD, JD, FD) => void 0 !== JD ? String.fromCodePoint(Math.min(parseInt(JD, 16), 1114111)) : null !== FD && void 0 !== FD ? FD : ""))
-       }(FD);
-       return CJ(kD, JD) !== kD || ZJ(kD) ? "" : FD
+     function pE(II) {
+       return function(II) {
+         return fm.test(II)
+       }(II) || Om.test(II) || Ym.test(II)
```

#### 70. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1075-L1077` → after: `L1448-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1448-L1449) · [Before (L1075-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1075-L1077)

```diff
-     function TJ(DD, JD) {
-       const FD = LJ.test(DD) ? bJ(DD, JD) : DD;
-       return FD.split("/* rr_split */").every((DD => "between" === VJ(DD))) ? FD : ""
+     function rE(II) {
+       return II.split("&", 129).length > 128
```

#### 71. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1081-L1093` → after: `L1453-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1453-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1453-L1470) · [Before (L1081-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1081-L1093)

```diff
-       if ("string" === typeof JD) {
-         const kD = DD.toLowerCase();
-         if (GJ.has(kD)) return null;
-         if (hJ.has(kD)) return function(DD, JD) {
-           return DD.split(",").every((DD => {
-             const FD = DD.trim().split(/\s+/)[0];
-             return void 0 === FD || "" === FD || cJ(FD, JD)
-           }))
-         }(JD, FD) ? JD : null;
-         if (rJ.has(kD)) {
-           return JD.split(";").every((DD => cJ(DD, FD))) ? iJ("", JD, FD) : null
-         }
-         return yJ.has(kD) ? cJ(JD, FD) ? JD : null : "_csstext" === kD ? TJ(JD, FD) : LJ.test(JD) ? bJ(JD, FD) : JD
+       return pE(II) || JI.includes(";") && function(II) {
+         return II.split(";").some((II => pE(II.split("=", 1)[0])))
+       }(JI) ? Am : Sm.test(JI) ? iI ? xE(JI, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : Am : JI
+     }
+ 
+     function EE(II, JI) {
+       const iI = new URLSearchParams;
+       let pI = !1,
+         rI = !1;
+       for (const [mI, EI] of new URLSearchParams(II)) {
+         const II = kE(mI),
+           gI = kE(EI);
+         pI || (pI = II !== mI || gI !== EI);
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1095-L1108` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1472-L1475) · [Before (L1095-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1095-L1108)

```diff
-       if (Array.isArray(JD)) return JD.map((DD => iJ("", DD, FD)));
-       if (null !== JD && "object" === typeof JD) {
-         const kD = "style" === DD.toLowerCase(),
-           sD = {};
-         for (const [DD, xD] of Object.entries(JD)) sD[DD] = iJ(kD ? "" : DD, xD, FD);
-         const {
-           id: UD
-         } = sD;
-         if ("number" === typeof UD && FD.styleTextIds.has(UD))
-           for (const DD of ["textContent", "value"]) {
-             const JD = sD[DD];
-             "string" === typeof JD && (sD[DD] = TJ(JD, FD))
-           }
-         return sD
+       return {
+         changed: pI,
+         lastFieldSensitive: rI,
+         serialized: iI.toString()
```

#### 73. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1114-L1118` → after: `L1480-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1480-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1480-L1482) · [Before (L1114-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1114-L1118)

```diff
-       const FD = (DD, kD) => {
-         if (null === DD || "object" !== typeof DD) return;
-         const sD = DD;
-         if (JD(sD, kD), Array.isArray(sD.childNodes))
-           for (const JD of sD.childNodes) FD(JD, sD.id)
+       if (!II.includes("=")) return {
+         value: wE(II, JI),
+         lastFieldSensitive: !1
```

#### 74. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1120-L1124` → after: `L1484-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1484-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1484-L1487) · [Before (L1120-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1120-L1124)

```diff
-       for (const kD of DD) {
-         const DD = kD.data;
-         if (kD.type === KD.b.FullSnapshot) FD(null === DD || void 0 === DD ? void 0 : DD.node, null);
-         else if (kD.type === KD.b.IncrementalSnapshot && Array.isArray(null === DD || void 0 === DD ? void 0 : DD.adds))
-           for (const JD of DD.adds) FD(null === JD || void 0 === JD ? void 0 : JD.node, null === JD || void 0 === JD ? void 0 : JD.parentId)
+       const iI = EE(II, JI);
+       return {
+         value: iI.changed ? iI.serialized : II,
+         lastFieldSensitive: iI.lastFieldSensitive
```

#### 75. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1128-L1147` → after: `L1491-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1491-L1495) · [Before (L1128-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1128-L1147)

```diff
-     function KJ(DD) {
-       const JD = new Set,
-         FD = [];
-       mJ(DD, ((DD, kD) => {
-         let {
-           id: sD,
-           tagName: UD
-         } = DD;
-         "number" === typeof sD && ("string" === typeof UD && "style" === UD.toLowerCase() && JD.add(sD), FD.push({
-           id: sD,
-           parentId: kD
-         }))
-       }));
-       const kD = new Set;
-       for (const {
-           id: sD,
- ... (4 more removed lines; see GitHub link above)
+     function wE(II, JI) {
+       return JI ? xE(II, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : Sm.test(II) ? Am : II
```

#### 76. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1176-L1180` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1498-L1499) · [Before (L1176-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1176-L1180)

```diff
-     function gJ(DD) {
-       const JD = DD.attributes,
-         FD = null === JD || void 0 === JD ? void 0 : JD.rel,
-         kD = null === JD || void 0 === JD ? void 0 : JD.href;
-       return "link" === DD.tagName && "string" === typeof FD && FD.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof kD ? kD : null
+     function ME(II, JI, iI) {
+       return "#" === II ? !JI.fragment && (JI.fragment = !0) : "?" === II && (JI.fragment ? "=" !== iI && !JI.fragmentQuery && (JI.fragmentQuery = !0) : !JI.query && (JI.query = !0))
```

#### 77. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1183-L1197` → after: `L1502-L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1502-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1502-L1535) · [Before (L1183-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1183-L1197)

```diff
-     function vJ(DD) {
-       const JD = new Map;
-       mJ(DD, (DD => {
-         const FD = gJ(DD);
-         null !== FD && JD.set(DD.id, FD)
-       }));
-       const FD = new Map;
-       for (const sD of DD) {
-         const DD = sD.data;
-         if (sD.type === KD.b.IncrementalSnapshot && (null === DD || void 0 === DD ? void 0 : DD.source) === KD.d.Mutation)
-           for (const sD of null !== (kD = DD.attributes) && void 0 !== kD ? kD : []) {
-             var kD;
-             const DD = sD.attributes._cssText,
-               UD = JD.get(sD.id);
-             "string" !== typeof DD || void 0 === UD || FD.has(UD) || FD.set(UD, DD)
+     function uE(II, JI) {
+       var iI;
+       if (II.length > 8192 && dm.test(II)) return Am;
+       const {
+         address: pI,
+         suffix: rI
+       } = JI.stripPunctuation ? function(II) {
+         let JI = II.length;
+         for (; JI > 0 && ".,;:!?)]}'".includes(II[JI - 1]);) JI--;
+         return {
+           address: II.slice(0, JI),
+           suffix: II.slice(JI)
+         }
+       }(II) : {
+         address: II,
+         suffix: ""
+ ... (18 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1199-L1200` → after: `L1537-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1537-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1537-L1552) · [Before (L1199-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1199-L1200)

```diff
-       }
-       return FD
+         }(mI.hash);
+       if (rE(EI) || rE(wI.head) || rE(null !== (iI = wI.tail) && void 0 !== iI ? iI : "")) return Am + rI;
+       let MI = !1;
+       (mI.username || mI.password) && (mI.username = Am, mI.password = "", MI = !0);
+       const uI = EE(EI, JI.allowNestedUrls);
+       uI.changed && (mI.search = uI.serialized, MI = !0);
+       const xI = gE(wI.head, JI.allowNestedUrls),
+         kI = null === wI.tail ? null : (eI = wI.tail, xI.lastFieldSensitive ? {
+           value: "" === eI ? "" : Am,
+           lastFieldSensitive: !0
+         } : gE(eI, JI.allowNestedUrls));
+       var eI;
+       const PI = null === kI ? xI.value : `${xI.value}?${kI.value}`;
+       PI !== mI.hash.slice(1) && (mI.hash = PI, MI = !0);
+       const DI = gI ? null != kI ? kI : xI : uI;
+       return (MI ? kE(mI.toString()) : pI) + (DI.lastFieldSensitive ? "" : rI)
```

#### 79. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1203-L1206` → after: `L1555-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1555-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1555-L1556) · [Before (L1203-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1203-L1206)

```diff
-     function PJ(DD, JD, FD) {
-       var kD;
-       if ("string" === typeof DD) {
-         if (!JD) return DD;
+     function xE(II, JI) {
+       return II.replace(sm, (iI => function(II, JI) {
```

#### 80. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1208` → after: `L1558-L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1558-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1558-L1574) · [Before (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1208)

```diff
-           return DD.replace(HJ, "$1-webkit-mask-clip: $3; $2")
+           if (!II.includes("://")) return [];
+           const JI = [...II.matchAll(am)].map((II => II.index)),
+             iI = [],
+             pI = {
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
+             };
+           let rI = 0,
+             mI = !1,
+             EI = "";
+           for (let gI = 0; II.length > gI && JI.length > rI; gI++) {
+             JI[rI] === gI && (gI > 0 && "=" !== EI && iI.push(gI), rI++);
+             const wI = II[gI];
+             ME(wI, pI, EI) ? (EI = wI, mI = !0) : mI && "=&".includes(wI) && (EI = wI)
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1210-L1218` → after: `L1576-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1576-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1576-L1598) · [Before (L1210-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1210-L1218)

```diff
-         return null === FD.pointer ? kD : function(DD, JD) {
-           return DD.replace(aJ, (DD => DD.replace(RJ, ((DD, FD, kD) => {
-             const sD = FD.toLowerCase(),
-               UD = EJ[JD][sD];
-             if (void 0 === kD) return "none" === UD ? NJ : MJ;
-             const xD = kD.toLowerCase();
-             return YJ[sD].includes(xD) ? xD === UD ? MJ : NJ : DD
-           }))))
-         }(kD, FD.pointer)
+         if (0 === iI.length) return uE(II, JI);
+         let pI = "",
+           rI = 0;
+         for (const mI of iI) pI += uE(II.slice(rI, mI), Zr(Zr({}, JI), {}, {
+           stripPunctuation: !1
+         })), rI = mI;
+         return pI + uE(II.slice(rI), JI)
+       }(iI, Zr(Zr({}, JI), {}, {
+         stripPunctuation: JI.stripPunctuation && iI.length !== II.length
+       }))))
+     }
+ 
+     function kE(II) {
+       return II.replace(om, Am)
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1220-L1226` → after: `L1600-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1600-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1600-L1617) · [Before (L1220-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1220-L1226)

```diff
-       if (Array.isArray(DD)) {
-         let JD = !1;
-         const kD = DD.map((DD => {
-           const kD = PJ(DD, !1, FD);
-           return JD ||= kD !== DD, kD
-         }));
-         return JD ? kD : DD
+       return JI % 10 == 0
+     }
+ 
+     function PE(II) {
+       const JI = [];
+       for (let mI = IE.exec(II); null !== mI; mI = IE.exec(II)) JI.push({
+         digits: mI[0],
+         start: mI.index,
+         end: mI.index + mI[0].length
+       });
+       let iI = "",
+         pI = 0,
+         rI = 0;
+       for (; JI.length > rI;) {
+         let mI = "",
+           EI = -1;
+ ... (2 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1228-L1264` → after: `L1619-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1619-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1619-L1656) · [Before (L1228-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1228-L1264)

```diff
-       if (null === DD || "object" !== typeof DD) return DD;
-       const sD = function(DD, JD) {
-           const FD = DD.attributes,
-             kD = gJ(DD),
-             sD = null !== kD && void 0 === (null === FD || void 0 === FD ? void 0 : FD._cssText) ? JD.sheets.get(kD) : void 0;
-           return void 0 === sD ? DD : {
-             ...DD,
-             attributes: {
-               ...FD,
-               _cssText: sD
-             }
-           }
-         }(DD, FD),
-         {
-           id: UD
-         } = sD,
- ... (21 more removed lines; see GitHub link above)
+       return iI + II.slice(pI)
+     }
+     const DE = {}.propertyIsEnumerable;
+ 
+     function LE(II, JI) {
+       try {
+         return qE(II, JI, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (II) {
+         return []
+       }
+     }
+ 
+     function XE(II, JI, iI, pI) {
+ ... (22 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1266-L1277` → after: `L1658-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1658-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1658-L1659) · [Before (L1266-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1266-L1277)

```diff
-           return DD.map((DD => {
-             if (DD.type !== KD.b.FullSnapshot && DD.type !== KD.b.IncrementalSnapshot) return DD;
-             const JD = PJ(DD.data, !1, FD);
-             return JD === DD.data ? DD : {
-               ...DD,
-               data: JD
-             }
-           }))
-         }(function(DD, JD) {
-           const FD = {
-             hosts: JD,
-             styleTextIds: KJ(DD)
+           if (typeof BigInt > "u") return {
+             stringValue: String(II)
```

#### 85. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1279-L1334` → after: `L1661-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1661-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1661-L1670) · [Before (L1279-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1279-L1334)

```diff
-           return DD.map((DD => DD.type === KD.b.Meta ? DD : {
-             ...DD,
-             data: iJ("data", DD.data, FD)
-           }))
-         }(JD, UD), FD);
-         return new XJ(DD, uD, kD, sD, xD, dD)
-       }
-       constructor(DD, JD, FD, kD, sD, UD) {
-         var xD, dD, uD, pD;
-         this.domClock = FD, this.canvasSelectors = kD, this.videoLayer = sD, this.replayer = void 0, this.pausedAnimations = new eJ, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (xD = n … [truncated]
-           root: DD,
-           speed: 1,
-           skipInactive: !1,
-           mouseTail: !1,
-           showWarning: !1,
-           triggerFocus: !1,
- ... (40 more removed lines; see GitHub link above)
+           const iI = BigInt(II).toString();
+           return II >= 0x8000000000000000 || -0x8000000000000000 > II ? (null == JI || JI.debug(`Attribute ${iI} is outside the int64 range; encoding it as a string`), {
+             stringValue: iI
+           }) : {
+             intValue: iI
+           }
+         }
+         return {
+           doubleValue: II
+         }
```

#### 86. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1336-L1341` → after: `L1672-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1672-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1672-L1703) · [Before (L1336-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1336-L1341)

```diff
-       placeVideoOverCanvas() {
-         const DD = this.replayer.iframe.contentDocument,
-           JD = null === DD ? null : function(DD, JD) {
-             for (const FD of JD) {
-               const JD = DD.querySelector(FD);
-               if (null !== JD) return JD
+       if ("string" == typeof II) return {
+         stringValue: Er(II)
+       };
+       if ("function" == typeof II) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof II) return {
+         stringValue: String(II)
+       };
+       if ("object" == typeof II && null !== II) {
+         if (iI.ancestors.has(II)) return {
+           stringValue: "[Circular]"
+         };
+         if (pI >= 20) return {
+           stringValue: rr
+         };
+ ... (16 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1343-L1364` → after: `L1705-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1705-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1705-L1712) · [Before (L1343-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1343-L1364)

```diff
-             return null
-           }(DD, this.canvasSelectors),
-           FD = this.videoLayer.element;
-         null !== JD ? (FD.previousSibling !== JD && JD.after(FD), FD.style.display = "", FD.style.left = `${JD.offsetLeft}px`, FD.style.top = `${JD.offsetTop}px`, FD.style.width = `${JD.offsetWidth}px`, FD.style.height = `${JD.offsetHeight}px`) : FD.style.display = "none"
-       }
-     }
-     const wJ = {
-       width: 1280,
-       height: 720
-     };
-     class WJ {
-       constructor(DD, JD) {
-         this.root = DD, this.onViewportChanged = JD, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", DD.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
-           this.fit()
-         })), this.resizeObserver.observe(DD)
-       }
- ... (6 more removed lines; see GitHub link above)
+           } : {
+             kvlistValue: {
+               values: qE(II, JI, iI, pI + 1)
+             }
+           }
+         } finally {
+           iI.ancestors.delete(II)
+         }
```

#### 88. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1366-L1373` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1714-L1715) · [Before (L1366-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1366-L1373)

```diff
-       fit() {
-         var DD;
-         const JD = null !== (DD = this.viewport) && void 0 !== DD ? DD : wJ,
-           FD = this.root.getBoundingClientRect(),
-           kD = Math.min(FD.width / JD.width, FD.height / JD.height),
-           sD = (FD.width - JD.width * kD) / 2,
-           UD = (FD.height - JD.height * kD) / 2;
-         this.element.style.transform = `translate(${sD}px, ${UD}px) scale(${kD})`
+       return {
+         stringValue: Er(String(II))
```

#### 89. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1376-L1405` → after: `L1718-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1718-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1718-L1730) · [Before (L1376-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1376-L1405)

```diff
-     class AJ {
-       constructor(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
-           FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FJ;
-         this.urls = void 0, this.urls = new sJ(DD, "video URLs", JD, FD)
-       }
-       reset(DD) {
-         this.urls.reset(DD.flatMap((DD => {
-           var JD;
-           return null !== (JD = function(DD) {
-             return "url" in DD ? null === DD.url ? null : {
-               sequence: DD.sequence,
-               url: DD.url
-             } : void 0 === DD.partUrls ? null : {
-               sequence: DD.sequence,
-               partUrls: DD.partUrls
- ... (14 more removed lines; see GitHub link above)
+ 
+     function HE(II, JI, iI, pI) {
+       const rI = [],
+         mI = Math.min(II.length, 1e3);
+       let EI = 0;
+       for (; mI > EI && iI.remainingNodes > 0; EI++) try {
+         const mI = EI in II ? II[EI] : void 0;
+         if (Ai(mI)) continue;
+         rI.push(XE(mI, JI, iI, pI))
+       } catch (II) {
+         rI.push({
+           stringValue: mr
+         })
```

#### 90. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1408` → after: `L1736-L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1736-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1736-L1737) · [Before (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1408)

```diff
-     async function DF(DD, JD, FD) {
+ 
+     function qE(II, JI, iI, pI) {
```

#### 91. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1410-L1416` → after: `L1739-L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1739-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1739-L1748) · [Before (L1410-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1410-L1416)

```diff
-       let sD = DD.length,
-         UD = 0;
-       return await Promise.all(Array.from({
-         length: Math.min(3, DD.length)
-       }, (() => (async () => {
-         for (; UD < sD;) {
-           const dD = UD++;
+       for (const mI in II)
+         if (DE.call(II, mI)) {
+           if (!mI) {
+             null == JI || JI.debug("Dropping an attribute with an empty key");
+             continue
+           }
+           if (rI.length >= 1e3 || 0 >= iI.remainingNodes) {
+             null == JI || JI.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+           }
```

#### 92. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1418` → after: `L1750-L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1750-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1750-L1755) · [Before (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1418)

```diff
-             kD[dD] = await JD(DD[dD], FD)
+             const EI = II[mI];
+             if (Ni(EI) || ni(EI)) continue;
+             rI.push({
+               key: Er(mI),
+               value: XE(EI, JI, iI, pI)
+             })
```

#### 93. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1420-L1421` → after: `L1757-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1757-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1757-L1762) · [Before (L1420-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1420-L1421)

```diff
-             if (FD.aborted) throw xD;
-             console.warn(`Replay video part ${dD} failed to load; playing the parts before it.`, xD), sD = Math.min(sD, dD)
+             rI.push({
+               key: Er(mI),
+               value: {
+                 stringValue: mr
+               }
+             })
```

#### 94. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1423-L1424` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1764) · [Before (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1423-L1424)

```diff
-         }
-       })()))), kD.slice(0, sD)
+         } return rI
```

#### 95. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1427-L1493` → after: `L1767-L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1767-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1767-L1777) · [Before (L1427-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1427-L1493)

```diff
-     function JF(DD) {
-       const JD = [];
-       let FD = 0;
-       for (const zD of DD) JD.push(FD), FD += zD.byteLength;
-       let kD = 0;
-       const sD = FD => {
-           for (; JD[kD] > FD;) kD--;
-           for (; kD + 1 < JD.length && JD[kD + 1] <= FD;) kD++;
-           return DD[kD][FD - JD[kD]]
-         },
-         UD = DD => sD(DD) * 2 ** 24 + 65536 * sD(DD + 1) + 256 * sD(DD + 2) + sD(DD + 3);
-       let xD = 0,
-         dD = !1,
-         uD = !1,
-         pD = 0;
-       for (; xD + 8 <= FD;) {
- ... (51 more removed lines; see GitHub link above)
+     function hE(II, JI, iI) {
+       return Zr(Zr(Zr(Zr({}, gr({}, II.resourceAttributes)), {}, {
+         "service.name": II.serviceName || "unknown_service"
+       }, II.environment && {
+         "deployment.environment": II.environment
+       }), II.serviceVersion && {
+         "service.version": II.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": JI,
+         "telemetry.sdk.version": iI
+       })
```

#### 96. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1497` → after: `L1782-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1782-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1782-L1785) · [Before (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1497)

```diff
-       return `${DD}/${JD}`
+       const iI = gr({}, II),
+         pI = {};
+       for (const rI of ZE)({}).hasOwnProperty.call(iI, rI) && (pI[rI] = iI[rI], delete iI[rI]);
+       return [...LE(iI, JI), ...LE(pI, JI)]
```

#### 97. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1501-L1510` → after: `L1830-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1830-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1830-L1834) · [Before (L1501-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1501-L1510)

```diff
-       const JD = function(DD) {
-         return DD.map(((JD, FD) => {
-           const kD = DD[FD + 1];
-           return void 0 === kD ? JD.endMs : Math.min(JD.endMs, kD.startMs)
-         }))
-       }(DD);
-       return DD.map(((DD, FD) => ({
-         ...DD,
-         endMs: JD[FD]
-       }))).filter((DD => DD.endMs > DD.startMs))
+       try {
+         return Er(String(II))
+       } catch (II) {
+         return mr
+       }
```

#### 98. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1513-L1522` → after: `L1837-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1837-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1837-L1870) · [Before (L1513-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1513-L1522)

```diff
-     function xF(DD, JD) {
-       let FD = 0,
-         kD = DD.length - 1;
-       for (; FD <= kD;) {
-         const sD = FD + kD >> 1,
-           UD = DD[sD];
-         if (JD < UD.startMs) kD = sD - 1;
-         else {
-           if (!(JD >= UD.endMs)) return UD;
-           FD = sD + 1
+     function FE(II, JI, iI, pI) {
+       const rI = II.level || "info",
+         {
+           text: mI,
+           number: EI
+         } = cE[rI] || nE,
+         gI = function() {
+           let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(II) + "000000"
+         }(Vi(pI) ? pI : void 0),
+         wI = {};
+       JI.distinctId && (wI.posthogDistinctId = JI.distinctId), JI.sessionId && (wI.sessionId = JI.sessionId), JI.windowId && (wI["window.id"] = JI.windowId), Ai(JI.sessionStartTimestamp) || (wI.sessionStartTimestamp = String(JI.sessionStartTimestamp)), Ai(JI.lastActivityTimestamp … [truncated]
+       const MI = Zr({}, wI),
+         uI = II.attributes;
+       if (uI) {
+         let II = [];
+ ... (18 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1525` → after: `L1873-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1873-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1873-L1883) · [Before (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1525)

```diff
-       return null
+       const xI = {
+         timeUnixNano: gI,
+         observedTimeUnixNano: gI,
+         severityNumber: EI,
+         severityText: mI,
+         body: {
+           stringValue: CE(II.body)
+         },
+         attributes: LE(MI, iI)
+       };
+       return II.trace_id && (xI.traceId = II.trace_id), II.span_id && (xI.spanId = II.span_id), ni(II.trace_flags) || (xI.flags = II.trace_flags), xI
```

#### 100. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1528-L1529` → after: `L1886-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1886-L1887) · [Before (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1528-L1529)

```diff
-     function dF(DD, JD) {
-       return (JD - DD.startMs) / 1e3
+     function NE(II, JI, iI) {
+       return hE(II, JI, iI)
```

#### 101. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1532-L1533` → after: `L1890-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1890-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1890-L1904) · [Before (L1532-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1532-L1533)

```diff
-     function uF(DD) {
-       return Math.max(.4, .1 * DD)
+     function AE(II, JI, iI, pI) {
+       return {
+         resourceLogs: [{
+           resource: {
+             attributes: KE(JI)
+           },
+           scopeLogs: [{
+             scope: {
+               name: iI,
+               version: pI
+             },
+             logRecords: II
+           }]
+         }]
+       }
```

#### 102. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1535-L1560` → after: `L1906-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1906-L1908) · [Before (L1535-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1535-L1560)

```diff
- 
-     function pF(DD) {
-       return Math.max(.0625, Math.min(16, DD))
-     }
-     class zF {
-       constructor(DD, JD, FD, kD, sD, UD, xD) {
-         this.still = JD, this.clock = FD, this.frameDurationS = kD, this.wallNowMs = sD, this.onLoadFailed = xD, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new kF, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = UF(DD), this.segmentUrls = new AJ(UD), this.segmentUrls.reset(this.segments), this … [truncated]
-           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
-         })), this.element.appendChild(this.stillImage)
-       }
- ... (10 more removed lines; see GitHub link above)
+     var VE = class {
+       constructor(II) {
+         this._onFire = II, this._firesAt = 0
```

#### 103. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1562-L1564` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1910-L1911) · [Before (L1562-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1562-L1564)

```diff
-       failedAt(DD) {
-         const JD = xF(this.segments, DD);
-         return null !== JD && this.failed.has(JD.sequence)
+       get pending() {
+         return !!this._timer
```

#### 104. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1566-L1568` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1913-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1913-L1916) · [Before (L1566-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1566-L1568)

```diff
-       replaceSegments(DD, JD) {
-         for (const FD of this.slots.values()) this.release(FD);
-         this.slots.clear(), this.failed.clear(), this.segments = UF(DD), this.segmentUrls.reset(this.segments), this.still = JD
+       arm(II) {
+         this.clear(), this._firesAt = Date.now() + II, this._timer = Dr((() => {
+           this._timer = void 0, this._onFire()
+         }), II)
```

#### 105. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1570-L1590` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1918-L1919) · [Before (L1570-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1570-L1590)

```diff
-       update(DD) {
-         var JD, FD;
-         this.segmentUrls.update(this.segments, DD, this.clock.speed);
-         const kD = xF(this.segments, DD),
-           sD = function(DD, JD) {
-             const FD = DD.find((DD => DD.startMs > JD));
-             return void 0 === FD ? null : FD.startMs - JD <= ("parts" in FD ? 15e3 : 8e3) ? FD : null
-           }(this.segments, DD);
-         this.evictExcept([kD, sD, null !== (JD = null === (FD = this.shown) || void 0 === FD ? void 0 : FD.segment) && void 0 !== JD ? JD : null]), null !== sD && this.getSlot(sD), this.showStill(null === kD ? function(DD, JD, FD) {
-           if (null === JD) return null;
-           const kD = DD.at(-1);
-           return void 0 === kD ? FD >= JD.atMs - 1e4 ? JD : null : FD >= kD.endMs && Math.abs(JD.atMs - kD.endMs) <= 1e4 ? JD : null
-         }(this.segments, this.still, DD) : null);
-         const UD = null === kD ? null : this.getSlot(kD);
-         if (null !== UD) {
-           this.sync(UD, dF(UD.segment, DD)), UD.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !UD.video.seeking && this.show(UD);
- ... (5 more removed lines; see GitHub link above)
+       armNoEarlierThan(II) {
+         this._timer && Date.now() + II <= this._firesAt || this.arm(II)
```

#### 106. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1592-L1606` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1921-L1922) · [Before (L1592-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1592-L1606)

```diff
-       getSyncStats() {
-         const {
-           frames: DD,
-           sumAbsDriftMs: JD,
-           maxAbsDriftMs: FD,
-           withinOneFrame: kD,
-           seeks: sD
-         } = this.stats;
-         return {
-           frames: DD,
-           meanAbsDriftMs: 0 === DD ? 0 : JD / DD,
-           maxAbsDriftMs: FD,
-           withinOneFrame: 0 === DD ? 1 : kD / DD,
-           seeks: sD
-         }
+       clear() {
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 107. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1608-L1615` → after: `L1924-L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1924-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1924-L1940) · [Before (L1608-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1608-L1615)

```diff
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }
+     };
+ 
+     function bE() {
+       return .75 + .5 * Math.random()
+     }
+ 
+     function WE(II, JI, iI, pI) {
+       const rI = Math.min(Math.max(0, JI - 1), 6),
+         mI = II * Math.pow(2, rI);
+       return Math.round((void 0 === pI ? mI : Math.min(mI, Math.max(pI, II))) * iI)
+     }
+     var GE = class {
+       constructor(II, JI, iI, pI, rI) {
+         let mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           EI = arguments.length > 6 ? arguments[6] : void 0;
+         var gI;
+ ... (1 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1617-L1618` → after: `L1942-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1942-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1942-L1943) · [Before (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1617-L1618)

```diff
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(Mi.LogsQueue, [])
```

#### 109. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1620-L1622` → after: `L1945-L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1945-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1945-L1946) · [Before (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1620-L1622)

```diff
-       destroy() {
-         for (const DD of this.slots.values()) this.release(DD);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       reset() {
+         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
```

#### 110. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1624-L1684` → after: `L1948-L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1948-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1948-L1959) · [Before (L1624-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1624-L1684)

```diff
-       sync(DD, JD) {
-         const {
-           video: FD
-         } = DD;
-         if (FD.seeking) return;
-         const {
-           playing: kD,
-           speed: sD
-         } = this.clock, UD = kD && sD < 16, xD = function(DD) {
-           let {
-             targetS: JD,
-             currentS: FD,
-             playing: kD,
-             speed: sD,
-             frameDurationS: UD
-           } = DD;
- ... (45 more removed lines; see GitHub link above)
+       onReconnect() {
+         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
+       }
+       captureLog(II, JI) {
+         var iI;
+         if (this._instance.isDisabled) return;
+         if (this._instance.optedOut) return;
+         if (!(null == II ? void 0 : II.body)) return;
+         const pI = this._runBeforeSend(II);
+         if (null === pI) return;
+         if (!pI.body) return void this._logger.info("Log was rejected in beforeSend function");
+         if (!this._checkRateLimit()) return;
```

#### 111. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1686-L1690` → after: `L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1961) · [Before (L1686-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1686-L1690)

```diff
-           segment: DD,
-           video: sD,
-           seekStartedWallMs: null,
-           objectUrl: null,
-           abort: new AbortController
+           record: FE(pI, null !== (iI = null == JI ? void 0 : JI.context) && void 0 !== iI ? iI : this._getContext(), this._logger, null == JI ? void 0 : JI.occurredAtMs)
```

#### 112. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1692-L1708` → after: `L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1963) · [Before (L1692-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1692-L1708)

```diff
-         return null !== FD ? this.playBlob(UD, FD) : null !== kD && ("url" in kD ? sD.src = kD.url : this.loadParts(UD, kD.partUrls)), sD.addEventListener("seeked", (() => {
-           if (null !== UD.seekStartedWallMs) {
-             const DD = (this.wallNowMs() - UD.seekStartedWallMs) / 1e3;
-             this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, DD), UD.seekStartedWallMs = null
-           }
-         })), sD.addEventListener("loadeddata", (() => {
-           this.slots.get(DD.sequence) === UD && this.failed.delete(DD.sequence)
-         })), sD.addEventListener("error", (() => {
-           this.slots.get(DD.sequence) === UD && (console.error(`Replay video segment ${DD.sequence} failed to load.`, sD.error), this.markFailed(DD))
-         })), this.watchFrames(UD), this.element.appendChild(sD), this.slots.set(DD.sequence, UD), UD
-       }
-       loadParts(DD, JD) {
-         this.blobs.load(DD.segment.sequence, JD, DD.abort.signal).then((JD => {
-           if (this.slots.get(DD.segment.sequence) === DD) return null === JD ? (console.error(`Replay video segment ${DD.segment.sequence} has no playable parts.`), void this.markFailed(DD.segment)) : void this.playBlob(DD, JD)
-         }), (JD => {
-           this.slots.get(DD.segment.sequence) === DD && (console.error(`Replay video segment ${DD.segment.sequence} failed to load.`, JD), this.markFailed(DD.segment))
- ... (1 more removed lines; see GitHub link above)
+         this._onReady((() => this._enqueue(rI)))
```

#### 113. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1710-L1714` → after: `L1965-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1965-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1965-L1977) · [Before (L1710-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1710-L1714)

```diff
-       playBlob(DD, JD) {
-         DD.objectUrl = URL.createObjectURL(JD), DD.video.src = DD.objectUrl
-       }
-       markFailed(DD) {
-         this.failed.add(DD.sequence), this.onLoadFailed()
+       _runBeforeSend(II) {
+         const JI = this._config.beforeSend;
+         if (!JI) return II;
+         const iI = Zi(JI) ? JI : [JI];
+         let pI = II;
+         for (const rI of iI) try {
+           const II = rI(pI);
+           if (!II) return this._logger.info("Log was rejected in beforeSend function"), null;
+           pI = II
+         } catch (II) {
+           return this._logger.error("Error in beforeSend function for log:", II), null
+         }
+         return pI
```

#### 114. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1716-L1720` → after: `L1979-L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1979-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L1979-L2017) · [Before (L1716-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1716-L1720)

```diff
-       showStill(DD) {
-         const JD = null !== DD && DD.url !== this.failedStillUrl ? DD : null;
-         null !== JD && this.stillImage.getAttribute("src") !== JD.url && (this.stillImage.src = JD.url);
-         const FD = null !== JD && this.stillImage.complete && this.stillImage.naturalWidth > 0;
-         FD !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", FD), this.stillShown = FD)
+       _checkRateLimit() {
+         if (void 0 === this._maxLogsPerInterval) return !0;
+         const II = Date.now(),
+           JI = II - this._intervalWindowStart;
+         return this._rateCapWindowMs > JI && JI >= 0 || (this._intervalWindowStart = II, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
+       }
+       flush() {
+         var II = this;
+         return Yi((function*() {
+           if (!II._instance.isDisabled) return II._flushPromise || (II._flushPromise = II._flushInner().finally((() => {
+             II._flushPromise = null
+           }))), II._flushPromise
+         }))()
+       }
+       _flushInner() {
+         var II = this;
+ ... (23 more added lines; see GitHub link above)
```

#### 115. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1722-L1724` → after: `L2019-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2019-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2019-L2026) · [Before (L1722-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1722-L1724)

```diff
-       show(DD) {
-         var JD;
-         this.shown !== DD && (null === (JD = this.shown) || void 0 === JD || JD.video.classList.remove("brv-video-shown"), null === DD || void 0 === DD || DD.video.classList.add("brv-video-shown"), this.shown = DD)
+       _persistQueueAdvance(II) {
+         var JI = this;
+         return Yi((function*() {
+           var iI;
+           const pI = Math.max(0, II - JI._evictedSinceAdvance),
+             rI = null !== (iI = JI._instance.getPersistedProperty(Mi.LogsQueue)) && void 0 !== iI ? iI : [];
+           JI._instance.setPersistedProperty(Mi.LogsQueue, rI.slice(pI)), yield JI._waitForStoragePersist()
+         }))()
```

#### 116. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1726-L1727` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2028-L2029) · [Before (L1726-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1726-L1727)

```diff
-       evictExcept(DD) {
-         for (const [JD, FD] of this.slots) DD.includes(FD.segment) || (this.release(FD), this.slots.delete(JD))
+       _buildResourceAttributes() {
+         return NE(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
```

#### 117. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1729-L1730` → after: `L2031-L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2031-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2031-L2062) · [Before (L1729-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1729-L1730)

```diff
-       release(DD) {
-         this.shown === DD && (this.shown = null), DD.abort.abort(), DD.video.pause(), DD.video.removeAttribute("src"), DD.video.load(), DD.video.remove(), null !== DD.objectUrl && URL.revokeObjectURL(DD.objectUrl)
+       _enqueue(II) {
+         var JI;
+         if (this._instance.optedOut) return;
+         const iI = null !== (JI = this._instance.getPersistedProperty(Mi.LogsQueue)) && void 0 !== JI ? JI : [];
+         this._maxQueueSize > iI.length || (iI.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), iI.push(II), this._instance.setPersistedProperty(Mi.LogsQueue, iI), this._maxBufferSize > iI.length || this._retryAfter.isOpen()  … [truncated]
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
+       }
+       _nextFlushDelay() {
+         return Math.max(WE(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
+       }
+       _hasQueuedRecords() {
+         const II = this._instance.getPersistedProperty(Mi.LogsQueue);
+         return !!II && II.length > 0
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1732-L1756` → after: `L2064-L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2064-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2064-L2071) · [Before (L1732-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1732-L1756)

```diff
-       watchFrames(DD) {
-         const {
-           video: JD
-         } = DD;
-         if ("function" !== typeof JD.requestVideoFrameCallback) return;
-         const FD = (kD, sD) => {
-           if (!this.slots.has(DD.segment.sequence)) return;
-           const UD = JD.ownerDocument.defaultView,
-             xD = null === UD ? 0 : UD.performance.timeOrigin - performance.timeOrigin,
-             dD = dF(DD.segment, this.clock.timeAtWall(sD.expectedDisplayTime + xD)),
-             uD = this.lastPresented,
-             pD = this.wallNowMs() - this.lastSeekWallMs > 1e3;
-           if (null !== uD && uD.slot === DD && pD && this.clock.playing && sD.mediaTime > uD.mediaTimeS) {
-             const DD = Math.abs(function(DD, JD, FD) {
-               return FD < DD ? 1e3 * (FD - DD) : 1e3 * Math.max(0, FD - JD)
-             }(uD.mediaTimeS, sD.mediaTime, uD.clockMediaTimeS));
- ... (9 more removed lines; see GitHub link above)
+       _flushInBackground() {
+         this.flush().then((() => {
+           this._consecutiveFlushFailures = 0, this._flushJitter = 1
+         }), (II => {
+           this._consecutiveFlushFailures++, this._flushJitter = bE(), this._logger.error("PostHog logs flush failed:", II)
+         })).finally((() => {
+           !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
+         }))
```

#### 119. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1759-L1798` → after: `L2079-L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2079-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2079-L2099) · [Before (L1759-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1759-L1798)

```diff
-     const jF = 1 / 30,
-       tF = ["#noa-canvas", "#noa-container"];
-     class eF {
-       constructor(DD, JD) {
-         var FD, kD, sD, UD, xD, dD, uD, pD;
-         let zD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.Yj);
-           const DD = performance.now();
-           this.applySkips();
-           const JD = this.clock.timeMs();
-           this.annotations.update(JD, this.clock.speed), this.videoLayer.update(JD), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(JD)) : this.domLayer.update(JD, this.clock.playing, DD);
-           const FD = this.getState();
-           (null === this.lastState || function(DD, JD) {
-             return Object.keys(DD).some((FD => "positionMs" === FD ? Math.floor(DD.positionMs / 1e3) !== Math.floor(JD.positionMs / 1e3) : DD[FD] !== JD[FD]))
-           }(FD, this.lastState)) && this.emitState(FD)
- ... (24 more removed lines; see GitHub link above)
+ 
+     function fE(II, JI, iI, pI) {
+       let rI = "";
+       return pI && (rI = Object.keys(pI).sort().map((II => `${JSON.stringify(II)}:${JSON.stringify(pI[II])}`)).join(",")), `${II}\0${JI}\0${null!=iI?iI:""}\0${rI}`
+     }
+     var sE = class {
+       constructor(II, JI, iI) {
+         this._instance = II, this._config = JI, this._logger = iI, this._series = new Map, this._flushTimer = new VE((() => this.flush().catch((II => {
+           this._logger.error("Metrics flush failed:", II)
+         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Mr, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
+       }
+       count(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           iI = arguments.length > 2 ? arguments[2] : void 0;
+         this._capture({
+           name: II,
+ ... (5 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1800-L1801` → after: `L2101-L2108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2101-L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2101-L2108) · [Before (L1800-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1800-L1801)

```diff
-       get inactiveRanges() {
-         return this.annotations.inactiveRanges
+       gauge(II, JI, iI) {
+         this._capture({
+           name: II,
+           type: "gauge",
+           value: JI,
+           unit: null == iI ? void 0 : iI.unit,
+           attributes: null == iI ? void 0 : iI.attributes
+         })
```

#### 121. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1803-L1804` → after: `L2110-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2110-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2110-L2117) · [Before (L1803-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1803-L1804)

```diff
-       get videoGaps() {
-         return this.annotations.videoGaps
+       histogram(II, JI, iI) {
+         this._capture({
+           name: II,
+           type: "histogram",
+           value: JI,
+           unit: null == iI ? void 0 : iI.unit,
+           attributes: null == iI ? void 0 : iI.attributes
+         })
```

#### 122. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1806-L1807` → after: `L2119-L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2119-L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2119-L2167) · [Before (L1806-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1806-L1807)

```diff
-       get frames() {
-         return this.annotations.frames
+       flush() {
+         var II = this;
+         const JI = this._flushPromise,
+           iI = function() {
+             var iI = Yi((function*() {
+               JI && (yield JI.catch((() => {}))), yield II._doFlush()
+             }));
+             return function() {
+               return iI.apply(this, arguments)
+             }
+           }()().finally((() => {
+             this._flushPromise === iI && (this._flushPromise = null)
+           }));
+         return this._flushPromise = iI, iI
+       }
+       drainWindow() {
+ ... (33 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1809-L1810` → after: `L2169-L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2169-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2169-L2170) · [Before (L1809-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1809-L1810)

```diff
-       get input() {
-         return this.annotations.input
+       _admitNewSeries() {
+         return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribut … [truncated]
```

#### 124. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1812-L1814` → after: `L2172-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2172-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2172-L2196) · [Before (L1812-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1812-L1814)

```diff
-       subscribe(DD) {
-         return this.listeners.add(DD), DD(this.getState()), () => {
-           this.listeners.delete(DD)
+       _fold(II, JI) {
+         switch (II.type) {
+           case "count":
+             var iI;
+             II.total = (null !== (iI = II.total) && void 0 !== iI ? iI : 0) + JI;
+             break;
+           case "gauge":
+             II.last = JI;
+             break;
+           case "histogram": {
+             II.hist || (II.hist = {
+               count: 0,
+               sum: 0,
+               min: JI,
+               max: JI,
+               bucketCounts: new Array(jE.length + 1).fill(0)
+ ... (9 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1817-L1827` → after: `L2199-L2328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2199-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2199-L2328) · [Before (L1817-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1817-L1827)

```diff
-       getState() {
-         const DD = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(DD),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(DD),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+       _runBeforeSend(II) {
+         const JI = this._config.beforeSend;
+         if (!JI) return II;
+         const iI = Zi(JI) ? JI : [JI];
+         let pI = II;
+         for (const rI of iI) try {
+           const II = rI(pI);
+           if (!II) return this._logger.info("Metric was rejected in beforeSend function"), null;
+           pI = II
+         } catch (II) {
+           return this._logger.error("Error in beforeSend function for metric:", II), null
+         }
+         return pI
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
+ ... (114 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1830-L1831` → after: `L2331-L2463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2331-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2331-L2463) · [Before (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1830-L1831)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
+     };
+     const tE = function(II) {
+         let {
+           debugEnabled: JI
+         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const iI = {
+           _log(iI) {
+             let pI;
+             try {
+               pI = typeof window > "u" ? void 0 : window
+             } catch (II) {
+               return
+             }
+             for (var mI = arguments.length, EI = new Array(mI > 1 ? mI - 1 : 0), gI = 1; gI < mI; gI++) EI[gI - 1] = arguments[gI];
+             pI && (rI.DEBUG || pI.POSTHOG_DEBUG || JI) && !ni(pI.console) && pI.console && ("__rrweb_original__" in pI.console[iI] ? pI.console[iI].__rrweb_original__ : pI.console[iI])(II, ...EI)
+           },
+ ... (117 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1833-L1834` → after: `L2465-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2465-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2465-L2538) · [Before (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1833-L1834)

```diff
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
+     };
+     Math.trunc || (Math.trunc = function(II) {
+       return 0 > II ? Math.ceil(II) : Math.floor(II)
+     }), Number.isInteger || (Number.isInteger = function(II) {
+       return Vi(II) && isFinite(II) && Math.floor(II) === II
+     });
+     var Jg = class II {
+         constructor(II) {
+           if (this.bytes = II, 16 !== II.length) throw new TypeError("not 128-bit length")
+         }
+         static fromFieldsV7(JI, iI, pI, rI) {
+           if (!Number.isInteger(JI) || !Number.isInteger(iI) || !Number.isInteger(pI) || !Number.isInteger(rI) || 0 > JI || 0 > iI || 0 > pI || 0 > rI || JI > 0xffffffffffff || iI > 4095 || pI > 1073741823 || rI > 4294967295) throw new RangeError("invalid field value");
+           const mI = new Uint8Array(16);
+           return mI[0] = JI / Math.pow(2, 40), mI[1] = JI / Math.pow(2, 32), mI[2] = JI / Math.pow(2, 24), mI[3] = JI / Math.pow(2, 16), mI[4] = JI / 256, mI[5] = JI, mI[6] = 112 | iI >>> 8, mI[7] = iI, mI[8] = 128 | pI >>> 24, mI[9] = pI >>> 16, mI[10] = pI >>> 8, mI[11] = pI, m … [truncated]
+         }
+         toString() {
+ ... (58 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1836-L1837` → after: `L2540-L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2540-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2540-L2541) · [Before (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1836-L1837)

```diff
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
+       constructor() {
+         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
```

#### 129. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1839-L1840` → after: `L2543-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2543-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2543-L2621) · [Before (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1839-L1840)

```diff
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
+     };
+     let mg;
+     const Eg = () => gg().toString(),
+       gg = () => (mg || (mg = new ig)).generate();
+     let wg = "";
+     const Mg = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
+     let ug = null;
+     const xg = {
+       _is_supported() {
+         if (!Ni(ug)) return ug;
+         if (ug = !1, BJ) try {
+           const II = `__ph_cookie_support_${Eg()}`;
+           xg._set(II, "xyz"), ug = '"xyz"' === Ig(II), xg._remove(II)
+         } catch (pI) {
+           ug = !1
+         }
+ ... (63 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1842-L1843` → after: `L2623-L2779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2623-L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2623-L2779) · [Before (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1842-L1843)

```diff
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
+     };
+     let kg = null;
+     const eg = {
+         _is_supported() {
+           if (!Ni(kg)) return kg;
+           let II = !0;
+           if (ni(lJ)) II = !1;
+           else try {
+             const JI = "__mplssupport__";
+             eg._set(JI, "xyz"), '"xyz"' !== eg._get(JI) && (II = !1), eg._remove(JI)
+           } catch (rI) {
+             II = !1
+           }
+           return II || SE.error("localStorage unsupported; falling back to cookie store"), kg = II, II
+         },
+         _error(II) {
+ ... (141 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1845-L1846` → after: `L2781-L2784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2781-L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2781-L2784) · [Before (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1845-L1846)

```diff
-       togglePlay() {
-         this.clock.playing ? this.pause() : this.play()
+     };
+     var Ng = class {
+       constructor(II) {
+         this._instance = II
```

#### 132. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1848-L1849` → after: `L2786-L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2786-L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2786-L2787) · [Before (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1848-L1849)

```diff
-       seekToPosition(DD) {
-         this.seekToTime(this.timeline.toTime(DD))
+       get _config() {
+         return this._instance.config
```

#### 133. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1851-L1852` → after: `L2789-L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2789-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2789-L2790) · [Before (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1851-L1852)

```diff
-       seekBy(DD) {
-         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + DD)
+       get consent() {
+         return this._getDnt() ? 0 : this._storedConsent
```

#### 134. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1854-L1855` → after: `L2792-L2793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2792-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2792-L2793) · [Before (L1854-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1854-L1855)

```diff
-       stepFrame(DD) {
-         this.clock.pause(), this.seekBy(DD * jF * 1e3)
+       isOptedOut() {
+         return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
```

#### 135. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1857-L1859` → after: `L2795-L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2795-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2795-L2796) · [Before (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1857-L1859)

```diff
-       setSpeed(DD) {
-         var JD;
-         this.clock.setSpeed(DD), null === (JD = this.domLayer) || void 0 === JD || JD.setSpeed(DD), this.emit()
+       isOptedIn() {
+         return !this.isOptedOut()
```

#### 136. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1861-L1862` → after: `L2798-L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2798-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2798-L2799) · [Before (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1861-L1862)

```diff
-       setSkipInactive(DD) {
-         this.skipInactive = DD, this.emit()
+       isExplicitlyOptedOut() {
+         return 0 === this.consent
```

#### 137. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1864-L1867` → after: `L2801-L2802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2801-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2801-L2802) · [Before (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1864-L1867)

```diff
-       goToChapter(DD) {
-         const JD = this.clock.timeMs(),
-           FD = 1 === DD ? this.chapters.find((DD => DD.startMs > JD + 500)) : this.chapters.findLast((DD => DD.startMs < JD - 2e3));
-         void 0 !== FD && this.seekToTime(FD.startMs)
+       isRejected() {
+         return 0 === this.consent || -1 === this.consent && this._config.opt_out_capturing_by_default
```

#### 138. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1869-L1871` → after: `L2804-L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2804-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2804-L2805) · [Before (L1869-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1869-L1871)

```diff
-       destroy() {
-         var DD;
-         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (DD = this.domLayer) || void 0 === DD || DD.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
+       optInOut(II) {
+         this.LrI._set(this._storageKey, II ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
```

#### 139. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1873-L1874` → after: `L2807-L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2807-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2807-L2808) · [Before (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1873-L1874)

```diff
-       getNotice(DD) {
-         return this.annotations.isHiddenAt(DD) ? "tabHidden" : this.videoLayer.failedAt(DD) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(DD) ? "videoGap" : null : "nothingToShow"
+       reset() {
+         this.LrI._remove(this._storageKey, this._config.cross_subdomain_cookie)
```

#### 140. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1876-L1891` → after: `L2810-L2831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2810-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2810-L2831) · [Before (L1876-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1876-L1891)

```diff
-       applySkips() {
-         var DD;
-         if (!this.clock.playing) return;
-         const JD = this.clock.timeMs(),
-           FD = this.timeline.nextPlayableTime(JD);
-         if (null === FD) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
-         const kD = this.skipInactive ? this.annotations.inactiveRanges.find((DD => FD >= DD.startMs && FD < DD.endMs - 500)) : void 0,
-           sD = null !== (DD = null === kD || void 0 === kD ? void 0 : kD.endMs) && void 0 !== DD ? DD : FD;
-         sD !== JD && this.seekToTime(sD)
-       }
-       seekToTime(DD) {
-         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, DD))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
-       }
-       syncDom() {
-         var DD;
-         null === (DD = this.domLayer) || void 0 === DD || DD.sync(this.clock.timeMs(), this.clock.playing)
+       get _storageKey() {
+         const {
+           token: II,
+           opt_out_capturing_cookie_prefix: JI,
+           consent_persistence_name: iI
+         } = this._instance.config;
+         return iI || (JI ? JI + II : "__ph_opt_in_out_" + II)
+       }
+       get _storedConsent() {
+         const II = this.LrI._get(this._storageKey);
+         return di(II) ? 1 : ei(ai, II) ? 0 : -1
+       }
+       get LrI() {
+         const II = this._config.opt_out_capturing_persistence_type,
+           JI = "localStorage" === II ? eg : xg,
+           iI = JI._is_supported() ? JI : ng;
+ ... (6 more added lines; see GitHub link above)
```

#### 141. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1893-L1894` → after: `L2833-L2834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2833-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2833-L2834) · [Before (L1893-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1893-L1894)

```diff
-       emit() {
-         this.emitState(this.getState())
+       _getDnt() {
+         return !!this._config.respect_dnt && [null == zJ ? void 0 : zJ.doNotTrack, null == zJ ? void 0 : zJ.msDoNotTrack, wi.doNotTrack, null == zJ ? void 0 : zJ.globalPrivacyControl].some((II => di(II)))
```

#### 142. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1896-L1898` → after: `L2836-L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2836-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2836-L2846) · [Before (L1896-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1896-L1898)

```diff
-       emitState(DD) {
-         this.lastState = DD;
-         for (const JD of this.listeners) JD(DD)
+     };
+ 
+     function Ag(II, JI) {
+       var iI;
+       const pI = null == II || null === (iI = II.config) || void 0 === iI ? void 0 : iI.get_current_url;
+       if (!Ki(pI)) return JI;
+       try {
+         const II = pI(JI);
+         return Ci(II) && II ? II : JI
+       } catch (II) {
+         return SE.error("Error in get_current_url, falling back to window.location.href", II), JI
```

#### 143. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1905-L1913` → after: `L2851-L2852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2851-L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2851-L2852) · [Before (L1905-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1905-L1913)

```diff
-       let {
-         label: JD,
-         held: FD,
-         wide: kD = !1
-       } = DD;
-       return (0, rD.jsx)("span", {
-         className: `brv-key${FD?" brv-key-held":""}${kD?" brv-key-wide":""}`,
-         children: JD
-       })
+       var JI;
+       return II instanceof Element && ("__POSTHOG_TOOLBAR__" === II.id || !!(null === (JI = II.closest) || void 0 === JI ? void 0 : JI.call(II, ".toolbar-global-fade-container")))
```

#### 144. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1927-L1978` → after: `L2856-L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2856-L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2856-L2860) · [Before (L1927-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1927-L1978)

```diff
-       const [JD, FD] = (0, kD.useState)({
-         bits: 0,
-         presses: []
-       });
-       return (0, kD.useEffect)((() => {
-         let JD = 0,
-           kD = "";
-         const sD = () => {
-           JD = requestAnimationFrame(sD);
-           const UD = DD.timeline.toTime(DD.getPositionMs()),
-             {
-               actions: xD,
-               keys: dD
-             } = DD.input,
-             tD = function(DD, JD) {
-               const FD = pD(DD, JD);
- ... (36 more removed lines; see GitHub link above)
+       return !!II && 1 === II.nodeType
+     }
+ 
+     function Wg(II, JI) {
+       return !!II && !!II.tagName && II.tagName.toLowerCase() === JI.toLowerCase()
```

#### 145. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1982-L2053` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2864) · [Before (L1982-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L1982-L2053)

```diff
-       let {
-         controller: JD,
-         labels: FD
-       } = DD;
-       const {
-         bits: kD,
-         presses: sD
-       } = BF(JD), UD = DD => function(DD, JD) {
-         return 0 !== (DD & 1 << xD.indexOf(JD))
-       }(kD, DD);
-       return (0, rD.jsxs)("div", {
-         className: "brv-input",
-         "aria-hidden": !0,
-         children: [(0, rD.jsx)("div", {
-           className: "brv-input-slot",
-           children: sD.map((DD => {
- ... (56 more removed lines; see GitHub link above)
+       return !!II && 3 === II.nodeType
```

#### 146. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2075-L2084` → after: `L2868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2868) · [Before (L2075-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L2075-L2084)

```diff
-       let {
-         path: JD
-       } = DD;
-       return (0, rD.jsx)("svg", {
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, rD.jsx)("path", {
-           d: JD
-         })
-       })
+       return !!II && 11 === II.nodeType && bg(II.host)
```

#### 147. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2093-L2105` → after: `L2872-L2881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2872-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2872-L2881) · [Before (L2093-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L2093-L2105)

```diff
-       let {
-         label: JD,
-         onClick: FD,
-         children: kD
-       } = DD;
-       return (0, rD.jsx)("button", {
-         type: "button",
-         className: "brv-button",
-         title: JD,
-         "aria-label": JD,
-         onClick: FD,
-         children: kD
-       })
+       return II ? Pi(II).split(/\s+/) : []
+     }
+ 
+     function fg(II, JI) {
+       const iI = function(II) {
+         var JI;
+         const iI = null == lJ || null === (JI = lJ.location) || void 0 === JI ? void 0 : JI.href;
+         return ni(iI) ? void 0 : Ag(II, iI)
+       }(JI);
+       return !!(iI && II && II.some((II => iI.match(II))))
```

#### 148. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2109-L2112` → after: `L2885-L2896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2885-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2885-L2896) · [Before (L2109-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L2109-L2112)

```diff
-       if (!document.fullscreenEnabled) return;
-       (document.fullscreenElement === DD ? document.exitFullscreen() : DD.requestFullscreen()).catch((DD => {
-         console.warn("Couldn't toggle fullscreen.", DD)
-       }))
+       let JI = "";
+       switch (typeof II.className) {
+         case "string":
+           JI = II.className;
+           break;
+         case "object":
+           JI = (II.className && "baseVal" in II.className ? II.className.baseVal : null) || II.getAttribute("class") || "";
+           break;
+         default:
+           JI = ""
+       }
+       return og(JI)
```

#### 149. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2116-L2347` → after: `L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2900) · [Before (L2116-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L2116-L2347)

```diff
-       let {
-         data: JD,
-         className: FD,
-         autoPlay: sD = !1,
-         options: UD,
-         labels: xD = SF,
-         onController: dD
-       } = DD;
-       const uD = (0, kD.useRef)(null),
-         pD = (0, kD.useRef)(null),
-         zD = (0, kD.useRef)(UD);
-       zD.current = UD;
-       const jD = (0, kD.useRef)(sD);
-       jD.current = sD;
-       const tD = (0, kD.useRef)(dD);
-       tD.current = dD;
- ... (216 more removed lines; see GitHub link above)
+       return Ai(II) ? null : Pi(II).split(/(\s+)/).filter((II => Lw(II))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
```

#### 150. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2353-L2358` → after: `L2904-L2975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2904-L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2904-L2975) · [Before (L2353-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L2353-L2358)

```diff
-       let {
-         gameAnalyticsId: JD,
-         recordingId: FD,
-         userContext: sD,
-         autoPlay: UD
-       } = DD;
+       let JI = "";
+       return gw(II) && !ww(II) && II.childNodes && II.childNodes.length && aE(II.childNodes, (function(II) {
+         var iI;
+         Gg(II) && II.textContent && (JI += null !== (iI = tg(II.textContent)) && void 0 !== iI ? iI : "")
+       })), Pi(JI)
+     }
+ 
+     function Tg(II) {
+       var JI;
+       return ni(II.target) ? II.srcElement || null : (null === (JI = II.target) || void 0 === JI ? void 0 : JI.shadowRoot) ? II.composedPath()[0] || null : II.target || null
+     }
+     const dg = ["a", "button", "form", "input", "select", "textarea", "label"];
+ 
+     function ag(II, JI) {
+       const iI = II.matches || II.matchesSelector || II.msMatchesSelector || II.mozMatchesSelector || II.webkitMatchesSelector || II.oMatchesSelector;
+       try {
+ ... (56 more added lines; see GitHub link above)
```

#### 151. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2360-L2386` → after: `L2977-L2988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2977-L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2977-L2988) · [Before (L2360-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L2360-L2386)

```diff
-         t: xD
-       } = (0, ID.I)(), [dD, uD] = (0, kD.useState)({
-         status: "loading"
-       }), [pD, zD] = (0, kD.useState)(0), jD = (0, kD.useMemo)((() => function(DD) {
-         return {
-           play: DD("studio:replayPlay"),
-           pause: DD("studio:replayPause"),
-           speed: DD("studio:replaySpeed"),
-           skipInactive: DD("studio:replaySkipIdle"),
-           fullscreen: DD("studio:replayFullscreen"),
-           tabHidden: DD("studio:replayTabHidden"),
-           videoFailed: DD("studio:replayVideoFailed"),
-           nothingToShow: DD("studio:replayNothingToShow"),
-           videoGap: DD("studio:replayVideoGap"),
-           error: DD("general:error"),
-           graphicsCrash: DD("studio:replayMarkerGraphicsCrash"),
- ... (11 more removed lines; see GitHub link above)
+         targetElementList: gI
+       } = Ew(II, !1);
+       return !(pI && function(II, JI) {
+         let iI, {
+           safeText: pI,
+           ariaLabel: rI
+         } = JI;
+         if (!0 === II) iI = Qg;
+         else {
+           if (!Zi(II)) return !1;
+           if (II.length > lg) return SE.error(`[PostHog] content_ignorelist array cannot exceed ${lg} items. Use css_selector_ignorelist for more complex matching.`), !1;
+           iI = II.map((II => II.toLowerCase()))
```

#### 152. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2388-L2398` → after: `L2990-L3001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2990-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L2990-L3001) · [Before (L2388-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L2388-L2398)

```diff
-       }(xD)), [xD]), tD = (0, kD.useMemo)((() => ({
-         resourceHosts: ZF,
-         loadTelemetryChunk: bD.B,
-         refreshUrls: async () => (0, bD.s)(await CF.d.getReplay(sD, JD, FD)),
-         segmentUrls: {
-           load: async DD => (await CF.d.getReplaySegmentUrls(sD, JD, FD, DD, [])).videoSegments,
-           maxSequences: iD.e
-         },
-         telemetryUrls: {
-           load: async DD => (await CF.d.getReplaySegmentUrls(sD, JD, FD, [], DD)).telemetrySegments,
-           maxSequences: iD.j
+         return iI.some((II => Bg(pI, II) || Bg(rI, II)))
+       }(pI, function(II, JI) {
+         for (const iI of JI)
+           if (Iw(iI)) return Jw(iI);
+         for (const iI of JI) {
+           try {
+             if ("pointer" !== (null == lJ ? void 0 : lJ.getComputedStyle(iI).getPropertyValue("cursor"))) break
+           } catch (II) {
+             break
+           }
+           const JI = Jw(iI);
+           if (JI.safeText || JI.ariaLabel) return JI
```

#### 153. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2400-L2401` → after: `L3003-L3011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3003-L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L3003-L3011) · [Before (L2400-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L2400-L2401)

```diff
-       })), [JD, FD]);
-       return (0, kD.useEffect)((() => {
+         return Jw(II)
+       }(II, gI)) || Og(gI, iI))
+     }
+     const mw = II => !II || Wg(II, "html") || !bg(II),
+       Ew = (II, JI) => {
+         if (!lJ || mw(II)) return {
+           parentIsUsefulElement: !1,
+           targetElementList: []
+         };
```

#### 154. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2403-L2425` → after: `L3013-L3018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3013-L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L3013-L3018) · [Before (L2403-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L2403-L2425)

```diff
-         return uD({
-           status: "loading"
-         }), (0, bD.D)({
-           getReplay: () => CF.d.getReplay(sD, JD, FD),
-           loadDomEvents: bD.y,
-           onPreparing: () => {
-             uD({
-               status: "preparing"
-             })
-           },
-           wait: DD => new Promise((JD => {
-             setTimeout(JD, DD)
-           })),
-           isCancelled: () => DD
-         }).then((JD => {
-           if (!DD && null !== JD) {
- ... (7 more removed lines; see GitHub link above)
+         const pI = [II];
+         let rI = II;
+         for (; rI.parentNode && !Wg(rI, "body");) {
+           if (jg(rI.parentNode)) {
+             pI.push(rI.parentNode.host), rI = rI.parentNode.host;
+             continue
```

#### 155. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2427-L2455` → after: `L3020-L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3020-L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L3020-L3052) · [Before (L2427-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L2427-L2455)

```diff
-         })).catch((JD => {
-           console.error("Failed to load studio replay", JD), DD || uD({
-             status: "error",
-             message: (0, bD.n)(JD, xD("studio:replayLoadFailed"))
-           })
-         })), () => {
-           DD = !0
-         }
-       }), [JD, FD, pD]), "loading" === dD.status ? (0, rD.jsx)("div", {
-         className: "StudioReplaysMessage",
-         children: (0, rD.jsx)(CD.c, {})
-       }) : "preparing" === dD.status ? (0, rD.jsxs)("div", {
-         className: "StudioReplaysMessage",
-         children: [(0, rD.jsx)(CD.c, {}), xD("studio:replayPreparing")]
-       }) : "error" === dD.status ? (0, rD.jsxs)("div", {
-         className: "StudioReplaysMessage",
- ... (13 more removed lines; see GitHub link above)
+           const mI = Yg(rI);
+           if (!mI) break;
+           if (JI || dg.indexOf(mI.tagName.toLowerCase()) > -1) iI = !0;
+           else try {
+             const II = lJ.getComputedStyle(mI);
+             II && "pointer" === II.getPropertyValue("cursor") && (iI = !0)
+           } catch (II) {}
+           pI.push(mI), rI = mI
+         }
+         return {
+           parentIsUsefulElement: iI,
+           targetElementList: pI
+         }
+       };
+ 
+     function gw(II) {
+ ... (17 more added lines; see GitHub link above)
```

#### 156. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2459-L2476` → after: `L3056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L3056) · [Before (L2459-L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L2459-L2476)

```diff
-       let {
-         onPlay: JD
-       } = DD;
-       const {
-         t: FD
-       } = (0, ID.I)();
-       return (0, rD.jsx)("button", {
-         type: "button",
-         className: "StudioReplayPlaceholder",
-         "aria-label": FD("general:play"),
-         onClick: JD,
-         children: (0, rD.jsx)("span", {
-           className: "StudioReplayPlaceholderPlay",
-           children: (0, rD.jsx)(VD.e, {
-             name: "play"
-           })
- ... (2 more removed lines; see GitHub link above)
+       return !!(Wg(II, "input") && !["button", "checkbox", "submit", "reset"].includes(II.type) || Wg(II, "select") || Wg(II, "textarea") || "true" === II.getAttribute("contenteditable"))
```

#### 157. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2478-L2504` → after: `L3058-L3063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3058-L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L3058-L3063) · [Before (L2478-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L2478-L2504)

```diff
-     var TF = FD(1530);
-     const iF = bD.P.replay,
-       mF = bD.P.filters,
-       KF = bD.P.endedAt,
-       EF = {
-         newPlayers: "studio:replaysFilterNewPlayers",
-         quickQuits: "studio:replaysFilterQuickQuits",
-         neverMoved: "studio:replaysFilterNeverMoved",
-         leftAfterDying: "studio:replaysFilterLeftAfterDying",
-         unboundKeys: "studio:replaysFilterUnboundKeys",
-         lowFps: "studio:replaysFilterLowFps",
-         mobile: "studio:replaysFilterMobile",
-         chromebooks: "studio:replaysFilterChromebooks",
-         errors: "studio:replaysFilterErrors"
-       },
-       YF = {
- ... (11 more removed lines; see GitHub link above)
+     const Mw = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
+       uw = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
+       xw = [16, 15, 14, 13],
+       kw = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
+       ew = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
+       Pw = /[0-9A-Za-z_]/;
```

#### 158. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2507-L2536` → after: `L3066-L3072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3066-L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L3066-L3072) · [Before (L2507-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L2507-L2536)

```diff
-       let {
-         item: JD,
-         selected: FD,
-         onSelect: kD
-       } = DD;
-       const {
-         t: sD
-       } = (0, ID.I)(), xD = (0, bD.o)(JD);
-       return (0, rD.jsxs)("button", {
-         type: "button",
-         className: UD()("StudioReplayListItem", {
-           StudioReplayListItemSelected: FD
-         }),
-         onClick: kD,
-         children: [(0, rD.jsxs)("div", {
-           className: "StudioReplayListItemTop",
- ... (14 more removed lines; see GitHub link above)
+       let JI = 0,
+         iI = !1;
+       for (let pI = II.length - 1; pI >= 0; pI--) {
+         let rI = II.charCodeAt(pI) - 48;
+         iI && (rI *= 2, rI > 9 && (rI -= 9)), JI += rI, iI = !iI
+       }
+       return JI % 10 == 0
```

#### 159. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2540-L2564` → after: `L3076-L3106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3076-L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L3076-L3106) · [Before (L2540-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L2540-L2564)

```diff
-       let {
-         gameAnalyticsId: JD,
-         userContext: FD,
-         availability: kD
-       } = DD;
-       const {
-         t: sD
-       } = (0, ID.I)();
-       return "on" === kD ? (0, rD.jsx)(aF, {
-         gameAnalyticsId: JD,
-         userContext: FD
-       }) : "failed" === kD ? (0, rD.jsxs)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: [(0, rD.jsx)(VD.e, {
-           name: "face-dizzy"
-         }), sD("studio:replaysStartFailed"), (0, rD.jsx)(ZD.X, {
- ... (9 more removed lines; see GitHub link above)
+       let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (Ai(II)) return !1;
+       if (Ci(II)) {
+         if (II = Pi(II), JI ? Mw.test((II || "").replace(/[- ]/g, "")) : function(II) {
+             let JI;
+             for (uw.lastIndex = 0; JI = uw.exec(II);) {
+               const II = JI[2];
+               if (!II) continue;
+               const iI = II.replace(/[- ]/g, "");
+               for (let JI = 0; iI.length > JI; JI++)
+                 for (const II of xw) {
+                   const pI = JI + II;
+                   if (iI.length >= pI) {
+                     const II = iI.slice(JI, pI);
+                     if (Mw.test(II) && Dw(II)) return !0
+                   }
+ ... (15 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2568-L2599` → after: `L3110-L3112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3110-L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L3110-L3112) · [Before (L2568-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L2568-L2599)

```diff
-       var JD, FD;
-       let {
-         gameAnalyticsId: sD,
-         userContext: xD
-       } = DD;
-       const {
-         t: dD
-       } = (0, ID.I)(), uD = function(DD, JD) {
-         const {
-           t: FD
-         } = (0, ID.I)(), [sD, UD] = (0, kD.useState)({
-           status: "loading"
-         });
-         return (0, kD.useEffect)((() => {
-           let kD = !1;
-           return UD({
- ... (16 more removed lines; see GitHub link above)
+       let JI = Sg(II);
+       return JI = `${JI} ${Hw(II)}`.trim(), Lw(JI) ? JI : ""
+     }
```

#### 161. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2601-L2605` → after: `L3114-L3165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3114-L3165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L3114-L3165) · [Before (L2601-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L2601-L2605)

```diff
-       function mD(DD) {
-         DD === BD && DD === GD || (iD.current = null, qD.current = !0, fD(!0), LD(DD), zD((JD => {
-           (0, cD.j)(JD, iF, DD)
-         }), {
-           push: !0
+     function Hw(II) {
+       let JI = "";
+       return II && II.childNodes && II.childNodes.length && aE(II.childNodes, (function(II) {
+         var iI;
+         if (II && "span" === (null === (iI = II.tagName) || void 0 === iI ? void 0 : iI.toLowerCase())) try {
+           const iI = Sg(II);
+           JI = `${JI} ${iI}`.trim(), II.childNodes && II.childNodes.length && (JI = `${JI} ${Hw(II)}`.trim())
+         } catch (II) {
+           SE.error("[AutoCapture]", II)
+         }
+       })), JI
+     }
+ 
+     function qw(II) {
+       return II.replace(/"|\\"/g, '\\"')
+     }
+ ... (36 more added lines; see GitHub link above)
```

#### 162. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2609-L2612` → after: `L3183-L3250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3183-L3250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/336.js#L3183-L3250) · [Before (L2609-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/336.js#L2609-L2612)

```diff
-       function KD(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         GD !== BD && (iD.current = GD), zD((FD => {
-           (0, cD.j)(FD, iF, GD), (0, cD.j)(FD, mF, (0, bD.i)(DD)), JD && (0, cD.j)(FD, KF, null)
+     function Fw(II, JI) {
+       let iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const pI = II.config.segment;
+       if (!pI) return JI();
+       const {
+         analytics: rI,
+         filterProperties: mI
+       } = (II => Ki(II.register))(EI = pI) ? {
+         analytics: EI
+       } : EI;
+       var EI;
+       ! function(II, JI, iI, pI) {
+         const rI = JI => {
+             const rI = () => JI.anonymousId() || Eg();
+             II.config.get_device_id = rI, pI && JI.id() && (II.register({
+               distinct_id: JI.id(),
+ ... (52 more added lines; see GitHub link above)
```
