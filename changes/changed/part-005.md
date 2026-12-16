# Changed — Bundle Modifications Report (Part 005 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `5 / 80` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 7. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L57-L66` → after: `L206-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L206-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L206-L425) · [Before (L57-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L57-L66)

```diff
-       for (; dD._html5AudioPool.length < dD.html5PoolSize;) {
-         const DD = new Audio;
-         DD._unlocked = !0, dD._releaseHtml5Audio(DD)
-       }
-       for (const JD of dD._howls)
-         if (!JD._webAudio)
-           for (const FD of JD._getSoundIds()) {
-             var DD;
-             const kD = null === (DD = JD._soundById(FD)) || void 0 === DD ? void 0 : DD._node;
-             kD && !kD._unlocked && (kD._unlocked = !0, kD.load())
+       return rI ??= iI.e(89).then((() => iI(46280))).catch((II => {
+         throw rI = null, II
+       })), rI
+     }
+ 
+     function gI() {
+       return mI ??= Promise.all([EI(), (0, pI.i)()]).then((II => {
+         let [JI] = II;
+         return JI
+       }), (II => {
+         throw mI = null, II
+       })), mI
+     }
+   },
+   41664: (II, JI, iI) => {
+     iI.d(JI, {
+ ... (204 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L69-L76` → after: `L430-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L430-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L430-L505) · [Before (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L69-L76)

```diff
-     dD._setup = function() {
-       if (null === hD || void 0 === hD || hD.call(this), dD.ctx && dD.masterGain && yD.length > 0) {
-         const JD = yD;
-         yD = [];
-         for (const FD of JD) try {
-           FD()
-         } catch (DD) {
-           console.error("Audio output waiter failed", DD)
+   },
+   41649: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => wI,
+       d: () => ZI,
+       e: () => LI,
+       g: () => cI,
+       h: () => yI,
+       l: () => KI,
+       n: () => kI,
+       o: () => PI
+     });
+     var pI = iI(756),
+       rI = iI(453),
+       mI = iI(2858),
+       EI = iI(2849),
+ ... (60 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L79-L87` → after: `L601-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L601-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L601-L621) · [Before (L79-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L79-L87)

```diff
-     }, (0, xD.l)() && (dD._unlockAudio = () => {
-       const DD = dD.ctx;
-       if (dD._audioUnlocked || !DD) return;
-       dD.autoUnlock = !1;
-       const JD = DD.createBuffer(1, 1, 22050);
-       dD._scratchBuffer = JD;
-       const FD = new AbortController;
-       let kD = "afterPaint";
-       const sD = () => {
+     }
+ 
+     function KI(II, JI, iI, pI, rI, mI, EI) {
+       JI += HI(void 0, II[0]);
+       for (let gI = 0; gI < II.length; gI++) {
+         const wI = yI(II[gI], JI, iI, pI, rI, mI, EI);
+         JI += 0 === wI ? 0 : wI + HI(II[gI], II[gI + 1])
+       }
+     }
+ 
+     function yI(II, JI, iI, rI, xI, kI, eI, PI) {
+       var DI;
+       if ("icon" === II.kind) {
+         var LI;
+         const pI = iI + wI.VERTICAL_PADDING / 2,
+           rI = null !== (LI = II.opacity) && void 0 !== LI ? LI : 1,
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L89-L115` → after: `L623-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L623-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L623-L717) · [Before (L89-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L89-L115)

```diff
-           if (dD._audioUnlocked) return;
-           null === (kD = dD._autoResume) || void 0 === kD || kD.call(dD);
-           const sD = DD.createBufferSource();
-           sD.buffer = JD, sD.connect(DD.destination), sD.start(0), DD.resume().catch((() => {})), sD.onended = () => {
-             sD.disconnect(0), dD._audioUnlocked = !0, FD.abort();
-             for (const DD of dD._howls) DD._emit("unlock")
-           }
-         },
-         uD = () => {
-           GD(), sD()
-         },
-         pD = JD => {
-           if (GD(), "inTap" === kD) {
-             if ("running" === DD.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sD()
-           } else "afterPaint" === kD && (kD = "queued", (0, UD.d)(JD.timeStamp, (() => {
- ... (11 more removed lines; see GitHub link above)
+           if (iI) nI(iI, JI, pI, II.size, null !== (HI = II.colour) && void 0 !== HI ? HI : "white", rI, xI);
+           return II.size
+         }
+         const EI = kI.iconImage(II.icon);
+         return EI && eI.push({
+           image: EI,
+           x: JI,
+           y: pI,
+           size: II.size,
+           opacity: rI
+         }), II.size
+       }
+       if ("bar" === II.kind) return (0, mI.u)(xI, II.bar, {
+         x: JI,
+         y: iI + (rI - II.height) / 2,
+         width: II.width,
+ ... (79 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L117-L118` → after: `L719-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L719-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L719-L734) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L117-L118)

```diff
-     let BD = 0;
-     const LD = null === (kD = dD._autoSuspend) || void 0 === kD ? void 0 : kD.bind(sD.Howler);
+     var pI = iI(7895),
+       rI = iI(41777),
+       mI = iI(39084),
+       EI = iI(6334),
+       gI = iI(6327),
+       wI = iI(1923),
+       MI = iI(41645),
+       uI = iI(114),
+       xI = iI(1622),
+       kI = iI(41669),
+       eI = iI(41741),
+       PI = iI(468),
+       DI = iI(41748);
+     const LI = "Jetbrains Mono",
+       XI = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
+       HI = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02 … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L120-L147` → after: `L736-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L736-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L736-L751) · [Before (L120-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L120-L147)

```diff
-     function SD() {
-       cD();
-       const {
-         ctx: DD,
-         masterGain: JD
-       } = dD;
-       return DD && JD ? {
-         ctx: DD,
-         destination: JD,
-         holdAwake: DD => {
-           var JD, FD;
-           (BD += DD ? 1 : -1, DD) ? null === (JD = dD._autoResume) || void 0 === JD || JD.call(dD): null === (FD = dD._autoSuspend) || void 0 === FD || FD.call(dD)
-         },
-         sleep: () => {
-           var JD;
-           if (BD > 0 || "suspending" === dD.state || "running" !== DD.state) return;
- ... (12 more removed lines; see GitHub link above)
+     function qI(II) {
+       return II.split(",").map((II => {
+         const [JI, iI = JI] = II.slice(2).split("-");
+         return [parseInt(JI, 16), parseInt(iI, 16)]
+       }))
+     }
+     const hI = {
+         latin: qI(XI),
+         rest: qI(HI)
+       },
+       ZI = new RegExp(`[${hI.rest.map((II=>{let[JI,iI]=II;return`\\u{${JI.toString(16)}}-\\u{${iI.toString(16)}}`})).join("")}]`, "u");
+ 
+     function KI(II) {
+       return JI => {
+         console.warn(`[bloxd-wasm-client] the text font's ${II} file did not load`, JI)
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L151` → after: `L796-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L796-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L796-L803) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L151)

```diff
-       dD._suspendTimer && (clearTimeout(dD._suspendTimer), dD._suspendTimer = null)
+       return YI
+     }
+     const UI = new Set;
+ 
+     function lI(II) {
+       return UI.add(II), () => {
+         UI.delete(II)
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L155-L158` → after: `L807-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L807-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L807-L819) · [Before (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L155-L158)

```diff
-       const DD = dD.ctx;
-       if (DD && "running" !== DD.state) {
-         if ("suspending" === dD.state) return dD._resumeAfterSuspend = !0, void DD.resume().catch((() => {}));
-         fD(), DD.resume().then(ID, (() => {}))
+       YI++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (cI.clear(), nI.clear(), CI = !1, RI = "all") : "none" === RI && (RI = "notBoards");
+       for (const II of UI) II()
+     }(0, kI.h)((() => {
+       vI(!1)
+     })), (0, wI.u)((() => {
+       (function() {
+         const II = tI;
+         return tI = !1, II
+       })() && vI(!1)
+     }));
+     const zI = new class {
+       constructor(II) {
+         this.loaded = II, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
```

#### 15. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L163` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L929) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L163)

```diff
-       "suspending" !== dD.state ? ID() : dD._resumeAfterSuspend = !0
+       (0, FI.d)().catch((() => {}))
```

#### 16. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L167-L170` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L999) · [Before (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L167-L170)

```diff
-       var DD;
-       dD.state = "running";
-       for (const JD of dD._howls) JD._emit("resume");
-       null === (DD = dD._autoSuspend) || void 0 === DD || DD.call(dD)
+       return iI(41755)
```

#### 17. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L174-L175` → after: `L1003-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1003-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L1003-L1007) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L174-L175)

```diff
-       var DD;
-       (dD.volume(), dD.ctx && dD.autoUnlock) && (null === (DD = dD._unlockAudio) || void 0 === DD || DD.call(dD))
+       return iI(41758)
+     }
+ 
+     function mI(II) {
+       return ["pl", "ru", "tr", "uk", "vi"].includes(II)
```

#### 18. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L177-L179` → after: `L1009-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1009-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L1009-L1013) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L177-L179)

```diff
-     LD && (dD._autoSuspend = () => BD > 0 ? sD.Howler : LD()), Promise.all([FD.e(247), FD.e(246)]).then((() => FD(12608))).catch((DD => {
-       console.error("Button click sound failed to load", DD)
-     }))
+     iI.d(JI, {
+       d: () => mI,
+       h: () => pI,
+       j: () => rI
+     })
```

#### 19. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L181-L194` → after: `L1015-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1015-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L1015-L1143) · [Before (L181-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L181-L194)

```diff
-   12608: (DD, JD, FD) => {
-     FD.r(JD);
-     var kD = FD(7616),
-       sD = FD(12612),
-       UD = FD(12619),
-       xD = FD(2202);
-     let dD = null;
-     (0, xD.e)((DD => {
-       dD ??= new kD.Howl({
-         src: [...(0, UD.z)("uiClick").src]
-       });
-       const JD = dD.play(sD.c);
-       (0, sD.e)(dD, .5 * DD, JD)
-     }))
+   41777: (II, JI, iI) => {
+     function pI(II) {
+       let JI = mI[II];
+       const iI = II.split(" ");
+       if (iI.splice(iI.length - 2, 2), iI.length > 0) {
+         const II = iI.join(" "),
+           pI = rI[II];
+         pI && (JI = pI)
+       }
+       return JI
+     }
+     iI.d(JI, {
+       c: () => mI,
+       e: () => pI
+     });
+     const rI = {
+ ... (113 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [129, 131];
+ export const ids = [131];
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L4-L7)

```diff
-   38040: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       countDecodesAs: () => jD,
-       decodedAudio: () => tD
+   7915: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => GI,
+       e: () => WI
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L9-L19` → after: `L9-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L9-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L9-L60) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L9-L19)

```diff
-     var kD = FD(5813),
-       sD = FD(7616);
-     const UD = sD.Howler,
-       xD = new Map;
-     let dD = 0;
-     const uD = {
-         song: 0,
-         sound: 0
-       },
-       pD = new WeakMap,
-       zD = new WeakSet;
+     var pI = iI(7921),
+       rI = iI(453);
+     const mI = 120,
+       EI = 260,
+       gI = 1.15,
+       wI = 1.2,
+       MI = 2,
+       uI = 1.08,
+       xI = .8,
+       kI = .95,
+       eI = 8,
+       PI = "[\"')\\]\u300d\u300f\uff09]*",
+       DI = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${PI}$`),
+       LI = new RegExp(`[?\uff1f]${PI}$`),
+       XI = new RegExp(`[!\uff01]${PI}$`),
+       HI = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (36 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L22` → after: `L63-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L63-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L63-L155) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L22)

```diff
-       return pD.set(DD, JD), DD
+       var iI;
+       const eI = JI && (0, pI.i)(JI),
+         PI = null !== (iI = null === eI || void 0 === eI ? void 0 : eI.syllableMs) && void 0 !== iI ? iI : pI.c,
+         qI = function(II) {
+           const JI = [];
+           for (const pI of (0, rI.Jc)(II))
+             if ("string" === typeof pI)
+               for (const II of pI.split(/(\s+)/)) {
+                 if ("" === II) continue;
+                 if (/^\s+$/.test(II)) {
+                   JI.push({
+                     kind: "space",
+                     text: II
+                   });
+                   continue
+                 }
+ ... (77 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L25` → after: `L161-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L161-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L161-L169) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L25)

```diff
-     function tD() {
+     function bI(II) {
+       if ("string" === typeof II) return II;
+       const JI = AI.i.get().getCurrentLanguageCode();
+       return (0, NI.s)(JI, II.translationKey, (0, NI.o)(II.params, VI.b.shown))
+     }
+ 
+     function WI(II) {
+       const JI = void 0 === II.voice ? null : (0, pI.k)(II.voice),
+         iI = JI && (0, pI.i)(JI);
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L27-L29` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L171-L172) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L27-L29)

```diff
-         bytes: dD,
-         songsDecoded: uD.song,
-         soundsDecoded: uD.sound
+         plan: FI(bI(II.line), iI),
+         synth: iI
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L34-L74` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L177-L183) · [Before (L34-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L34-L74)

```diff
-       if (zD.has(DD)) return;
-       zD.add(DD);
-       const JD = 1 === DD.decodeAudioData.length,
-         FD = DD.decodeAudioData.bind(DD);
-       DD.decodeAudioData = (DD, kD, sD) => {
-         const zD = DD => {
-           const JD = UD._howls.filter((DD => "loaded" !== DD._state));
-           try {
-             null === kD || void 0 === kD || kD(DD)
-           } finally {
-             const FD = JD.find((DD => "loaded" === DD._state));
-             void 0 !== FD && "string" === typeof FD._src && function(DD, JD, FD) {
-               var kD;
-               dD += FD - (null !== (kD = xD.get(JD)) && void 0 !== kD ? kD : 0), xD.set(JD, FD);
-               const sD = pD.get(DD);
-               void 0 !== sD && uD[sD]++
- ... (25 more removed lines; see GitHub link above)
+       const JI = [];
+       let iI = [];
+       for (const [rI, mI] of II.entries()) {
+         var pI;
+         "space" === mI.kind && (" " !== mI.text || "icon" !== (null === (pI = II[rI + 1]) || void 0 === pI ? void 0 : pI.kind)) ? (iI.length > 0 && JI.push(iI), JI.push([mI]), iI = []) : iI.push(mI)
+       }
+       return iI.length > 0 && JI.push(iI), JI
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L77-L86` → after: `L186-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L186-L188) · [Before (L77-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L77-L86)

```diff
-   7616: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       Howl: () => sD.Howl,
-       Howler: () => sD.Howler,
-       howlerOutput: () => uD,
-       howlerResumed: () => qD,
-       musicOutput: () => SD,
-       readyAudioContext: () => cD,
-       resumeHowler: () => nD,
-       whenAudioOutput: () => rD
+   66761: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => MJ
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L88-L92` → after: `L190-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L190-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L190-L265) · [Before (L88-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L88-L92)

```diff
-     var kD, sD = FD(7620),
-       UD = FD(6184),
-       xD = FD(6942);
-     const dD = sD.Howler,
-       uD = dD;
+     var pI = iI(991),
+       rI = iI(114),
+       mI = iI(4034),
+       EI = iI(45935),
+       gI = iI(66752),
+       wI = iI(47002);
+     class MI {
+       constructor() {
+         this.bounds = new Int32Array(6 * wI.f), this.next = new Float64Array(4 * wI.f), this.sent = new Float64Array(4 * wI.f), this.nG = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+       }
+       Ax(II, JI, iI, pI, rI) {
+         this.midX = II + pI / 2, this.midY = JI + rI / 2, this.midZ = iI + pI / 2;
+         const mI = this.bounds;
+         for (let EI = 0; EI < mI.length; EI += 6) mI[EI] = mI[EI + 1] = mI[EI + 2] = 2147483647, mI[EI + 3] = mI[EI + 4] = mI[EI + 5] = -2147483648
+       }
+       add(II, JI, iI, pI) {
+ ... (60 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L94-L123` → after: `L267-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L267-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L267-L269) · [Before (L94-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L94-L123)

```diff
-     function pD() {
-       var DD, JD;
-       if (dD.ctx || !dD.usingWebAudio || "undefined" === typeof AudioContext || !(0, xD.l)()) return;
-       const FD = navigator.audioSession;
-       let kD;
-       "auto" === (null === FD || void 0 === FD ? void 0 : FD.type) && (FD.type = "ambient");
-       try {
-         kD = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const sD = kD.createGain();
-       sD.gain.setValueAtTime(dD._muted ? 0 : null !== (DD = dD._volume) && void 0 !== DD ? DD : 1, kD.currentTime), sD.connect(kD.destination), dD.ctx = kD, dD.masterGain = sD, null === (JD = dD._setup) || void 0 === JD || JD.call(dD)
-     }
- ... (14 more removed lines; see GitHub link above)
+     function XI(II) {
+       return Math.sqrt(2 * (II / 4 - PI) / 24)
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L126` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L272-L273) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L126)

```diff
-       dD.ctx && dD.masterGain ? DD() : yD.push(DD)
+       const JI = uI.e[II];
+       return 0 !== II && !JI.model && !JI.Pk && !JI.transTex
```

#### 12. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L130-L140` → after: `L291-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L291-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L291-L296) · [Before (L130-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L130-L140)

```diff
-       for (; dD._html5AudioPool.length < dD.html5PoolSize;) {
-         const DD = new Audio;
-         DD._unlocked = !0, dD._releaseHtml5Audio(DD)
-       }
-       for (const JD of dD._howls)
-         if (!JD._webAudio)
-           for (const FD of JD._getSoundIds()) {
-             var DD;
-             const kD = null === (DD = JD._soundById(FD)) || void 0 === DD ? void 0 : DD._node;
-             kD && !kD._unlocked && (kD._unlocked = !0, kD.load())
-           }
+       return {
+         xs: new Int32Array(kI),
+         ys: new Int32Array(kI),
+         zs: new Int32Array(kI),
+         ceilings: new Uint16Array(kI)
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L142-L149` → after: `L298-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L298-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L298-L336) · [Before (L142-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L142-L149)

```diff
-     dD._setup = function() {
-       if (null === hD || void 0 === hD || hD.call(this), dD.ctx && dD.masterGain && yD.length > 0) {
-         const JD = yD;
-         yD = [];
-         for (const FD of JD) try {
-           FD()
-         } catch (DD) {
-           console.error("Audio output waiter failed", DD)
+     class yI {
+       constructor(II, JI) {
+         this.lava = II, this.fluidColumn = JI, this.hang = new gI.e(DI, 4, hI), this.land = new gI.e(qI, 4, hI), this.falls = Array.from({
+           length: 33
+         }, ((II, JI) => new gI.e(function(II) {
+           if (0 === II) return LI;
+           const JI = XI(II) + .05;
+           return {
+             ...LI,
+             life: [JI, JI],
+             hold: .9
+           }
+         }(JI), 4, hI))), this.live = KI(), this.count = 0, this.next = KI(), this.seen = 0, this.budget = 0, this.drips = Array.from({
+           length: 4
+         }, (() => ({
+           phase: ZI.Free,
+ ... (23 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L152-L167` → after: `L339-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L339-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L339-L391) · [Before (L152-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L152-L167)

```diff
-     }, (0, xD.l)() && (dD._unlockAudio = () => {
-       const DD = dD.ctx;
-       if (dD._audioUnlocked || !DD) return;
-       dD.autoUnlock = !1;
-       const JD = DD.createBuffer(1, 1, 22050);
-       dD._scratchBuffer = JD;
-       const FD = new AbortController;
-       let kD = "afterPaint";
-       const sD = () => {
-           var kD;
-           if (dD._audioUnlocked) return;
-           null === (kD = dD._autoResume) || void 0 === kD || kD.call(dD);
-           const sD = DD.createBufferSource();
-           sD.buffer = JD, sD.connect(DD.destination), sD.start(0), DD.resume().catch((() => {})), sD.onended = () => {
-             sD.disconnect(0), dD._audioUnlocked = !0, FD.abort();
-             for (const DD of dD._howls) DD._emit("unlock")
+       endSweep() {
+         this.count = Math.min(this.seen, kI);
+         const II = this.next;
+         this.next = this.live, this.live = II
+       }
+       update(II, JI, iI) {
+         this.active > 0 && this.step(II, JI, iI), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * JI, 1), this.budget >= 1 && this.active < 4 && this.start(II, iI) && this.budget--) : this.budget = 0
+       }
+       reset() {
+         this.count = 0, this.budget = 0;
+         for (const II of this.drips) II.phase = ZI.Free;
+         this.active = 0, this.hang.dispose(), this.land.dispose();
+         for (const II of this.falls) II.dispose()
+       }
+       dripsUnder(II, JI, iI, pI) {
+         return 0 === II.getBlockId(JI, iI - 1, pI) && II.isBlockInLoadedChunk(JI, iI - 1, pI)
+ ... (37 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L169-L202` → after: `L393-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L393-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L393-L492) · [Before (L169-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L169-L202)

```diff
-         },
-         uD = () => {
-           GD(), sD()
-         },
-         pD = JD => {
-           if (GD(), "inTap" === kD) {
-             if ("running" === DD.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sD()
-           } else "afterPaint" === kD && (kD = "queued", (0, UD.d)(JD.timeStamp, (() => {
-             kD = "inTap", sD()
-           })))
-         };
-       for (const UD of ["touchstart", "touchend"]) document.addEventListener(UD, uD, {
-         capture: !0,
-         signal: FD.signal
-       });
- ... (18 more removed lines; see GitHub link above)
+           const rI = this.at;
+           rI[0] = pI.at[0], rI[1] = pI.at[1] + PI - pI.drop / 4 + .03, rI[2] = pI.at[2], pI.speck && !this.land.emit(II, rI, iI) || (pI.phase = ZI.Free, this.active--)
+         }
+       }
+     }
+     class cI {
+       constructor() {
+         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         this.marginMs = II, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
+       }
+       get isIn() {
+         return this.in
+       }
+       update(II, JI, iI) {
+         if (II === this.in) return !1;
+         if (this.in = II, II) {
+ ... (84 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L204-L220` → after: `L494-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L494-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L494-L556) · [Before (L204-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L204-L220)

```diff
-           (BD += DD ? 1 : -1, DD) ? null === (JD = dD._autoResume) || void 0 === JD || JD.call(dD): null === (FD = dD._autoSuspend) || void 0 === FD || FD.call(dD)
-         },
-         sleep: () => {
-           var JD;
-           if (BD > 0 || "suspending" === dD.state || "running" !== DD.state) return;
-           fD(), null === (JD = dD._autoSuspend) || void 0 === JD || JD.call(dD);
-           const FD = dD._suspendTimer;
-           if (null === FD || void 0 === FD) return;
-           clearTimeout(FD), dD._suspendTimer = null, dD.state = "suspending";
-           const kD = () => {
-             var DD, JD;
-             (dD.state = "suspended", dD._resumeAfterSuspend) && (delete dD._resumeAfterSuspend, null === (DD = dD._autoResume) || void 0 === DD || DD.call(dD), null === (JD = dD._autoSuspend) || void 0 === JD || JD.call(dD))
-           };
-           DD.suspend().then(kD, kD)
-         },
-         wake: nD
- ... (1 more removed lines; see GitHub link above)
+           null === (II = this.loops[0]) || void 0 === II || II.setRelativeVolume(this.levels[0]), null === (JI = this.loops[1]) || void 0 === JI || JI.setRelativeVolume(this.levels[1])
+         }
+       }
+       beginSweep(II, JI, iI) {
+         tI(this.ear, II[0], II[1] + WI, II[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - JI, .001)), this.upStretch = Math.max(1, 9 / Math.max(iI + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
+       }
+       offer(II, JI, iI, pI) {
+         if (!this.loopsOn) return;
+         const rI = this.earSq(II + .5, JI + 1, iI + .5);
+         rI < this.nearestSq && (this.nearestSq = rI, tI(this.nearest, II + .5, JI + 1, iI + .5), tI(this.nearestCell, II, JI, iI), this.nearestId = pI)
+       }
+       endSweep(II, JI, iI, pI) {
+         const rI = this.nearestSq < 81;
+         this.loopsOn && (rI || pI) ? (rI || (tI(this.nearest, this.ear[0], this.ear[1] - WI, this.ear[2]), this.nearestId = -1), this.loops[1] && fI(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < fI(this.nearest[0], this.nearest[1], this.nearest[2], this.pla … [truncated]
+       }
+       pop(II, JI) {
+ ... (47 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L224` → after: `L564-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L564-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L564-L655) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L224)

```diff
-       dD._suspendTimer && (clearTimeout(dD._suspendTimer), dD._suspendTimer = null)
+       return !0
+     }
+ 
+     function fI(II, JI, iI, pI) {
+       return (II - pI[0]) ** 2 + (JI - pI[1]) ** 2 + (iI - pI[2]) ** 2
+     }
+ 
+     function sI(II, JI) {
+       II[0] = JI[0], II[1] = JI[1], II[2] = JI[2]
+     }
+ 
+     function tI(II, JI, iI, pI) {
+       II[0] = JI, II[1] = iI, II[2] = pI
+     }
+ 
+     function SI(II) {
+ ... (76 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L228-L231` → after: `L659-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L659-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L659-L760) · [Before (L228-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L228-L231)

```diff
-       const DD = dD.ctx;
-       if (DD && "running" !== DD.state) {
-         if ("suspending" === dD.state) return dD._resumeAfterSuspend = !0, void DD.resume().catch((() => {}));
-         fD(), DD.resume().then(ID, (() => {}))
+       return {
+         xs: new Int32Array(aI),
+         ys: new Int32Array(aI),
+         zs: new Int32Array(aI),
+         blockIds: new Uint16Array(aI),
+         surfaceYs: new Float32Array(aI)
+       }
+     }
+     class gJ {
+       constructor(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.localPlayerId = II, this.sounds = JI, this.lava = new Uint8Array(65536), this.fluidColumn = (0, EI.m)(), this.embers = new gI.e(YI, JJ, lI), this.pops = new gI.e(RI, iJ, vI), this.popSmoke = new gI.e(QI, pJ, zI), this.smoke = new gI.e(UI, rJ, BI), this.drips = new yI … [truncated]
+         for (const iI of (0, EI.e)("lava")) this.lava[iI] = 1;
+         this.eye = JI ? new CI(II, this.lava) : null
+       }
+       get sourceCount() {
+ ... (86 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L235-L236` → after: `L764-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L764-L765) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L235-L236)

```diff
-     function qD() {
-       "suspending" !== dD.state ? ID() : dD._resumeAfterSuspend = !0
+     function wJ(II, JI, iI, pI, rI) {
+       return Math.min(II + Math.min(JI / iI, pI) * rI, 2)
```

#### 20. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L239-L243` → after: `L768-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L768-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L768-L785) · [Before (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L239-L243)

```diff
-     function ID() {
-       var DD;
-       dD.state = "running";
-       for (const JD of dD._howls) JD._emit("resume");
-       null === (DD = dD._autoSuspend) || void 0 === DD || DD.call(dD)
+     function MJ(II, JI) {
+       let iI;
+       const mI = new gJ(II, new GI(II, JI));
+       return {
+         onCreate(II) {
+           iI = II,
+             function() {
+               return "undefined" !== typeof window && (II = (0, rI.isMobile)(), JI = (0, pI.e)(), II && null !== JI && uJ.has(JI));
+               var II, JI
+             }() && mI.drawNoParticles()
+         },
+         onAfterRender(II) {
+           mI.onAfterRender(iI, II)
+         },
+         onClose() {
+           mI.dispose(iI)
+ ... (2 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L246-L248` → after: `L1012-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1012-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/131.js#L1012-L1042) · [Before (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/131.js#L246-L248)

```diff
-     function cD() {
-       var DD;
-       (dD.volume(), dD.ctx && dD.autoUnlock) && (null === (DD = dD._unlockAudio) || void 0 === DD || DD.call(dD))
+     function EI(II) {
+       return "string" !== typeof II ? II : Object.hasOwn(mI, II) ? mI[II] : null
+     }
+ 
+     function gI(II, JI, iI) {
+       return Math.min(iI, Math.max(JI, II))
+     }
+ 
+     function wI(II) {
+       const JI = gI(II.durationMs, 10, 500),
+         iI = gI(II.attackMs, 0, JI),
+         {
+           intonation: rI
+         } = II;
+       return {
+         waveform: pI.includes(II.waveform) ? II.waveform : "sine",
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/132.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/132.js#L2)

```diff
- export const ids = [129, 131, 132];
+ export const ids = [132];
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4-L90` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/132.js#L4) · [Before (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/132.js#L4-L90)

```diff
-   38040: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       countDecodesAs: () => jD,
-       decodedAudio: () => tD
-     });
-     var kD = FD(5813),
-       sD = FD(7616);
-     const UD = sD.Howler,
-       xD = new Map;
-     let dD = 0;
-     const uD = {
-         song: 0,
-         sound: 0
-       },
-       pD = new WeakMap,
-       zD = new WeakSet;
- ... (71 more removed lines; see GitHub link above)
+   7927: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L101-L103` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/132.js#L15-L17) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/132.js#L101-L103)

```diff
-     var kD, sD = FD(7620),
-       UD = FD(6184),
-       xD = FD(6942);
+     var pI, rI = iI(7931),
+       mI = iI(6468),
+       EI = iI(7280);
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L109` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/132.js#L23) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/132.js#L109)

```diff
-       if (dD.ctx || !dD.usingWebAudio || "undefined" === typeof AudioContext || !(0, xD.l)()) return;
+       if (gI.ctx || !gI.usingWebAudio || "undefined" === typeof AudioContext || !(0, EI.k)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L121` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/132.js#L35) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/132.js#L121)

```diff
-       sD.gain.setValueAtTime(dD._muted ? 0 : null !== (DD = dD._volume) && void 0 !== DD ? DD : 1, kD.currentTime), sD.connect(kD.destination), dD.ctx = kD, dD.masterGain = sD, null === (JD = dD._setup) || void 0 === JD || JD.call(dD)
+       rI.gain.setValueAtTime(gI._muted ? 0 : null !== (II = gI._volume) && void 0 !== II ? II : 1, pI.currentTime), rI.connect(pI.destination), gI.ctx = pI, gI.masterGain = rI, null === (JI = gI._setup) || void 0 === JI || JI.call(gI)
```

#### 6. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L165` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/132.js#L79) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/132.js#L165)

```diff
-     }, (0, xD.l)() && (dD._unlockAudio = () => {
+     }, (0, EI.k)() && (gI._unlockAudio = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L190` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/132.js#L104) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/132.js#L190)

```diff
-           } else "afterPaint" === kD && (kD = "queued", (0, UD.d)(JD.timeStamp, (() => {
+           } else "afterPaint" === pI && (pI = "queued", (0, mI.e)(JI.timeStamp, (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L198` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/132.js#L112) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/132.js#L198)

```diff
-       for (const UD of xD.b) document.addEventListener(UD, pD, {
+       for (const mI of EI.c) document.addEventListener(mI, MI, {
```

#### 9. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L263` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/132.js#L177) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/132.js#L263)

```diff
-     LD && (dD._autoSuspend = () => BD > 0 ? sD.Howler : LD()), Promise.all([FD.e(247), FD.e(246)]).then((() => FD(12608))).catch((DD => {
+     qI && (gI._autoSuspend = () => HI > 0 ? rI.Howler : qI()), Promise.all([iI.e(253), iI.e(252)]).then((() => iI(12950))).catch((II => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/133.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/133.js#L2)

```diff
- export const ids = [129, 133];
+ export const ids = [132, 133, 252];
```

#### 2. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L4-L34` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/133.js#L4) · [Before (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/133.js#L4-L34)

```diff
-   41815: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       recoverAudio: () => dD
-     });
-     var kD = FD(6184),
-       sD = FD(7616),
-       UD = FD(6942);
-     let xD = null;
- 
-     function dD(DD) {
-       var JD;
-       const FD = sD.howlerOutput.ctx;
-       if (!FD) return;
-       if (null === (JD = xD) || void 0 === JD || JD.abort(), xD = null, "hidden" !== document.visibilityState && ("running" === FD.state ? (0, sD.howlerResumed)() : (0, sD.resumeHowler)(), DD()), "running" === FD.state) return;
-       const dD = new AbortController;
-       xD = dD;
- ... (15 more removed lines; see GitHub link above)
+   7927: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L45-L47` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/133.js#L15-L17) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/133.js#L45-L47)

```diff
-     var kD, sD = FD(7620),
-       UD = FD(6184),
-       xD = FD(6942);
+     var pI, rI = iI(7931),
+       mI = iI(6468),
+       EI = iI(7280);
```

#### 4. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L53` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/133.js#L23) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/133.js#L53)

```diff
-       if (dD.ctx || !dD.usingWebAudio || "undefined" === typeof AudioContext || !(0, xD.l)()) return;
+       if (gI.ctx || !gI.usingWebAudio || "undefined" === typeof AudioContext || !(0, EI.k)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L65` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/133.js#L35) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/133.js#L65)

```diff
-       sD.gain.setValueAtTime(dD._muted ? 0 : null !== (DD = dD._volume) && void 0 !== DD ? DD : 1, kD.currentTime), sD.connect(kD.destination), dD.ctx = kD, dD.masterGain = sD, null === (JD = dD._setup) || void 0 === JD || JD.call(dD)
+       rI.gain.setValueAtTime(gI._muted ? 0 : null !== (II = gI._volume) && void 0 !== II ? II : 1, pI.currentTime), rI.connect(pI.destination), gI.ctx = pI, gI.masterGain = rI, null === (JI = gI._setup) || void 0 === JI || JI.call(gI)
```

#### 6. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L109` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/133.js#L79) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/133.js#L109)

```diff
-     }, (0, xD.l)() && (dD._unlockAudio = () => {
+     }, (0, EI.k)() && (gI._unlockAudio = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L134` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/133.js#L104) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/133.js#L134)

```diff
-           } else "afterPaint" === kD && (kD = "queued", (0, UD.d)(JD.timeStamp, (() => {
+           } else "afterPaint" === pI && (pI = "queued", (0, mI.e)(JI.timeStamp, (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L142` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/133.js#L112) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/133.js#L142)

```diff
-       for (const UD of xD.b) document.addEventListener(UD, pD, {
+       for (const mI of EI.c) document.addEventListener(mI, MI, {
```

#### 9. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L207` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/133.js#L177) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/133.js#L207)

```diff
-     LD && (dD._autoSuspend = () => BD > 0 ? sD.Howler : LD()), Promise.all([FD.e(247), FD.e(246)]).then((() => FD(12608))).catch((DD => {
+     qI && (gI._autoSuspend = () => HI > 0 ? rI.Howler : qI()), Promise.all([iI.e(253), iI.e(252)]).then((() => iI(12950))).catch((II => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/134.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/134.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789)

#### 1. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/134.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/134.js#L3)

```diff
- export const ids = [134];
+ export const ids = [132, 134];
```

#### 2. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L5-L68` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/134.js#L4-L40) · [Before (L5-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/134.js#L5-L68)

```diff
-   7620: (DD, JD, FD) => {
-     var kD;
-     ! function() {
-       var sD = function() {
-         this.init()
-       };
-       sD.prototype = {
-         init: function() {
-           var DD = this || UD;
-           return DD._counter = 1e3, DD._html5AudioPool = [], DD.html5PoolSize = 10, DD._codecs = {}, DD._howls = [], DD._muted = !1, DD._volume = 1, DD._canPlayEvent = "canplaythrough", DD._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, D … [truncated]
-         },
-         volume: function(DD) {
-           var JD = this || UD;
-           if (DD = parseFloat(DD), JD.ctx || eD(), "undefined" !== typeof DD && DD >= 0 && DD <= 1) {
-             if (JD._volume = DD, JD._muted) return JD;
-             JD.usingWebAudio && JD.masterGain.gain.setValueAtTime(DD, UD.ctx.currentTime);
- ... (48 more removed lines; see GitHub link above)
+   38402: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       countDecodesAs: () => xI,
+       decodedAudio: () => kI
+     });
+     var pI = iI(6074),
+       rI = iI(7927);
+     const mI = rI.Howler,
+       EI = new Map;
+     let gI = 0;
+     const wI = {
+         song: 0,
+         sound: 0
+       },
+       MI = new WeakMap,
+       uI = new WeakSet;
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L70-L561` → after: `L42-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/134.js#L42-L50) · [Before (L70-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/134.js#L70-L561)

```diff
-             JD = "undefined" !== typeof Audio ? new Audio : null
-           } catch (zD) {
-             return DD
-           }
-           if (!JD || "function" !== typeof JD.canPlayType) return DD;
-           var FD = JD.canPlayType("audio/mpeg;").replace(/^no$/, ""),
-             kD = DD._navigator ? DD._navigator.userAgent : "",
-             sD = kD.match(/OPR\/([0-6].)/g),
-             xD = sD && parseInt(sD[0].split("/")[1], 10) < 33,
-             dD = -1 !== kD.indexOf("Safari") && -1 === kD.indexOf("Chrome"),
-             uD = kD.match(/Version\/(.*?) /),
-             pD = dD && uD && parseInt(uD[1], 10) < 15;
-           return DD._codecs = {
-             mp3: !(xD || !FD && !JD.canPlayType("audio/mp3;").replace(/^no$/, "")),
-             mpeg: !!FD,
-             opus: !!JD.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
- ... (476 more removed lines; see GitHub link above)
+             null === pI || void 0 === pI || pI(II)
+           } finally {
+             const iI = JI.find((II => "loaded" === II._state));
+             void 0 !== iI && "string" === typeof iI._src && function(II, JI, iI) {
+               var pI;
+               gI += iI - (null !== (pI = EI.get(JI)) && void 0 !== pI ? pI : 0), EI.set(JI, iI);
+               const rI = MI.get(II);
+               void 0 !== rI && wI[rI]++
+             }(iI, iI._src, II.length * II.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
```

#### 4. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L564-L617` → after: `L53-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L53-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/134.js#L53-L139) · [Before (L564-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/134.js#L564-L617)

```diff
-         },
-         _ended: function(DD) {
-           var JD = this,
-             FD = DD._sprite;
-           if (!JD._webAudio && DD._node && !DD._node.paused && !DD._node.ended && DD._node.currentTime < DD._stop) return setTimeout(JD._ended.bind(JD, DD), 100), JD;
-           var kD = !(!DD._loop && !JD._sprite[FD][2]);
-           if (JD._emit("end", DD._id), !JD._webAudio && kD && JD.stop(DD._id, !0).play(DD._id), JD._webAudio && kD) {
-             JD._emit("play", DD._id), DD._seek = DD._start || 0, DD._rateSeek = 0, DD._playStart = UD.ctx.currentTime;
-             var sD = 1e3 * (DD._stop - DD._start) / Math.abs(DD._rate);
-             JD._endTimers[DD._id] = setTimeout(JD._ended.bind(JD, DD), sD)
-           }
-           return JD._webAudio && !kD && (DD.Ej = !0, DD._ended = !0, DD._seek = DD._start || 0, DD._rateSeek = 0, JD._clearTimer(DD._id), JD._cleanBuffer(DD._node), UD._autoSuspend()), JD._webAudio || kD || JD.stop(DD._id, !0), JD
-         },
-         _clearTimer: function(DD) {
-           var JD = this;
-           if (JD._endTimers[DD]) {
- ... (38 more removed lines; see GitHub link above)
+         };
+         if (!JI) return iI(II, uI, rI);
+         const xI = iI(II).then(uI);
+         return xI.catch((II => {
+           null === rI || void 0 === rI || rI(II)
+         })), xI
+       }
+     }(0, pI.f)(kI);
+     const PI = rI.Howl.prototype,
+       DI = PI.init;
+     PI.init = function(II) {
+       return rI.Howler.volume(), mI.ctx && eI(mI.ctx), DI.call(this, II)
+     };
+     const LI = PI.unload;
+     PI.unload = function() {
+       const II = this._src,
+ ... (71 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L619-L632` → after: `L141-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L141-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/134.js#L141-L149) · [Before (L619-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/134.js#L619-L632)

```diff
-           return [DD]
-         },
-         _refreshBuffer: function(DD) {
-           return DD._node.bufferSource = UD.ctx.createBufferSource(), DD._node.bufferSource.buffer = uD[this._src], DD._panner ? DD._node.bufferSource.connect(DD._panner) : DD._node.bufferSource.connect(DD._node), DD._node.bufferSource.loop = DD._loop, DD._loop && (DD._node.buffe … [truncated]
-         },
-         _cleanBuffer: function(DD) {
-           var JD = UD._navigator && UD._navigator.vendor.indexOf("Apple") >= 0;
-           if (UD._scratchBuffer && DD.bufferSource && (DD.bufferSource.onended = null, DD.bufferSource.disconnect(0), JD)) try {
-             DD.bufferSource.buffer = UD._scratchBuffer
-           } catch (FD) {}
-           return DD.bufferSource = null, this
-         },
-         _clearSound: function(DD) {
-           /MSIE |Trident\//.test(UD._navigator && UD._navigator.userAgent) || (DD.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
+     }
+     gI._setup = function() {
+       if (null === DI || void 0 === DI || DI.call(this), gI.ctx && gI.masterGain && PI.length > 0) {
+         const JI = PI;
+         PI = [];
+         for (const iI of JI) try {
+           iI()
+         } catch (II) {
+           console.error("Audio output waiter failed", II)
```

#### 6. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L634-L695` → after: `L151-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L151-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/134.js#L151-L167) · [Before (L634-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/134.js#L634-L695)

```diff
-       };
-       var dD = function(DD) {
-         this._parent = DD, this.init()
-       };
-       dD.prototype = {
-         init: function() {
-           var DD = this,
-             JD = DD._parent;
-           return DD._muted = JD._muted, DD._loop = JD._loop, DD._volume = JD._volume, DD._rate = JD._rate, DD._seek = 0, DD.Ej = !0, DD._ended = !0, DD._sprite = "__default", DD._id = ++UD._counter, JD._sounds.push(DD), DD.create(), DD
-         },
-         create: function() {
-           var DD = this,
-             JD = DD._parent,
-             FD = UD._muted || DD._muted || DD._parent._muted ? 0 : DD._volume;
-           return JD._webAudio ? (DD._node = "undefined" === typeof UD.ctx.createGain ? UD.ctx.createGainNode() : UD.ctx.createGain(), DD._node.gain.setValueAtTime(FD, UD.ctx.currentTime), DD._node.paused = !0, DD._node.connect(UD.masterGain)) : UD.noAudio || (DD._node = UD._obtai … [truncated]
-         },
- ... (46 more removed lines; see GitHub link above)
+       }
+     }, (0, EI.k)() && (gI._unlockAudio = () => {
+       const II = gI.ctx;
+       if (gI._audioUnlocked || !II) return;
+       gI.autoUnlock = !1;
+       const JI = II.createBuffer(1, 1, 22050);
+       gI._scratchBuffer = JI;
+       const iI = new AbortController;
+       let pI = "afterPaint";
+       const rI = () => {
+           var pI;
+           if (gI._audioUnlocked) return;
+           null === (pI = gI._autoResume) || void 0 === pI || pI.call(gI);
+           const rI = II.createBufferSource();
+           rI.buffer = JI, rI.connect(II.destination), rI.start(0), II.resume().catch((() => {})), rI.onended = () => {
+             rI.disconnect(0), gI._audioUnlocked = !0, iI.abort();
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L698-L710` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/134.js#L170-L171) · [Before (L698-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/134.js#L698-L710)

```diff
-         jD = function(DD, JD) {
-           var FD = function() {
-               JD._emit("loaderror", null, "Decoding audio data failed.")
-             },
-             kD = function(DD) {
-               DD && JD._sounds.length > 0 ? (uD[JD._src] = DD, tD(JD, DD)) : FD()
-             };
-           "undefined" !== typeof Promise && 1 === UD.ctx.decodeAudioData.length ? UD.ctx.decodeAudioData(DD).then(kD).catch(FD) : UD.ctx.decodeAudioData(DD, kD, FD)
-         },
-         tD = function(DD, JD) {
-           JD && !DD._duration && (DD._duration = JD.duration), 0 === Object.keys(DD._sprite).length && (DD._sprite = {
-             __default: [0, 1e3 * DD._duration]
-           }), "loaded" !== DD._state && (DD._state = "loaded", DD._emit("load"), DD._loadQueue())
+         wI = () => {
+           XI(), rI()
```

#### 8. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L712-L728` → after: `L173-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L173-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/134.js#L173-L179) · [Before (L712-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/134.js#L712-L728)

```diff
-         eD = function() {
-           if (UD.usingWebAudio) {
-             try {
-               "undefined" !== typeof AudioContext ? UD.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? UD.ctx = new webkitAudioContext : UD.usingWebAudio = !1
-             } catch (sD) {
-               UD.usingWebAudio = !1
-             }
-             UD.ctx || (UD.usingWebAudio = !1);
-             var DD = /iP(hone|od|ad)/.test(UD._navigator && UD._navigator.platform),
-               JD = UD._navigator && UD._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
-               FD = JD ? parseInt(JD[1], 10) : null;
-             if (DD && FD && FD < 9) {
-               var kD = /safari/.test(UD._navigator && UD._navigator.userAgent.toLowerCase());
-               UD._navigator && !kD && (UD.usingWebAudio = !1)
-             }
-             UD.usingWebAudio && (UD.masterGain = "undefined" === typeof UD.ctx.createGain ? UD.ctx.createGainNode() : UD.ctx.createGain(), UD.masterGain.gain.setValueAtTime(UD._muted ? 0 : UD._volume, UD.ctx.currentTime), UD.masterGain.connect(UD.ctx.destination)), UD._setup()
- ... (1 more removed lines; see GitHub link above)
+         MI = JI => {
+           if (XI(), "inTap" === pI) {
+             if ("running" === II.state) return;
+             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), rI()
+           } else "afterPaint" === pI && (pI = "queued", (0, mI.e)(JI.timeStamp, (() => {
+             pI = "inTap", rI()
+           })))
```

#### 9. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L730-L891` → after: `L181-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L181-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/134.js#L181-L231) · [Before (L730-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/134.js#L730-L891)

```diff
-       void 0 === (kD = function() {
-         return {
-           Howler: UD,
-           Howl: xD
-         }
-       }.apply(JD, [])) || (DD.exports = kD), JD.Howler = UD, JD.Howl = xD, "undefined" !== typeof FD.g ? (FD.g.HowlerGlobal = sD, FD.g.Howler = UD, FD.g.Howl = xD, FD.g.Sound = dD) : "undefined" !== typeof window && (window.HowlerGlobal = sD, window.Howler = UD, window.Howl = xD, … [truncated]
-     }(),
-     function() {
-       var DD;
-       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(DD) {
-         var JD = this;
-         if (!JD.ctx || !JD.ctx.listener) return JD;
-         for (var FD = JD._howls.length - 1; FD >= 0; FD--) JD._howls[FD].stereo(DD);
-         return JD
-       }, HowlerGlobal.prototype.pos = function(DD, JD, FD) {
-         var kD = this;
- ... (146 more removed lines; see GitHub link above)
+       for (const mI of ["touchstart", "touchend"]) document.addEventListener(mI, wI, {
+         capture: !0,
+         signal: iI.signal
+       });
+       for (const mI of EI.c) document.addEventListener(mI, MI, {
+         capture: !0,
+         signal: iI.signal
+       })
+     });
+     let HI = 0;
+     const qI = null === (pI = gI._autoSuspend) || void 0 === pI ? void 0 : pI.bind(rI.Howler);
+ 
+     function hI() {
+       nI();
+       const {
+         ctx: II,
+ ... (35 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L893` → after: `L233-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L233-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/134.js#L233-L252) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/134.js#L893)

```diff
-     }()
+     }
+ 
+     function yI() {
+       "suspending" !== gI.state ? cI() : gI._resumeAfterSuspend = !0
+     }
+ 
+     function cI() {
+       var II;
+       gI.state = "running";
+       for (const JI of gI._howls) JI._emit("resume");
+       null === (II = gI._autoSuspend) || void 0 === II || II.call(gI)
+     }
+ 
+     function nI() {
+       var II;
+       (gI.volume(), gI.ctx && gI.autoUnlock) && (null === (II = gI._unlockAudio) || void 0 === II || II.call(gI))
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 1. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L2)

```diff
- export const ids = [135];
+ export const ids = [132, 134, 135];
```

#### 2. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L14` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L4-L7) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L4-L14)

```diff
-   55536: DD => {
-     function JD(DD) {
-       var JD = new Error("Cannot find module '" + DD + "'");
-       throw JD.code = "MODULE_NOT_FOUND", JD
-     }
-     JD.keys = () => [], JD.resolve = JD, JD.id = 55536, DD.exports = JD
-   },
-   55597: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => kD,
-       c: () => sD
+   38402: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       countDecodesAs: () => xI,
+       decodedAudio: () => kI
```

#### 3. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L16-L19` → after: `L9-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L9-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L9-L58) · [Before (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L16-L19)

```diff
-     const kD = "Sends one question to the AI",
-       sD = {
-         title: kD,
-         "data-asks-ai": !0
+     var pI = iI(6074),
+       rI = iI(7927);
+     const mI = rI.Howler,
+       EI = new Map;
+     let gI = 0;
+     const wI = {
+         song: 0,
+         sound: 0
+       },
+       MI = new WeakMap,
+       uI = new WeakSet;
+ 
+     function xI(II, JI) {
+       return MI.set(II, JI), II
+     }
+ 
+ ... (34 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L22` → after: `L77-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L77-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L77-L85) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L22)

```diff
-   55508: (DD, JD, FD) => {
+   38436: (II, JI, iI) => {
+     async function pI(II) {
+       const JI = await fetch(II, {
+         priority: "low"
+       });
+       if (!JI.ok) throw new Error(`Fetching ${II} failed: HTTP ${JI.status}`);
+       const iI = JI.body.getReader();
+       for (; !(await iI.read()).done;);
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L26-L35` → after: `L101-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L101-L105) · [Before (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L26-L35)

```diff
-     const kD = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
+     var pI, rI = iI(7931),
+       mI = iI(6468),
+       EI = iI(7280);
+     const gI = rI.Howler,
+       wI = gI;
```

#### 6. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L37-L2231` → after: `L107-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L107-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L107-L136) · [Before (L37-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L37-L2231)

```diff
- 	interface Console {
- 		/** Log a message to chat. */
- 		log(message: any): void
- 	}
- 	declare const console: Console
- 
- 	interface GameApi {
- 		/** The ID of the player running the code.
- 		 *
- 		 * Lobby code usually has nobody running it, so this is null.
- 		 */
- 		myId: string | null
- 		/** The position of the code block or press to code board */
- 		thisPos: [number, number, number]
- 		/** The owner of the current custom lobby */
- 		lobbyOwnerId: string | null
- ... (2179 more removed lines; see GitHub link above)
+     function MI() {
+       var II, JI;
+       if (gI.ctx || !gI.usingWebAudio || "undefined" === typeof AudioContext || !(0, EI.k)()) return;
+       const iI = navigator.audioSession;
+       let pI;
+       "auto" === (null === iI || void 0 === iI ? void 0 : iI.type) && (iI.type = "ambient");
+       try {
+         pI = new AudioContext({
+           sampleRate: 44100
+         })
+       } catch {
+         return
+       }
+       const rI = pI.createGain();
+       rI.gain.setValueAtTime(gI._muted ? 0 : null !== (II = gI._volume) && void 0 !== II ? II : 1, pI.currentTime), rI.connect(pI.destination), gI.ctx = pI, gI.masterGain = rI, null === (JI = gI._setup) || void 0 === JI || JI.call(gI)
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2233-L2275` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L138-L140) · [Before (L2233-L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L2233-L2275)

```diff
- 	}
- 	/** Game API */
- 	declare const api: GameApi;
- type EntityId = string
- type Pos = [number, number, number]
- type LifeformId = EntityId
- type PlayerId = LifeformId
- type PlayerDbId = string
- type LifeformBodyPart = (_TypeOf["lifeformBodyParts"])[number]
- interface PlayerAttemptDamageOtherPlayerOpts {
- 	eId: PlayerId
- 	hitEId: PlayerId
- 	attemptedDmgAmt: number
- 	withItem: string
- 	bodyPartHit?: LifeformBodyPart
- 	attackDir?: number[]
- ... (27 more removed lines; see GitHub link above)
+     function LI(II) {
+       gI.ctx && gI.masterGain ? II() : PI.push(II)
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2277-L2280` → after: `L142-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L142-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L142-L204) · [Before (L2277-L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L2277-L2280)

```diff
- 	// Armour
- 	| "Protection"
- 	| "Health"
- 	| "Health Regen"
+     function XI() {
+       for (; gI._html5AudioPool.length < gI.html5PoolSize;) {
+         const II = new Audio;
+         II._unlocked = !0, gI._releaseHtml5Audio(II)
+       }
+       for (const JI of gI._howls)
+         if (!JI._webAudio)
+           for (const iI of JI._getSoundIds()) {
+             var II;
+             const pI = null === (II = JI._soundById(iI)) || void 0 === II ? void 0 : II._node;
+             pI && !pI._unlocked && (pI._unlocked = !0, pI.load())
+           }
+     }
+     gI._setup = function() {
+       if (null === DI || void 0 === DI || DI.call(this), gI.ctx && gI.masterGain && PI.length > 0) {
+         const JI = PI;
+ ... (47 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2282-L2284` → after: `L206-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L206-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L206-L234) · [Before (L2282-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L2282-L2284)

```diff
- 	// Special Armour
- 	| "Stomp Damage"
- 	| "Knockback Resist"
+     function hI() {
+       nI();
+       const {
+         ctx: II,
+         masterGain: JI
+       } = gI;
+       return II && JI ? {
+         ctx: II,
+         destination: JI,
+         holdAwake: II => {
+           var JI, iI;
+           (HI += II ? 1 : -1, II) ? null === (JI = gI._autoResume) || void 0 === JI || JI.call(gI): null === (iI = gI._autoSuspend) || void 0 === iI || iI.call(gI)
+         },
+         sleep: () => {
+           var JI;
+           if (HI > 0 || "suspending" === gI.state || "running" !== II.state) return;
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2286-L2289` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L236-L238) · [Before (L2286-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L2286-L2289)

```diff
- 	// Bows & Crossbows
- 	| "Arrow Speed"
- 	| "Arrow Damage"
- 	| "Quick Charge"
+     function ZI() {
+       gI._suspendTimer && (clearTimeout(gI._suspendTimer), gI._suspendTimer = null)
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2291-L2299` → after: `L240-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L240-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L240-L246) · [Before (L2291-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L2291-L2299)

```diff
- 	// Tools
- 	| "Break Speed"
- 	| "Momentum"
- 	| "Mining Yield"
- 	| "Farming Yield"
- 	| "Mining Aura"
- 	| "Digging Aura"
- 	| "Lumber Aura"
- 	| "Farming Aura"
+     function KI() {
+       const II = gI.ctx;
+       if (II && "running" !== II.state) {
+         if ("suspending" === gI.state) return gI._resumeAfterSuspend = !0, void II.resume().catch((() => {}));
+         ZI(), II.resume().then(cI, (() => {}))
+       }
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2301-L2303` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L248-L250) · [Before (L2301-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L2301-L2303)

```diff
- 	// Sticks
- 	| "Horizontal Knockback"
- 	| "Vertical Knockback"
+     function yI() {
+       "suspending" !== gI.state ? cI() : gI._resumeAfterSuspend = !0
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2305-L2598` → after: `L252-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L252-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L252-L257) · [Before (L2305-L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L2305-L2598)

```diff
- 	// Hang Gliders
- 	| "Firecracker Cooldown"
- 	| "Firecracker Boost"
- 	| "Gliding Speed"
- type EnchantmentTier = (_TypeOf["enchantmentTiers"])[number]
- type CustomTextStyling = (string | EntityName | TranslatedText | StyledIcon | StyledText | ProgressBar | StyledKeyBinding)[]
- type TranslatedText = {
- 	translationKey: string
- 	params?: Record<string, string | number | boolean | EntityName>
- }
- type EntityName = {
- 	entityName: string
- 	ranks?: Readonly<Rank[]>
- 	style?: {
- 		color?: string
- 		colour?: string
- ... (278 more removed lines; see GitHub link above)
+     function cI() {
+       var II;
+       gI.state = "running";
+       for (const JI of gI._howls) JI._emit("resume");
+       null === (II = gI._autoSuspend) || void 0 === II || II.call(gI)
+     }
```

#### 14. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2600-L2999` → after: `L259-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L259-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L259-L304) · [Before (L2600-L2999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L2600-L2999)

```diff
- 	// Not defined on client, must be defined on server
- 	boughtCallback?: (
- 		playerId: PlayerId,
- 		cost: number,
- 		currency: string,
- 		categoryKey: ShopCategoryKey,
- 		itemKey: ShopItemKey,
- 		userInput: string,
- 		amount: number | undefined,
- 	) => void
- 	sell?: boolean // Optional, defaults to false. If true, the sign of "cost" is flipped. So a "cost" of -25 would give the player 25 currency AND be displayed as "25" (instead of -25)
- 	sortPriority?: number // Descending, bigger number means closer to the top
- 	hidden?: boolean
- 	smp?: SmpShopItemMeta // Set by the SMP marketplace plugin only, for its own shop screens
- 	loadout?: LoadoutShopItemMeta // Set by Cube Warfare only, for its loadout screen
- 	bedwars?: BedwarsShopItemMeta // Set by classic and Lucky Bedwars only, for their shop skin
- ... (384 more removed lines; see GitHub link above)
+     function nI() {
+       var II;
+       (gI.volume(), gI.ctx && gI.autoUnlock) && (null === (II = gI._unlockAudio) || void 0 === II || II.call(gI))
+     }
+     qI && (gI._autoSuspend = () => HI > 0 ? rI.Howler : qI()), Promise.all([iI.e(253), iI.e(252)]).then((() => iI(12950))).catch((II => {
+       console.error("Button click sound failed to load", II)
+     }))
+   },
+   38428: (II, JI, iI) => {
+     function pI(II, JI) {
+       let {
+         afterJoin: iI,
+         joining: pI,
+         idle: rI,
+         fetchFile: mI,
+         lJ: EI = () => !1
+ ... (30 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L3001-L3002` → after: `L306-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L306-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L306-L310) · [Before (L3001-L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L3001-L3002)

```diff
- 	msPerRound?: number // computed from fireRate
- 	msPerRoundTouchScreen?: number // computed from fireRateWithHeldTouch
+     function mI(II) {
+       return rI = II, () => {
+         rI === II && (rI = null)
+       }
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L3004-L3005` → after: `L312-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L312-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L312-L314) · [Before (L3004-L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L3004-L3005)

```diff
- 	altYVelocityInaccuracy?: number
- 	altInaccuracyFromJump?: number
+     function EI() {
+       return null !== rI
+     }
```

#### 17. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L3007` → after: `L316-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L316-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L316-L397) · [Before (L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L3007)

```diff
- 	hasVerticalInaccuracy?: boolean
+     function gI(II, JI, iI, mI) {
+       const EI = function(II, JI) {
+         return "randomCannon" === II || "randomFirecracker" === II ? "explosion" : II.startsWith("gun") ? /_shot_|^headshot/.test(JI) ? "combat" : null : II.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(JI) ? "combat" : /^(chestOpen|chestClose|doorOpen|d … [truncated]
+       }(II, JI);
+       if (null === EI || !rI) return;
+       iI * iI + mI * mI >= pI && rI(EI, Math.PI / 2 - Math.atan2(mI, iI))
+     }
+   },
+   38432: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => uI,
+       f: () => xI
+     });
+     var pI = iI(12),
+       rI = iI(12961),
+       mI = iI(1301),
+ ... (66 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L3009` → after: `L399-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L399-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L399-L425) · [Before (L3009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L3009)

```diff
- 	keepScopeOnShot?: boolean
+     function MI(II, JI, iI) {
+       var rI;
+       const mI = II,
+         EI = mI._webAudio ? null === (rI = mI._soundById(JI)) || void 0 === rI ? void 0 : rI._node : void 0,
+         {
+           ctx: gI,
+           masterGain: MI
+         } = pI.howlerOutput;
+       if (!EI || !gI || !MI) return;
+       const uI = wI.get(EI);
+       if ((null === uI || void 0 === uI ? void 0 : uI.id) === JI && uI.muffle === iI) return;
+       if (uI && xI(EI, uI), null === iI) return;
+       const eI = kI(gI, MI, iI);
+       EI.disconnect(MI), EI.connect(eI);
+       const PI = () => {
+         const II = wI.get(EI);
+ ... (11 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L3011` → after: `L427-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L427-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L427-L437) · [Before (L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L3011)

```diff
- 	aimZoomFactor?: number
+     function uI(II) {
+       (0, pI.whenAudioOutput)((() => {
+         (0, rI.b)((() => {
+           const {
+             ctx: JI,
+             masterGain: iI
+           } = pI.howlerOutput;
+           JI && iI && kI(JI, iI, II)
+         }))
+       }))
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L3013-L3022` → after: `L439-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L439-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L439-L448) · [Before (L3013-L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L3013-L3022)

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
+     function xI(II, JI) {
+       let {
+         howl: iI,
+         id: pI,
+         restore: rI,
+         input: mI,
+         masterGain: EI
+       } = JI;
+       iI.off("stop", rI, pI), iI.off("end", rI, pI), wI.delete(II), II.disconnect(mI), II.connect(EI)
+     }
```

#### 21. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L3024-L3146` → after: `L450-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L450-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L450-L482) · [Before (L3024-L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L3024-L3146)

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
+     function kI(II, JI, iI) {
+       const pI = gI.get(iI);
+       if ((null === pI || void 0 === pI ? void 0 : pI.context) === II) return pI;
+       const {
+         hz: rI,
+         dry: wI,
+         wet: MI
+       } = mI[iI], uI = II.createBiquadFilter();
+       uI.type = "lowpass", uI.frequency.value = rI;
+       const xI = II.createGain();
+       if (xI.gain.value = wI, uI.connect(xI).connect(JI), MI > 0) {
+         const iI = II.createConvolver();
+         iI.buffer = function(II) {
+           const JI = Math.round(EI * II.sampleRate),
+             iI = II.createBuffer(2, JI, II.sampleRate);
+           for (let pI = 0; pI < 2; pI++) {
+ ... (17 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L3148-L3150` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L484-L486) · [Before (L3148-L3150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L3148-L3150)

```diff
- 	// If a mob drops an item, then we choose a random amount within these bounds.
- 	dropMinAmount?: number
- 	dropMaxAmount?: number
+     function pI(II) {
+       return II.replace(/[_\-\s]*\d+$/, "") || II
+     }
```

#### 23. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L3152-L4090` → after: `L488-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L488-L490) · [Before (L3152-L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L3152-L4090)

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
+     function rI(II, JI, iI) {
+       return iI <= 0 ? 0 : II * iI / Math.max(JI, iI)
+     }
```

#### 24. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4092-L4349` → after: `L492-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L492-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L492-L517) · [Before (L4092-L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L4092-L4349)

```diff
- type ClientOptions = {
- 		canChange: boolean
- 		/** How far, in blocks from the eye, the player can break, place and use blocks. 0 to 20. */
- 		blockReach: number
- 		ezBridging: boolean
- 		/** How long an ez bridging block grows before it is solid. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezBridgingGrowMs: number
- 		ezTowering: boolean
- 		/** How long an ez towering block grows before it is solid, for players who can't jump up (flying, no jump, or able to fly); everyone else jumps instead. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezToweringGrowMs: number
- 		speedMultiplier: number
- 		crouchingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		walkingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		runningSpeed: number
- ... (242 more removed lines; see GitHub link above)
+     function mI(II, JI) {
+       const iI = II.getDurationMs();
+       return iI > 0 ? II.loudness * Math.max(0, 1 - (JI - II.startMs) / iI) : 0
+     }
+     class EI {
+       constructor() {
+         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
+           JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
+         this.maxVoices = II, this.maxPerGroup = JI, this.voices = []
+       }
+       admit(II) {
+         if (this.voices = this.voices.filter((II => II.isAlive())), null !== II.group) {
+           const JI = this.voices.filter((JI => JI.group === II.group));
+           if (JI.length >= this.maxPerGroup && !this.dropLeastWorth(JI, II)) return !1
+         }
+         return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, II)) && (this.voices.push(II), !0)
+ ... (10 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4354-L4361` → after: `L524-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L524-L525) · [Before (L4354-L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L4354-L4361)

```diff
-       g: () => pD,
-       k: () => dD,
-       n: () => kD,
-       q: () => sD,
-       t: () => UD,
-       w: () => xD,
-       y: () => zD,
-       z: () => jD
+       h: () => XI,
+       j: () => LI
```

#### 26. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4363-L4364` → after: `L527-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L527-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L527-L547) · [Before (L4363-L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L4363-L4364)

```diff
-     const sD = kD("\\w$."),
-       UD = kD("\\w.,");
+     var pI = iI(1746),
+       rI = iI(7927);
+     const mI = {
+         water: {
+           hz: 1600,
+           q: 1
+         },
+         lava: {
+           hz: 650,
+           q: .7
+         }
+       },
+       EI = .08,
+       gI = .1,
+       wI = 30;
+     let MI = null,
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4367` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L550) · [Before (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L4367)

```diff
-       return JD => uD(JD, DD)
+       return Math.min(2e4, II.sampleRate / 2)
```

#### 28. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4371` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L554) · [Before (L4371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L4371)

```diff
-       return JD => !DD.test(JD.input.slice(0, JD.index))
+       eI = II, HI()
```

#### 29. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4374-L4375` → after: `L557-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L557-L558) · [Before (L4374-L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L4374-L4375)

```diff
-     function uD(DD, JD) {
-       return DD.index > 0 && new RegExp(`[${JD}]`).test(DD.input[DD.index - 1])
+     function XI(II) {
+       II !== PI && (0, pI.r)("audio") && (0, pI.k)("audio", "lava: muffle " + (II ? "on" : "off")), PI = II, HI()
```

#### 30. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4378-L4409` → after: `L561-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L561-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L561-L581) · [Before (L4378-L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L4378-L4409)

```diff
-     function pD(DD, JD, FD) {
-       return function(DD) {
-         return void 0 !== DD && "function" !== typeof DD
-       }(FD) ? function(DD, JD, FD) {
-         const kD = JD.flags.replace(/[gy]/g, ""),
-           sD = new RegExp(`[^${FD}](?:${JD.source})`, `${kD}g`),
-           UD = [],
-           xD = FD => {
-             const kD = FD.index + FD[0].length;
-             return ("" === FD[0] ? tD(DD, JD, kD) : kD) - 1
-           },
-           dD = new RegExp(`(?:${JD.source})`, `${kD}y`).exec(DD);
-         if (dD) {
-           if (UD.push(dD), !JD.global) return UD;
-           sD.lastIndex = xD(dD)
-         }
- ... (16 more removed lines; see GitHub link above)
+     function HI() {
+       const II = PI ? "lava" : eI ? "water" : null;
+       if (II === xI) return;
+       const {
+         ctx: JI,
+         masterGain: iI
+       } = rI.howlerOutput;
+       if (!JI || !iI) return xI = null, void((0, pI.r)("audio") && (0, pI.k)("audio", `muffle: no audio output yet, not muffled (${null!==II&&void 0!==II?II:"out"})`));
+       xI = II, null !== kI && (clearTimeout(kI), kI = null), MI && MI.context === JI && uI || (MI = JI.createBiquadFilter(), MI.type = "lowpass", MI.Q.value = mI[null !== II && void 0 !== II ? II : "water"].q, uI = !1);
+       const {
+         frequency: LI,
+         Q: XI
+       } = MI, HI = JI.currentTime;
+       if (LI.cancelScheduledValues(HI), II) {
+         const {
+           hz: rI,
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4412-L4416` → after: `L584-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L584-L585) · [Before (L4412-L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L4412-L4416)

```diff
-     function zD(DD, JD, FD, kD) {
-       let sD = "",
-         UD = 0;
-       for (const xD of pD(DD, JD, FD)) sD += DD.slice(UD, xD.index) + kD(xD), UD = xD.index + xD[0].length;
-       return sD + DD.slice(UD)
+     function qI() {
+       eI = !1, PI = !1, xI = null, null !== kI && (clearTimeout(kI), kI = null), hI()
```

#### 32. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4419-L4423` → after: `L588-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L588-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L588-L594) · [Before (L4419-L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L4419-L4423)

```diff
-     function jD(DD, JD, FD) {
-       const kD = [];
-       let sD = 0;
-       for (const UD of pD(DD, JD, FD)) kD.push(DD.slice(sD, UD.index)), sD = UD.index + UD[0].length;
-       return [...kD, DD.slice(sD)]
+     function hI() {
+       if (kI = null, !uI || !MI) return;
+       uI = !1;
+       const {
+         masterGain: II
+       } = rI.howlerOutput, JI = MI.context;
+       II && II.context === JI && (II.connect(JI.destination), ZI(II, MI)), MI.disconnect(), (0, pI.r)("audio") && (0, pI.k)("audio", "muffle: low-pass out of the graph")
```

#### 33. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4426-L4429` → after: `L597-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L597-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L597-L603) · [Before (L4426-L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L4426-L4429)

```diff
-     function tD(DD, JD, FD) {
-       var kD;
-       return FD + (JD.unicode && (null !== (kD = DD.codePointAt(FD)) && void 0 !== kD ? kD : 0) > 65535 ? 2 : 1)
-     }
+     function ZI(II, JI) {
+       try {
+         II.disconnect(JI)
+       } catch {}
+     }(0, rI.whenAudioOutput)((function() {
+       (eI || PI) && HI()
+     }))
```

#### 34. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4431-L4434` → after: `L605-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L605-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L605-L677) · [Before (L4431-L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L4431-L4434)

```diff
-   55576: DD => {
-     function JD(DD) {
-       var JD = new Error("Cannot find module '" + DD + "'");
-       throw JD.code = "MODULE_NOT_FOUND", JD
+   38469: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => mI,
+       g: () => pI
+     });
+     class pI {
+       constructor(II) {
+         this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = II
+       }
+       setMultiplierType(II, JI) {
+         var iI;
+         this.multipliers[II] = JI, null === (iI = this._onUpdate) || void 0 === iI || iI.call(this)
+       }
+       removeMultiplier(II) {
+         var JI;
+         delete this.multipliers[II], null === (JI = this._onUpdate) || void 0 === JI || JI.call(this)
+ ... (57 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4438-L4445` → after: `L680-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L680-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/135.js#L680-L687) · [Before (L4438-L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/135.js#L4438-L4445)

```diff
-   55532: () => {},
-   55565: () => {},
-   55556: () => {},
-   55583: () => {},
-   55563: () => {},
-   55560: () => {},
-   55548: () => {},
-   55569: () => {}
+   38461: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => pI,
+       h: () => rI
+     });
+     const pI = 15,
+       rI = 3
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 1. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [136];
+ export const ids = [132, 136];
```

#### 2. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/136.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/136.js#L4-L9)

```diff
-   9436: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => tD,
-       e: () => eD,
-       i: () => jD,
-       j: () => yD
+   42164: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       recoverAudio: () => gI
```

#### 3. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L11-L111` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/136.js#L8-L10) · [Before (L11-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/136.js#L11-L111)

```diff
-     var kD = FD(66),
-       sD = FD(7637),
-       UD = FD(1927),
-       xD = FD(7630),
-       dD = FD(9440),
-       uD = FD(1385);
-     const pD = "shaderPackListingView",
-       zD = "shaderPackListingFilterOpen";
- 
-     function jD() {
-       var DD;
-       const [JD, FD] = (0, dD.c)(pD, sD.M[0]);
-       return [null !== (DD = sD.M.find((DD => DD === JD))) && void 0 !== DD ? DD : sD.M[0], FD]
-     }
- 
-     function tD() {
- ... (85 more removed lines; see GitHub link above)
+     var pI = iI(6468),
+       rI = iI(7927),
+       mI = iI(7280);
```

#### 4. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L369-L382` → after: `L15-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L15-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/136.js#L15-L209) · [Before (L369-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/136.js#L369-L382)

```diff
-       return DD === BD || null !== (JD = null === DD || void 0 === DD ? void 0 : DD.startsWith(LD)) && void 0 !== JD && JD
-     }
- 
-     function fD(DD, JD) {
-       return `shaderPacks/${DD}/${JD}.json`
-     }
- 
-     function nD(DD, JD, FD, kD) {
-       return null === JD.renderId ? qD(DD, JD.baselineVersion, FD, kD) : `${DD}/${function(DD,JD,FD,kD){return`shaderPacks/${DD}/${JD}/${FD}-${kD}.webp`}(JD.packId,JD.renderId,FD,kD)}`
-     }
- 
-     function qD(DD, JD, FD, kD) {
-       return `${DD}/${function(DD,JD,FD){return`shaderPacks/baseline/${DD}/${JD}-${FD}.webp`}(JD,FD,kD)}`
-     }
+       const iI = rI.howlerOutput.ctx;
+       if (!iI) return;
+       if (null === (JI = EI) || void 0 === JI || JI.abort(), EI = null, "hidden" !== document.visibilityState && ("running" === iI.state ? (0, rI.howlerResumed)() : (0, rI.resumeHowler)(), II()), "running" === iI.state) return;
+       const gI = new AbortController;
+       EI = gI;
+       const wI = II => {
+         "running" !== iI.state ? (0, pI.e)(II.timeStamp, rI.resumeHowler) : gI.abort()
+       };
+       for (const pI of mI.f) document.addEventListener(pI, wI, {
+         capture: !0,
+         signal: gI.signal
+       });
+       iI.addEventListener("statechange", (() => {
+         "running" === iI.state && gI.abort()
+       }), {
+         signal: gI.signal
+ ... (179 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L233` → after: `L5-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L5-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/137.js#L5-L57) · [Before (L4-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/137.js#L4-L233)

```diff
-   44740: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => pD
-     });
-     var kD = FD(9509),
-       sD = FD(4850),
-       UD = FD(7772),
-       xD = FD(44746),
-       dD = FD(1349);
-     const uD = {
-       none: {
-         title: "shaderPack:choiceNone",
-         subtitle: "shaderPack:noneSubtitle"
-       },
-       low: {
-         title: "shaderPack:choiceLow",
- ... (214 more removed lines; see GitHub link above)
+   7931: (II, JI, iI) => {
+     var pI;
+     ! function() {
+       var rI = function() {
+         this.init()
+       };
+       rI.prototype = {
+         init: function() {
+           var II = this || mI;
+           return II._counter = 1e3, II._html5AudioPool = [], II.html5PoolSize = 10, II._codecs = {}, II._howls = [], II._muted = !1, II._volume = 1, II._canPlayEvent = "canplaythrough", II._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, I … [truncated]
+         },
+         volume: function(II) {
+           var JI = this || mI;
+           if (II = parseFloat(II), JI.ctx || eI(), "undefined" !== typeof II && II >= 0 && II <= 1) {
+             if (JI._volume = II, JI._muted) return JI;
+             JI.usingWebAudio && JI.masterGain.gain.setValueAtTime(II, mI.ctx.currentTime);
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L235-L237` → after: `L59-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L59-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/137.js#L59-L610) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/137.js#L235-L237)

```diff
-               kD instanceof jD.d ? xD((0, tD.f)(JD, kD.translationKey, kD.params)) : (console.error("Failed to load the shader pack", kD), xD(JD("shaderPack:unexpectedError")))
-             } finally {
-               dD.current = !1, sD(!1)
+               II.noAudio = !0
+             } else II.noAudio = !0;
+           try {
+             (new Audio).muted && (II.noAudio = !0)
+           } catch (JI) {}
+           return II.noAudio || II._setupCodecs(), II
+         },
+         _setupCodecs: function() {
+           var II = this || mI,
+             JI = null;
+           try {
+             JI = "undefined" !== typeof Audio ? new Audio : null
+           } catch (uI) {
+             return II
+           }
+           if (!JI || "function" !== typeof JI.canPlayType) return II;
+ ... (536 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L431-L583` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/137.js#L635-L636) · [Before (L431-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/137.js#L431-L583)

```diff
- 
-     function yD(DD, JD, FD) {
-       const kD = void 0 !== JD.preset ? eD[DD] : void 0;
-       return void 0 !== kD ? kD : "failed" === DD && FD ? "shaderPack:notThisBrowser" : "failedRecheck" === DD && JD.listing ? "shaderPack:statusFailedRecheckListed" : tD[DD]
-     }
- 
-     function hD(DD) {
-       var JD, FD;
-       let {
-         stored: kD,
-         checking: tD,
-         webGpuUsable: eD,
-         changePending: hD,
-         compiler: rD,
-         t: GD
-       } = DD;
- ... (137 more removed lines; see GitHub link above)
+       var gI = function(II) {
+         this._parent = II, this.init()
```

#### 4. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L585-L673` → after: `L638-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L638-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/137.js#L638-L670) · [Before (L585-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/137.js#L585-L673)

```diff
- 
-     function GD(DD, JD) {
-       return DD.withFeatures.includes(JD) ? "with" : DD.withoutFeatures.includes(JD) ? "without" : null
-     }
- 
-     function BD(DD) {
-       return null === DD ? "with" : "with" === DD ? "without" : null
-     }
- 
-     function LD(DD) {
-       return "with" === DD ? "only" : null === DD ? "include" : void 0
-     }
- 
-     function SD(DD, JD) {
-       const FD = GD(DD, JD),
-         kD = DD => DD.filter((DD => DD !== JD));
- ... (73 more removed lines; see GitHub link above)
+       gI.prototype = {
+         init: function() {
+           var II = this,
+             JI = II._parent;
+           return II._muted = JI._muted, II._loop = JI._loop, II._volume = JI._volume, II._rate = JI._rate, II._seek = 0, II.Sx = !0, II._ended = !0, II._sprite = "__default", II._id = ++mI._counter, JI._sounds.push(II), II.create(), II
+         },
+         create: function() {
+           var II = this,
+             JI = II._parent,
+             iI = mI._muted || II._muted || II._parent._muted ? 0 : II._volume;
+           return JI._webAudio ? (II._node = "undefined" === typeof mI.ctx.createGain ? mI.ctx.createGainNode() : mI.ctx.createGain(), II._node.gain.setValueAtTime(iI, mI.ctx.currentTime), II._node.paused = !0, II._node.connect(mI.masterGain)) : mI.noAudio || (II._node = mI._obtai … [truncated]
+         },
+         reset: function() {
+           var II = this,
+             JI = II._parent;
+           return II._muted = JI._muted, II._loop = JI._loop, II._volume = JI._volume, II._rate = JI._rate, II._seek = 0, II._rateSeek = 0, II.Sx = !0, II._ended = !0, II._sprite = "__default", II._id = ++mI._counter, II
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L675-L740` → after: `L672-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L672-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/137.js#L672-L737) · [Before (L675-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/137.js#L675-L740)

```diff
- 
-     function MD(DD) {
-       return Math.round(100 * Math.max(0, 1 - 1 / DD))
-     }
- 
-     function ND(DD, JD, FD, sD) {
-       const UD = [];
-       DD.isBanned && UD.push({
-         tone: "warning",
-         text: sD("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: xD
-       } = DD;
-       if (null === DD.brokenError || xD && !xD.error || UD.push({
- ... (50 more removed lines; see GitHub link above)
+       var wI = {},
+         MI = function(II) {
+           var JI = II._src;
+           if (wI[JI]) return II._duration = wI[JI].duration, void kI(II);
+           if (/^data:[^;]+;base64,/.test(JI)) {
+             for (var iI = atob(JI.split(",")[1]), pI = new Uint8Array(iI.length), rI = 0; rI < iI.length; ++rI) pI[rI] = iI.charCodeAt(rI);
+             xI(pI.buffer, II)
+           } else {
+             var mI = new XMLHttpRequest;
+             mI.open(II._xhr.method, JI, !0), mI.withCredentials = II._xhr.withCredentials, mI.responseType = "arraybuffer", II._xhr.headers && Object.keys(II._xhr.headers).forEach((function(JI) {
+               mI.setRequestHeader(JI, II._xhr.headers[JI])
+             })), mI.onload = function() {
+               var JI = (mI.status + "")[0];
+               "0" === JI || "2" === JI || "3" === JI ? xI(mI.response, II) : II._emit("loaderror", null, "Failed loading audio file with status: " + mI.status + ".")
+             }, mI.onerror = function() {
+               II._webAudio && (II._html5 = !0, II._webAudio = !1, II._sounds = [], delete wI[JI], II.load())
+ ... (50 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L742-L771` → after: `L739-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L739-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/137.js#L739-L782) · [Before (L742-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/137.js#L742-L771)

```diff
-       const FD = null !== (JD = DD.warnings) && void 0 !== JD ? JD : [],
-         kD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && pD.some((JD => DD.message.includes(JD))) && FD.some((JD => JD.file === DD.file && JD.line === DD.line))));
-       return kD ? {
-         forWarnings: kD,
-         errors: FD,
-         warnings: []
-       } : {
-         forWarnings: kD,
-         errors: DD.errors,
-         warnings: FD
-       }
-     }
- 
-     function jD(DD, JD, FD) {
-       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dD.p)();
-       return tD(DD, DD.rY(JD, (0, xD.shaderPackTextures)()), FD, kD)
- ... (14 more removed lines; see GitHub link above)
+       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(II) {
+         var JI = this;
+         if (!JI.ctx || !JI.ctx.listener) return JI;
+         for (var iI = JI._howls.length - 1; iI >= 0; iI--) JI._howls[iI].stereo(II);
+         return JI
+       }, HowlerGlobal.prototype.pos = function(II, JI, iI) {
+         var pI = this;
+         return pI.ctx && pI.ctx.listener ? (JI = "number" !== typeof JI ? pI._pos[1] : JI, iI = "number" !== typeof iI ? pI._pos[2] : iI, "number" !== typeof II ? pI._pos : (pI._pos = [II, JI, iI], "undefined" !== typeof pI.ctx.listener.positionX ? (pI.ctx.listener.positionX.setT … [truncated]
+       }, HowlerGlobal.prototype.orientation = function(II, JI, iI, pI, rI, mI) {
+         var EI = this;
+         if (!EI.ctx || !EI.ctx.listener) return EI;
+         var gI = EI._orientation;
+         return JI = "number" !== typeof JI ? gI[1] : JI, iI = "number" !== typeof iI ? gI[2] : iI, pI = "number" !== typeof pI ? gI[3] : pI, rI = "number" !== typeof rI ? gI[4] : rI, mI = "number" !== typeof mI ? gI[5] : mI, "number" !== typeof II ? gI : (EI._orientation = [II, J … [truncated]
+       }, Howl.prototype.init = (II = Howl.prototype.init, function(JI) {
+         var iI = this;
+         return iI._orientation = JI.orientation || [1, 0, 0], iI._stereo = JI.stereo || null, iI._pos = JI.pos || null, iI._pannerAttr = {
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L773-L817` → after: `L784-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L784-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/137.js#L784-L809) · [Before (L773-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/137.js#L773-L817)

```diff
-       }(UD);
-       if (!xD) return null;
-       let uD = !1;
-       xD.lost.then((() => {
-         uD = !0
-       }));
-       try {
-         const FD = await Promise.all(JD.validationModules.map((JD => async function(DD, JD, FD) {
-           JD.pushErrorScope("validation");
-           const kD = JD.createShaderModule({
-               code: FD.code
-             }),
-             sD = JD.popErrorScope(),
-             {
-               messages: UD
-             } = await kD.getCompilationInfo(),
- ... (29 more removed lines; see GitHub link above)
+         for (var mI = pI._getSoundIds(iI), EI = 0; EI < mI.length; EI++) {
+           var gI = pI._soundById(mI[EI]);
+           if (gI) {
+             if ("number" !== typeof II) return gI._stereo;
+             gI._stereo = II, gI._pos = [II, 0, 0], gI._node && (gI._pannerAttr.panningModel = "equalpower", gI._panner && gI._panner.pan || JI(gI, rI), "spatial" === rI ? "undefined" !== typeof gI._panner.positionX ? (gI._panner.positionX.setValueAtTime(II, Howler.ctx.currentTime … [truncated]
+           }
+         }
+         return pI
+       }, Howl.prototype.pos = function(II, iI, pI, rI) {
+         var mI = this;
+         if (!mI._webAudio) return mI;
+         if ("loaded" !== mI._state) return mI._queue.push({
+           event: "pos",
+           action: function() {
+             mI.pos(II, iI, pI, rI)
+           }
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L870-L895` → after: `L812-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L812-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/137.js#L812-L891) · [Before (L870-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/137.js#L870-L895)

```diff
-       },
-       UD = ["popular", "updated", "newest"],
-       xD = 3,
-       dD = 32,
-       uD = 300;
- 
-     function pD(DD, JD) {
-       return DD.slice(0, JD).replace(/[\uD800-\uDBFF]$/, "")
-     }
-     const zD = 64,
-       jD = 512,
-       tD = 18e5;
- 
-     function eD(DD) {
-       const JD = DD,
-         FD = null === JD || void 0 === JD ? void 0 : JD.files;
- ... (10 more removed lines; see GitHub link above)
+         return mI
+       }, Howl.prototype.orientation = function(II, iI, pI, rI) {
+         var mI = this;
+         if (!mI._webAudio) return mI;
+         if ("loaded" !== mI._state) return mI._queue.push({
+           event: "orientation",
+           action: function() {
+             mI.orientation(II, iI, pI, rI)
+           }
+         }), mI;
+         if (iI = "number" !== typeof iI ? mI._orientation[1] : iI, pI = "number" !== typeof pI ? mI._orientation[2] : pI, "undefined" === typeof rI) {
+           if ("number" !== typeof II) return mI._orientation;
+           mI._orientation = [II, iI, pI]
+         }
+         for (var EI = mI._getSoundIds(rI), gI = 0; gI < EI.length; gI++) {
+           var wI = mI._soundById(EI[gI]);
+ ... (64 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L897-L922` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/137.js#L893) · [Before (L897-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/137.js#L897-L922)

```diff
-     }
-     const hD = "Bloxdhub",
-       rD = "https://bloxdhub.com/shaders";
- 
-     function GD(DD) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
-     }
-     const BD = "Screenshot generation failed.",
-       LD = "Its screenshots couldn't be generated:";
- 
-     function SD(DD) {
-       var JD;
-       return DD === BD || null !== (JD = null === DD || void 0 === DD ? void 0 : DD.startsWith(LD)) && void 0 !== JD && JD
-     }
- 
-     function fD(DD, JD) {
- ... (10 more removed lines; see GitHub link above)
+     }()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L4-L11) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L4)

```diff
-   38137: (DD, JD, FD) => {
+   56236: II => {
+     function JI(II) {
+       var JI = new Error("Cannot find module '" + II + "'");
+       throw JI.code = "MODULE_NOT_FOUND", JI
+     }
+     JI.keys = () => [], JI.resolve = JI, JI.id = 56236, II.exports = JI
+   },
+   56304: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L13-L14) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L6)

```diff
-       startHarnessShaderPack: () => jD
+       d: () => pI,
+       f: () => rI
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8-L86` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L16-L19) · [Before (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L8-L86)

```diff
-     var kD = FD(7637),
-       sD = FD(5586),
-       UD = FD(5573),
-       xD = FD(9478),
-       dD = FD(5579),
-       uD = FD(5551),
-       pD = FD(5606),
-       zD = FD(9502);
-     async function jD(DD, JD) {
-       const {
-         stored: FD,
-         info: jD
-       } = await async function(DD, JD) {
-         const FD = await async function(DD) {
-           const JD = await fetch(DD);
-           if (!JD.ok) throw new Error(`Couldn't fetch the shader pack at ${DD}: HTTP ${JD.status}`);
- ... (63 more removed lines; see GitHub link above)
+     const pI = "Sends one question to the AI",
+       rI = {
+         title: pI,
+         "data-asks-ai": !0
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L90` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L22) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L90)

```diff
-   9502: (DD, JD, FD) => {
+   56206: (II, JI, iI) => {
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L92-L94` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L24) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L92-L94)

```diff
-       d: () => zD,
-       h: () => eD,
-       l: () => jD
+       b: () => pI
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L96-L102` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L26-L35) · [Before (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L96-L102)

```diff
-     var kD = FD(5564),
-       sD = FD(9509),
-       UD = FD(9517),
-       xD = FD(5606),
-       dD = FD(773);
-     const uD = 100,
-       pD = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     const pI = String.raw`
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

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L104-L117` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L37-L41) · [Before (L104-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L104-L117)

```diff
-     function zD(DD) {
-       var JD;
-       const FD = null !== (JD = DD.warnings) && void 0 !== JD ? JD : [],
-         kD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && pD.some((JD => DD.message.includes(JD))) && FD.some((JD => JD.file === DD.file && JD.line === DD.line))));
-       return kD ? {
-         forWarnings: kD,
-         errors: FD,
-         warnings: []
-       } : {
-         forWarnings: kD,
-         errors: DD.errors,
-         warnings: FD
-       }
-     }
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 8. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L119-L185` → after: `L43-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L43-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L43-L1864) · [Before (L119-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L119-L185)

```diff
-     function jD(DD, JD, FD) {
-       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dD.p)();
-       return tD(DD, DD.rY(JD, (0, xD.shaderPackTextures)()), FD, kD)
-     }
-     async function tD(DD, JD, FD, sD) {
-       if (JD.errors.length > 0) return yD(DD, JD.errors, JD);
-       const UD = await
-       function(DD) {
-         return (0, dD.b)(DD, "validate the shader pack")
-       }(sD);
-       if (!UD) return null;
-       if (void 0 !== FD && (0, kD.r)(FD)) return yD(DD, [], JD);
-       const xD = await async function(DD) {
-         try {
-           return await DD.requestDevice()
-         } catch (JD) {
- ... (51 more removed lines; see GitHub link above)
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
+ ... (1806 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L187` → after: `L1866-L4354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1866-L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L1866-L4354) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L187)

```diff
-     function yD(DD, JD, FD) {
+ calcExplosionForce(eId: EntityId, explosionType: ExplosionType, knockbackFactor: number, explosionRadius: number, explosionPos: number[], ignoreProjectiles: boolean): { force: Pos; forceFrac: number; }
+ /**
+  * Add a custom killfeed message to the killfeed
+  * @param killer - The entity ID or a custom name and colour for the killer
+  * @param victim - The entity ID or a custom name and colour for the victim
+  * @param withItem - The item used
+  */
+ addCustomKillfeedMessage(killer: { eId: EntityId } | { name: string; colour: string }, victim: { eId: EntityId } | { name: string; colour: string }, withItem: string): void
+ /**
+  * Get the position of a player's target block and the block adjacent to it (e.g. where a block would be placed)
+  *
+  *
+  * Note: This position is a tick ahead of the client's block target info (noa.targetedBlock),
+  * since the client updates the blocktarget before the entities tick (and since it uses the renderposition of the camera)
+  *
+  * This normally doesn't matter but if you are client predicting something based on noa.targetedBlock
+ ... (2473 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L189-L194` → after: `L4356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L4356) · [Before (L189-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L189-L194)

```diff
-         headerVersion: (0, UD.pageShaderPackValidationVersion)(DD),
-         ok: 0 === JD.length,
-         errors: JD.slice(0, uD),
-         moreErrors: Math.max(0, JD.length - uD),
-         offInStrict: FD.offInStrict,
-         warnings: FD.warnings
+         notAfter: II
```

#### 11. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L212-L213` → after: `L4365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L4365) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L212-L213)

```diff
-       k: () => eD,
-       m: () => SD,
+       l: () => mI,
```

#### 12. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L215-L218` → after: `L4367-L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4367-L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L4367-L4368) · [Before (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L215-L218)

```diff
-       q: () => qD,
-       t: () => uD,
-       w: () => sD,
-       z: () => nD
+       p: () => uI,
+       r: () => xI
```

#### 13. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L220-L238` → after: `L4370-L4371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4370-L4371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L4370-L4371) · [Before (L220-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L220-L238)

```diff
-     const kD = ["forest", "desert", "water", "night", "cave"];
-     const sD = {
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
-       },
-       UD = ["popular", "updated", "newest"],
- ... (3 more removed lines; see GitHub link above)
+     const rI = pI("\\w$."),
+       mI = pI("\\w.,");
```

#### 14. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L240-L241` → after: `L4373-L4374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4373-L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L4373-L4374) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L240-L241)

```diff
-     function pD(DD, JD) {
-       return DD.slice(0, JD).replace(/[\uD800-\uDBFF]$/, "")
+     function EI(II) {
+       return JI => wI(JI, II)
```

#### 15. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L248-L250` → after: `L4378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L4378) · [Before (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L248-L250)

```diff
-       const JD = DD,
-         FD = null === JD || void 0 === JD ? void 0 : JD.files;
-       return "number" === typeof(null === JD || void 0 === JD ? void 0 : JD.apiVersion) && "string" === typeof JD.name && (null === JD.author || "string" === typeof JD.author) && (void 0 === JD.keepCircleShadows || "boolean" === typeof JD.keepCircleShadows) && "object" === typeof … [truncated]
+       return JI => !II.test(JI.input.slice(0, JI.index))
```

#### 16. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L254-L260` → after: `L4382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L4382) · [Before (L254-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L254-L260)

```diff
-       return {
-         apiVersion: JD.apiVersion,
-         name: DD.name,
-         author: DD.ownerName,
-         description: DD.description || null,
-         keepCircleShadows: !0 === JD.keepCircleShadows
-       }
+       return II.index > 0 && new RegExp(`[${JI}]`).test(II.input[II.index - 1])
```

#### 17. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L265-L266` → after: `L4385-L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4385-L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L4385-L4416) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L265-L266)

```diff
-     function GD(DD) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
+     function MI(II, JI, iI) {
+       return function(II) {
+         return void 0 !== II && "function" !== typeof II
+       }(iI) ? function(II, JI, iI) {
+         const pI = JI.flags.replace(/[gy]/g, ""),
+           rI = new RegExp(`[^${iI}](?:${JI.source})`, `${pI}g`),
+           mI = [],
+           EI = iI => {
+             const pI = iI.index + iI[0].length;
+             return ("" === iI[0] ? kI(II, JI, pI) : pI) - 1
+           },
+           gI = new RegExp(`(?:${JI.source})`, `${pI}y`).exec(II);
+         if (gI) {
+           if (mI.push(gI), !JI.global) return mI;
+           rI.lastIndex = EI(gI)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L271-L273` → after: `L4419-L4423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4419-L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L4419-L4423) · [Before (L271-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L271-L273)

```diff
-     function SD(DD) {
-       var JD;
-       return DD === BD || null !== (JD = null === DD || void 0 === DD ? void 0 : DD.startsWith(LD)) && void 0 !== JD && JD
+     function uI(II, JI, iI, pI) {
+       let rI = "",
+         mI = 0;
+       for (const EI of MI(II, JI, iI)) rI += II.slice(mI, EI.index) + pI(EI), mI = EI.index + EI[0].length;
+       return rI + II.slice(mI)
```

#### 19. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L276-L277` → after: `L4426-L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4426-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L4426-L4430) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L276-L277)

```diff
-     function fD(DD, JD) {
-       return `shaderPacks/${DD}/${JD}.json`
+     function xI(II, JI, iI) {
+       const pI = [];
+       let rI = 0;
+       for (const mI of MI(II, JI, iI)) pI.push(II.slice(rI, mI.index)), rI = mI.index + mI[0].length;
+       return [...pI, II.slice(rI)]
```

#### 20. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L280-L281` → after: `L4433-L4435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4433-L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L4433-L4435) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L280-L281)

```diff
-     function nD(DD, JD, FD, kD) {
-       return null === JD.renderId ? qD(DD, JD.baselineVersion, FD, kD) : `${DD}/${function(DD,JD,FD,kD){return`shaderPacks/${DD}/${JD}/${FD}-${kD}.webp`}(JD.packId,JD.renderId,FD,kD)}`
+     function kI(II, JI, iI) {
+       var pI;
+       return iI + (JI.unicode && (null !== (pI = II.codePointAt(iI)) && void 0 !== pI ? pI : 0) > 65535 ? 2 : 1)
```

#### 21. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L283-L285` → after: `L4437-L4441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4437-L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L4437-L4441) · [Before (L283-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L283-L285)

```diff
- 
-     function qD(DD, JD, FD, kD) {
-       return `${DD}/${function(DD,JD,FD){return`shaderPacks/baseline/${DD}/${JD}-${FD}.webp`}(JD,FD,kD)}`
+   },
+   56284: II => {
+     function JI(II) {
+       var JI = new Error("Cannot find module '" + II + "'");
+       throw JI.code = "MODULE_NOT_FOUND", JI
```

#### 22. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L287` → after: `L4443-L4452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4443-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/138.js#L4443-L4452) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/138.js#L287)

```diff
-   }
+     JI.keys = () => [], JI.resolve = JI, JI.id = 56284, II.exports = JI
+   },
+   56231: () => {},
+   56271: () => {},
+   56249: () => {},
+   56289: () => {},
+   56263: () => {},
+   56256: () => {},
+   56247: () => {},
+   56279: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/139.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/139.js#L2)

```diff
- export const ids = [139, 188];
+ export const ids = [139];
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/139.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/139.js#L4)

```diff
-   43768: (DD, JD, FD) => {
+   9824: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L7` → after: `L90-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L90-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/139.js#L90-L100) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/139.js#L7)

```diff
-       installListedShaderPack: () => jD
+       db: () => gI,
+       fb: () => jI,
+       h: () => CI,
+       ib: () => oI,
+       j: () => XI,
+       jb: () => hI,
+       kb: () => AI,
+       m: () => eI,
+       p: () => kI,
+       t: () => bI,
+       w: () => PI
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L9-L21` → after: `L102-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L102-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/139.js#L102-L136) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/139.js#L9-L21)

```diff
-     var kD = FD(7637),
-       sD = FD(5586),
-       UD = FD(1455),
-       xD = FD(9478),
-       dD = FD(5579),
-       uD = FD(5576),
-       pD = FD(9517),
-       zD = FD(9502);
-     async function jD(DD) {
-       const JD = await (0, xD.loadPageShaderPackCompiler)();
-       if (null === JD) return {
-         kind: "failed",
-         reason: "compiler"
+     var pI = iI(7943),
+       rI = iI(765),
+       mI = iI(7121);
+     const EI = "/shader-packs",
+       gI = `${EI}/publish`,
+       wI = "/docs/shaders";
+ 
+     function MI(II) {
+       return `${EI}/${encodeURIComponent(II)}`
+     }
+     let uI = null;
+ 
+     function xI(II) {
+       uI = II
+     }
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L23-L39` → after: `L138-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L138-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/139.js#L138-L256) · [Before (L23-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/139.js#L23-L39)

```diff
-       const FD = await tD(DD, JD);
-       return "failed" === FD.kind ? FD : await (0, pD.saveShaderPack)(FD.stored, JD) ? ((0, uD.c)(), FD) : {
-         kind: "failed",
-         reason: "save"
-       }
-     }
-     async function tD(DD, JD) {
-       const FD = await async function(DD) {
-         let {
-           packId: JD,
-           sourceHash: FD
-         } = DD;
-         try {
-           const DD = await fetch(`${UD.clientSideServerUrls.s3Url}/${(0,kD.S)(JD,FD)}`, {
-             headers: {
-               Accept: "application/json"
- ... (1 more removed lines; see GitHub link above)
+ 
+     function XI(II, JI) {
+       return II.withFeatures.includes(JI) ? "with" : II.withoutFeatures.includes(JI) ? "without" : null
+     }
+ 
+     function HI(II) {
+       return null === II ? "with" : "with" === II ? "without" : null
+     }
+ 
+     function qI(II) {
+       return "with" === II ? "only" : null === II ? "include" : void 0
+     }
+ 
+     function hI(II, JI) {
+       const iI = XI(II, JI),
+         pI = II => II.filter((II => II !== JI));
+ ... (103 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L41-L81` → after: `L258-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L258-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/139.js#L258-L261) · [Before (L41-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/139.js#L41-L81)

```diff
-           if (!DD.ok) return console.error(`Failed to download shader pack ${JD} (${DD.status})`), null;
-           const sD = await DD.json();
-           return "object" !== typeof sD || null === sD ? (console.error(`Shader pack ${JD}'s source isn't an object`), null) : sD
-         } catch (sD) {
-           return console.error(`Failed to download shader pack ${JD}`, sD), null
-         }
-       }(DD);
-       if (null === FD) return {
-         kind: "failed",
-         reason: "download"
-       };
-       const {
-         apiVersion: xD,
-         keepCircleShadows: uD
-       } = FD;
-       if (!(0, dD.g)(xD)) return {
- ... (25 more removed lines; see GitHub link above)
+         mI.push({
+           tone: "info",
+           text: gI,
+           detail: null
```

#### 7. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L86` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/139.js#L279) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/139.js#L86)

```diff
-   55391: (DD, JD, FD) => {
+   9826: (II, JI, iI) => {
```

#### 8. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L88` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/139.js#L281) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/139.js#L88)

```diff
-       followListingUpdates: () => yD
+       b: () => mI
```

#### 9. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L90-L181` → after: `L283-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L283-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/139.js#L283-L291) · [Before (L90-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/139.js#L90-L181)

```diff
-     var kD = FD(132),
-       sD = FD(18),
-       UD = FD(1927),
-       xD = FD(1393),
-       dD = FD(9478),
-       uD = FD(5579),
-       pD = FD(5576),
-       zD = FD(43768),
-       jD = FD(9517),
-       tD = FD(5597);
-     const eD = ["apiVersion", "invalid", "errors"];
-     async function yD(DD, JD) {
-       const FD = await xD.userContextManager.getCurrentUserContext(),
-         yD = await UD.b.getShaderPackVersions(FD, [JD.packId]),
-         hD = function(DD, JD, FD) {
-           var kD;
- ... (76 more removed lines; see GitHub link above)
+     var pI = iI(66),
+       rI = iI(32);
+ 
+     function mI(II, JI) {
+       var iI;
+       const [mI, EI] = (0, pI.useState)(null !== (iI = rI.g.getItem(II)) && void 0 !== iI ? iI : JI);
+       return [mI, JI => {
+         rI.g.setItem(II, JI), EI(JI)
+       }]
```

#### 10. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L184` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/139.js#L294) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/139.js#L184)

```diff
-   9502: (DD, JD, FD) => {
+   7943: (II, JI, iI) => {
```

#### 11. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L186` → after: `L296-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L296-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/139.js#L296-L307) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/139.js#L186)

```diff
-       d: () => zD,
+       B: () => mI,
+       C: () => gI,
+       E: () => EI,
+       G: () => pI,
+       H: () => kI,
+       K: () => uI,
+       L: () => ZI,
+       P: () => xI,
+       S: () => MI,
+       c: () => DI,
+       e: () => XI,
+       f: () => LI,
```

#### 12. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L188-L306` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/139.js#L309) · [Before (L188-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/139.js#L188-L306)

```diff
-       l: () => jD
-     });
-     var kD = FD(5564),
-       sD = FD(9509),
-       UD = FD(9517),
-       xD = FD(5606),
-       dD = FD(773);
-     const uD = 100,
-       pD = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function zD(DD) {
-       var JD;
-       const FD = null !== (JD = DD.warnings) && void 0 !== JD ? JD : [],
-         kD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && pD.some((JD => DD.message.includes(JD))) && FD.some((JD => JD.file === DD.file && JD.line === DD.line))));
-       return kD ? {
-         forWarnings: kD,
- ... (103 more removed lines; see GitHub link above)
+       i: () => hI,
```

#### 13. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L310-L312` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/139.js#L313-L314) · [Before (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/139.js#L310-L312)

```diff
-       t: () => uD,
-       w: () => sD,
-       z: () => nD
+       u: () => rI,
+       y: () => KI
```

#### 14. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L360` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/139.js#L362) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/139.js#L360)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
```

#### 15. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L371` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/139.js#L373) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/139.js#L371)

```diff
-       return `shaderPacks/${DD}/${JD}.json`
+       return `shaderPacks/${II}/${JI}.json`
```

#### 16. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L375` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/139.js#L377) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/139.js#L375)

```diff
-       return null === JD.renderId ? qD(DD, JD.baselineVersion, FD, kD) : `${DD}/${function(DD,JD,FD,kD){return`shaderPacks/${DD}/${JD}/${FD}-${kD}.webp`}(JD.packId,JD.renderId,FD,kD)}`
+       return null === JI.renderId ? yI(II, JI.baselineVersion, iI, pI) : `${II}/${function(II,JI,iI,pI){return`shaderPacks/${II}/${JI}/${iI}-${pI}.webp`}(JI.packId,JI.renderId,iI,pI)}`
```

#### 17. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L379` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/139.js#L381) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/139.js#L379)

```diff
-       return `${DD}/${function(DD,JD,FD){return`shaderPacks/baseline/${DD}/${JD}-${FD}.webp`}(JD,FD,kD)}`
+       return `${II}/${function(II,JI,iI){return`shaderPacks/baseline/${II}/${JI}-${iI}.webp`}(JI,iI,pI)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/140.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/140.js#L4-L6)

```diff
-   7641: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => nD
+   45150: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => MI
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L8-L45` → after: `L8-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L8-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/140.js#L8-L168) · [Before (L8-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/140.js#L8-L45)

```diff
-     var kD = FD(1952),
-       sD = FD(66),
-       UD = FD(1447),
-       xD = FD(1385),
-       dD = FD(1377),
-       uD = FD(2906),
-       pD = FD(1942),
-       zD = FD(1875),
-       jD = FD(1368),
-       tD = FD(1324),
-       eD = FD(1862),
-       yD = FD(6352),
-       hD = FD(2458),
-       rD = FD(1788),
-       GD = FD(5155),
-       BD = FD(1968),
- ... (22 more removed lines; see GitHub link above)
+     var pI = iI(9891),
+       rI = iI(5158),
+       mI = iI(8077),
+       EI = iI(45154),
+       gI = iI(1453);
+     const wI = {
+       none: {
+         title: "shaderPack:choiceNone",
+         subtitle: "shaderPack:noneSubtitle"
+       },
+       low: {
+         title: "shaderPack:choiceLow",
+         subtitle: "shaderPack:lowSubtitle"
+       },
+       high: {
+         title: "shaderPack:choiceHigh",
+ ... (145 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L48-L72` → after: `L171-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L171-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/140.js#L171-L193) · [Before (L48-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/140.js#L48-L72)

```diff
-       } = (0, UD.I)(), FD = (0, pD.useNavigatePreserveSearch)(), nD = (0, kD.p)(), {
-         isUserContextUpdating: qD
-       } = (0, xD.b)(), ID = (0, uD.g)("studio"), cD = (0, dD.m)(), CD = (ZD = nD.pathname).startsWith(BD.u) ? null : ZD.startsWith(fD.docs) ? "docs" : ZD.startsWith(fD.leaderboard) ? "leaderboard" : "myGames";
-       var ZD;
-       const VD = null === (DD = (0, hD.g)()) || void 0 === DD ? void 0 : DD.pageNav,
-         bD = function(DD) {
-           return DD.startsWith(BD.u) ? {
-             title: "studio:backToStudio",
-             icon: "arrow-left",
-             to: fD.myGames
-           } : {
-             title: "studio:leaveStudio",
-             icon: "left-from-bracket",
-             to: "/"
-           }
-         }(nD.pathname);
- ... (9 more removed lines; see GitHub link above)
+       } = (0, MI.D)(), {
+         getRootProps: xI,
+         getInputProps: kI,
+         isDragActive: DI,
+         open: LI
+       } = (0, EI.d)({
+         onDrop: pI,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: iI
+       });
+       return (0, PI.jsxs)("div", {
+         ...xI({
+           className: mI()("ShaderPackDropZone", {
+             ActiveDrag: DI,
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L74-L109` → after: `L195-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L195-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/140.js#L195-L208) · [Before (L74-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/140.js#L74-L109)

```diff
-           className: "StudioLayoutRight",
-           children: [(0, LD.jsxs)("div", {
-             className: "StudioTop",
-             children: [void 0 === VD && (0, LD.jsx)(jD.b, {
-               show: !0,
-               socialBarIsDocked: ID
-             }), (0, LD.jsxs)("nav", {
-               className: "StudioNav",
-               children: [(0, LD.jsx)(yD.d, {
-                 icon: bD.icon,
-                 onClick: () => {
-                   FD(bD.to)
-                 },
-                 children: JD(bD.title)
-               }), (0, LD.jsx)("div", {
-                 className: "StudioNavTabs",
- ... (20 more removed lines; see GitHub link above)
+           className: "ShaderPackDropZoneBody",
+           children: [JI && (0, PI.jsx)(gI.d, {}), !JI && (0, PI.jsxs)(PI.Fragment, {
+             children: [(0, PI.jsx)("div", {
+               className: "ShaderPackDropZoneIcon",
+               children: (0, PI.jsx)(wI.d, {
+                 name: "up-from-bracket"
+               })
+             }), (0, PI.jsx)("div", {
+               className: "ShaderPackDropZoneInstructions",
+               children: uI((0, eI.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+             }), (0, PI.jsx)(eI.c, {
+               disabled: iI,
+               openFolderPicker: LI,
+               onFiles: pI
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L112` → after: `L211-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L211-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/140.js#L211-L217) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/140.js#L112)

```diff
-         }), void 0 !== VD && (0, LD.jsx)(VD, {})]
+         }), rI && (0, PI.jsx)("div", {
+           className: "ShaderPackDropZoneFooter",
+           onDrop: II => {
+             II.preventDefault()
+           },
+           children: rI
+         })]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/141.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/141.js#L4)

```diff
-   7660: (DD, JD, FD) => {
+   38499: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/141.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/141.js#L6)

```diff
-       b: () => tD
+       startHarnessShaderPack: () => xI
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L8-L44` → after: `L8-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L8-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/141.js#L8-L87) · [Before (L8-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/141.js#L8-L44)

```diff
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(1788),
-       xD = FD(1875),
-       dD = FD(4987),
-       uD = FD(791),
-       pD = FD(4928),
-       zD = FD(6306),
-       jD = FD(1349);
- 
-     function tD(DD) {
-       let {
-         game: JD
-       } = DD;
-       const FD = (0, uD.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         kD = (0, pD.f)(JD, FD),
- ... (21 more removed lines; see GitHub link above)
+     var pI = iI(7943),
+       rI = iI(5841),
+       mI = iI(5819),
+       EI = iI(9864),
+       gI = iI(5837),
+       wI = iI(5802),
+       MI = iI(5858),
+       uI = iI(9885);
+     async function xI(II, JI) {
+       const {
+         stored: iI,
+         info: xI
+       } = await async function(II, JI) {
+         const iI = await async function(II) {
+           const JI = await fetch(II);
+           if (!JI.ok) throw new Error(`Couldn't fetch the shader pack at ${II}: HTTP ${JI.status}`);
+ ... (64 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L47-L235` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/141.js#L90) · [Before (L47-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/141.js#L47-L235)

```diff
-   7648: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => cD
-     });
-     FD(7651);
-     var kD = FD(66),
-       sD = FD(1319),
-       UD = FD.n(sD),
-       xD = FD(414),
-       dD = FD(1299),
-       uD = FD(409),
-       pD = FD(1447),
-       zD = FD(1385),
-       jD = FD(1927),
-       tD = FD(7660),
-       eD = FD(1862),
- ... (173 more removed lines; see GitHub link above)
+   9885: (II, JI, iI) => {
```

#### 5. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L238` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/141.js#L93-L94) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/141.js#L238)

```diff
-       h: () => UD
+       f: () => eI,
+       i: () => xI
```

#### 6. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L240-L268` → after: `L96-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L96-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/141.js#L96-L195) · [Before (L240-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/141.js#L240-L268)

```diff
-     var kD = FD(1968),
-       sD = FD(1349);
- 
-     function UD(DD) {
-       let {
-         thumbnail: JD,
-         name: FD
-       } = DD;
-       return (0, sD.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, sD.jsx)("div", {
-           className: "StudioTableThumbnail",
-           children: JD
-         }), (0, sD.jsx)("span", {
-           className: "StudioTableGameName",
-           children: FD
- ... (13 more removed lines; see GitHub link above)
+     var pI = iI(5809),
+       rI = iI(9891),
+       mI = iI(9895),
+       EI = iI(5858),
+       gI = iI(828);
+     const wI = 100,
+       MI = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function uI(II) {
+       var JI;
+       const iI = null !== (JI = II.warnings) && void 0 !== JI ? JI : [],
+         pI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && MI.some((JI => II.message.includes(JI))) && iI.some((JI => JI.file === II.file && JI.line === II.line))));
+       return pI ? {
+         forWarnings: pI,
+         errors: iI,
+         warnings: []
+ ... (84 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L271` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/141.js#L198) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/141.js#L271)

```diff
-   7663: (DD, JD, FD) => {
+   7943: (II, JI, iI) => {
```

#### 8. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L273` → after: `L200-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L200-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/141.js#L200-L218) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/141.js#L273)

```diff
-       b: () => dD
+       B: () => mI,
+       C: () => gI,
+       E: () => EI,
+       G: () => pI,
+       H: () => kI,
+       K: () => uI,
+       L: () => ZI,
+       P: () => xI,
+       S: () => MI,
+       c: () => DI,
+       e: () => XI,
+       f: () => LI,
+       h: () => eI,
+       i: () => hI,
+       m: () => PI,
+       n: () => yI,
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L275-L304` → after: `L220-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L220-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/141.js#L220-L287) · [Before (L275-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/141.js#L275-L304)

```diff
-     var kD = FD(66),
-       sD = FD(1319),
-       UD = FD.n(sD),
-       xD = FD(1349);
- 
-     function dD(DD) {
-       let {
-         columns: JD,
-         rows: FD,
-         getRowKey: sD,
-         renderRow: dD,
-         className: uD
-       } = DD;
-       return (0, xD.jsxs)("table", {
-         className: UD()("Table", uD),
-         children: [(0, xD.jsx)("thead", {
- ... (14 more removed lines; see GitHub link above)
+     const pI = ["forest", "desert", "water", "night", "cave"];
+     const rI = {
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
+       },
+       mI = ["popular", "updated", "newest"],
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/142.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/142.js#L2)

```diff
- export const ids = [142];
+ export const ids = [142, 193];
```

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/142.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/142.js#L4)

```diff
-   7660: (DD, JD, FD) => {
+   44116: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/142.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/142.js#L6)

```diff
-       b: () => tD
+       d: () => kI,
+       installListedShaderPack: () => xI
```

#### 4. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L8-L20` → after: `L9-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L9-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/142.js#L9-L54) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/142.js#L8-L20)

```diff
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(1788),
-       xD = FD(1875),
-       dD = FD(4987),
-       uD = FD(791),
-       pD = FD(4928),
-       zD = FD(6306),
-       jD = FD(1349);
- 
-     function tD(DD) {
-       let {
-         game: JD
+     var pI = iI(7943),
+       rI = iI(5841),
+       mI = iI(1574),
+       EI = iI(9864),
+       gI = iI(5837),
+       wI = iI(5828),
+       MI = iI(9895),
+       uI = iI(9885);
+     async function xI(II) {
+       const JI = await (0, EI.loadPageShaderPackCompiler)();
+       if (null === JI) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const iI = await kI(II, JI);
+       return "failed" === iI.kind ? iI : await (0, MI.saveShaderPack)(iI.stored, JI) ? ((0, wI.c)(), iI) : {
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L22-L44` → after: `L56-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L56-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/142.js#L56-L83) · [Before (L22-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/142.js#L22-L44)

```diff
-       const FD = (0, uD.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         kD = (0, pD.f)(JD, FD),
-         tD = (0, dD.e)(kD),
-         eD = void 0 !== tD.blurhash;
-       return (0, jD.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [tD.isLoading && !eD && (0, jD.jsx)(xD.c, {
-           loaderType: "Secondary"
-         }), !tD.failed && (null !== tD.src || eD) && (0, jD.jsx)("div", {
-           className: sD()("SchematicImage", zD.i, {
-             SchematicImageFadeIn: tD.fadeIn && !eD
-           }),
-           style: (0, zD.h)(tD),
-           children: (0, jD.jsx)(zD.e, {
-             image: tD
-           })
- ... (7 more removed lines; see GitHub link above)
+       if (!(0, gI.h)(EI)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const xI = (0, rI.p)(iI.files);
+       if ("string" === typeof xI) return console.error(`A listed shader pack breaks the pack rules: ${xI}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const kI = await (0, uI.i)(JI, xI);
+       if (!1 === (null === kI || void 0 === kI ? void 0 : kI.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const eI = {
+         manifest: (0, pI.m)(II, {
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L47-L49` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/142.js#L86-L88) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/142.js#L47-L49)

```diff
-   9356: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => ND
+   56104: (II, JI, iI) => {
+     iI.d(JI, {
+       followListingUpdates: () => PI
```

#### 7. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L51-L191` → after: `L90-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L90-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/142.js#L90-L178) · [Before (L51-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/142.js#L51-L191)

```diff
-     FD(7651);
-     var kD = FD(66),
-       sD = FD(1319),
-       UD = FD.n(sD),
-       xD = FD(414),
-       dD = FD(1299),
-       uD = FD(409),
-       pD = FD(1293),
-       zD = FD(1447),
-       jD = FD(1927),
-       tD = FD(6332),
-       eD = FD(1385),
-       yD = FD(7660),
-       hD = FD(4724),
-       rD = FD(1862),
-       GD = FD(6780),
- ... (125 more removed lines; see GitHub link above)
+     var pI = iI(139),
+       rI = iI(12),
+       mI = iI(2066),
+       EI = iI(1488),
+       gI = iI(9864),
+       wI = iI(5837),
+       MI = iI(5828),
+       uI = iI(44116),
+       xI = iI(9895),
+       kI = iI(5850);
+     const eI = ["apiVersion", "invalid", "errors"];
+     async function PI(II, JI) {
+       const iI = await EI.userContextManager.getCurrentUserContext(),
+         PI = await mI.e.getShaderPackVersions(iI, [JI.packId]),
+         DI = function(II, JI, iI) {
+           var pI;
+ ... (73 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L193-L395` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/142.js#L180-L181) · [Before (L193-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/142.js#L193-L395)

```diff
-       }), [ID, wD, WD, oD, gD, UD]);
-       const AD = null !== (DD = null === vD || void 0 === vD ? void 0 : vD.results) && void 0 !== DD ? DD : null,
-         DJ = function(DD, JD, FD) {
-           const [sD, UD] = (0, kD.useState)({}), xD = FD ? (null !== DD && void 0 !== DD ? DD : []).flatMap((DD => "firstPartyGame" === DD.type ? [(0, dD.e)(DD.gameNameWithVariation, !0)] : [])).join(",") : "", uD = (0, kD.useMemo)((() => "" === xD ? [] : xD.split(",")), [xD]);
-           return (0, kD.useEffect)((() => {
-             if (0 === uD.length) return void UD({});
-             let DD = !1;
-             return jD.b.getGamesByAnalyticsIds(JD, uD).then((JD => {
-               DD || UD(JD)
-             })).catch((DD => {
-               console.error("Failed to load first party discoverability for the studio leaderboard", DD)
-             })), () => {
-               DD = !0
-             }
-           }), [uD, JD]), sD
-         }(AD, UD, XD),
- ... (187 more removed lines; see GitHub link above)
+       }(II, JI, DI, XI);
+       return void 0 === HI || (await (0, xI.replaceShaderPack)(II, HI, XI) ? (null !== HI && HI.files === II.files || (0, MI.c)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, kI.i)( … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L398` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/142.js#L184) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/142.js#L398)

```diff
-   7665: (DD, JD, FD) => {
+   9885: (II, JI, iI) => {
```

#### 10. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L401` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/142.js#L187-L188) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/142.js#L401)

```diff
-       h: () => UD
+       f: () => eI,
+       i: () => xI
```

#### 11. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L403-L404` → after: `L190-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L190-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/142.js#L190-L196) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/142.js#L403-L404)

```diff
-     var kD = FD(1968),
-       sD = FD(1349);
+     var pI = iI(5809),
+       rI = iI(9891),
+       mI = iI(9895),
+       EI = iI(5858),
+       gI = iI(828);
+     const wI = 100,
+       MI = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 12. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L407-L421` → after: `L199-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L199-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/142.js#L199-L339) · [Before (L407-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/142.js#L407-L421)

```diff
-       let {
-         thumbnail: JD,
-         name: FD
-       } = DD;
-       return (0, sD.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, sD.jsx)("div", {
-           className: "StudioTableThumbnail",
-           children: JD
-         }), (0, sD.jsx)("span", {
-           className: "StudioTableGameName",
-           children: FD
-         })]
-       })
-     }
+       var JI;
+       const iI = null !== (JI = II.warnings) && void 0 !== JI ? JI : [],
+         pI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && MI.some((JI => II.message.includes(JI))) && iI.some((JI => JI.file === II.file && JI.line === II.line))));
+       return pI ? {
+         forWarnings: pI,
+         errors: iI,
+         warnings: []
+       } : {
+         forWarnings: pI,
+         errors: II.errors,
+         warnings: iI
+       }
+     }
+ 
+     function xI(II, JI, iI) {
+       let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gI.y)();
+ ... (125 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L424-L451` → after: `L342-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L342-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/142.js#L342-L357) · [Before (L424-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/142.js#L424-L451)

```diff
-       let {
-         game: JD
-       } = DD;
-       return (0, sD.jsx)("img", {
-         className: "StudioTableThumbnailImage",
-         src: (0, kD.n)(JD),
-         alt: ""
-       })
-     }
-   },
-   9175: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => kD
-     });
-     const kD = {
-       1: FD(9184),
- ... (12 more removed lines; see GitHub link above)
+       const JI = II,
+         iI = null === JI || void 0 === JI ? void 0 : JI.files;
+       return "number" === typeof(null === JI || void 0 === JI ? void 0 : JI.apiVersion) && "string" === typeof JI.name && (null === JI.author || "string" === typeof JI.author) && (void 0 === JI.keepCircleShadows || "boolean" === typeof JI.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+ 
+     function PI(II, JI) {
+       return {
+         apiVersion: JI.apiVersion,
+         name: II.name,
+         author: II.ownerName,
+         description: II.description || null,
+         keepCircleShadows: !0 === JI.keepCircleShadows
+       }
+     }
+     const DI = "Bloxdhub",
+       LI = "https://bloxdhub.com/shaders";
```

#### 14. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L454-L485` → after: `L360-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L360-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/142.js#L360-L380) · [Before (L454-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/142.js#L454-L485)

```diff
-       let {
-         columns: JD,
-         rows: FD,
-         getRowKey: sD,
-         renderRow: dD,
-         className: uD
-       } = DD;
-       return (0, xD.jsxs)("table", {
-         className: UD()("Table", uD),
-         children: [(0, xD.jsx)("thead", {
-           children: (0, xD.jsx)("tr", {
-             children: JD.map((DD => (0, xD.jsx)("th", {
-               children: DD.header
-             }, DD.key)))
-           })
-         }), (0, xD.jsx)("tbody", {
- ... (16 more removed lines; see GitHub link above)
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
+     }
+     const HI = "Screenshot generation failed.",
+       qI = "Its screenshots couldn't be generated:";
+ 
+     function hI(II) {
+       var JI;
+       return II === HI || null !== (JI = null === II || void 0 === II ? void 0 : II.startsWith(qI)) && void 0 !== JI && JI
+     }
+ 
+     function ZI(II, JI) {
+       return `shaderPacks/${II}/${JI}.json`
+     }
+ 
+     function KI(II, JI, iI, pI) {
+       return null === JI.renderId ? yI(II, JI.baselineVersion, iI, pI) : `${II}/${function(II,JI,iI,pI){return`shaderPacks/${II}/${JI}/${iI}-${pI}.webp`}(JI.packId,JI.renderId,iI,pI)}`
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 1. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L4-L43` → after: `L4-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L4-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/143.js#L4-L41) · [Before (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/143.js#L4-L43)

```diff
-   7736: (DD, JD, FD) => {
-     var kD = FD(7739);
- 
-     function sD() {}
- 
-     function UD() {}
-     UD.resetWarningCache = sD, DD.exports = function() {
-       function DD(DD, JD, FD, sD, UD, xD) {
-         if (xD !== kD) {
-           var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw dD.name = "Invariant Violation", dD
-         }
-       }
- 
-       function JD() {
-         return DD
- ... (24 more removed lines; see GitHub link above)
+   7947: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       default: () => KI
+     });
+     var pI = iI(2089),
+       rI = iI(66),
+       mI = iI(1566),
+       EI = iI(1481),
+       gI = iI(1477),
+       wI = iI(2909),
+       MI = iI(2083),
+       uI = iI(2021),
+       xI = iI(1469),
+       kI = iI(1429),
+       eI = iI(2008),
+       PI = iI(6638),
+ ... (22 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L940-L962` → after: `L46-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L46-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/143.js#L46-L61) · [Before (L940-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/143.js#L940-L962)

```diff
-       const [, JD] = (0, UD.useReducer)((DD => DD + 1), 0);
- 
-       function FD(DD) {
-         zD.c.setFromJson(DD, "player");
-         const FD = zD.c.saveTexturePack(),
-           kD = zD.c.toJson();
-         FD.then((DD => {
-           DD && (0, eD.d)(kD)
-         })), JD()
-       }
-       async function xD(DD) {
-         if (zD.c.getId() !== DD.metaData.id) {
-           if (zD.c.getId() === sD.p.CUSTOM && zD.c.getFromFolderName()) {
-             const DD = jD.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
-               subtitle: "settingsMenu:loseChangesSubtitle",
- ... (7 more removed lines; see GitHub link above)
+       const {
+         t: JI
+       } = (0, mI.D)(), iI = (0, MI.useNavigatePreserveSearch)(), KI = (0, pI.r)(), {
+         isUserContextUpdating: yI
+       } = (0, EI.b)(), cI = (0, wI.i)("studio"), nI = (0, gI.w)(), CI = (FI = KI.pathname).startsWith(HI.w) ? null : FI.startsWith(ZI.docs) ? "docs" : FI.startsWith(ZI.leaderboard) ? "leaderboard" : "myGames";
+       var FI;
+       const NI = null === (II = (0, DI.r)()) || void 0 === II ? void 0 : II.pageNav,
+         AI = function(II) {
+           return II.startsWith(HI.w) ? {
+             title: "studio:backToStudio",
+             icon: "arrow-left",
+             to: ZI.myGames
+           } : {
+             title: "studio:leaveStudio",
+             icon: "left-from-bracket",
+             to: "/"
```

#### 3. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L964-L984` → after: `L63-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L63-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/143.js#L63-L117) · [Before (L964-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/143.js#L964-L984)

```diff
-           FD(DD)
-         }
-       }
-       const dD = kD.c,
-         uD = [dD, ...Object.values(sD.p).filter((DD => DD !== dD))];
-       return (0, yD.jsx)(yD.Fragment, {
-         children: (0, yD.jsxs)("div", {
-           className: "TexturePackCategory SettingsMenuRightInner",
-           children: [(0, yD.jsx)("div", {
-             className: "TexturePackList",
-             children: uD.map((DD => (0, yD.jsx)(rD, {
-               id: DD,
-               isSelected: DD === zD.c.getId(),
-               setSelected: xD
-             }, DD)))
-           }), zD.c.getId() === sD.p.CUSTOM && (0, yD.jsx)(tD.d, {
- ... (5 more removed lines; see GitHub link above)
+         }(KI.pathname),
+         VI = (0, DI.d)();
+       return (0, rI.useEffect)((() => {
+         kI.b.close({
+           gameState: "studio"
+         })
+       }), []), (0, qI.jsxs)("div", {
+         className: "StudioLayout AnimFadeIn",
+         children: [cI && void 0 === NI && (0, qI.jsx)("aside", {
+           className: "StudioLayoutLeft",
+           children: (0, qI.jsx)(XI.d, {})
+         }), (0, qI.jsxs)("div", {
+           className: "StudioLayoutRight",
+           children: [(0, qI.jsxs)("div", {
+             className: "StudioTop",
+             children: [void 0 === NI && (0, qI.jsx)(xI.e, {
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L986` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/143.js#L119) · [Before (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/143.js#L986)

```diff
-         })
+         }), void 0 !== NI && (0, qI.jsx)(NI, {})]
```

#### 5. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L989-L1237` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/143.js#L122) · [Before (L989-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/143.js#L989-L1237)

```diff
- 
-     function rD(DD) {
-       let {
-         id: JD,
-         isSelected: FD,
-         setSelected: xD,
-         disabled: zD = !1
-       } = DD;
-       const [jD, tD] = (0, UD.useState)(!0), [eD, hD] = (0, UD.useState)(""), [rD, GD] = (0, UD.useState)(""), [BD, LD] = (0, UD.useState)(""), SD = (0, UD.useRef)({});
-       return (0, UD.useEffect)((() => {
-         (0, kD.j)(JD).then((DD => {
-           var JD;
-           DD && (SD.current = DD, tD(!1), hD(SD.current.metaData.name), GD(SD.current.metaData.author), LD(null !== (JD = SD.current.metaData.previewImage) && void 0 !== JD ? JD : ""))
-         })).catch((DD => {
-           console.warn(`Failed to fetch texture pack ${JD}`, DD)
-         }))
- ... (233 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/144.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/144.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5)

#### 1. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L4-L54` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/144.js#L4) · [Before (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/144.js#L4-L54)

```diff
-   7736: (DD, JD, FD) => {
-     var kD = FD(7739);
- 
-     function sD() {}
- 
-     function UD() {}
-     UD.resetWarningCache = sD, DD.exports = function() {
-       function DD(DD, JD, FD, sD, UD, xD) {
-         if (xD !== kD) {
-           var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw dD.name = "Invariant Violation", dD
-         }
-       }
- 
-       function JD() {
-         return DD
- ... (35 more removed lines; see GitHub link above)
+   7969: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L59-L175` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/144.js#L8) · [Before (L59-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/144.js#L59-L175)

```diff
-     var kD = FD(66),
-       sD = FD(1748),
-       UD = FD(1447),
-       xD = FD(1875),
-       dD = FD(6275),
-       uD = FD(7673),
-       pD = FD(1530),
-       zD = FD(1558),
-       jD = FD(1349);
- 
-     function tD(DD) {
-       let {
-         loading: JD,
-         schematics: FD,
-         onSchematicPicked: kD,
-         selectedSchematicIdList: sD = [],
- ... (101 more removed lines; see GitHub link above)
+     var pI = iI(1427),
```

#### 3. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L177-L183` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/144.js#L10-L16) · [Before (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/144.js#L177-L183)

```diff
-       UD = FD(1788),
-       xD = FD(1875),
-       dD = FD(4987),
-       uD = FD(791),
-       pD = FD(4928),
-       zD = FD(6306),
-       jD = FD(1349);
+       mI = iI(1908),
+       EI = iI(2021),
+       gI = iI(5288),
+       wI = iI(870),
+       MI = iI(5222),
+       uI = iI(6590),
+       xI = iI(1453);
```

#### 4. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L190-L191` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/144.js#L23-L24) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/144.js#L190-L191)

```diff
-         kD = (0, pD.f)(JD, FD),
-         tD = (0, dD.e)(kD),
+         pI = (0, MI.e)(JI, iI),
+         kI = (0, gI.c)(pI),
```

#### 5. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L195` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/144.js#L28) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/144.js#L195)

```diff
-         children: [tD.isLoading && !eD && (0, jD.jsx)(xD.c, {
+         children: [kI.isLoading && !eI && (0, xI.jsx)(EI.d, {
```

#### 6. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L198` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/144.js#L31) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/144.js#L198)

```diff
-           className: sD()("SchematicImage", zD.i, {
+           className: rI()("SchematicImage", uI.g, {
```

#### 7. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L201-L202` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/144.js#L34-L35) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/144.js#L201-L202)

```diff
-           style: (0, zD.h)(tD),
-           children: (0, jD.jsx)(zD.e, {
+           style: (0, uI.e)(kI),
+           children: (0, xI.jsx)(uI.d, {
```

#### 8. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L207` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/144.js#L40) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/144.js#L207)

```diff
-           children: (0, jD.jsx)(UD.e, {
+           children: (0, xI.jsx)(mI.d, {
```

#### 9. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L214` → after: `L47-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L47-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/144.js#L47-L271) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/144.js#L214)

```diff
-   7763: (DD, JD, FD) => {
+   7956: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       default: () => nI
+     });
+     iI(7961);
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(453),
+       gI = iI(1395),
+       wI = iI(441),
+       MI = iI(1566),
+       uI = iI(1481),
+       xI = iI(2066),
+       kI = iI(7969),
+       eI = iI(2008),
+ ... (209 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L219` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/144.js#L276) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/144.js#L219)

```diff
-       sD = FD(1319),
+       rI = iI(1427),
```

#### 11. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L221-L230` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/144.js#L278) · [Before (L221-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/144.js#L221-L230)

```diff
-       xD = FD(7723),
-       dD = FD(1875),
-       uD = FD(1447),
-       pD = FD(5916),
-       zD = FD(6033),
-       jD = FD(1788),
-       tD = FD(5924),
-       eD = FD(7772),
-       yD = FD(7781),
-       hD = FD(1349);
+       EI = iI(1453);
```

#### 12. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L234-L238` → after: `L282-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/144.js#L282-L286) · [Before (L234-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/144.js#L234-L238)

```diff
-         folderName: JD,
-         onTexturePackUpdated: sD,
-         disabled: rD = !1,
-         maxFileSizeMb: GD,
-         packOwner: BD
+         columns: JI,
+         rows: iI,
+         getRowKey: rI,
+         renderRow: gI,
+         className: wI
```

#### 13. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L240-L349` → after: `L288-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L288-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/144.js#L288-L299) · [Before (L240-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/144.js#L240-L349)

```diff
-       const {
-         t: LD
-       } = (0, uD.I)(), [SD, fD] = (0, kD.useState)(!1), [nD, qD] = (0, kD.useState)(null), [ID, cD] = (0, kD.useState)(null), CD = (0, kD.useRef)(null);
-       async function ZD(DD) {
-         fD(!0);
-         try {
-           const JD = await (0, pD.k)(DD);
-           if ("customGame" === BD && (0, zD.k)(JD)) return void qD(LD(zD.d));
-           if (void 0 !== GD) {
-             const DD = JSON.stringify(JD).length / 1048576;
-             if (DD > GD) return void qD(LD("customTexturePack:packTooBig", {
-               size: DD.toFixed(1),
-               max: GD
-             }))
-           }
-           qD(null), cD(null), sD(JD), CD.current = JD,
- ... (94 more removed lines; see GitHub link above)
+       return (0, EI.jsxs)("table", {
+         className: mI()("Table", wI),
+         children: [(0, EI.jsx)("thead", {
+           children: (0, EI.jsx)("tr", {
+             children: JI.map((II => (0, EI.jsx)("th", {
+               children: II.header
+             }, II.key)))
+           })
+         }), (0, EI.jsx)("tbody", {
+           children: iI.map(((II, JI) => (0, EI.jsx)(pI.Fragment, {
+             children: gI(II, JI)
+           }, rI(II))))
```

#### 14. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L354-L1143` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/144.js#L304) · [Before (L354-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/144.js#L354-L1143)

```diff
-   7781: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => zD,
-       f: () => pD
-     });
-     var kD = FD(66),
-       sD = FD(1862),
-       UD = FD(1447),
-       xD = FD(105),
-       dD = FD(5864),
-       uD = FD(1349);
- 
-     function pD() {
-       return !(0, xD.isMobile)()
-     }
- 
- ... (774 more removed lines; see GitHub link above)
+   7961: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/145.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/145.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977)

#### 1. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L4)

```diff
-   39011: (DD, JD, FD) => {
+   7969: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L6-L9)

```diff
-       b: () => YD,
-       c: () => MD,
-       f: () => aD,
-       h: () => ND
+       d: () => kI
```

#### 3. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L11-L182` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L8-L16) · [Before (L11-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L11-L182)

```diff
-     var kD = FD(66),
-       sD = FD(414),
-       UD = FD(4150),
-       xD = FD(1530),
-       dD = FD(1862),
-       uD = FD(1788),
-       pD = FD(1447),
-       zD = FD(18),
-       jD = FD(1334),
-       tD = FD(39018),
-       eD = FD(39026),
-       yD = FD(39057);
-     const hD = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
- 
-     function rD(DD, JD) {
-       const FD = 0 === DD.kills ? null : JD(1 === DD.kills && DD.finalKill ? "postMatch:potgFinalKill" : hD[Math.min(DD.kills, hD.length - 1)]);
- ... (156 more removed lines; see GitHub link above)
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(1908),
+       EI = iI(2021),
+       gI = iI(5288),
+       wI = iI(870),
+       MI = iI(5222),
+       uI = iI(6590),
+       xI = iI(1453);
```

#### 4. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L186-L188` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L20) · [Before (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L186-L188)

```diff
-         offer: JD,
-         close: FD,
-         escHint: kD = !1
+         game: JI
```

#### 5. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L190-L229` → after: `L22-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L22-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L22-L42) · [Before (L190-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L190-L229)

```diff
-       const {
-         t: sD
-       } = (0, pD.I)(), UD = (0, BD.i)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
-         isTouchScreen: jD
-       } = (0, zD.p)(["isTouchScreen"]);
-       return (0, bD.jsxs)(xD.e, {
-         level: 2,
-         surface: "hud",
-         className: "MatchReplayCard",
-         children: [null !== JD.play && (0, bD.jsxs)("div", {
-           className: "MatchReplayCardText",
-           children: [(0, bD.jsx)("div", {
-             className: "MatchReplayCardTitle SmallTextBold",
-             children: sD("postMatch:playOfTheGame", {
-               name: JD.play.name
-             })
- ... (24 more removed lines; see GitHub link above)
+       const iI = (0, wI.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         pI = (0, MI.e)(JI, iI),
+         kI = (0, gI.c)(pI),
+         eI = void 0 !== kI.blurhash;
+       return (0, xI.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [kI.isLoading && !eI && (0, xI.jsx)(EI.d, {
+           loaderType: "Secondary"
+         }), !kI.failed && (null !== kI.src || eI) && (0, xI.jsx)("div", {
+           className: rI()("SchematicImage", uI.g, {
+             SchematicImageFadeIn: kI.fadeIn && !eI
+           }),
+           style: (0, uI.e)(kI),
+           children: (0, xI.jsx)(uI.d, {
+             image: kI
+           })
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L234-L240` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L47-L49) · [Before (L234-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L234-L240)

```diff
-   39064: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => yD,
-       f: () => hD,
-       i: () => uD,
-       j: () => zD,
-       l: () => eD
+   9707: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       default: () => sI
```

#### 7. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L243-L270` → after: `L53-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L53-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L53-L95) · [Before (L243-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L243-L270)

```diff
-       sD = FD(1573),
-       UD = FD(18);
-     let xD = !1;
-     const dD = new sD.c;
- 
-     function uD() {
-       const [DD, JD] = (0, kD.useState)(xD);
-       return (0, kD.useEffect)((() => (JD(xD), dD.add(JD))), []), DD
-     }
-     const pD = 800;
- 
-     function zD(DD) {
-       return function(DD) {
-         const [JD, FD] = (0, kD.useState)((() => performance.now() >= DD));
-         return (0, kD.useEffect)((() => {
-           const JD = DD - performance.now();
- ... (12 more removed lines; see GitHub link above)
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(453),
+       gI = iI(1395),
+       wI = iI(441),
+       MI = iI(1390),
+       uI = iI(1566),
+       xI = iI(2066),
+       kI = iI(6609),
+       eI = iI(1481),
+       PI = iI(7969),
+       DI = iI(5030),
+       LI = iI(2008),
+       XI = iI(7125),
+       HI = iI(7976),
+       qI = iI(2021),
+ ... (27 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L273-L277` → after: `L98-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L98-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L98-L112) · [Before (L273-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L273-L277)

```diff
-       (0, kD.useEffect)((() => {
-         if (DD) return rD(jD + 1, tD), () => {
-           rD(jD - 1, tD)
-         }
-       }), [DD])
+       let {
+         position: JI
+       } = II;
+       const iI = cI.e[JI];
+       return (0, CI.jsxs)("td", {
+         className: mI()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== iI,
+           [`StudioLeaderboardTopPosition${JI}`]: void 0 !== iI
+         }),
+         children: [void 0 !== iI && (0, CI.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: iI,
+           alt: ""
+         }), JI]
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L281-L289` → after: `L116-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L116-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L116-L132) · [Before (L281-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L281-L289)

```diff
-       (0, kD.useEffect)((() => {
-         if (DD) return UD.e.set({
-           isChatFoldedByPostMatch: !0
-         }), () => {
-           UD.e.set({
-             isChatFoldedByPostMatch: !1
-           })
-         }
-       }), [DD])
+       let {
+         discoverability: JI
+       } = II;
+       const {
+         playsPerDay: iI,
+         avgPlaytimeMinutes: rI,
+         retention: mI
+       } = null === JI ? GI : (0, kI.i)(JI);
+       return (0, CI.jsxs)(pI.Fragment, {
+         children: [(0, CI.jsx)("td", {
+           children: null !== iI ? (0, kI.e)(iI) : "-"
+         }), (0, CI.jsx)("td", {
+           children: null !== rI ? (0, kI.f)(rI) : "-"
+         }), (0, CI.jsx)("td", {
+           children: null !== mI ? (0, kI.h)(mI) : "-"
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L293-L297` → after: `L136-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L136-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L136-L142) · [Before (L293-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L293-L297)

```diff
-       (0, kD.useEffect)((() => {
-         if (DD) return rD(jD, tD + 1), () => {
-           rD(jD, tD - 1)
-         }
-       }), [DD])
+       let {
+         discoverability: JI
+       } = II;
+       return (0, CI.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === JI || void 0 === JI ? void 0 : JI.engagementScore) ? (0, wI.A)(Math.round(JI.engagementScore)) : "-"
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L317-L330` → after: `L146-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L146-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L146-L152) · [Before (L317-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L317-L330)

```diff
-       return (0, kD.f)("Leave current game and play recording?")
-     }
-   },
-   39057: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => UD,
-       h: () => dD,
-       i: () => xD
-     });
-     var kD = FD(1748),
-       sD = FD(12289);
-     const UD = "Failed to load recording";
- 
-     function xD(DD, JD, FD) {
+       var II, JI;
+       const {
+         t: iI
+       } = (0, uI.D)(), rI = (0, hI.useNavigatePreserveSearch)(), {
+         userContext: mI,
+         isUserContextUpdating: cI
+       } = (0, eI.b)(), GI = (0, KI.m)(), [sI, tI] = (0, ZI.m)(), SI = (TI = sI.get(AI), FI.some((II => II.scope === TI)) ? TI : bI);
```

#### 12. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L332-L356` → after: `L154-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L154-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L154-L164) · [Before (L332-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L332-L356)

```diff
-       console.error(JD), kD.NotificationProvider.showAlertPopup({
-         title: DD,
-         subtitle: null !== (UD = (0, sD.m)(JD)) && void 0 !== UD ? UD : FD,
-         confirmText: "OK"
-       })
-     }
- 
-     function dD(DD) {
-       xD(UD, DD, sD.e.cantOpen.text)
-     }
-   },
-   39029: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => tD,
-       e: () => jD,
-       i: () => eD
- ... (9 more removed lines; see GitHub link above)
+       const dI = function(II) {
+           return EI.ab.includes(II) ? II : null
+         }(sI.get(VI)),
+         aI = (0, ZI.f)(sI.get(ZI.d)),
+         [OI, YI] = (0, pI.useState)(null),
+         [RI, QI] = (0, pI.useState)(!1);
+ 
+       function UI(II) {
+         tI((JI => {
+           (0, ZI.i)(JI, AI, II.scope === bI ? null : II.scope), (0, ZI.i)(JI, VI, II.category), (0, ZI.j)(JI, II.page)
+         }))
```

#### 13. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L358-L375` → after: `L166-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L166-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L166-L191) · [Before (L358-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L358-L375)

```diff
-       shows(DD) {
-         const {
-           me: JD,
-           myTeam: FD
-         } = this, kD = "me" === this.scope;
-         switch (DD.kind) {
-           case "kill":
-             return !kD || DD.killer === JD || DD.victim === JD;
-           case "death":
-             return !kD || DD.victim === JD;
-           case "bed":
-             return !kD || DD.breaker === JD || DD.team === FD;
-           case "feed":
-             return !kD || DD.actor === JD || DD.targetId === JD;
-           case "armour":
-             return !kD && !this.found.ownRecording || DD.player === JD;
- ... (2 more removed lines; see GitHub link above)
+       const lI = !cI && mI.playerHasRank("developer"),
+         vI = lI && "allGames" === SI,
+         zI = lI && "dormantGames" === SI;
+       (0, pI.useEffect)((() => {
+         if (cI) return;
+         let II = !1;
+         return YI(null), QI(!1), xI.e.getPublishedGamePreviews(mI, {
+           searchQuery: null,
+           pageNumber: aI,
+           pageSize: NI,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !1,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: null !== dI ? [dI] : [],
+           upAndComing: !1,
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L377-L397` → after: `L193-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L193-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L193-L205) · [Before (L377-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L377-L397)

```diff
-       }
-       marker(DD) {
-         const {
-           subject: JD
-         } = this, FD = null === JD ? void 0 : this.myTeam;
-         switch (DD.kind) {
-           case "kill": {
-             const FD = DD.streak > 0 ? ` \xb7 ${DD.streak} kill streak` : "",
-               kD = `${DD.finalKill?"Final kill: ":""}${this.name(DD.killer)} eliminated ${this.name(DD.victim,"you")}${FD}`;
-             if (DD.victim === JD) return {
-               Yj: DD.Yj,
-               icon: "skull",
-               tone: "bad",
-               label: kD
-             };
-             const sD = DD.finalKill ? "star" : DD.streak > 0 ? "fire" : "swords";
- ... (5 more removed lines; see GitHub link above)
+       }), [cI, vI, zI, dI, aI, mI]);
+       const BI = null !== (II = null === OI || void 0 === OI ? void 0 : OI.results) && void 0 !== II ? II : null,
+         IJ = function(II, JI, iI) {
+           const [rI, mI] = (0, pI.useState)({}), EI = iI ? (null !== II && void 0 !== II ? II : []).flatMap((II => "firstPartyGame" === II.type ? [(0, gI.g)(II.gameNameWithVariation, !0)] : [])).join(",") : "", wI = (0, pI.useMemo)((() => "" === EI ? [] : EI.split(",")), [EI]);
+           return (0, pI.useEffect)((() => {
+             if (0 === wI.length) return void mI({});
+             let II = !1;
+             return xI.e.getGamesByAnalyticsIds(JI, wI).then((JI => {
+               II || mI(JI)
+             })).catch((II => {
+               console.error("Failed to load first party discoverability for the studio leaderboard", II)
+             })), () => {
+               II = !0
```

#### 15. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L399-L404` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L207-L210) · [Before (L399-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L399-L404)

```diff
-           }
-           case "death":
-             return {
-               Yj: DD.Yj, icon: "skull", tone: DD.victim === JD ? "bad" : "neutral", label: `${this.name(DD.victim)} died`
-             };
-           case "bed": {
+           }), [wI, JI]), rI
+         }(BI, mI, lI),
+         JJ = null !== BI ? function(II, JI, iI, pI, rI) {
+           return II.map(((II, mI) => {
```

#### 16. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L406-L424` → after: `L212-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L212-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L212-L228) · [Before (L406-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L406-L424)

```diff
-             const sD = null === DD.breaker ? null !== (kD = DD.breakerName) && void 0 !== kD ? kD : "Something" : this.name(DD.breaker),
-               UD = DD.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,xD.K)(DD.team)} bed`,
-               dD = DD.team === FD ? "bad" : DD.breaker === JD && null !== JD ? "good" : "neutral";
-             return {
-               Yj: DD.Yj,
-               icon: "hammer",
-               tone: dD,
-               label: `${sD} broke ${UD}`
-             }
-           }
-           case "feed": {
-             const JD = null === DD.targetId ? DD.targetName : this.name(DD.targetId, "you"),
-               FD = null === JD ? "" : ` \u2192 ${JD}`,
-               kD = "" === DD.withItem ? "" : ` (${DD.withItem})`;
-             return {
-               Yj: DD.Yj,
- ... (3 more removed lines; see GitHub link above)
+             const wI = pI + mI + 1;
+             if ("customGame" === II.type) {
+               const JI = II.preview;
+               return {
+                 key: JI.schematicId,
+                 position: wI,
+                 thumbnail: (0, CI.jsx)(PI.d, {
+                   game: JI
+                 }),
+                 name: JI.name,
+                 owner: II.owner,
+                 category: JI.gameCategory,
+                 ccu: JI.ccu,
+                 favourites: JI.favourites,
+                 discoverability: (0, kI.k)(JI) ? JI : null,
+                 url: (0, nI.t)((0, gI.d)(JI.schematicId))
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L426-L427` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L230-L231) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L426-L427)

```diff
-           }
-           case "armour":
+             const MI = II.gameNameWithVariation,
+               uI = (0, gI.g)(MI, !0);
```

#### 18. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L429-L437` → after: `L233-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L233-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L233-L244) · [Before (L429-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L429-L437)

```diff
-               Yj: DD.Yj, icon: "shield", tone: DD.player === JD ? "good" : "neutral", label: `${this.name(DD.player)} got ${DD.material} armour`
-             };
-           case "upgrade": {
-             const JD = DD.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,xD.K)(DD.team)} team`;
-             return {
-               Yj: DD.Yj,
-               icon: "angles-up",
-               tone: DD.team === FD ? "good" : "neutral",
-               label: `${JD} upgraded armour to ${DD.tier}`
+               key: MI,
+               position: wI,
+               thumbnail: (0, CI.jsx)(yI.c, {
+                 game: MI
+               }),
+               name: (0, nI.q)(MI, rI),
+               owner: null,
+               category: (0, nI.l)(MI),
+               ccu: (0, KI.d)(MI, JI),
+               favourites: null,
+               discoverability: null !== (EI = iI[uI]) && void 0 !== EI ? EI : null,
+               url: (0, nI.t)(uI)
```

#### 19. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L439-L679` → after: `L246-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L246-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L246-L391) · [Before (L439-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L439-L679)

```diff
-           }
-         }
-       }
-       name(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
-         return DD === this.me && this.found.ownRecording ? JD : this.found.names.get(DD) || dD
-       }
-     }
-     var pD = FD(1573);
-     const zD = new class {
-       constructor(DD, JD, FD) {
-         this.scan = DD, this.replayId = JD, this.playbackMark = FD, this.listeners = new pD.c, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
-       }
-       async open(DD, JD) {
-         var FD, kD;
-         const sD = ++this.opens;
- ... (225 more removed lines; see GitHub link above)
+           }))
+         }(BI, GI, IJ, (aI - 1) * NI, iI) : [],
+         iJ = !RI && null === OI,
+         pJ = !iJ && !RI && 0 === JJ.length,
+         rJ = null !== (JI = null === OI || void 0 === OI ? void 0 : OI.totalPages) && void 0 !== JI ? JI : 1;
+       return (0, CI.jsxs)("div", {
+         className: "StudioPage StudioLeaderboard",
+         children: [(0, CI.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, CI.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: iI("studio:leaderboard")
+           })
+         }), (0, CI.jsxs)("div", {
+           className: "StudioLeaderboardBanner",
+           children: [!zI && (0, CI.jsx)("div", {
+ ... (130 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L684-L703` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L394-L395) · [Before (L684-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L684-L703)

```diff
-         } finally {
-           tD = !1
-         }
-       }
-     }
- 
-     function GD(DD) {
-       var JD;
-       return (null === (JD = sD.e.values.matchReplay) || void 0 === JD ? void 0 : JD.key) === DD && BD() && !(0, dD.f)()
-     }
- 
-     function BD() {
-       const {
-         websocketUrl: DD,
-         replay: JD
-       } = kD.gameBridge.latest("connectedGame");
- ... (4 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L706` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L398) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L706)

```diff
-   7660: (DD, JD, FD) => {
+   7982: (II, JI, iI) => {
```

#### 22. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L708` → after: `L400-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L400-L401) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L708)

```diff
-       b: () => tD
+       c: () => EI,
+       e: () => mI
```

#### 23. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L710-L718` → after: `L403-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L403-L404) · [Before (L710-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L710-L718)

```diff
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(1788),
-       xD = FD(1875),
-       dD = FD(4987),
-       uD = FD(791),
-       pD = FD(4928),
-       zD = FD(6306),
-       jD = FD(1349);
+     var pI = iI(2107),
+       rI = iI(1453);
```

#### 24. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L722` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L408-L409) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L722)

```diff
-         game: JD
+         thumbnail: JI,
+         name: iI
```

#### 25. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L729-L744` → after: `L412-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L412-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L412-L418) · [Before (L729-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L729-L744)

```diff
-         className: "SchematicImageContainer",
-         children: [tD.isLoading && !eD && (0, jD.jsx)(xD.c, {
-           loaderType: "Secondary"
-         }), !tD.failed && (null !== tD.src || eD) && (0, jD.jsx)("div", {
-           className: sD()("SchematicImage", zD.i, {
-             SchematicImageFadeIn: tD.fadeIn && !eD
-           }),
-           style: (0, zD.h)(tD),
-           children: (0, jD.jsx)(zD.e, {
-             image: tD
-           })
-         }), tD.failed && (0, jD.jsx)("div", {
-           className: "SchematicImageError",
-           children: (0, jD.jsx)(UD.e, {
-             name: "face-dizzy"
-           })
+         className: "StudioTableGameCell",
+         children: [(0, rI.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: JI
+         }), (0, rI.jsx)("span", {
+           className: "StudioTableGameName",
+           children: iI
```

#### 26. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L758-L763` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L425) · [Before (L758-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L758-L763)

```diff
-         children: JD,
-         showing: FD,
-         globallyUniqueKey: UD,
-         alwaysMountChildren: xD = !1,
-         doGameplayStartStopOnShow: dD = !0,
-         keepsMovement: uD = !1
+         game: JI
```

#### 27. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L765` → after: `L427-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L427-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L427-L431) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L765)

```diff
-       return (0, sD.b)(!0, FD, UD, uD), (0, kD.b)(dD, FD), FD || xD ? JD : null
+       return (0, rI.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, pI.p)(JI),
+         alt: ""
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L768` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L434) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L768)

```diff
-   39071: (DD, JD, FD) => {
+   9544: (II, JI, iI) => {
```

#### 29. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L770-L782` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L436) · [Before (L770-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L770-L782)

```diff
-       C: () => fD,
-       F: () => tD,
-       G: () => cD,
-       d: () => BD,
-       e: () => GD,
-       f: () => hD,
-       h: () => rD,
-       k: () => uD,
-       n: () => pD,
-       q: () => zD,
-       t: () => jD,
-       x: () => LD,
-       z: () => SD
+       e: () => pI
```

#### 30. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L849-L917` → after: `L439-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L439-L441) · [Before (L849-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L849-L917)

```diff
-       top: null,
-       bottom: null,
-       belowToasts: null
-     };
- 
-     function cD(DD) {
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD,
-         FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         sD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [dD, pD] = (0, kD.useState)(ID), zD = (0, kD.useRef)(null);
-       return (0, kD.useLayoutEffect)((() => {
-         if (!DD) return;
-         const kD = new ResizeObserver((() => {
-           nD()
-         }));
-         kD.observe(DD), JD && JD !== DD && kD.observe(JD);
- ... (53 more removed lines; see GitHub link above)
+       1: iI(9546),
+       2: iI(9555),
+       3: iI(9561)
```

#### 31. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L920` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L444) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L920)

```diff
-   12284: (DD, JD, FD) => {
+   7976: (II, JI, iI) => {
```

#### 32. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L922-L925` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L446) · [Before (L922-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L922-L925)

```diff
-       e: () => hD,
-       i: () => yD,
-       k: () => eD,
-       l: () => tD
+       d: () => gI
```

#### 33. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L927-L948` → after: `L448-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L448-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L448-L451) · [Before (L927-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L927-L948)

```diff
-     const kD = {
-       reason: "matchNotKept"
-     };
-     const sD = "replays/m/",
-       UD = "A-Za-z0-9_",
-       xD = new RegExp(`^${sD.replace(/\//g,"\\/")}\\d{8}\\/[${UD}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
-     var dD = FD(708),
-       uD = FD(1927),
-       pD = FD(121),
-       zD = FD(1393),
-       jD = FD(12289);
- 
-     function tD() {
-       const DD = pD.currentUrl.getSearchParam(pD.MATCH_REPLAY_PARAM);
-       return null === DD ? null : (pD.currentUrl.removeSearchParam(pD.MATCH_REPLAY_PARAM), function(DD) {
-         return "string" === typeof DD && xD.test(DD)
- ... (6 more removed lines; see GitHub link above)
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(1453);
```

#### 34. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L951-L973` → after: `L454-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L454-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L454-L474) · [Before (L951-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L951-L973)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eD();
-       if (null === JD) return DD;
-       const FD = new URL(DD, window.location.origin);
-       return FD.searchParams.set(pD.MATCH_REPLAY_PARAM, JD), FD.pathname + FD.search + FD.hash
-     }
-     async function hD(DD) {
-       (0, jD.i)(jD.e.matchDownloading);
-       try {
-         return {
-           bytes: await uD.b.getMatchReplay(await zD.userContextManager.getCurrentUserContext(), DD),
-           source: {
-             fileName: DD.slice(DD.lastIndexOf("/") + 1)
-           }
-         }
-       } catch (FD) {
-         const DD = FD instanceof dD.c && 435 === FD.httpCode && ("object" === typeof(JD = FD.responseBody) && null !== JD && JD.reason === kD.reason) ? jD.e.matchNotKept : jD.e.matchDownloadFailed;
- ... (7 more removed lines; see GitHub link above)
+       let {
+         columns: JI,
+         rows: iI,
+         getRowKey: rI,
+         renderRow: gI,
+         className: wI
+       } = II;
+       return (0, EI.jsxs)("table", {
+         className: mI()("Table", wI),
+         children: [(0, EI.jsx)("thead", {
+           children: (0, EI.jsx)("tr", {
+             children: JI.map((II => (0, EI.jsx)("th", {
+               children: II.header
+             }, II.key)))
+           })
+         }), (0, EI.jsx)("tbody", {
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L976-L996` → after: `L477-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L477-L479) · [Before (L976-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L976-L996)

```diff
-   12098: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => uD
-     });
-     var kD = FD(18),
-       sD = FD(3031),
-       UD = FD(1748),
-       xD = FD(1812),
-       dD = FD(6457);
-     const uD = async () => {
-       if ((0, xD.j)()) {
-         if (!0 !== await UD.NotificationProvider.showPromptPopup({
-             title: "controller:menusLeaveGameTitle",
-             confirmText: "controller:menusLeaveGameLeave",
-             cancelText: "controller:menusLeaveGameStay",
-             destructive: !0
- ... (5 more removed lines; see GitHub link above)
+   7961: () => {},
+   9546: II => {
+     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
```

#### 36. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L998-L1036` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L481-L482) · [Before (L998-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L998-L1036)

```diff
-   39050: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => dD,
-       e: () => UD,
-       g: () => sD
-     });
-     let kD = "/";
- 
-     function sD(DD) {
-       kD = DD
-     }
- 
-     function UD() {
-       return kD
-     }
-     let xD = !1;
- ... (23 more removed lines; see GitHub link above)
+   9555: II => {
+     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
```

#### 37. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1038-L1054` → after: `L484-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/145.js#L484-L485) · [Before (L1038-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/145.js#L1038-L1054)

```diff
-   39045: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => UD,
-       f: () => xD
-     });
-     var kD = FD(2711),
-       sD = FD(1748);
-     async function UD(DD) {
-       return !0 === await sD.NotificationProvider.showPromptPopup({
-         title: DD,
-         confirmText: "general:yes",
-         cancelText: "general:no"
-       }).getResult()
-     }
-     async function xD(DD) {
-       return null === kD.gameBridge.latest("connectedGame").websocketUrl || UD(DD)
- ... (1 more removed lines; see GitHub link above)
+   9561: II => {
+     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/146.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/146.js` (78 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af)

#### 1. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L4-L202` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L4-L5) · [Before (L4-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L4-L202)

```diff
-   42121: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => rD,
-       c: () => BD,
-       g: () => eD,
-       k: () => SD,
-       o: () => tD,
-       r: () => LD,
-       s: () => GD
-     });
-     var kD = FD(38704),
-       sD = FD(4181),
-       UD = FD(4184),
-       xD = FD(11924),
-       dD = FD(1855),
-       uD = FD(41707),
- ... (183 more removed lines; see GitHub link above)
+   8038: (II, JI, iI) => {
+     var pI = iI(8047);
```

#### 2. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L204-L227` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L7) · [Before (L204-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L204-L227)

```diff
-     function xD(DD) {
-       return `${Math.floor(DD/60)}:${String(DD%60).padStart(2,"0")}`
-     }
- 
-     function dD(DD, JD) {
-       const [, FD] = (0, kD.useState)(null);
-       return (0, kD.useEffect)((() => {
-         if (0 === DD) return;
-         const kD = window.setInterval((() => {
-           const kD = JD(DD);
-           FD((JD => (null === JD || void 0 === JD ? void 0 : JD.endsAt) === DD && JD.value === kD ? JD : {
-             endsAt: DD,
-             value: kD
-           }))
-         }), 250);
-         return () => {
- ... (8 more removed lines; see GitHub link above)
+     function rI() {}
```

#### 3. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L229-L245` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L9-L14) · [Before (L229-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L229-L245)

```diff
-     function pD(DD) {
-       return Math.max(0, Math.ceil(uD(DD)))
-     }
-   },
-   11924: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => UD,
-       h: () => sD
-     });
-     let kD = null;
-     const sD = function(DD) {
-         const JD = {
-           cycle: DD,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return kD = JD, () => {
- ... (1 more removed lines; see GitHub link above)
+     function mI() {}
+     mI.resetWarningCache = rI, II.exports = function() {
+       function II(II, JI, iI, rI, mI, EI) {
+         if (EI !== pI) {
+           var gI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw gI.name = "Invariant Violation", gI
```

#### 4. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L295-L314` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L18-L19) · [Before (L295-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L295-L314)

```diff
-     function tD() {
-       return (0, sD.h)() ? null : jD
-     }
- 
-     function eD(DD) {
-       return jD = DD, kD.h.zj(zD), () => {
-         jD === DD && (jD = null, kD.h.zj(zD))
-       }
-     }
-   },
-   66337: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => UD,
-       f: () => xD
-     });
-     var kD = FD(22),
- ... (4 more removed lines; see GitHub link above)
+       function JI() {
+         return II
```

#### 5. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L316-L332` → after: `L21-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L21-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L21-L45) · [Before (L316-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L316-L332)

```diff
-       get(DD) {
-         return this.slices[DD]
-       }
-       set(DD, JD) {
-         this.slices[DD] = JD, kD.h.zj(this.sliceEvent(DD), JD, !0)
-       }
-       entry(DD) {
-         return {
-           seq: ++this.seq,
-           at: performance.now(),
-           wire: DD
-         }
-       }
-     }
- 
-     function xD(DD, JD) {
- ... (1 more removed lines; see GitHub link above)
+       II.isRequired = II;
+       var iI = {
+         array: II,
+         bigint: II,
+         bool: II,
+         func: II,
+         number: II,
+         object: II,
+         string: II,
+         symbol: II,
+         any: II,
+         arrayOf: JI,
+         element: II,
+         elementType: II,
+         instanceOf: JI,
+         node: II,
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L335-L364` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L48-L49) · [Before (L335-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L335-L364)

```diff
-   66382: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => dD
-     });
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(42121),
-       xD = FD(1349);
- 
-     function dD(DD) {
-       let {
-         place: JD,
-         hidden: FD = !1,
-         children: kD
-       } = DD;
-       return "OverHotbar" !== JD ? (0, xD.jsx)("div", {
- ... (14 more removed lines; see GitHub link above)
+   8036: (II, JI, iI) => {
+     II.exports = iI(8038)()
```

#### 7. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L366-L383` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L51-L52) · [Before (L366-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L366-L383)

```diff
-   66346: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => xD
-     });
-     var kD = FD(2772),
-       sD = FD(66335),
-       UD = FD(1349);
- 
-     function xD(DD) {
-       let {
-         status: JD,
-         cards: FD
-       } = DD;
-       const xD = (0, kD.l)("localPlayerAlive");
-       return (0, sD.k)() ? null : (0, UD.jsxs)(UD.Fragment, {
-         children: [JD, xD && FD]
- ... (2 more removed lines; see GitHub link above)
+   8047: II => {
+     II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
```

#### 8. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L385-L390` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L54-L56) · [Before (L385-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L385-L390)

```diff
-   66351: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => LD,
-       e: () => fD,
-       h: () => GD,
-       j: () => SD
+   38276: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       CreateCustomLobby: () => bI
```

#### 9. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L392-L393` → after: `L58-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L58-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L58-L62) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L392-L393)

```diff
-     var kD = FD(66),
-       sD = FD(1319),
+     var pI = iI(1639),
+       rI = (iI(38283), iI(7172)),
+       mI = iI(66),
+       EI = iI(2346),
+       gI = iI(1427),
```

#### 10. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L395-L445` → after: `L64-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L64-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L64-L85) · [Before (L395-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L395-L445)

```diff
-       xD = FD(1788),
-       dD = FD(1530),
-       uD = FD(39071),
-       pD = FD(1377),
-       zD = FD(42142),
-       jD = FD(1127),
-       tD = FD(18),
-       eD = FD(1447),
-       yD = FD(66356),
-       hD = FD(1349);
-     const rD = 10;
- 
-     function GD(DD) {
-       let {
-         waiting: JD,
-         waitingFor: FD,
- ... (35 more removed lines; see GitHub link above)
+       MI = iI(5349),
+       uI = iI(1488),
+       xI = iI(1574),
+       kI = iI(3132),
+       eI = iI(2008),
+       PI = iI(38291),
+       DI = iI(1566),
+       LI = iI(128),
+       XI = iI(2083),
+       HI = iI(12),
+       qI = iI(2014),
+       hI = iI(784),
+       ZI = iI(7995),
+       KI = iI(134),
+       yI = iI(813),
+       cI = iI(441),
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L449-L452` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L90-L92) · [Before (L449-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L449-L452)

```diff
-         waiting: JD,
-         waitingFor: FD,
-         startsAt: kD,
-         lead: sD
+         gameNameWithVariation: WI,
+         close: GI,
+         initialDefaultGamemode: jI
```

#### 12. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L456-L726` → after: `L96-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L96-L102) · [Before (L456-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L456-L726)

```diff
-       } = (0, eD.I)(), uD = (0, zD.f)(JD ? 0 : kD);
-       return (0, hD.jsxs)(dD.e, {
-         level: 3,
-         surface: "hud",
-         className: "LobbyCountdown",
-         children: [void 0 !== sD && (0, hD.jsx)("span", {
-           className: "LobbyCountdownLead",
-           children: sD
-         }), JD && (0, hD.jsx)("span", {
-           className: "LobbyCountdownLabel",
-           children: void 0 === FD ? xD("clientGameLobby:waiting") : xD(1 === FD ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
-             count: FD
-           })
-         }), !JD && (0, hD.jsxs)(hD.Fragment, {
-           children: [(0, hD.jsx)("span", {
-             className: "LobbyCountdownLabel",
- ... (255 more removed lines; see GitHub link above)
+       } = (0, DI.D)(), fI = (0, XI.useNavigatePreserveSearch)(), [sI, tI] = (0, mI.useState)("Enter"), [SI, TI] = (0, mI.useState)(""), dI = mI.useRef(null), aI = null === (JI = KI.d[WI]) || void 0 === JI ? void 0 : JI.showWorldsInsteadOfCustomLobbies, OI = aI ? 1 : null === (iI  … [truncated]
+       jI || (jI = "classic_creative" === WI || "classic_creativeFlat" === WI ? "creative" : "classic" === WI ? "peaceful" : "survival");
+       const QI = {
+         baseOptions: {
+           gameNameWithVariation: aI ? "classic" : WI,
+           name: "",
+           visibility: "unlisted"
```

#### 13. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L728-L731` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L104-L107) · [Before (L728-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L728-L731)

```diff
-         pressBack: () => {
-           (0, mD.h)({
-             id: "map_vote.add_map_back"
-           }), uD(!1)
+         listedOptions: {
+           description: "",
+           color: "",
+           emojis: ""
```

#### 14. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L733-L760` → after: `L109-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L109-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L109-L142) · [Before (L733-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L733-L760)

```diff
-         buy: DD => {
-           const [kD, sD, dD] = DD;
-           (0, mD.h)({
-             id: "map_vote.add_map_pick",
-             value: kD
-           });
-           const pD = function() {
-             var DD, JD;
-             const FD = null !== (DD = null === (JD = aD.premiumCurrencyWalletStore.getState().data) || void 0 === JD ? void 0 : JD.balance) && void 0 !== DD ? DD : null,
-               kD = vD();
-             if (null === FD || null === kD) return null;
-             return FD < kD ? "short" : "decline"
-           }();
-           (async function(DD, JD, FD) {
-             const kD = TD(DD);
-             return null === kD ? null : await (0, KD.j)(JD, FD, kD.price, `inGameItem:${DD}`) ? kD.price : null
- ... (12 more removed lines; see GitHub link above)
+         mapOptions: {
+           mapType: "classic_creativeFlat" === WI ? "flat" : "default",
+           schematicIdList: []
+         },
+         worldOptions: null
+       };
+       aI && (QI.worldOptions = {
+         defaultGamemode: jI,
+         disableProtectors: !1,
+         spawnProtection: !0,
+         disableTpRequests: !1,
+         disableTribeCreation: !1,
+         disableLobbySpawn: !1,
+         voidDeathHeight: -1e4,
+         worldBorder: null,
+         disableFallDamage: !0,
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L787-L795` → after: `L145-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L145-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L145-L153) · [Before (L787-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L787-L795)

```diff
-     function OD(DD) {
-       let {
-         price: JD
-       } = DD;
-       return (0, RD.jsxs)("span", {
-         className: "MapAddPrice",
-         children: [(0, RD.jsx)(ED.f, {}), JD]
-       })
-     }
+       function IJ(II, JI) {
+         lI({
+           ...UI,
+           listedOptions: {
+             ...UI.listedOptions,
+             [II]: JI
+           }
+         })
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L797-L817` → after: `L155-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L155-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L155-L163) · [Before (L797-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L797-L817)

```diff
-     function QD(DD) {
-       let {
-         adding: JD,
-         price: FD,
-         onOpen: kD
-       } = DD;
-       const {
-         t: sD
-       } = (0, ID.I)();
-       return (0, RD.jsxs)("button", {
-         type: "button",
-         className: "MapAddHeaderButton",
-         disabled: JD,
-         ...(0, cD.g)(kD, "pointerup"),
-         children: [(0, RD.jsx)(uD.e, {
-           name: "plus"
- ... (5 more removed lines; see GitHub link above)
+       function JJ(II, JI) {
+         lI({
+           ...UI,
+           worldOptions: {
+             ...UI.worldOptions,
+             [II]: JI
+           }
+         })
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L819-L854` → after: `L165-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L165-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L165-L180) · [Before (L819-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L819-L854)

```diff
-     function XD(DD) {
-       let {
-         maps: JD,
-         imageDir: FD,
-         onPick: kD,
-         onBack: sD
-       } = DD;
-       const {
-         t: UD
-       } = (0, ID.I)();
-       return (0, RD.jsxs)("div", {
-         className: "MapAddPicker",
-         children: [(0, RD.jsxs)("div", {
-           className: "MapVoteHeader MapAddPickerHeader",
-           children: [(0, RD.jsx)("span", {
-             className: "MapVoteTitle",
- ... (20 more removed lines; see GitHub link above)
+       function iJ(II) {
+         lI({
+           ...UI,
+           mapOptions: {
+             ...UI.mapOptions,
+             ...II
+           }
+         })
+       }(0, mI.useEffect)((() => {
+         kI.d.getNewStarterName().then((II => {
+           lI((JI => "" !== JI.baseOptions.name ? JI : {
+             ...JI,
+             baseOptions: {
+               ...JI.baseOptions,
+               name: II
+             }
```

#### 18. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L856-L880` → after: `L182-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L182-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L182-L233) · [Before (L856-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L856-L880)

```diff
-         })]
-       })
-     }
- 
-     function wD(DD) {
-       let {
-         name: JD,
-         src: FD,
-         onPick: sD
-       } = DD;
-       const [UD, xD] = (0, kD.useState)(!1);
-       return (0, RD.jsxs)(eD.e, {
-         as: "button",
-         level: 2,
-         surface: "tint",
-         type: "button",
- ... (9 more removed lines; see GitHub link above)
+         })).catch((II => {
+           console.error("Error getting new starter name:", II)
+         }))
+       }), []), (0, mI.useEffect)((() => {
+         "customSchematic" === UI.mapOptions.mapType && null === vI && (0, uI.postJsonWithMetricsCookiesAndJsonResponse)(`${xI.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
+           retries: 0,
+           minTimeout: 3e3
+         }).then((II => {
+           zI(II)
+         }))
+       }), [UI.mapOptions.mapType, vI]);
+       const pJ = {
+           tpRequests: {
+             isEnabled: () => !UI.worldOptions.disableTpRequests,
+             Iy: II => {
+               JJ("disableTpRequests", !II)
+ ... (36 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L997-L1021` → after: `L236-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L236-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L236-L249) · [Before (L997-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L997-L1021)

```diff
-         }), [DD]), JD
-       }(), GJ = PD(KD, VD, bD, rJ), BJ = vD(), LJ = rJ && null !== BJ && (null !== GJ.maps || GJ.adding);
-       ! function(DD) {
-         const JD = (0, kD.useRef)(!1);
-         (0, kD.useEffect)((() => {
-           DD && !JD.current && (JD.current = !0, (0, mD.h)({
-             id: "map_vote.add_map_shown"
-           }))
-         }), [DD])
-       }(LJ && !GJ.adding && !OD.hidden && !WD && !tJ);
-       const SJ = (0, GD.b)(),
-         fJ = !wD && !OD.hidden && !tJ && !SJ;
-       (0, rD.b)(!0, fJ, jJ, !0);
-       const nJ = fJ && !WD;
-       (0, kD.useEffect)((() => {
-         if (!nJ) return;
- ... (9 more removed lines; see GitHub link above)
+         },
+         rJ = "Enter" !== sI,
+         mJ = (0, VI.jsx)(ZI.g, {
+           className: "NameInput",
+           label: "general:name",
+           disabled: "Enter" !== sI,
+           children: (0, VI.jsx)(EI.e, {
+             domRef: dI,
+             onValueChange: (II, JI) => {
+               const iI = (0, cI.$)(II);
+               BI("name", iI), dI.current.value = iI
+             },
+             maxLength: cI.y,
+             defaultValue: UI.baseOptions.name
```

#### 20. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1023-L1060` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L251-L255) · [Before (L1023-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1023-L1060)

```diff
-         }
-       }), [nJ, VD]);
-       const qJ = aD && !WD;
-       (0, kD.useEffect)((() => {
-         qJ && (0, jD.f)()
-       }), [qJ]);
-       const IJ = null !== (JD = null !== (FD = OD.pending) && void 0 !== FD ? FD : null === (sD = LD.find((DD => DD[6]))) || void 0 === sD ? void 0 : sD[0]) && void 0 !== JD ? JD : null,
-         cJ = null !== (tD = null === (yD = LD.find((DD => DD[0] === IJ))) || void 0 === yD ? void 0 : yD[1]) && void 0 !== tD ? tD : null;
-       return WD ? null : OD.hidden ? (0, RD.jsx)(dD.c, {
-         children: (0, RD.jsxs)(eD.e, {
-           as: "button",
-           level: 3,
-           surface: "hud",
-           type: "button",
-           className: "MapVoteChip",
-           "data-over-keys": "",
- ... (22 more removed lines; see GitHub link above)
+         });
+       return (0, VI.jsxs)("div", {
+         className: wI()("CreateCustomLobby", {
+           CreateCustomLobbySuccess: "Success" === sI,
+           AdvancedMode: YI
```

#### 21. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1062-L1072` → after: `L257-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L257-L260) · [Before (L1062-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1062-L1072)

```diff
-         style: null === yJ ? void 0 : {
-           top: yJ.top,
-           height: yJ.bottom - yJ.top
-         },
-         children: (0, RD.jsxs)(eD.e, {
-           level: 3,
-           surface: "hud",
-           ref: lD,
-           className: UD()("MapVoteStrip", iD, {
-             Touch: wD
-           }),
+         children: [(0, VI.jsx)(AI.b, {
+           children: oI(aI ? "homePage:createWorld" : "homePage:createCustomLobby")
+         }), "Success" === sI && (0, VI.jsxs)("div", {
+           className: "CreateCustomLobbySuccessOverlay",
```

#### 22. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1074-L1115` → after: `L262-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L262-L265) · [Before (L1074-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1074-L1115)

```diff
-             className: "MapVoteHeader",
-             children: [(0, RD.jsx)("span", {
-               className: "MapVoteTitle",
-               children: ED("clientGameLobby:voteTitle")
-             }), (0, RD.jsx)("span", {
-               className: "MapVoteHint",
-               children: ED("clientGameLobby:voteHint")
-             }), aD && (0, RD.jsx)(pD.b, {
-               title: ED("hyperMapVote:popupTitle"),
-               compact: !0,
-               analyticsClick: {
-                 id: "map_vote.get_hyper",
-                 value: "strip"
-               },
-               touchPressOn: "pointerup",
-               onClick: () => {
- ... (26 more removed lines; see GitHub link above)
+             className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
+             children: [(0, VI.jsx)(CI.d, {
+               name: "check"
+             }), (0, VI.jsx)(qI.c, {})]
```

#### 23. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1117-L1127` → after: `L267-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L267-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L267-L271) · [Before (L1117-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1117-L1127)

```diff
-             className: "MapVoteCards",
-             hidden: GJ.pickerOpen,
-             style: {
-               "--map-cards": LD.length
-             },
-             children: LD.map(((DD, JD) => (0, RD.jsx)(hJ, {
-               map: DD,
-               chance: (0, xD.n)(LD, JD),
-               mine: IJ === DD[0],
-               onVote: DD => {
-                 VD.vote(DD), eJ()
+             className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
+             children: (0, VI.jsx)(eI.p, {
+               padDefaultFocus: !0,
+               onClick: () => {
+                 (0, HI.k)("worldCreation"), fI((0, LI.d)(WI, UI.baseOptions.name))
```

#### 24. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1129-L1191` → after: `L273-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L273-L275) · [Before (L1129-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1129-L1191)

```diff
-               showHeads: !wD,
-               imageDir: bD,
-               mutationLabel: TD(DD[3]),
-               addShown: rJ
-             }, DD[0])))
-           })]
-         })
-       })
-     }
- 
-     function hJ(DD) {
-       let {
-         map: JD,
-         chance: FD,
-         mine: sD,
-         onVote: xD,
- ... (47 more removed lines; see GitHub link above)
+               children: oI("homePage:joinLobbyName", {
+                 lobbyName: UI.baseOptions.name
+               })
```

#### 25. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1194-L1202` → after: `L278-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L278-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L278-L497) · [Before (L1194-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1194-L1202)

```diff
-         }), (0, RD.jsxs)("div", {
-           className: "MapVoteCardInfo",
-           children: [(0, RD.jsx)("span", {
-             className: "MapVoteCardName",
-             children: rD
-           }), (0, RD.jsxs)("span", {
-             className: "MapVoteCardVotes",
-             children: [LD.length, (0, RD.jsx)(uD.e, {
-               name: "user"
+         }), (0, VI.jsx)(NI.e, {
+           locked: rJ,
+           children: (0, VI.jsxs)("div", {
+             className: "CreateCustomLobbyFields",
+             children: [!YI && mJ, YI && (0, VI.jsxs)("div", {
+               className: "BloxdForm",
+               children: [(0, VI.jsx)("div", {
+                 className: "SectionTitle",
+                 children: oI("customLobby:generalOptions")
+               }), (0, VI.jsxs)(pI.d, {
+                 level: 2,
+                 className: "SectionBody",
+                 children: [mJ, (0, VI.jsx)(ZI.g, {
+                   label: "customLobby:visibility",
+                   circleInfoText: oI("customLobby:visibilityDescription"),
+                   disabled: "Enter" !== sI,
+ ... (204 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1213-L1219` → after: `L501-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L501-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L501-L531) · [Before (L1213-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1213-L1219)

```diff
-           className: "MapVoteCardFooter",
-           children: [dD && (0, RD.jsx)(rJ, {
-             voters: LD
-           }), (0, RD.jsx)("span", {
-             className: "MapVoteCardChance",
-             children: yD("clientGameLobby:chance", {
-               percent: FD
+           className: "CreateCustomLobbyFooter",
+           children: [(0, VI.jsx)(eI.p, {
+             className: "CreateCustomLobbyButton",
+             padDefaultFocus: !0,
+             loading: "Enter" !== sI,
+             onClick: () => {
+               !async function() {
+                 if ("Enter" === sI) {
+                   tI("Loading"), TI("");
+                   try {
+                     await kI.d.createCustomLobby(UI), tI("Success")
+                   } catch (II) {
+                     TI(II.message), console.error(II.message), tI("Enter")
+                   }
+                 }
+               }()
+ ... (15 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1228` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L553-L554) · [Before (L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1228)

```diff
-         voters: JD
+         locked: JI,
+         children: iI
```

#### 28. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1230-L1239` → after: `L556-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L556-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L556-L565) · [Before (L1230-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1230-L1239)

```diff
-       const FD = (0, qD.l)("players");
-       return (0, RD.jsx)("span", {
-         className: "MapVoteCardHeads",
-         children: JD.slice(0, tJ).map((DD => {
-           var JD;
-           const kD = null === (JD = FD.byId[DD]) || void 0 === JD ? void 0 : JD.cosmetics;
-           return kD && (0, RD.jsx)(yD.b, {
-             cosmetics: kD
-           }, DD)
-         }))
+       const pI = (0, mI.useRef)(null),
+         wI = (0, EI.e)(pI, "y");
+       return (0, gI.jsx)("div", {
+         ref: pI,
+         className: rI()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: wI.before,
+           CreateCustomLobbyBodyMoreBelow: wI.after
+         }),
+         "data-pad-ignore": JI || void 0,
+         children: iI
```

#### 29. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1243` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L569) · [Before (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1243)

```diff
-   66332: (DD, JD, FD) => {
+   38291: (II, JI, iI) => {
```

#### 30. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1245-L1247` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L571-L572) · [Before (L1245-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1245-L1247)

```diff
-       j: () => eD,
-       e: () => hD,
-       f: () => yD
+       c: () => kI,
+       e: () => PI
```

#### 31. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1249-L1258` → after: `L574-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L574-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L574-L582) · [Before (L1249-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1249-L1258)

```diff
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(1788),
-       xD = FD(1530),
-       dD = FD(1862),
-       uD = FD(6738),
-       pD = FD(7663),
-       zD = FD(4181),
-       jD = FD(66335),
-       tD = FD(1349);
+     var pI = iI(66),
+       rI = iI(1857),
+       mI = iI(1566),
+       EI = iI(2021),
+       gI = iI(6557),
+       wI = iI(7989),
+       MI = iI(1639),
+       uI = iI(1674),
+       xI = iI(1453);
```

#### 32. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1262-L1268` → after: `L586-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L586-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L586-L590) · [Before (L1262-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1262-L1268)

```diff
-         titleId: JD,
-         title: FD,
-         meta: kD,
-         leading: pD,
-         className: jD,
-         children: eD,
-         footer: yD
+         loading: JI,
+         schematics: iI,
+         onSchematicPicked: pI,
+         selectedSchematicIdList: rI = [],
+         disableAutoExport: wI
```

#### 33. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1270-L1304` → after: `L592-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L592-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L592-L617) · [Before (L1270-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1270-L1304)

```diff
-       return (0, tD.jsx)(uD.d, {
-         close: zD.m,
-         togglePointerLock: !1,
-         className: "MatchBoardOverlay",
-         children: (0, tD.jsxs)(xD.e, {
-           as: "section",
-           level: 3,
-           surface: "page",
-           className: sD()("MatchBoard", jD),
-           role: "dialog",
-           "aria-modal": "true",
-           "aria-labelledby": JD,
-           children: [(0, tD.jsxs)("header", {
-             className: "MatchBoardHeader",
-             children: [pD, (0, tD.jsxs)("h2", {
-               id: JD,
- ... (19 more removed lines; see GitHub link above)
+       const {
+         t: MI
+       } = (0, mI.D)();
+       return (0, xI.jsxs)("div", {
+         className: "SchematicList",
+         children: [JI && (0, xI.jsx)(EI.d, {}), !JI && 0 === iI.length && (0, xI.jsx)("div", {
+           className: "NoSchematicsText",
+           children: MI("worldBuilder:noSavedSchematic")
+         }), !JI && iI.map((II => (0, xI.jsx)(gI.f, {
+           source: {
+             type: "schematic",
+             schematic: II
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+ ... (10 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1310-L1316` → after: `L623-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L623-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L623-L625) · [Before (L1310-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1310-L1316)

```diff
-         columns: JD,
-         teamStyle: FD,
-         rows: kD,
-         getRowKey: UD,
-         renderRow: dD,
-         className: uD,
-         card: zD = !1
+         ownedSchematics: JI,
+         currentWorldSchematicId: iI,
+         onClose: rI
```

#### 35. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1318-L1336` → after: `L627-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L627-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L627-L664) · [Before (L1318-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1318-L1336)

```diff
-       const jD = (0, tD.jsx)(pD.b, {
-         className: sD()("MatchBoardTable", {
-           Team: void 0 !== FD
-         }),
-         columns: JD,
-         rows: kD,
-         getRowKey: UD,
-         renderRow: dD
-       });
-       return zD ? (0, tD.jsx)(xD.e, {
-         level: 2,
-         surface: "content",
-         className: sD()("MatchBoardColumn", uD),
-         style: FD,
-         children: jD
-       }) : (0, tD.jsx)("div", {
- ... (3 more removed lines; see GitHub link above)
+       const {
+         t: EI
+       } = (0, mI.D)(), [gI, eI] = (0, pI.useState)(null);
+       return (0, xI.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === gI && (0, xI.jsxs)(xI.Fragment, {
+           children: [(0, xI.jsx)(uI.b, {
+             role: "heading",
+             "aria-level": 1,
+             children: EI("worldBuilder:schematicList")
+           }), (0, xI.jsxs)("div", {
+             className: "SchematicPopupBody",
+             children: [(0, xI.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: EI("worldBuilder:clickSchematicForOptions")
+             }), (0, xI.jsx)(MI.d, {
+ ... (22 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1342-L1349` → after: `L670-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L670-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L670-L672) · [Before (L1342-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1342-L1349)

```diff
-         playerId: JD,
-         name: FD,
-         mine: kD,
-         dead: UD,
-         values: xD,
-         lead: dD,
-         note: uD,
-         style: pD
+         ownedSchematics: JI,
+         currentWorldSchematicId: iI,
+         onClose: pI
```

#### 37. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1351-L1354` → after: `L674-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L674-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L674-L678) · [Before (L1351-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1351-L1354)

```diff
-       return (0, tD.jsxs)("tr", {
-         className: sD()({
-           Mine: kD,
-           Dead: UD
+       rI.NotificationProvider.showCustomPopup({
+         body: II => (0, xI.jsx)(eI, {
+           ownedSchematics: JI,
+           currentWorldSchematicId: iI,
+           onClose: II
```

#### 38. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1356-L1372` → after: `L680-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L680-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L680-L682) · [Before (L1356-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1356-L1372)

```diff
-         style: pD,
-         children: [(0, tD.jsx)("td", {
-           children: (0, tD.jsxs)("span", {
-             className: "MatchBoardName",
-             children: [dD, (0, tD.jsx)(jD.c, {
-               playerId: JD
-             }), (0, tD.jsx)("span", {
-               className: "MatchBoardNameText",
-               children: FD
-             }), uD && (0, tD.jsx)("small", {
-               className: "MatchBoardNote",
-               children: uD
-             })]
-           })
-         }), xD.map(((DD, JD) => (0, tD.jsx)("td", {
-           children: DD
- ... (1 more removed lines; see GitHub link above)
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: pI,
+         unlockPointerKey: "schematicListPopup"
```

#### 39. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1376` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L686) · [Before (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1376)

```diff
-   66411: (DD, JD, FD) => {
+   7969: (II, JI, iI) => {
```

#### 40. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1380` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L690) · [Before (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1380)

```diff
-     var kD = FD(1319),
+     var pI = iI(1427),
```

#### 41. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1382-L1385` → after: `L692-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L692-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L692-L698) · [Before (L1382-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1382-L1385)

```diff
-       UD = FD(1788),
-       xD = FD(1349);
-     const dD = 19,
-       uD = 2 * Math.PI * dD;
+       mI = iI(1908),
+       EI = iI(2021),
+       gI = iI(5288),
+       wI = iI(870),
+       MI = iI(5222),
+       uI = iI(6590),
+       xI = iI(1453);
```

#### 42. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1389-L1392` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L702) · [Before (L1389-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1389-L1392)

```diff
-         secondsLeft: JD,
-         totalSeconds: FD,
-         done: kD,
-         className: pD
+         game: JI
```

#### 43. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1394` → after: `L704-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L704-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L704-L707) · [Before (L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1394)

```diff
-       const zD = FD > 0 ? Math.min(1, JD / FD) : 0;
+       const iI = (0, wI.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         pI = (0, MI.e)(JI, iI),
+         kI = (0, gI.c)(pI),
+         eI = void 0 !== kI.blurhash;
```

#### 44. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1396-L1416` → after: `L709-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L709-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L709-L724) · [Before (L1396-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1396-L1416)

```diff
-         className: sD()("MatchCountdownRing", pD),
-         children: [(0, xD.jsxs)("svg", {
-           viewBox: "0 0 44 44",
-           children: [(0, xD.jsx)("circle", {
-             className: "MatchCountdownRingTrack",
-             cx: "22",
-             cy: "22",
-             r: dD
-           }), (0, xD.jsx)("circle", {
-             className: "MatchCountdownRingFill",
-             cx: "22",
-             cy: "22",
-             r: dD,
-             strokeDasharray: uD,
-             strokeDashoffset: uD * (1 - (kD ? 0 : zD))
-           })]
- ... (5 more removed lines; see GitHub link above)
+         className: "SchematicImageContainer",
+         children: [kI.isLoading && !eI && (0, xI.jsx)(EI.d, {
+           loaderType: "Secondary"
+         }), !kI.failed && (null !== kI.src || eI) && (0, xI.jsx)("div", {
+           className: rI()("SchematicImage", uI.g, {
+             SchematicImageFadeIn: kI.fadeIn && !eI
+           }),
+           style: (0, uI.e)(kI),
+           children: (0, xI.jsx)(uI.d, {
+             image: kI
+           })
+         }), kI.failed && (0, xI.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, xI.jsx)(mI.d, {
+             name: "face-dizzy"
+           })
```

#### 45. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1421` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L729) · [Before (L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1421)

```diff
-   66403: (DD, JD, FD) => {
+   8070: (II, JI, iI) => {
```

#### 46. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1423` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L731) · [Before (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1423)

```diff
-       b: () => uD
+       c: () => LI
```

#### 47. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1425-L1429` → after: `L733-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L733-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L733-L745) · [Before (L1425-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1425-L1429)

```diff
-     var kD = FD(1788),
-       sD = FD(1530),
-       UD = FD(66411),
-       xD = FD(66335),
-       dD = FD(1349);
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(8028),
+       gI = iI(2021),
+       wI = iI(1566),
+       MI = iI(6179),
+       uI = iI(6345),
+       xI = iI(1908),
+       kI = iI(6187),
+       eI = iI(8077),
+       PI = iI(8083),
+       DI = iI(1453);
```

#### 48. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1433-L1437` → after: `L749-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L749-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L749-L753) · [Before (L1433-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1433-L1437)

```diff
-         killerId: JD,
-         eyebrow: FD,
-         title: uD,
-         detail: pD,
-         state: zD
+         folderName: JI,
+         onTexturePackUpdated: rI,
+         disabled: LI = !1,
+         maxFileSizeMb: XI,
+         packOwner: HI
```

#### 49. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1439-L1452` → after: `L755-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L755-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L755-L823) · [Before (L1439-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1439-L1452)

```diff
-       return (0, dD.jsxs)(sD.e, {
-         level: 3,
-         surface: "panel",
-         className: "MatchDeathKiller",
-         children: [null !== JD && (0, dD.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, dD.jsx)(xD.c, {
-             playerId: JD
-           })
-         }), null === JD && (0, dD.jsx)("div", {
-           className: "MatchDeathHead MatchDeathSkull",
-           children: (0, dD.jsx)(kD.e, {
-             name: "skull"
-           })
+       const {
+         t: qI
+       } = (0, wI.D)(), [hI, ZI] = (0, pI.useState)(!1), [KI, yI] = (0, pI.useState)(null), [cI, nI] = (0, pI.useState)(null), CI = (0, pI.useRef)(null);
+       async function FI(II) {
+         ZI(!0);
+         try {
+           const JI = await (0, MI.n)(II);
+           if ("customGame" === HI && (0, uI.n)(JI)) return void yI(qI(uI.e));
+           if (void 0 !== XI) {
+             const II = JSON.stringify(JI).length / 1048576;
+             if (II > XI) return void yI(qI("customTexturePack:packTooBig", {
+               size: II.toFixed(1),
+               max: XI
+             }))
+           }
+           yI(null), nI(null), rI(JI), CI.current = JI,
+ ... (53 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1454-L1460` → after: `L825-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L825-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L825-L834) · [Before (L1454-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1454-L1460)

```diff
-           className: "MatchDeathWho",
-           children: [FD && (0, dD.jsx)("div", {
-             className: "MatchDeathEyebrow SmallTextBold",
-             children: FD
-           }), (0, dD.jsx)("div", {
-             className: "MatchDeathName FullyFancyText",
-             children: uD
+           ...NI({
+             className: mI()("CustomTextureFolderUpload", {
+               ActiveDrag: VI,
+               Disabled: LI
+             })
+           }),
+           children: [(0, DI.jsx)("input", {
+             ...AI({
+               webkitdirectory: "true"
+             })
```

#### 51. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1462-L1463` → after: `L836-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L836-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L836-L863) · [Before (L1462-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1462-L1463)

```diff
-             className: "MatchDeathDetail SmallTextBold",
-             children: pD
+             className: "CustomTextureFolderUploadLoading",
+             children: (0, DI.jsx)(gI.d, {})
+           }), !hI && !VI && JI && (0, DI.jsxs)(DI.Fragment, {
+             children: [(0, DI.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon Active",
+               children: (0, DI.jsx)(xI.d, {
+                 name: "folder-image"
+               })
+             }), (0, DI.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions Active",
+               children: JI
+             })]
+           }), !hI && (VI || !JI) && (0, DI.jsxs)(DI.Fragment, {
+             children: [(0, DI.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon",
+               children: (0, DI.jsx)(xI.d, {
+ ... (12 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1473` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L869) · [Before (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1473)

```diff
-   66335: (DD, JD, FD) => {
+   8083: (II, JI, iI) => {
```

#### 53. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1476-L1480` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L872) · [Before (L1476-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1476-L1480)

```diff
-       d: () => rD,
-       h: () => hD,
-       i: () => eD,
-       k: () => yD,
-       n: () => jD
+       e: () => MI
```

#### 54. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1483-L1489` → after: `L875-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L875-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L875-L879) · [Before (L1483-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1483-L1489)

```diff
-       sD = FD(1319),
-       UD = FD.n(sD),
-       xD = FD(2772),
-       dD = FD(4108),
-       uD = FD(1530),
-       pD = FD(1508),
-       zD = FD(1349);
+       rI = iI(2008),
+       mI = iI(1566),
+       EI = iI(114),
+       gI = iI(6138),
+       wI = iI(1453);
```

#### 55. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1492-L1493` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L882) · [Before (L1492-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1492-L1493)

```diff
-       const DD = (0, xD.l)("hiddenPlayerNames");
-       return (0, kD.useCallback)((JD => "" === JD ? "" : (0, pD.f)(JD, DD)), [DD])
+       return !(0, EI.isMobile)()
```

#### 56. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1499` → after: `L887-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L887-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L887-L889) · [Before (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1499)

```diff
-         playerId: FD
+         disabled: JI,
+         openFolderPicker: iI,
+         onFiles: EI
```

#### 57. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1501-L1503` → after: `L891-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L891-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L891-L916) · [Before (L1501-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1501-L1503)

```diff
-       const kD = null === (JD = (0, xD.l)("players").byId[FD]) || void 0 === JD ? void 0 : JD.cosmetics;
-       return (0, zD.jsx)(dD.b, {
-         cosmetics: null !== kD && void 0 !== kD ? kD : {}
+       const {
+         t: uI
+       } = (0, mI.D)(), xI = (0, pI.useRef)(null);
+       return (0, wI.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, wI.jsx)("input", {
+           ref: xI,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(II) {
+             const JI = Array.from(II.target.files);
+             II.target.value = "", EI(JI)
+           }
+         }), MI() && (0, wI.jsx)(rI.g, {
+ ... (10 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1508-L1512` → after: `L939-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L939-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L939-L987) · [Before (L1508-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1508-L1512)

```diff
-       return (0, xD.h)("players", (DD => DD.localId))
-     }
- 
-     function yD() {
-       return (0, xD.h)("connectedGame", (DD => DD.replay))
+       var II;
+       const [, JI] = (0, mI.useReducer)((II => II + 1), 0);
+ 
+       function iI(II) {
+         uI.c.setFromJson(II, "player");
+         const iI = uI.c.saveTexturePack(),
+           pI = uI.c.toJson();
+         iI.then((II => {
+           II && (0, eI.c)(pI)
+         })), JI()
+       }
+       async function EI(II) {
+         if (uI.c.getId() !== II.metaData.id) {
+           if (uI.c.getId() === rI.o.CUSTOM && uI.c.getFromFolderName()) {
+             const II = xI.NotificationProvider.showPromptPopup({
+               title: "settingsMenu:loseChangesTitle",
+ ... (33 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1517-L1521` → after: `L992-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L992-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L992-L995) · [Before (L1517-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1517-L1521)

```diff
-         icon: JD,
-         value: FD,
-         label: kD,
-         gold: sD = !1,
-         surface: xD
+         id: JI,
+         isSelected: iI,
+         setSelected: EI,
+         disabled: uI = !1
```

#### 60. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1523-L1533` → after: `L997-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L997-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L997-L1029) · [Before (L1523-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1523-L1533)

```diff
-       return (0, zD.jsxs)(uD.e, {
-         level: 2,
-         surface: xD,
-         className: "MatchStat",
-         children: [(0, zD.jsxs)("b", {
-           className: UD()("FullyFancyText", {
-             Gold: sD
-           }),
-           children: [JD, FD]
-         }), (0, zD.jsx)("span", {
-           className: "SmallTextBold",
+       const [xI, kI] = (0, mI.useState)(!0), [eI, DI] = (0, mI.useState)(""), [LI, XI] = (0, mI.useState)(""), [HI, qI] = (0, mI.useState)(""), hI = (0, mI.useRef)({});
+       return (0, mI.useEffect)((() => {
+         (0, pI.l)(JI).then((II => {
+           var JI;
+           II && (hI.current = II, kI(!1), DI(hI.current.metaData.name), XI(hI.current.metaData.author), qI(null !== (JI = hI.current.metaData.previewImage) && void 0 !== JI ? JI : ""))
+         })).catch((II => {
+           console.warn(`Failed to fetch texture pack ${JI}`, II)
+         }))
+       }), [JI]), (0, PI.jsxs)(wI.d, {
+         level: 3,
+         "data-pad-focusable": !0,
+         "aria-disabled": uI || void 0,
+         className: gI()("TexturePack", {
+           Selected: iI,
+           Custom: JI === rI.o.CUSTOM,
+           Disabled: uI
+ ... (17 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1549` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1035) · [Before (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1549)

```diff
-   66395: (DD, JD, FD) => {
+   8077: (II, JI, iI) => {
```

#### 62. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1551` → after: `L1037-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1037-L1039) · [Before (L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1551)

```diff
-       e: () => UD
+       c: () => gI,
+       g: () => EI,
+       j: () => mI
```

#### 63. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1553-L1554` → after: `L1041-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1041-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1041-L1049) · [Before (L1553-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1553-L1554)

```diff
-     var kD = FD(66),
-       sD = FD(4181);
+     var pI = iI(5837);
+     const rI = [II => II.strict ? "strict" : "nonStrict", II => II.program];
+ 
+     function mI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const pI = {};
+       for (const rI in iI) pI[rI] = `\0${rI}\0`;
+       return II(JI, pI).replace(/\0(\w+)\0/g, ((II, JI) => iI[JI]))
+     }
```

#### 64. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1557-L1563` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1052) · [Before (L1557-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1557-L1563)

```diff
-       (0, kD.useEffect)((() => {
-         if (!DD) return;
-         const JD = (0, sD.E)(sD.B);
-         return () => {
-           JD(), (0, sD.k)()
-         }
-       }), [DD])
+       return null === II.file ? null : II.line > 0 ? `${II.file}:${II.line}` : II.file
```

#### 65. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1574-L1575` → after: `L1055-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1055-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1055-L1059) · [Before (L1574-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1574-L1575)

```diff
-     function UD(DD, JD) {
-       return DD >= JD - sD
+     function gI(II) {
+       const JI = new Map(II.map((II => [wI(II).join("."), II])));
+       if (0 === JI.size) return [];
+       const iI = uI([...JI.values()]);
+       return 0 === iI[0].length ? [] : iI
```

#### 66. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1578-L1587` → after: `L1062-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1062-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1062-L1078) · [Before (L1578-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1578-L1587)

```diff
-     function xD(DD, JD) {
-       var FD;
-       const sD = (0, kD.useRef)(performance.now()),
-         xD = (0, kD.useRef)(JD);
-       !JD && xD.current && (sD.current = performance.now()), xD.current = JD;
-       const dD = (0, kD.useRef)(null);
-       return DD && UD(DD.at, sD.current) && (dD.current = {
-         diedAt: sD.current,
-         wire: DD.wire
-       }), (null === (FD = dD.current) || void 0 === FD ? void 0 : FD.diedAt) === sD.current ? dD.current.wire : null
+     function wI(II) {
+       return rI.map((JI => JI(II)))
+     }
+     const MI = rI.map((II => new Set(pI.g.map(II)).size));
+ 
+     function uI(II) {
+       const JI = rI.map((JI => new Set(II.map(JI)))),
+         iI = JI.reduce(((II, JI) => II * JI.size), 1),
+         pI = JI.every(((II, JI) => 1 === II.size || II.size === MI[JI]));
+       if (iI === II.length && pI) return [rI.filter(((II, iI) => 1 === JI[iI].size)).map((JI => JI(II[0])))];
+       let mI = null;
+       for (let EI = 0; EI < rI.length; EI++) {
+         if (1 === JI[EI].size) continue;
+         const iI = xI(II, rI[EI]).flatMap(uI);
+         (null === mI || iI.length < mI.length) && (mI = iI)
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1602` → after: `L1082-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1082-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1082-L1088) · [Before (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1602)

```diff
-       (0, kD.e)(null === JD ? null : DD, JD, sD)
+       const iI = new Map;
+       for (const rI of II) {
+         var pI;
+         const II = JI(rI);
+         iI.set(II, [...null !== (pI = iI.get(II)) && void 0 !== pI ? pI : [], rI])
+       }
+       return [...iI.values()]
```

#### 68. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1605` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1091) · [Before (L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1605)

```diff
-   66364: (DD, JD, FD) => {
+   38295: (II, JI, iI) => {
```

#### 69. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1607` → after: `L1093-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1093-L1094) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1607)

```diff
-       e: () => dD
+       d: () => uI,
+       h: () => xI
```

#### 70. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1609-L1612` → after: `L1096-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1096-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1096-L1102) · [Before (L1609-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1609-L1612)

```diff
-     var kD = FD(66),
-       sD = FD(39071),
-       UD = FD(22),
-       xD = FD(2481);
+     var pI = iI(1639),
+       rI = (iI(66), iI(1427)),
+       mI = iI.n(rI),
+       EI = iI(7172),
+       gI = iI(453),
+       wI = iI(1566),
+       MI = iI(1453);
```

#### 71. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1614-L1653` → after: `L1104-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1104-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1104-L1139) · [Before (L1614-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1614-L1653)

```diff
-     function dD(DD, JD, FD, dD) {
-       const uD = (0, kD.useRef)(dD);
-       uD.current = dD, (0, kD.useLayoutEffect)((() => {
-         if (!DD) return;
-         const {
-           offsetVar: JD,
-           gapRem: kD,
-           find: dD,
-           watch: pD
-         } = FD, zD = DD => {
-           const FD = null === DD ? "" : `${DD}px`;
-           document.body.style.getPropertyValue(JD) !== FD && (document.body.style.setProperty(JD, FD), UD.h.zj(sD.e))
-         }, jD = new ResizeObserver((() => {
-           eD()
-         }));
-         jD.observe(DD);
- ... (24 more removed lines; see GitHub link above)
+     function uI(II) {
+       let {
+         value: JI,
+         onChange: iI,
+         showAll: rI,
+         disabled: uI = !1
+       } = II;
+       const {
+         t: xI
+       } = (0, wI.D)();
+       return (0, MI.jsxs)("div", {
+         className: mI()("BloxdForm GamemodeForm", {
+           BasicOptions: !rI
+         }),
+         children: [(0, MI.jsx)("div", {
+           className: "SectionTitle",
+ ... (20 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1663-L1671` → after: `L1143-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1143-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1143-L1179) · [Before (L1663-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1663-L1671)

```diff
-       const [JD, FD] = (0, kD.useReducer)((DD => DD + 1), 0);
-       (0, kD.useEffect)((() => {
-         const JD = DD - performance.now();
-         if (0 === DD || JD <= 0) return;
-         const kD = window.setTimeout(FD, Math.ceil(JD));
-         return () => {
-           window.clearTimeout(kD)
-         }
-       }), [DD, JD])
+       let {
+         mapTypes: JI,
+         value: iI,
+         onChange: rI,
+         showAll: uI,
+         disabled: xI = !1,
+         children: kI
+       } = II;
+       const {
+         t: eI
+       } = (0, wI.D)();
+       return (0, MI.jsxs)("div", {
+         className: mI()("BloxdForm MapTypeForm", {
+           BasicOptions: !uI
+         }),
+         children: [(0, MI.jsx)("div", {
+ ... (21 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1674-L1688` → after: `L1182-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1182-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1182-L1203) · [Before (L1674-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1674-L1688)

```diff
-   66356: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD
-     });
-     var kD = FD(39071),
-       sD = FD(66364);
-     const UD = {
-       offsetVar: "--clientGameToastsOffset",
-       gapRem: .6,
-       find: DD => {
-         const JD = document.querySelector(kD.h);
-         return JD && (0, kD.z)(JD, DD) ? JD : null
-       },
-       watch: kD.h
-     };
+   8096: (II, JI, iI) => {
+     function pI(II, JI) {
+       return EI(II, JI)
+     }
+ 
+     function rI(II, JI) {
+       return EI(mI(II), mI(JI))
+     }
+ 
+     function mI(II) {
+       var JI, iI, pI, rI, mI;
+       return {
+         textureOverrides: null !== (JI = II.textureOverrides) && void 0 !== JI ? JI : {},
+         modelOverrides: null !== (iI = II.modelOverrides) && void 0 !== iI ? iI : {},
+         skyBoxes: null !== (pI = II.skyBoxes) && void 0 !== pI ? pI : {},
+         customCss: null !== (rI = II.customCss) && void 0 !== rI ? rI : {
+ ... (6 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1690-L1693` → after: `L1205-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1205-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1205-L1211) · [Before (L1690-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1690-L1693)

```diff
-     function xD(DD, JD, FD) {
-       (0, sD.e)(DD, JD, UD, FD && (DD => {
-         FD(null !== DD && (0, kD.C)(DD.part, DD.rect))
-       }))
+     function EI(II, JI) {
+       if (II === JI) return !0;
+       if ("object" !== typeof II || "object" !== typeof JI || null === II || null === JI || Array.isArray(II) !== Array.isArray(JI)) return !1;
+       const iI = II,
+         pI = JI,
+         rI = Object.keys(iI);
+       return rI.length === Object.keys(pI).length && rI.every((II => Object.prototype.hasOwnProperty.call(pI, II) && EI(iI[II], pI[II])))
```

#### 75. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1696` → after: `L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1218) · [Before (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1696)

```diff
-   41707: (DD, JD, FD) => {
+   8092: (II, JI, iI) => {
```

#### 76. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1701-L1723` → after: `L1223-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1223-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1223-L1229) · [Before (L1701-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1701-L1723)

```diff
-     var kD = FD(66);
-     class sD {
-       constructor() {
-         this.value = null, this.listeners = new Set
-       }
-       set(DD) {
-         if (DD !== this.value) {
-           this.value = DD;
-           for (const DD of this.listeners) DD()
-         }
-       }
-       claim(DD) {
-         return this.set(DD), () => {
-           this.value === DD && this.set(null)
-         }
-       }
- ... (7 more removed lines; see GitHub link above)
+     var pI = iI(3070),
+       rI = iI(8096);
+     let mI = null;
+ 
+     function EI(II) {
+       mI = {
+         pack: II.metaData.id === pI.b ? null : II
```

#### 77. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1728-L1731` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1234) · [Before (L1728-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1728-L1731)

```diff
-       const [JD, FD] = (0, kD.useState)((() => DD.get()));
-       return (0, kD.useEffect)((() => (FD(DD.get()), DD.subscribe((() => {
-         FD(DD.get())
-       })))), [DD]), JD
+       return !(null === mI || !(0, rI.f)(mI.pack, II)) && (mI = null, !0)
```

#### 78. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1734-L1751` → after: `L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/146.js#L1237) · [Before (L1734-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/146.js#L1734-L1751)

```diff
-   66328: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => dD,
-       f: () => UD,
-       i: () => xD,
-       l: () => kD,
-       n: () => sD
-     });
-     const kD = "lobbyMapVote";
- 
-     function sD(DD, JD) {
-       const FD = DD.reduce(((DD, JD) => DD + JD[5]), 0);
-       return 0 === FD ? 0 === DD.length ? 0 : Math.round(100 / DD.length) : Math.round(DD[JD][5] / FD * 100)
-     }
-     const UD = "lobbyMapAdd",
-       xD = "lobbyMapAddShown",
- ... (2 more removed lines; see GitHub link above)
+   38283: () => {}
```
