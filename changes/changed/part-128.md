# Changed — Bundle Modifications Report (Part 128 / 145)

- **Updated at**: `2026-12-17T02:47 JST`
- **Part**: `128 / 145` (**399** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 127](part-127.md) · [Part 129 →](part-129.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderDebug.js` (kqlyxh.90a31328 → awn0ps.888c7eee · continued)

- **File**: `bundles/bloxd.io/chunks/js/renderDebug.js` (232 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9)

#### 73. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L415` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L415) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L415)

```diff
-     const AI = `#version 300 es\nlayout(location = ${DI.G}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
+     const fw = `#version 300 es\nlayout(location = ${Ew.H}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
```

#### 74. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L420-L421` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L420-L421) · [Before (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L420-L421)

```diff
-       const pI = II.getProgramParameter(JI, DI.o.ACTIVE_UNIFORMS),
-         rI = II.getParameter(DI.o.ACTIVE_TEXTURE);
+       const Fw = ww.getProgramParameter(Pw, Ew.k.ACTIVE_UNIFORMS),
+         Dw = ww.getParameter(Ew.k.ACTIVE_TEXTURE);
```

#### 75. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L425) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L425)

```diff
-           if ((null === pI || void 0 === pI ? void 0 : pI.type) !== DI.o.UNSIGNED_INT_SAMPLER_2D) continue;
+           if ((null === Fw || void 0 === Fw ? void 0 : Fw.type) !== Ew.k.UNSIGNED_INT_SAMPLER_2D) continue;
```

#### 76. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L429-L431` → after: `L429-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L429-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L429-L431) · [Before (L429-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L429-L431)

```diff
-           II.activeTexture(DI.o.TEXTURE0 + EI);
-           const gI = II.getParameter(DI.o.TEXTURE_BINDING_2D);
-           if (gI && DI.K.get(gI) === iI) return gI
+           ww.activeTexture(Ew.k.TEXTURE0 + jw);
+           const pw = ww.getParameter(Ew.k.TEXTURE_BINDING_2D);
+           if (pw && Ew.M.get(pw) === Uw) return pw
```

#### 77. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L441) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L441)

```diff
-         EI = II.getParameter(DI.o.READ_FRAMEBUFFER_BINDING),
+         jw = ww.getParameter(Ew.k.READ_FRAMEBUFFER_BINDING),
```

#### 78. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L443)

```diff
-       II.bindFramebuffer(DI.o.READ_FRAMEBUFFER, gI), II.framebufferTexture2D(DI.o.READ_FRAMEBUFFER, DI.o.COLOR_ATTACHMENT0, DI.o.TEXTURE_2D, JI, 0);
+       ww.bindFramebuffer(Ew.k.READ_FRAMEBUFFER, pw), ww.framebufferTexture2D(Ew.k.READ_FRAMEBUFFER, Ew.k.COLOR_ATTACHMENT0, Ew.k.TEXTURE_2D, Pw, 0);
```

#### 79. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L450` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L450) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L450)

```diff
-           II.readPixels(gI, Math.floor(EI / iI), wI, 1, DI.o.RGBA_INTEGER, DI.o.UNSIGNED_INT, mI.subarray(4 * JI, 4 * (JI + wI))), JI += wI
+           ww.readPixels(pw, Math.floor(jw / Uw), ow, 1, Ew.k.RGBA_INTEGER, Ew.k.UNSIGNED_INT, uw.subarray(4 * Pw, 4 * (Pw + ow))), Pw += ow
```

#### 80. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L453)

```diff
-         II.bindFramebuffer(DI.o.READ_FRAMEBUFFER, EI), II.deleteFramebuffer(gI)
+         ww.bindFramebuffer(Ew.k.READ_FRAMEBUFFER, jw), ww.deleteFramebuffer(pw)
```

#### 81. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L461` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L461) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L461)

```diff
-       for (let wI = 0; wI < JI.bytes.length; wI += DI.s) {
+       for (let ow = 0; ow < Pw.bytes.length; ow += Ew.o) {
```

#### 82. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L463` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L463) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L463)

```diff
-         const II = Math.min(wI + DI.s, JI.bytes.length);
+         const ww = Math.min(ow + Ew.o, Pw.bytes.length);
```

#### 83. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L466)

```diff
-       const mI = `${II} ${JI.bytes.length} B cpu ${eI(JI.bytes).toString(16)} gpu ${eI(iI).toString(16)}, ${rI}/${pI} blocks differ${JI.missed?`, ${JI.missed} GPU-side writes uncopied`:""}`;
+       const uw = `${ww} ${Pw.bytes.length} B cpu ${Qw(Pw.bytes).toString(16)} gpu ${Qw(Uw).toString(16)}, ${Dw}/${Fw} blocks differ${Pw.missed?`, ${Pw.missed} GPU-side writes uncopied`:""}`;
```

#### 84. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L482` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L482) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L482)

```diff
-       return hI([`${mI}: ${EI} bytes differ`, ...gI.map((II => `  +${II}: cpu ${PI(JI.bytes,II)} | gpu ${PI(iI,II)}`))].join("\n")), `${mI}: ${EI} bytes differ, first at ${gI.join(", ")} (context in the saved file)`
+       return sw([`${uw}: ${jw} bytes differ`, ...pw.map((ww => `  +${ww}: cpu ${hw(Pw.bytes,ww)} | gpu ${hw(Uw,ww)}`))].join("\n")), `${uw}: ${jw} bytes differ, first at ${pw.join(", ")} (context in the saved file)`
```

#### 85. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L486) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L486)

```diff
-       if (0 === II.vertices.length) return void qI(`decode probe (${II.reason}): no terrain draw probed (${II.draws.length} seen)`);
+       if (0 === ww.vertices.length) return void nw(`decode probe (${ww.reason}): no terrain draw probed (${ww.draws.length} seen)`);
```

#### 86. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L526) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L526)

```diff
-               iI.byBand[MI] = (null !== (rI = iI.byBand[MI]) && void 0 !== rI ? rI : 0) + 1, iI.first.length < kI && iI.first.push({
+               Uw.byBand[Lw] = (null !== (Dw = Uw.byBand[Lw]) && void 0 !== Dw ? Dw : 0) + 1, Uw.first.length < ew && Uw.first.push({
```

#### 87. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L534` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L534) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L534)

```diff
-         iI = JI.byDirection.map(((II, JI) => II ? `${EI[JI]} ${II}` : "")).filter(Boolean).join(" "),
+         Uw = Pw.byDirection.map(((ww, Pw) => ww ? `${jw[Pw]} ${ww}` : "")).filter(Boolean).join(" "),
```

#### 88. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L537) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L537)

```diff
-           return `${JI}: ${iI}`
+           return `${Pw}: ${Uw}`
```

#### 89. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L539-L541` → after: `L539-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L539-L541) · [Before (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L539-L541)

```diff
-       if (qI(`decode probe (${II.reason}): ${JI.mismatches}/${JI.vertices} vertices differ from the CPU decode over ${II.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (JI.mismatches ? ` by direction [${iI}] diagonal [0: ${JI … [truncated]
-         qI(`decode probe input: ${II.fed.differing}/${II.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (II.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (II.fed.fa … [truncated]
-         for (const JI of II.fed.first) qI(`  ${JI}`)
+       if (nw(`decode probe (${ww.reason}): ${Pw.mismatches}/${Pw.vertices} vertices differ from the CPU decode over ${ww.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (Pw.mismatches ? ` by direction [${Uw}] diagonal [0: ${Pw … [truncated]
+         nw(`decode probe input: ${ww.fed.differing}/${ww.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ww.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ww.fed.fa … [truncated]
+         for (const Pw of ww.fed.first) nw(`  ${Pw}`)
```

#### 90. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L545)

```diff
-         qI(`  mismatch part ${rI.group} r0 ${II.toString(16)} r1 ${JI.toString(16)} r2 ${iI.toString(16)} slot ${rI.slot} (${EI[gI(iI)]}): expected ${rI.expected.map(sI).join(",")} gpu ${rI.gpu.map(sI).join(",")}`)
+         nw(`  mismatch part ${Dw.group} r0 ${ww.toString(16)} r1 ${Pw.toString(16)} r2 ${Uw.toString(16)} slot ${Dw.slot} (${jw[pw(Uw)]}): expected ${Dw.expected.map(Gw).join(",")} gpu ${Dw.gpu.map(Gw).join(",")}`)
```

#### 91. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L547) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L547)

```diff
-       hI(`decode probe translations: ${[...JI.translations].map((II=>{let[JI,iI]=II;return`${JI}: ${iI.map(sI).join(",")}`})).join("; ")}`)
+       sw(`decode probe translations: ${[...Pw.translations].map((ww=>{let[Pw,Uw]=ww;return`${Pw}: ${Uw.map(Gw).join(",")}`})).join("; ")}`)
```

#### 92. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L559) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L559)

```diff
-       return null !== DI.L.pendingCheck ? Promise.resolve() : new Promise((JI => {
+       return null !== Ew.P.pendingCheck ? Promise.resolve() : new Promise((Pw => {
```

#### 93. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L575` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L575) · [Before (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L575)

```diff
-         DI.L.pendingCheck = pI;
+         Ew.P.pendingCheck = Fw;
```

#### 94. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L577` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L577) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L577)

```diff
-             DI.L.pendingCheck = null;
+             Ew.P.pendingCheck = null;
```

#### 95. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L580) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L580)

```diff
-                 qI(`draw ranges (${II.reason}): ${II.terrainDraws} terrain draws in the frame, the first ${II.draws.length} here`);
+                 nw(`draw ranges (${ww.reason}): ${ww.terrainDraws} terrain draws in the frame, the first ${ww.draws.length} here`);
```

#### 96. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L582` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L582) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L582)

```diff
-                   const II = JI.Lk.slice(0, 8).map((II => {
+                   const ww = Pw.Le.slice(0, 8).map((ww => {
```

#### 97. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L584` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L584) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L584)

```diff
-                       return `${JI}+${iI}`
+                       return `${Pw}+${Uw}`
```

#### 98. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L586-L587` → after: `L586-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L586-L587) · [Before (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L586-L587)

```diff
-                     iI = JI.Lk.length > 8 ? ` (+${JI.Lk.length-8} ranges)` : "";
-                   qI(`  ${(0,DI.V)(JI.program)} ${JI.program.terrain} ${JI.call} ${II}${iI} x${JI.instances}${JI.group>=0?` part ${JI.group} chunk ${JI.chunk}`:""} | ${JI.attributes.join(" | ")}`)
+                     Uw = Pw.Le.length > 8 ? ` (+${Pw.Le.length-8} ranges)` : "";
+                   nw(`  ${(0,Ew.bb)(Pw.program)} ${Pw.program.terrain} ${Pw.call} ${ww}${Uw} x${Pw.instances}${Pw.group>=0?` part ${Pw.group} chunk ${Pw.chunk}`:""} | ${Pw.attributes.join(" | ")}`)
```

#### 99. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L603)

```diff
-                   const II = DI.W.get(pI);
+                   const ww = Ew.db.get(Fw);
```

#### 100. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L605) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L605)

```diff
-                     JI.push(`${rI.kind}#${(0,DI.N)(pI)}: no CPU copy (${DI.L.uncopied} pages over the copy budget)`);
+                     Pw.push(`${Dw.kind}#${(0,Ew.R)(Fw)}: no CPU copy (${Ew.P.uncopied} pages over the copy budget)`);
```

#### 101. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L609) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L609)

```diff
-                     JI.push(jI(`buf#${II.id}`, II, NI(mI, rI.buffer, 0, II.bytes.length)));
+                     Pw.push(iw(`buf#${ww.id}`, ww, mw(uw, Dw.buffer, 0, ww.bytes.length)));
```

#### 102. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L614)

```diff
-                   JI.push(jI(`tex#${II.id} (${16===II.texelBytes?"records":"light"})`, II, EI))
+                   Pw.push(iw(`tex#${ww.id} (${16===ww.texelBytes?"records":"light"})`, ww, jw))
```

#### 103. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L616` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L616) · [Before (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L616)

```diff
-                 for (const pI of JI) qI(`page readback ${pI}`)
+                 for (const Fw of Pw) nw(`page readback ${Fw}`)
```

#### 104. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L619)

```diff
-               qI(`check failed: ${String(II)}`)
+               nw(`check failed: ${String(ww)}`)
```

#### 105. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L632) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L632)

```diff
-     var SI = iI(7668);
+     var Cw = Uw(7584);
```

#### 106. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L668` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L668) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L668)

```diff
-         mI = iI ? iI * pI : II.byteLength - JI * pI;
+         uw = Uw ? Uw * Fw : ww.byteLength - Pw * Fw;
```

#### 107. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L675-L688` → after: `L675-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L675-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L675-L688) · [Before (L675-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L675-L688)

```diff
-           case DI.o.ARRAY_BUFFER:
-             return DI.o.ARRAY_BUFFER_BINDING;
-           case DI.o.ELEMENT_ARRAY_BUFFER:
-             return DI.o.ELEMENT_ARRAY_BUFFER_BINDING;
-           case DI.o.COPY_READ_BUFFER:
-             return DI.o.COPY_READ_BUFFER_BINDING;
-           case DI.o.COPY_WRITE_BUFFER:
-             return DI.o.COPY_WRITE_BUFFER_BINDING;
-           case DI.o.UNIFORM_BUFFER:
-             return DI.o.UNIFORM_BUFFER_BINDING;
-           case DI.o.PIXEL_UNPACK_BUFFER:
-             return DI.o.PIXEL_UNPACK_BUFFER_BINDING;
-           case DI.o.TRANSFORM_FEEDBACK_BUFFER:
-             return DI.o.TRANSFORM_FEEDBACK_BUFFER_BINDING;
+           case Ew.k.ARRAY_BUFFER:
+             return Ew.k.ARRAY_BUFFER_BINDING;
+           case Ew.k.ELEMENT_ARRAY_BUFFER:
+             return Ew.k.ELEMENT_ARRAY_BUFFER_BINDING;
+           case Ew.k.COPY_READ_BUFFER:
+             return Ew.k.COPY_READ_BUFFER_BINDING;
+           case Ew.k.COPY_WRITE_BUFFER:
+             return Ew.k.COPY_WRITE_BUFFER_BINDING;
+           case Ew.k.UNIFORM_BUFFER:
+             return Ew.k.UNIFORM_BUFFER_BINDING;
+           case Ew.k.PIXEL_UNPACK_BUFFER:
+             return Ew.k.PIXEL_UNPACK_BUFFER_BINDING;
+           case Ew.k.TRANSFORM_FEEDBACK_BUFFER:
+             return Ew.k.TRANSFORM_FEEDBACK_BUFFER_BINDING;
```

#### 108. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L697-L698` → after: `L697-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L697-L698) · [Before (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L697-L698)

```diff
-       const JI = DI.W.get(II);
-       JI && (DI.L.shadowBytes -= JI.bytes.length, DI.W.delete(II))
+       const Pw = Ew.db.get(ww);
+       Pw && (Ew.P.shadowBytes -= Pw.bytes.length, Ew.db.delete(ww))
```

#### 109. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L705-L706` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L705-L706) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L705-L706)

```diff
-       zI(II), DI.L.shadowBytes + JI > DI.I ? DI.L.uncopied++ : (DI.L.shadowBytes += JI, DI.W.set(II, {
-         id: (0, DI.N)(II),
+       bw(ww), Ew.P.shadowBytes + Pw > Ew.I ? Ew.P.uncopied++ : (Ew.P.shadowBytes += Pw, Ew.db.set(ww, {
+         id: (0, Ew.R)(ww),
```

#### 110. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L716` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L716) · [Before (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L716)

```diff
-       for (const iI of ["deleteBuffer", "deleteTexture"])(0, SI.j)(II, iI, (II => function() {
+       for (const Uw of ["deleteBuffer", "deleteTexture"])(0, Cw.h)(ww, Uw, (ww => function() {
```

#### 111. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L718` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L718) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L718)

```diff
-         return iI[0] && zI(iI[0]), (0, SI.i)(II, this, iI)
+         return Uw[0] && bw(Uw[0]), (0, Cw.d)(ww, this, Uw)
```

#### 112. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L720) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L720)

```diff
-       (0, SI.j)(II, "shaderSource", (II => function() {
+       (0, Cw.h)(ww, "shaderSource", (ww => function() {
```

#### 113. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L722-L723` → after: `L722-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L722-L723) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L722-L723)

```diff
-         return iI[0] && "string" === typeof iI[1] && dI.set(iI[0], iI[1]), (0, SI.i)(II, this, iI)
-       })), (0, SI.j)(II, "attachShader", (II => function() {
+         return Uw[0] && "string" === typeof Uw[1] && Rw.set(Uw[0], Uw[1]), (0, Cw.d)(ww, this, Uw)
+       })), (0, Cw.h)(ww, "attachShader", (ww => function() {
```

#### 114. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L726-L728` → after: `L726-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L726-L728) · [Before (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L726-L728)

```diff
-           EI = null !== (JI = aI.get(mI)) && void 0 !== JI ? JI : [];
-         return EI.push(pI[1]), aI.set(mI, EI), (0, SI.i)(II, this, pI)
-       })), (0, SI.j)(II, "linkProgram", (II => function() {
+           jw = null !== (Pw = Ow.get(uw)) && void 0 !== Pw ? Pw : [];
+         return jw.push(Fw[1]), Ow.set(uw, jw), (0, Cw.d)(ww, this, Fw)
+       })), (0, Cw.h)(ww, "linkProgram", (ww => function() {
```

#### 115. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L730-L731` → after: `L730-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L730-L731) · [Before (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L730-L731)

```diff
-         const rI = (0, SI.i)(II, this, iI);
-         return DI.L.inProbe || function(II, JI) {
+         const Dw = (0, Cw.d)(ww, this, Uw);
+         return Ew.P.inProbe || function(ww, Pw) {
```

#### 116. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L737) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L737)

```diff
-               YI.lost < SI.c && (YI.lost++, qI(`${JI}${"statusMessage"in II?`: ${String(II.statusMessage)}`:""}`))
+               Jw.lost < Cw.b && (Jw.lost++, nw(`${Pw}${"statusMessage"in ww?`: ${String(ww.statusMessage)}`:""}`))
```

#### 117. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L740-L741` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L740-L741) · [Before (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L740-L741)

```diff
-           DI.L.context ??= II;
-           const mI = null !== (iI = aI.get(JI)) && void 0 !== iI ? iI : [];
+           Ew.P.context ??= ww;
+           const uw = null !== (Uw = Ow.get(Pw)) && void 0 !== Uw ? Uw : [];
```

#### 118. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L746-L747` → after: `L746-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L746-L747) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L746-L747)

```diff
-             const II = null !== (wI = dI.get(uI)) && void 0 !== wI ? wI : "";
-             /\bgl_Position\b/.test(II) ? EI = II : gI = II
+             const ww = null !== (ow = Rw.get(Kw)) && void 0 !== ow ? ow : "";
+             /\bgl_Position\b/.test(ww) ? jw = ww : pw = ww
```

#### 119. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L750-L751` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L750-L751) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L750-L751)

```diff
-             id: (0, DI.N)(JI),
-             name: null !== (pI = null === (rI = DI.D.exec(EI)) || void 0 === rI ? void 0 : rI[1]) && void 0 !== pI ? pI : null,
+             id: (0, Ew.R)(Pw),
+             name: null !== (Fw = null === (Dw = Ew.E.exec(jw)) || void 0 === Dw ? void 0 : Dw[1]) && void 0 !== Fw ? Fw : null,
```

#### 120. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L759) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L759)

```diff
-           if (OI.set(JI, MI), DI.P.push([JI, MI]), null !== MI.terrain) {
+           if (Tw.set(Pw, Lw), Ew.V.push([Pw, Lw]), null !== Lw.terrain) {
```

#### 121. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L762` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L762) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L762)

```diff
-               return null !== (iI = II.getShaderInfoLog(JI)) && void 0 !== iI ? iI : ""
+               return null !== (Uw = ww.getShaderInfoLog(Pw)) && void 0 !== Uw ? Uw : ""
```

#### 122. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L764` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L764) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L764)

```diff
-             JI.length > 0 && hI(`program ${(0,DI.V)(MI)} (${MI.terrain}) shader logs:\n${ZI(JI.join("\n"))}`)
+             Pw.length > 0 && sw(`program ${(0,Ew.bb)(Lw)} (${Lw.terrain}) shader logs:\n${aw(Pw.join("\n"))}`)
```

#### 123. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L767` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L767) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L767)

```diff
-       })), (0, SI.j)(II, "bufferData", (II => function() {
+       })), (0, Cw.h)(ww, "bufferData", (ww => function() {
```

#### 124. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L769-L770` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L769-L770) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L769-L770)

```diff
-         const rI = (0, SI.i)(II, this, iI);
-         if (!DI.L.inProbe) {
+         const Dw = (0, Cw.d)(ww, this, Uw);
+         if (!Ew.P.inProbe) {
```

#### 125. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L774)

```diff
-             const JI = "number" === typeof iI[1] ? null : lI(iI[1], null !== (mI = iI[3]) && void 0 !== mI ? mI : 0, null !== (EI = iI[4]) && void 0 !== EI ? EI : 0);
+             const Pw = "number" === typeof Uw[1] ? null : Xw(Uw[1], null !== (uw = Uw[3]) && void 0 !== uw ? uw : 0, null !== (jw = Uw[4]) && void 0 !== jw ? jw : 0);
```

#### 126. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L776` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L776) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L776)

```diff
-             if (BI(II, "number" === typeof iI[1] ? iI[1] : null !== (gI = null === JI || void 0 === JI ? void 0 : JI.length) && void 0 !== gI ? gI : 0), JI) null === (wI = DI.W.get(II)) || void 0 === wI || wI.bytes.set(JI)
+             if (wP(ww, "number" === typeof Uw[1] ? Uw[1] : null !== (pw = null === Pw || void 0 === Pw ? void 0 : Pw.length) && void 0 !== pw ? pw : 0), Pw) null === (ow = Ew.db.get(ww)) || void 0 === ow || ow.bytes.set(Pw)
```

#### 127. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L780` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L780) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L780)

```diff
-       })), (0, SI.j)(II, "bufferSubData", (II => function() {
+       })), (0, Cw.h)(ww, "bufferSubData", (ww => function() {
```

#### 128. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L782-L783` → after: `L782-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L782-L783) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L782-L783)

```diff
-         const rI = (0, SI.i)(II, this, iI);
-         if (!DI.L.inProbe) {
+         const Dw = (0, Cw.d)(ww, this, Uw);
+         if (!Ew.P.inProbe) {
```

#### 129. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L786-L787` → after: `L786-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L786-L787) · [Before (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L786-L787)

```diff
-             JI = II ? DI.W.get(II) : void 0,
-             pI = lI(iI[2], null !== (mI = iI[3]) && void 0 !== mI ? mI : 0, null !== (EI = iI[4]) && void 0 !== EI ? EI : 0);
+             Pw = ww ? Ew.db.get(ww) : void 0,
+             Fw = Xw(Uw[2], null !== (uw = Uw[3]) && void 0 !== uw ? uw : 0, null !== (jw = Uw[4]) && void 0 !== jw ? jw : 0);
```

#### 130. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L794` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L794) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L794)

```diff
-       })), JI && ((0, SI.j)(II, "copyBufferSubData", (II => function() {
+       })), Pw && ((0, Cw.h)(ww, "copyBufferSubData", (ww => function() {
```

#### 131. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L796-L798` → after: `L796-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L796-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L796-L798) · [Before (L796-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L796-L798)

```diff
-         const rI = (0, SI.i)(II, this, iI);
-         if (!DI.L.inProbe) {
-           const [II, JI, pI, rI, mI] = iI, EI = vI(this, II), gI = vI(this, JI), wI = EI ? DI.W.get(EI) : void 0, MI = gI ? DI.W.get(gI) : void 0;
+         const Dw = (0, Cw.d)(ww, this, Uw);
+         if (!Ew.P.inProbe) {
+           const [ww, Pw, Fw, Dw, uw] = Uw, jw = Nw(this, ww), pw = Nw(this, Pw), ow = jw ? Ew.db.get(jw) : void 0, Lw = pw ? Ew.db.get(pw) : void 0;
```

#### 132. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L802` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L802) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L802)

```diff
-       })), (0, SI.j)(II, "texStorage2D", (II => function() {
+       })), (0, Cw.h)(ww, "texStorage2D", (ww => function() {
```

#### 133. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L804` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L804) · [Before (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L804)

```diff
-         const rI = (0, SI.i)(II, this, iI),
+         const Dw = (0, Cw.d)(ww, this, Uw),
```

#### 134. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L806-L809` → after: `L806-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L806-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L806-L809) · [Before (L806-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L806-L809)

```diff
-         if (!DI.L.inProbe && (mI === DI.o.RGBA32UI || mI === DI.o.RGBA16UI)) {
-           const II = this.getParameter(DI.o.TEXTURE_BINDING_2D),
-             JI = mI === DI.o.RGBA32UI ? 16 : 8;
-           II && (DI.K.set(II, JI), BI(II, EI * gI * JI, EI, gI, JI))
+         if (!Ew.P.inProbe && (uw === Ew.k.RGBA32UI || uw === Ew.k.RGBA16UI)) {
+           const ww = this.getParameter(Ew.k.TEXTURE_BINDING_2D),
+             Pw = uw === Ew.k.RGBA32UI ? 16 : 8;
+           ww && (Ew.M.set(ww, Pw), wP(ww, jw * pw * Pw, jw, pw, Pw))
```

#### 135. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L812` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L812) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L812)

```diff
-       })), (0, SI.j)(II, "texSubImage2D", (II => function() {
+       })), (0, Cw.h)(ww, "texSubImage2D", (ww => function() {
```

#### 136. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L814-L815` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L814-L815) · [Before (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L814-L815)

```diff
-         const rI = (0, SI.i)(II, this, iI);
-         return !DI.L.inProbe && iI.length >= 9 && iI[0] === DI.o.TEXTURE_2D && 0 === iI[1] && function(II, JI) {
+         const Dw = (0, Cw.d)(ww, this, Uw);
+         return !Ew.P.inProbe && Uw.length >= 9 && Uw[0] === Ew.k.TEXTURE_2D && 0 === Uw[1] && function(ww, Pw) {
```

#### 137. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L817-L818` → after: `L817-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L817-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L817-L818) · [Before (L817-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L817-L818)

```diff
-           const pI = II.getParameter(DI.o.TEXTURE_BINDING_2D),
-             rI = pI ? DI.W.get(pI) : void 0;
+           const Fw = ww.getParameter(Ew.k.TEXTURE_BINDING_2D),
+             Dw = Fw ? Ew.db.get(Fw) : void 0;
```

#### 138. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L821` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L821) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L821)

```diff
-           let MI = lI(JI[8], null !== (iI = JI[9]) && void 0 !== iI ? iI : 0);
+           let Lw = Xw(Pw[8], null !== (Uw = Pw[9]) && void 0 !== Uw ? Uw : 0);
```

#### 139. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L823-L824` → after: `L823-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L823-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L823-L824) · [Before (L823-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L823-L824)

```diff
-             const iI = vI(II, DI.o.PIXEL_UNPACK_BUFFER),
-               pI = iI ? DI.W.get(iI) : void 0;
+             const Uw = Nw(ww, Ew.k.PIXEL_UNPACK_BUFFER),
+               Fw = Uw ? Ew.db.get(Uw) : void 0;
```

#### 140. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L828-L830` → after: `L828-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L828-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L828-L830) · [Before (L828-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L828-L830)

```diff
-           const uI = II.getParameter(DI.o.UNPACK_ROW_LENGTH) || gI,
-             xI = II.getParameter(DI.o.UNPACK_SKIP_ROWS),
-             kI = II.getParameter(DI.o.UNPACK_SKIP_PIXELS),
+           const Kw = ww.getParameter(Ew.k.UNPACK_ROW_LENGTH) || pw,
+             tw = ww.getParameter(Ew.k.UNPACK_SKIP_ROWS),
+             ew = ww.getParameter(Ew.k.UNPACK_SKIP_PIXELS),
```

#### 141. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L839` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L839) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L839)

```diff
-       })), (0, SI.j)(II, "copyTexSubImage2D", (II => function() {
+       })), (0, Cw.h)(ww, "copyTexSubImage2D", (ww => function() {
```

#### 142. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L841-L843` → after: `L841-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L841-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L841-L843) · [Before (L841-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L841-L843)

```diff
-         const rI = iI[0] === DI.o.TEXTURE_2D ? this.getParameter(DI.o.TEXTURE_BINDING_2D) : null,
-           mI = rI ? DI.W.get(rI) : void 0;
-         return mI && mI.missed++, (0, SI.i)(II, this, iI)
+         const Dw = Uw[0] === Ew.k.TEXTURE_2D ? this.getParameter(Ew.k.TEXTURE_BINDING_2D) : null,
+           uw = Dw ? Ew.db.get(Dw) : void 0;
+         return uw && uw.missed++, (0, Cw.d)(ww, this, Uw)
```

#### 143. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L845` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L845) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L845)

```diff
-       for (const iI of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, SI.j)(II, iI, (II => function() {
+       for (const Uw of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Cw.h)(ww, Uw, (ww => function() {
```

#### 144. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L847-L848` → after: `L847-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L847-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L847-L848) · [Before (L847-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L847-L848)

```diff
-         const mI = (0, SI.i)(II, this, pI);
-         return DI.L.inProbe || rJ(this, iI, pI), mI
+         const uw = (0, Cw.d)(ww, this, Fw);
+         return Ew.P.inProbe || uP(this, Uw, Fw), uw
```

#### 145. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L850)

```diff
-       (0, SI.j)(II, "getExtension", (II => function() {
+       (0, Cw.h)(ww, "getExtension", (ww => function() {
```

#### 146. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L852` → after: `L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L852) · [Before (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L852)

```diff
-         const rI = (0, SI.i)(II, this, iI);
+         const Dw = (0, Cw.d)(ww, this, Uw);
```

#### 147. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L864-L865` → after: `L864-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L864-L865) · [Before (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L864-L865)

```diff
-               const gI = (0, SI.i)(JI, iI, mI);
-               return DI.L.inProbe || rJ(II, rI, mI), gI
+               const pw = (0, Cw.d)(Pw, Uw, uw);
+               return Ew.P.inProbe || uP(ww, Dw, uw), pw
```

#### 148. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L873` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L873) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L873)

```diff
-       QI[II] += pI, UI < 32 && JI.bytes.length >= 1 << 20 && (UI++, hI(`upload ${II} #${JI.id} +${iI} ${pI} B`))
+       rw[ww] += Fw, Iw < 32 && Pw.bytes.length >= 1 << 20 && (Iw++, sw(`upload ${ww} #${Pw.id} +${Uw} ${Fw} B`))
```

#### 149. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L885-L886` → after: `L885-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L885-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L885-L886) · [Before (L885-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L885-L886)

```diff
-       const rI = II.getProgramParameter(JI, DI.o.LINK_STATUS),
-         mI = (null !== (pI = II.getProgramInfoLog(JI)) && void 0 !== pI ? pI : "").trim();
+       const Dw = ww.getProgramParameter(Pw, Ew.k.LINK_STATUS),
+         uw = (null !== (Fw = ww.getProgramInfoLog(Pw)) && void 0 !== Fw ? Fw : "").trim();
```

#### 150. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L888)

```diff
-       null === iI.terrain && rI || (qI(`program ${(0,DI.V)(iI)} ${null!==(EI=iI.terrain)&&void 0!==EI?EI:"other"} link ${rI?"ok":"FAILED"}${mI?`: ${ZI(mI,300)}`:""}`), mI && hI(`program ${(0,DI.V)(iI)} link log:\n${ZI(mI)}`))
+       null === Uw.terrain && Dw || (nw(`program ${(0,Ew.bb)(Uw)} ${null!==(jw=Uw.terrain)&&void 0!==jw?jw:"other"} link ${Dw?"ok":"FAILED"}${uw?`: ${aw(uw,300)}`:""}`), uw && sw(`program ${(0,Ew.bb)(Uw)} link log:\n${aw(uw)}`))
```

#### 151. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L893` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L893) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L893)

```diff
-       const rI = II.getParameter(DI.o.CURRENT_PROGRAM),
+       const Dw = ww.getParameter(Ew.k.CURRENT_PROGRAM),
```

#### 152. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L896` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L896) · [Before (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L896)

```diff
-       const EI = null !== (pI = mI.terrain) && void 0 !== pI ? pI : "other",
+       const jw = null !== (Fw = uw.terrain) && void 0 !== Fw ? Fw : "other",
```

#### 153. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L898` → after: `L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L898) · [Before (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L898)

```diff
-           Lk: gI,
+           Le: pw,
```

#### 154. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L904` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L904) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L904)

```diff
-                 Lk: [
+                 Le: [
```

#### 155. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L911` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L911) · [Before (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L911)

```diff
-                 Lk: [
+                 Le: [
```

#### 156. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L917` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L917) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L917)

```diff
-                 Lk: [
+                 Le: [
```

#### 157. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L924)

```diff
-                 Lk: [
+                 Le: [
```

#### 158. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L936` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L936) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L936)

```diff
-                 Lk: mI,
+                 Le: uw,
```

#### 159. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L942) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L942)

```diff
-                 Lk: [], instances: 0
+                 Le: [], instances: 0
```

#### 160. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L946) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L946)

```diff
-         MI = "inst" === mI.terrain ? wI : gI.reduce(((II, JI) => {
+         Lw = "inst" === uw.terrain ? ow : pw.reduce(((ww, Pw) => {
```

#### 161. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L951` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L951) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L951)

```diff
-       if (DI.L.context = II, !mI.firstDraw) {
+       if (Ew.P.context = ww, !uw.firstDraw) {
```

#### 162. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L954) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L954)

```diff
-           const iI = II.getParameter(DI.o.DEPTH_FUNC),
+           const Uw = ww.getParameter(Ew.k.DEPTH_FUNC),
```

#### 163. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L964) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L964)

```diff
-           if ("DRAW_FRAMEBUFFER" in II && II.getParameter(DI.o.DRAW_FRAMEBUFFER_BINDING)) {
+           if ("DRAW_FRAMEBUFFER" in ww && ww.getParameter(Ew.k.DRAW_FRAMEBUFFER_BINDING)) {
```

#### 164. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L966` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L966) · [Before (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L966)

```diff
-             rI = JI.getFramebufferAttachmentParameter(DI.o.DRAW_FRAMEBUFFER, DI.o.DEPTH_ATTACHMENT, DI.o.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(JI.getFramebufferAttachmentParameter(DI.o.DRAW_FRAMEBUFFER,DI.o.DEPTH_ATTACHMENT,DI.o.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE)) … [truncated]
+             Dw = Pw.getFramebufferAttachmentParameter(Ew.k.DRAW_FRAMEBUFFER, Ew.k.DEPTH_ATTACHMENT, Ew.k.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(Pw.getFramebufferAttachmentParameter(Ew.k.DRAW_FRAMEBUFFER,Ew.k.DEPTH_ATTACHMENT,Ew.k.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE)) … [truncated]
```

#### 165. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L968-L969` → after: `L968-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L968-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L968-L969) · [Before (L968-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L968-L969)

```diff
-           const mI = II.getParameter(DI.o.DEPTH_CLEAR_VALUE);
-           return `depth ${null!==(JI=pI[iI])&&void 0!==JI?JI:`0x${iI.toString(16)}`} clear ${mI}${516===iI||518===iI?" (reverse-Z)":""}, samples ${String(II.getParameter(DI.o.SAMPLES))}, ${rI}`
+           const uw = ww.getParameter(Ew.k.DEPTH_CLEAR_VALUE);
+           return `depth ${null!==(Pw=Fw[Uw])&&void 0!==Pw?Pw:`0x${Uw.toString(16)}`} clear ${uw}${516===Uw||518===Uw?" (reverse-Z)":""}, samples ${String(ww.getParameter(Ew.k.SAMPLES))}, ${Dw}`
```

#### 166. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L972) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L972)

```diff
-         iI !== DI.o.NO_ERROR && YI.gl < SI.c && (YI.gl++, qI(`GL error 0x${iI.toString(16)} after program ${(0,DI.V)(mI)}'s first terrain draw (${JI})`))
+         Uw !== Ew.k.NO_ERROR && Jw.gl < Cw.b && (Jw.gl++, nw(`GL error 0x${Uw.toString(16)} after program ${(0,Ew.bb)(uw)}'s first terrain draw (${Pw})`))
```

#### 167. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L974-L975` → after: `L974-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L974-L975) · [Before (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L974-L975)

```diff
-       const uI = DI.L.pendingCheck;
-       null !== uI && (uI.terrainDraws++, uI.draws.length < SI.e && KI(II, rI, mI, JI, gI, wI))
+       const Kw = Ew.P.pendingCheck;
+       null !== Kw && (Kw.terrainDraws++, Kw.draws.length < Cw.c && Aw(ww, Dw, uw, Pw, pw, ow))
```

#### 168. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L979-L980` → after: `L979-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L979-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L979-L980) · [Before (L979-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L979-L980)

```diff
-     var gJ = iI(7020),
-       wJ = iI(7676);
+     var oP = Uw(6933),
+       LP = Uw(7594);
```

#### 169. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1009-L1011` → after: `L1009-L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1009-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1009-L1011) · [Before (L1009-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1009-L1011)

```diff
-       const iI = null !== II && void 0 !== II ? II : {},
-         pI = null !== JI && void 0 !== JI ? JI : Object.keys(Object.getPrototypeOf(iI)).concat(Object.keys(iI));
-       return [...new Set(pI)].filter((II => "number" === typeof iI[II])).map((II => `${II} ${String(iI[II])}`)).join(", ")
+       const Uw = null !== ww && void 0 !== ww ? ww : {},
+         Fw = null !== Pw && void 0 !== Pw ? Pw : Object.keys(Object.getPrototypeOf(Uw)).concat(Object.keys(Uw));
+       return [...new Set(Fw)].filter((ww => "number" === typeof Uw[ww])).map((ww => `${ww} ${String(Uw[ww])}`)).join(", ")
```

#### 170. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1016` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1016) · [Before (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1016)

```diff
-       const pI = null !== (iI = JI.vertex) && void 0 !== iI ? iI : {};
+       const Fw = null !== (Uw = Pw.vertex) && void 0 !== Uw ? Uw : {};
```

#### 171. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1019` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1019) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1019)

```diff
-         const iI = String(null !== (rI = pI.entryPoint) && void 0 !== rI ? rI : "");
+         const Uw = String(null !== (Dw = Fw.entryPoint) && void 0 !== Dw ? Dw : "");
```

#### 172. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1023-L1026` → after: `L1023-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1023-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1023-L1026) · [Before (L1023-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1023-L1026)

```diff
-           const II = null !== (mI = JI.depthStencil) && void 0 !== mI ? mI : {},
-             pI = null !== (EI = JI.multisample) && void 0 !== EI ? EI : {},
-             rI = String(null !== (gI = II.depthCompare) && void 0 !== gI ? gI : "");
-           qI(`WebGPU terrain pipeline ${iI}: depth ${String(null!==(wI=II.format)&&void 0!==wI?wI:"none")} ${rI}${rI.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(MI=pI.count)&&void 0!==MI?MI:1)}`)
+           const ww = null !== (uw = Pw.depthStencil) && void 0 !== uw ? uw : {},
+             Fw = null !== (jw = Pw.multisample) && void 0 !== jw ? jw : {},
+             Dw = String(null !== (pw = ww.depthCompare) && void 0 !== pw ? pw : "");
+           nw(`WebGPU terrain pipeline ${Uw}: depth ${String(null!==(ow=ww.format)&&void 0!==ow?ow:"none")} ${Dw}${Dw.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Lw=Fw.count)&&void 0!==Lw?Lw:1)}`)
```

#### 173. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1032` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1032) · [Before (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1032)

```diff
-       (0, SI.j)(II, "setPipeline", (II => function() {
+       (0, Cw.h)(ww, "setPipeline", (ww => function() {
```

#### 174. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1034` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1034) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1034)

```diff
-         return eJ.set(this, iI[0]), (0, SI.i)(II, this, iI)
+         return hP.set(this, Uw[0]), (0, Cw.d)(ww, this, Uw)
```

#### 175. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1036` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1036) · [Before (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1036)

```diff
-       for (const JI of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, SI.j)(II, JI, (II => function() {
+       for (const Pw of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Cw.h)(ww, Pw, (ww => function() {
```

#### 176. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1040` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1040) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1040)

```diff
-         return void 0 !== pI && cJ(JI, pI, mI), (0, SI.i)(II, this, mI)
+         return void 0 !== Fw && HP(Pw, Fw, uw), (0, Cw.d)(ww, this, uw)
```

#### 177. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1046-L1047` → after: `L1046-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1046-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1046-L1047) · [Before (L1046-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1046-L1047)

```diff
-       (HJ.draws++, "draw" === II || "drawIndexed" === II) && (HJ.faces += iI[0] * (null !== (pI = iI[1]) && void 0 !== pI ? pI : 1) / 6);
-       if (null !== XJ && XJ.length < SI.e) {
+       (nP.draws++, "draw" === ww || "drawIndexed" === ww) && (nP.faces += Uw[0] * (null !== (Fw = Uw[1]) && void 0 !== Fw ? Fw : 1) / 6);
+       if (null !== WP && WP.length < Cw.c) {
```

#### 178. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1050` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1050) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1050)

```diff
-           return `${JI} ${String(null!==rI&&void 0!==rI?rI:"instances"===JI?1:0)}`
+           return `${Pw} ${String(null!==Dw&&void 0!==Dw?Dw:"instances"===Pw?1:0)}`
```

#### 179. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1052` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1052) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1052)

```diff
-         XJ.push(`  ${JI} ${II} ${pI.join(" ")}`)
+         WP.push(`  ${Pw} ${ww} ${Fw.join(" ")}`)
```

#### 180. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1058` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1058) · [Before (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1058)

```diff
-       uJ = !0, (0, SI.j)(qJ("GPU"), "requestAdapter", (II => function() {
+       tP = !0, (0, Cw.h)(sP("GPU"), "requestAdapter", (ww => function() {
```

#### 181. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1060` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1060) · [Before (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1060)

```diff
-         return (0, SI.i)(II, this, iI).then((II => {
+         return (0, Cw.d)(ww, this, Uw).then((ww => {
```

#### 182. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1064-L1066` → after: `L1064-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1064-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1064-L1066) · [Before (L1064-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1064-L1066)

```diff
-             const iI = null !== (JI = II.info) && void 0 !== JI ? JI : {};
-             qI(`WebGPU adapter ${["vendor","architecture","device","description"].map((II=>{var JI;return`${II} "${String(null!==(JI=iI[II])&&void 0!==JI?JI:"")}"`})).join(" ")}${II.isFallbackAdapter?" (fallback)":""}`), qI(`WebGPU adapter features ${hJ(II.features)}`), qI(`WebGP … [truncated]
-           }(II) : qI(`WebGPU requestAdapter(${JSON.stringify(null!==(JI=iI[0])&&void 0!==JI?JI:{})}) gave none`);
+             const Uw = null !== (Pw = ww.info) && void 0 !== Pw ? Pw : {};
+             nw(`WebGPU adapter ${["vendor","architecture","device","description"].map((ww=>{var Pw;return`${ww} "${String(null!==(Pw=Uw[ww])&&void 0!==Pw?Pw:"")}"`})).join(" ")}${ww.isFallbackAdapter?" (fallback)":""}`), nw(`WebGPU adapter features ${aP(ww.features)}`), nw(`WebGP … [truncated]
+           }(ww) : nw(`WebGPU requestAdapter(${JSON.stringify(null!==(Pw=Uw[0])&&void 0!==Pw?Pw:{})}) gave none`);
```

#### 183. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1069) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1069)

```diff
-       })), (0, SI.j)(qJ("GPUAdapter"), "requestDevice", (II => function() {
+       })), (0, Cw.h)(sP("GPUAdapter"), "requestDevice", (ww => function() {
```

#### 184. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1071-L1073` → after: `L1071-L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1071-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1071-L1073) · [Before (L1071-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1071-L1073)

```diff
-         return (0, SI.i)(II, this, iI).then((II => (function(II) {
-           qI(`WebGPU device features ${hJ(II.features)}`), qI(`WebGPU device limits ${ZJ(II.limits,MJ)}`), II.addEventListener("uncapturederror", (II => {
-             if (PJ.uncaptured < SI.c) {
+         return (0, Cw.d)(ww, this, Uw).then((ww => (function(ww) {
+           nw(`WebGPU device features ${aP(ww.features)}`), nw(`WebGPU device limits ${AP(ww.limits,KP)}`), ww.addEventListener("uncapturederror", (ww => {
+             if (EP.uncaptured < Cw.b) {
```

#### 185. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1077` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1077) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1077)

```diff
-               qI(`WebGPU uncaptured ${null!==(JI=null===rI||void 0===rI||null===(iI=rI.constructor)||void 0===iI?void 0:iI.name)&&void 0!==JI?JI:"error"}: ${ZI(String(null!==(pI=null===rI||void 0===rI?void 0:rI.message)&&void 0!==pI?pI:""),600)}`)
+               nw(`WebGPU uncaptured ${null!==(Pw=null===Dw||void 0===Dw||null===(Uw=Dw.constructor)||void 0===Uw?void 0:Uw.name)&&void 0!==Pw?Pw:"error"}: ${aw(String(null!==(Fw=null===Dw||void 0===Dw?void 0:Dw.message)&&void 0!==Fw?Fw:""),600)}`)
```

#### 186. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1083` → after: `L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1083) · [Before (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1083)

```diff
-             qI(`WebGPU device lost (${String(II.reason)}): ${ZI(String(null!==(JI=II.message)&&void 0!==JI?JI:""),600)}`)
+             nw(`WebGPU device lost (${String(ww.reason)}): ${aw(String(null!==(Pw=ww.message)&&void 0!==Pw?Pw:""),600)}`)
```

#### 187. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1086` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1086) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1086)

```diff
-           throw qI(`WebGPU requestDevice failed: ${String(II)}`), II
+           throw nw(`WebGPU requestDevice failed: ${String(ww)}`), ww
```

#### 188. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1090` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1090) · [Before (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1090)

```diff
-       (0, SI.j)(II, "createShaderModule", (II => function() {
+       (0, Cw.h)(ww, "createShaderModule", (ww => function() {
```

#### 189. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1092` → after: `L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1092) · [Before (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1092)

```diff
-         const EI = (0, SI.i)(II, this, rI);
+         const jw = (0, Cw.d)(ww, this, Dw);
```

#### 190. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1102` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1102) · [Before (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1102)

```diff
-               JI[String(iI.type)] = (null !== (pI = JI[String(iI.type)]) && void 0 !== pI ? pI : 0) + 1
+               Pw[String(Uw.type)] = (null !== (Fw = Pw[String(Uw.type)]) && void 0 !== Fw ? Fw : 0) + 1
```

#### 191. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1104-L1105` → after: `L1104-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1104-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1104-L1105) · [Before (L1104-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1104-L1105)

```diff
-             const rI = II.messages.map((II => `${String(II.type)} ${String(II.lineNum)}:${String(II.linePos)} ${String(II.message)}`)).join("\n");
-             PJ.compile < SI.c && (PJ.compile++, qI(`WebGPU ${iI?"terrain ":""}shader module compiled: ${JSON.stringify(JI)}${rI?` first: ${ZI(rI.split("\n")[0],300)}`:""}`)), rI && hI(`WebGPU shader module messages:\n${ZI(rI)}`)
+             const Dw = ww.messages.map((ww => `${String(ww.type)} ${String(ww.lineNum)}:${String(ww.linePos)} ${String(ww.message)}`)).join("\n");
+             EP.compile < Cw.b && (EP.compile++, nw(`WebGPU ${Uw?"terrain ":""}shader module compiled: ${JSON.stringify(Pw)}${Dw?` first: ${aw(Dw.split("\n")[0],300)}`:""}`)), Dw && sw(`WebGPU shader module messages:\n${aw(Dw)}`)
```

#### 192. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1107-L1108` → after: `L1107-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1107-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1107-L1108) · [Before (L1107-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1107-L1108)

```diff
-         }(EI, String(null !== (JI = (null !== (iI = rI[0]) && void 0 !== iI ? iI : {}).code) && void 0 !== JI ? JI : "")), EI
-       })), (0, SI.j)(II, "createRenderPipeline", (II => function() {
+         }(jw, String(null !== (Pw = (null !== (Uw = Dw[0]) && void 0 !== Uw ? Uw : {}).code) && void 0 !== Pw ? Pw : "")), jw
+       })), (0, Cw.h)(ww, "createRenderPipeline", (ww => function() {
```

#### 193. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1110-L1112` → after: `L1110-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1110-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1110-L1112) · [Before (L1110-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1110-L1112)

```diff
-         const mI = (0, SI.i)(II, this, pI);
-         return KJ(mI, null !== (JI = pI[0]) && void 0 !== JI ? JI : {}), mI
-       })), (0, SI.j)(II, "createRenderPipelineAsync", (II => function() {
+         const uw = (0, Cw.d)(ww, this, Fw);
+         return lP(uw, null !== (Pw = Fw[0]) && void 0 !== Pw ? Pw : {}), uw
+       })), (0, Cw.h)(ww, "createRenderPipelineAsync", (ww => function() {
```

#### 194. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1114)

```diff
-         return (0, SI.i)(II, this, iI).then((II => {
+         return (0, Cw.d)(ww, this, Uw).then((ww => {
```

#### 195. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1116` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1116) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1116)

```diff
-           return KJ(II, null !== (JI = iI[0]) && void 0 !== JI ? JI : {}), II
+           return lP(ww, null !== (Pw = Uw[0]) && void 0 !== Pw ? Pw : {}), ww
```

#### 196. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1121` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1121) · [Before (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1121)

```diff
-             if (PJ.rejected >= SI.c) return;
+             if (EP.rejected >= Cw.b) return;
```

#### 197. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1126-L1128` → after: `L1126-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1126-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1126-L1128) · [Before (L1126-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1126-L1128)

```diff
-             } = null !== JI && void 0 !== JI ? JI : {}, gI = String(null !== (iI = (null !== (pI = II.vertex) && void 0 !== pI ? pI : {}).entryPoint) && void 0 !== iI ? iI : "");
-             qI(`WebGPU pipeline "${String(null!==(rI=II.label)&&void 0!==rI?rI:"")}" ${gI} rejected (${String(null!==mI&&void 0!==mI?mI:"no reason")}): ${ZI(String(null!==EI&&void 0!==EI?EI:JI),600)}`)
-           }(null !== (JI = iI[0]) && void 0 !== JI ? JI : {}, II), II
+             } = null !== Pw && void 0 !== Pw ? Pw : {}, pw = String(null !== (Uw = (null !== (Fw = ww.vertex) && void 0 !== Fw ? Fw : {}).entryPoint) && void 0 !== Uw ? Uw : "");
+             nw(`WebGPU pipeline "${String(null!==(Dw=ww.label)&&void 0!==Dw?Dw:"")}" ${pw} rejected (${String(null!==uw&&void 0!==uw?uw:"no reason")}): ${aw(String(null!==jw&&void 0!==jw?jw:Pw),600)}`)
+           }(null !== (Pw = Uw[0]) && void 0 !== Pw ? Pw : {}, ww), ww
```

#### 198. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1130` → after: `L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1130) · [Before (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1130)

```diff
-       })), (0, SI.j)(qJ("GPUCanvasContext"), "configure", (II => function() {
+       })), (0, Cw.h)(sP("GPUCanvasContext"), "configure", (ww => function() {
```

#### 199. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1132` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1132) · [Before (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1132)

```diff
-         const mI = null !== (JI = pI[0]) && void 0 !== JI ? JI : {};
+         const uw = null !== (Pw = Fw[0]) && void 0 !== Pw ? Pw : {};
```

#### 200. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1134-L1135` → after: `L1134-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1134-L1135) · [Before (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1134-L1135)

```diff
-         DJ++ < 3 && qI(`WebGPU canvas ${String(mI.format)} ${String(null!==(EI=mI.colorSpace)&&void 0!==EI?EI:"srgb")} alpha ${String(null!==(gI=mI.alphaMode)&&void 0!==gI?gI:"opaque")}`);
-         return (0, SI.i)(II, this, pI)
+         ZP++ < 3 && nw(`WebGPU canvas ${String(uw.format)} ${String(null!==(jw=uw.colorSpace)&&void 0!==jw?jw:"srgb")} alpha ${String(null!==(pw=uw.alphaMode)&&void 0!==pw?pw:"opaque")}`);
+         return (0, Cw.d)(ww, this, Fw)
```

#### 201. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1161-L1163` → after: `L1161-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1161-L1163) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1161-L1163)

```diff
-         faceCull: "0" === (0, mI.n)("faceCull") ? "0" : "1",
-         adrenoProbe: null !== (II = (0, mI.n)("adrenoProbe")) && void 0 !== II ? II : ""
-       }), qI("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), TI || "undefined" === typeof window || (TI = !0, "undefined" !== typeof WebGL2RenderingContext && IJ(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
+         faceCull: "0" === (0, uw.k)("faceCull") ? "0" : "1",
+         adrenoProbe: null !== (ww = (0, uw.k)("adrenoProbe")) && void 0 !== ww ? ww : ""
+       }), nw("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), yw || "undefined" === typeof window || (yw = !0, "undefined" !== typeof WebGL2RenderingContext && PP(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
```

#### 202. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1170-L1172` → after: `L1170-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1170-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1170-L1172) · [Before (L1170-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1170-L1172)

```diff
-       SJ(), bJ = null !== (JI = null === II || void 0 === II ? void 0 : II.backend) && void 0 !== JI ? JI : null;
-       const pI = `, renderer param ${null!==(iI=(0,mI.n)("renderer"))&&void 0!==iI?iI:"none"}, faceCull ${"0"===GJ.faceCull?"off (whole parts)":"on"}, adrenoProbe ${GJ.adrenoProbe||"none"}`;
-       qI(`${(0,wJ.c)(II)}${null===II?"":pI}`)
+       yP(), YP = null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.backend) && void 0 !== Pw ? Pw : null;
+       const Fw = `, renderer param ${null!==(Uw=(0,uw.k)("renderer"))&&void 0!==Uw?Uw:"none"}, faceCull ${"0"===iP.faceCull?"off (whole parts)":"on"}, adrenoProbe ${iP.adrenoProbe||"none"}`;
+       nw(`${(0,LP.b)(ww)}${null===ww?"":Fw}`)
```

#### 203. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1177` → after: `L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1177) · [Before (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1177)

```diff
-         JI = aJ(tJ, CJ, FJ).then((JI => RJ(`${Math.round((performance.now()-II)/1e3)} s after playable${JI?"":", no terrain drawn yet"}`)));
+         Pw = cP(CP, MP, mP).then((Pw => VP(`${Math.round((performance.now()-ww)/1e3)} s after playable${Pw?"":", no terrain drawn yet"}`)));
```

#### 204. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1183-L1184` → after: `L1183-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1183-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1183-L1184) · [Before (L1183-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1183-L1184)

```diff
-       const rI = (0, pI.c)(iI).then((() => !1));
-       return await (0, pI.c)(JI), Promise.race([II.then((() => !0)), rI])
+       const Dw = (0, Fw.d)(Uw).then((() => !1));
+       return await (0, Fw.d)(Pw), Promise.race([ww.then((() => !0)), Dw])
```

#### 205. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1196-L1197` → after: `L1196-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1196-L1197) · [Before (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1196-L1197)

```diff
-       (jJ = !0, qI(`renderer caps ${null!==(II=GJ.caps)&&void 0!==II?II:"(not noted)"}; terrain fetch ${null!==(JI=GJ.fetch)&&void 0!==JI?JI:"(not noted)"}`), GJ.adrenoProbe) && qI(`adrenoProbe ${GJ.adrenoProbe} asked; in force (storage fetch only): ${null!==(iI=GJ.probe)&&void 0 … [truncated]
-       const pI = DI.L.context;
+       (kP = !0, nw(`renderer caps ${null!==(ww=iP.caps)&&void 0!==ww?ww:"(not noted)"}; terrain fetch ${null!==(Pw=iP.fetch)&&void 0!==Pw?Pw:"(not noted)"}`), iP.adrenoProbe) && nw(`adrenoProbe ${iP.adrenoProbe} asked; in force (storage fetch only): ${null!==(Uw=iP.probe)&&void 0 … [truncated]
+       const Fw = Ew.P.context;
```

#### 206. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1205` → after: `L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1205) · [Before (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1205)

```diff
-             iI.push(`GL ${String(II.getParameter(II.VERSION))} | ${String(II.getParameter(II.SHADING_LANGUAGE_VERSION))} | ${String(II.getParameter(II.VENDOR))} / ${String(II.getParameter(II.RENDERER))}`), iI.push(`GL unmasked ${rI} / ${mI}`);
+             Uw.push(`GL ${String(ww.getParameter(ww.VERSION))} | ${String(ww.getParameter(ww.SHADING_LANGUAGE_VERSION))} | ${String(ww.getParameter(ww.VENDOR))} / ${String(ww.getParameter(ww.RENDERER))}`), Uw.push(`GL unmasked ${Dw} / ${uw}`);
```

#### 207. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1215` → after: `L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1215) · [Before (L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1215)

```diff
-             "MAX_UNIFORM_BLOCK_SIZE" in II && EI.push(["MAX_UNIFORM_BLOCK_SIZE", II.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", II.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", II.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", II.MAX_TRANSFORM_FEEDBACK_I … [truncated]
+             "MAX_UNIFORM_BLOCK_SIZE" in ww && jw.push(["MAX_UNIFORM_BLOCK_SIZE", ww.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ww.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ww.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ww.MAX_TRANSFORM_FEEDBACK_I … [truncated]
```

#### 208. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1219` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1219) · [Before (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1219)

```diff
-               return `${iI} highp float ${pI?`${pI.rangeMin}/${pI.rangeMax}/${pI.precision}`:"?"} int ${rI?`${rI.rangeMin}/${rI.rangeMax}/${rI.precision}`:"?"}`
+               return `${Uw} highp float ${Fw?`${Fw.rangeMin}/${Fw.rangeMax}/${Fw.precision}`:"?"} int ${Dw?`${Dw.rangeMin}/${Dw.rangeMax}/${Dw.precision}`:"?"}`
```

#### 209. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1221` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1221) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1221)

```diff
-             iI.push(`GL precision ${gI(II.VERTEX_SHADER,"VS")}, ${gI(II.FRAGMENT_SHADER,"FS")}`);
+             Uw.push(`GL precision ${pw(ww.VERTEX_SHADER,"VS")}, ${pw(ww.FRAGMENT_SHADER,"FS")}`);
```

#### 210. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1223` → after: `L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1223) · [Before (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1223)

```diff
-             return iI.push(`GL context ${JSON.stringify(wI)} drawingBuffer ${II.drawingBufferWidth}x${II.drawingBufferHeight}${"drawingBufferFormat"in II?` format 0x${Number(II.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in II?` ${String(II.drawingBufferColo … [truncated]
+             return Uw.push(`GL context ${JSON.stringify(ow)} drawingBuffer ${ww.drawingBufferWidth}x${ww.drawingBufferHeight}${"drawingBufferFormat"in ww?` format 0x${Number(ww.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ww?` ${String(ww.drawingBufferColo … [truncated]
```

#### 211. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1226` → after: `L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1226) · [Before (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1226)

```diff
-           if (!DI.L.context) return;
+           if (!Ew.P.context) return;
```

#### 212. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1229-L1230` → after: `L1229-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1229-L1230) · [Before (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1229-L1230)

```diff
-           for (const [iI, pI] of DI.P) !pI.gl.isContextLost() && pI.gl.isProgram(iI) && (JI++, pJ(pI.gl, iI, pI), null !== pI.terrain && II++);
-           qI(`programs: ${JI} live of ${DI.P.length} linked, ${II} packed terrain; CPU page copies ${Math.round(DI.L.shadowBytes/1048576)} MiB (${DI.L.uncopied} over budget)`)
+           for (const [Uw, Fw] of Ew.V) !Fw.gl.isContextLost() && Fw.gl.isProgram(Uw) && (Pw++, DP(Fw.gl, Uw, Fw), null !== Fw.terrain && ww++);
+           nw(`programs: ${Pw} live of ${Ew.V.length} linked, ${ww} packed terrain; CPU page copies ${Math.round(Ew.P.shadowBytes/1048576)} MiB (${Ew.P.uncopied} over budget)`)
```

#### 213. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1243` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1243) · [Before (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1243)

```diff
-                 XJ = null, qI(`WebGPU draw ranges (${II}): ${JI.length} terrain draws recorded in a second (first ${SI.e}; bundles replay without new ones)`);
+                 WP = null, nw(`WebGPU draw ranges (${ww}): ${Pw.length} terrain draws recorded in a second (first ${Cw.c}; bundles replay without new ones)`);
```

#### 214. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1249` → after: `L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1249) · [Before (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1249)

```diff
-             if (await (0, gJ.j)(GJ, "slotCheck", ["1"], AJ, VJ), "1" === GJ.slotCheck) return void qI(`slot check: no answer in ${AJ} ms (only the storage fetch has one; a later answer logs on its own)`);
+             if (await (0, oP.j)(iP, "slotCheck", ["1"], BP, zP), "1" === iP.slotCheck) return void nw(`slot check: no answer in ${BP} ms (only the storage fetch has one; a later answer logs on its own)`);
```

#### 215. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1252` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1252) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1252)

```diff
-         qI(`check (${II}) done: bloxdDebug.save() downloads it all`)
+         nw(`check (${ww}) done: bloxdDebug.save() downloads it all`)
```

#### 216. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1254) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1254)

```diff
-         qI(`check (${II}) failed: ${String(JI)}`)
+         nw(`check (${ww}) failed: ${String(Pw)}`)
```

#### 217. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1298-L1299` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1298-L1299) · [Before (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1298-L1299)

```diff
-       const rI = "webgpu" === bJ ? [`terrain ${II(JI.draws)} draws ${II(JI.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((II => iI[II].draws > 0)).map((JI => `${JI} ${II(iI[JI].draws)} draws ${II(iI[JI].faces)} faces a frame`));
-       qI(`${fJ} frames: ${rI.join(", ")||"no draws"}; uploaded ${Math.round(pI.buffer/1024)} KiB to buffers, ${Math.round(pI.texture/1024)} KiB to data textures`), fJ = 0
+       const Dw = "webgpu" === YP ? [`terrain ${ww(Pw.draws)} draws ${ww(Pw.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ww => Uw[ww].draws > 0)).map((Pw => `${Pw} ${ww(Uw[Pw].draws)} draws ${ww(Uw[Pw].faces)} faces a frame`));
+       nw(`${GP} frames: ${Dw.join(", ")||"no draws"}; uploaded ${Math.round(Fw.buffer/1024)} KiB to buffers, ${Math.round(Fw.texture/1024)} KiB to data textures`), GP = 0
```

#### 218. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1302) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1302)

```diff
-   7666: (II, JI, iI) => {
+   7578: (ww, Pw, Uw) => {
```

#### 219. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1306-L1308` → after: `L1305-L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1305-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1305-L1306) · [Before (L1306-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1306-L1308)

```diff
-       C: () => eI,
-       D: () => LI,
-       G: () => EI,
+       E: () => Zw,
+       H: () => jw,
```

#### 220. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1310-L1312` → after: `L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1308) · [Before (L1310-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1310-L1312)

```diff
-       K: () => hI,
-       L: () => ZI,
-       N: () => cI,
+       M: () => sw,
```

#### 221. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1316-L1318` → after: `L1312-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1312-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1312-L1317) · [Before (L1316-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1316-L1318)

```diff
-       W: () => qI,
-       c: () => wI,
-       g: () => MI,
+       Z: () => uw,
+       bb: () => gw,
+       d: () => ow,
+       db: () => nw,
+       h: () => Lw,
+       i: () => Kw,
```

#### 222. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1321` → after: `L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1320) · [Before (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1321)

```diff
-       s: () => DI,
+       r: () => pw,
```

#### 223. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1323` → after: `L1322-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1322-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1322-L1323) · [Before (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1323)

```diff
-       w: () => xI
+       x: () => ew,
+       z: () => Dw
```

#### 224. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1408` → after: `L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1408) · [Before (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1408)

```diff
-       return II.replace(`\nvec3 ${rI} = vec3(0);\n`, `\nout vec3 ${rI};\n`)
+       return ww.replace(`\nvec3 ${Dw} = vec3(0);\n`, `\nout vec3 ${Dw};\n`)
```

#### 225. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1423` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1423) · [Before (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1423)

```diff
-       return null === II.name ? `#${II.id}` : `#${II.id} ${II.name}`
+       return null === ww.name ? `#${ww.id}` : `#${ww.id} ${ww.name}`
```

#### 226. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1444` → after: `L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1444) · [Before (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1444)

```diff
-   7668: (II, JI, iI) => {
+   7584: (ww, Pw, Uw) => {
```

#### 227. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1447-L1449` → after: `L1448-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1448-L1449) · [Before (L1447-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1447-L1449)

```diff
-       e: () => mI,
-       i: () => EI,
-       j: () => gI
+       d: () => jw,
+       h: () => pw
```

#### 228. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1451` → after: `L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1451) · [Before (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1451)

```diff
-     var pI = iI(7672);
+     var Fw = Uw(7592);
```

#### 229. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1461` → after: `L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1461) · [Before (L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1461)

```diff
-         II[JI] = mI, (0, pI.k)(mI, rI)
+         ww[Pw] = uw, (0, Fw.i)(uw, Dw)
```

#### 230. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1465` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1465) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1465)

```diff
-   7676: (II, JI, iI) => {
+   7594: (ww, Pw, Uw) => {
```

#### 231. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1468-L1469` → after: `L1468-L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1468-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1468-L1469) · [Before (L1468-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1468-L1469)

```diff
-       const JI = II.adapter ? `${II.adapter.vendor}/${II.adapter.architecture}` : "none";
-       return `backend ${II.backend}: reason ${II.reason}, source ${II.source}, adapter ${JI}`
+       const Pw = ww.adapter ? `${ww.adapter.vendor}/${ww.adapter.architecture}` : "none";
+       return `backend ${ww.backend}: reason ${ww.reason}, source ${ww.source}, adapter ${Pw}`
```

#### 232. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderDebug.js#L1472) · [Before (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderDebug.js#L1472)

```diff
-       c: () => pI
+       b: () => Fw
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderLite.js` (kqlyxh.90a31328 → awn0ps.888c7eee)

- **File**: `bundles/bloxd.io/chunks/js/renderLite.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070)

#### 1. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L4)

```diff
-   57148: (II, JI, iI) => {
+   56401: (ww, Pw, Uw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L8-L21` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L8-L21) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L8-L21)

```diff
-     var pI = iI(3453),
-       rI = iI(2513),
-       mI = iI(5994),
-       EI = iI(841),
-       gI = iI(7864),
-       wI = iI(44568),
-       MI = iI(7856),
-       uI = iI(41789),
-       xI = iI(41948),
-       kI = iI(41876),
-       eI = iI(44437),
-       PI = iI(1746);
-     var DI = iI(7020),
-       LI = iI(38559);
+     var Fw = Uw(3392),
+       Dw = Uw(2464),
+       uw = Uw(5901),
+       jw = Uw(840),
+       pw = Uw(7782),
+       ow = Uw(44067),
+       Lw = Uw(7773),
+       Kw = Uw(41297),
+       tw = Uw(41463),
+       ew = Uw(41400),
+       Qw = Uw(43931),
+       hw = Uw(1691);
+     var Ew = Uw(6933),
+       Zw = Uw(38221);
```

#### 3. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L32)

```diff
-         return void 0 === II || II === this.noted || JI - this.atMs < iI ? null : (this.noted = II, this.lines++, this.atMs = JI, `${this.label}: ${II}`)
+         return void 0 === ww || ww === this.noted || Pw - this.atMs < Uw ? null : (this.noted = ww, this.lines++, this.atMs = Pw, `${this.label}: ${ww}`)
```

#### 4. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L42)

```diff
-         return this.linkLinesLogged = pI + iI.length, rI > 0 ? [`gl link lines: ${rI} not logged`, ...mI] : mI
+         return this.linkLinesLogged = Fw + Uw.length, Dw > 0 ? [`gl link lines: ${Dw} not logged`, ...uw] : uw
```

#### 5. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L48-L49` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L48-L49) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L48-L49)

```diff
-             const [iI, pI] = II.split(":"), rI = null !== (JI = XI.get(iI.slice(-1))) && void 0 !== JI ? JI : "";
-             return `gl link failed: program row ${parseInt(iI)}${rI}, read ${pI} ms after issue`
+             const [Uw, Fw] = ww.split(":"), Dw = null !== (Pw = gw.get(Uw.slice(-1))) && void 0 !== Pw ? Pw : "";
+             return `gl link failed: program row ${parseInt(Uw)}${Dw}, read ${Fw} ms after issue`
```

#### 6. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L54)

```diff
-         return this.heldLogged || void 0 === II ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${II}`)
+         return this.heldLogged || void 0 === ww ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ww}`)
```

#### 7. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L58)

```diff
-         return [rI && `${rI}; tab ${(0,LI.d)(pI)}`, this.programUse.line(JI, iI)].filter((II => null !== II))
+         return [Dw && `${Dw}; tab ${(0,Zw.f)(Fw)}`, this.programUse.line(Pw, Uw)].filter((ww => null !== ww))
```

#### 8. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L61-L62` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L61-L62) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L61-L62)

```diff
-     var hI = iI(7676),
-       ZI = iI(12418);
+     var sw = Uw(7594),
+       aw = Uw(12205);
```

#### 9. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L81)

```diff
-       return "first" === II ? "the first frame" : "visibility" === II ? "the first frame since the tab was hidden or shown" : "nested" === II ? "inside another frame's call" : `${(0,ZI.c)(II)} ms since the last frame's call${JI>0?` (${JI} animation frames skipped)`:""}`
+       return "first" === ww ? "the first frame" : "visibility" === ww ? "the first frame since the tab was hidden or shown" : "nested" === ww ? "inside another frame's call" : `${(0,aw.b)(ww)} ms since the last frame's call${Pw>0?` (${Pw} animation frames skipped)`:""}`
```

#### 10. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L104)

```diff
-           return `slow frame +${Math.round(II.enteredMs)} (${II.raf?"animation frame":"event's frame"}, ${II.kind}): ${yI(JI,II.skippedAnimationFrames)}; feeds ${(0,ZI.c)(II.coreStartMs-II.enteredMs)} ms, core ${(0,ZI.c)(iI)} ms (before ticks ${(0,ZI.c)(Math.max(0,iI-pI-rI))}, ${ … [truncated]
+           return `slow frame +${Math.round(ww.enteredMs)} (${ww.raf?"animation frame":"event's frame"}, ${ww.kind}): ${lw(Pw,ww.skippedAnimationFrames)}; feeds ${(0,aw.b)(ww.coreStartMs-ww.enteredMs)} ms, core ${(0,aw.b)(Uw)} ms (before ticks ${(0,aw.b)(Math.max(0,Uw-Fw-Dw))}, ${ … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L106)

```diff
-         return 30 === this.lines ? `${rI}; later slow frames unlogged` : rI
+         return 30 === this.lines ? `${Dw}; later slow frames unlogged` : Dw
```

#### 12. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L127)

```diff
-       return `${Math.round(II/1024)} KB`
+       return `${Math.round(ww/1024)} KB`
```

#### 13. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L131-L132` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L131-L132) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L131-L132)

```diff
-       const JI = null === II.draws ? "draws unread" : `${II.draws} draws`;
-       if (null === II.gl) return `${II.kind} ${JI}, GL counts unread`;
+       const Pw = null === ww.draws ? "draws unread" : `${ww.draws} draws`;
+       if (null === ww.gl) return `${ww.kind} ${Pw}, GL counts unread`;
```

#### 14. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L134)

```diff
-       return 0 === iI.glCalls && null !== II.draws && II.draws > 0 ? `${II.kind} ${JI}` : `${II.kind} ${JI}, ${iI.glCalls} GL calls, ${iI.glBufferWrites} buffer writes ${NI(iI.glBufferBytes)}, ${iI.glTextureUploads} texture uploads ${NI(iI.glTextureBytes)}, ${iI.glPrograms} progr … [truncated]
+       return 0 === Uw.glCalls && null !== ww.draws && ww.draws > 0 ? `${ww.kind} ${Pw}` : `${ww.kind} ${Pw}, ${Uw.glCalls} GL calls, ${Uw.glBufferWrites} buffer writes ${mw(Uw.glBufferBytes)}, ${Uw.glTextureUploads} texture uploads ${mw(Uw.glTextureBytes)}, ${Uw.glPrograms} progr … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L154)

```diff
-           return `stalled frame +${Math.round(II.enteredMs)} (${II.kind}): ${rI}, call ${(0,ZI.c)(II.coreEndMs-II.enteredMs)} ms; the ${iI.length} frames before, oldest first: ${mI}; itself: ${AI(pI)}; ${function(II){let JI=0,iI=0;for(const pI of II)JI+=pI.gpuTimed,iI+=pI.gpuUs;r … [truncated]
+           return `stalled frame +${Math.round(ww.enteredMs)} (${ww.kind}): ${Dw}, call ${(0,aw.b)(ww.coreEndMs-ww.enteredMs)} ms; the ${Uw.length} frames before, oldest first: ${uw}; itself: ${fw(Fw)}; ${function(ww){let Pw=0,Uw=0;for(const Fw of ww)Pw+=Fw.gpuTimed,Uw+=Fw.gpuUs;r … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L171)

```diff
-           draws: null === II.census ? null : "drawn" === II.kind ? (0, wI.c)(II.census) : 0,
+           draws: null === ww.census ? null : "drawn" === ww.kind ? (0, ow.e)(ww.census) : 0,
```

#### 17. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L213)

```diff
-       return iI >= 10 ? `${Math.round(iI)}` : iI.toFixed(1).replace(/\.0$/, "")
+       return Uw >= 10 ? `${Math.round(Uw)}` : Uw.toFixed(1).replace(/\.0$/, "")
```

#### 18. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L217) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L217)

```diff
-       return `${(II/JI/1024).toFixed(1)} KiB`
+       return `${(ww/Pw/1024).toFixed(1)} KiB`
```

#### 19. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L234-L235` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L234-L235) · [Before (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L234-L235)

```diff
-         pI = [`${Math.round(iI)}s: ${II.drawn} drawn (${(II.drawn/iI).toFixed(1)}/s), ${II.paced} paced, ${II.frames-II.drawn-II.paced} skipped`, `gap max ${Math.round(II.gapMaxMs)} ms, ${II.longGaps} over 50 ms`, `render cpu ${II.drawn?(II.renderUs/II.drawn/1e3).toFixed(2):"-"}  … [truncated]
-       null !== JI.gpu && pI.push(`gpu ${JI.gpu.timed?(JI.gpu.us/JI.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${JI.gpu.timed} timed`);
+         Fw = [`${Math.round(Uw)}s: ${ww.drawn} drawn (${(ww.drawn/Uw).toFixed(1)}/s), ${ww.paced} paced, ${ww.frames-ww.drawn-ww.paced} skipped`, `gap max ${Math.round(ww.gapMaxMs)} ms, ${ww.longGaps} over 50 ms`, `render cpu ${ww.drawn?(ww.renderUs/ww.drawn/1e3).toFixed(2):"-"}  … [truncated]
+       null !== Pw.gpu && Fw.push(`gpu ${Pw.gpu.timed?(Pw.gpu.us/Pw.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Pw.gpu.timed} timed`);
```

#### 20. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L237)

```diff
-       pI.push(null === rI ? "draws none yet" : `draws ${(0,wI.c)(rI)} (terrain ${rI.terrainOpaque}+${rI.terrainTransparent}, pack ${rI.terrainPack}, meshes ${rI.regular+rI.thin+rI.line+rI.text} (${rI.text} text, ${rI.thin} thin, ${rI.line} line), sky ${rI.earthSky+rI.skyMeshes},  … [truncated]
+       Fw.push(null === Dw ? "draws none yet" : `draws ${(0,ow.e)(Dw)} (terrain ${Dw.terrainOpaque}+${Dw.terrainTransparent}, pack ${Dw.terrainPack}, meshes ${Dw.regular+Dw.thin+Dw.line+Dw.text} (${Dw.text} text, ${Dw.thin} thin, ${Dw.line} line), sky ${Dw.earthSky+Dw.skyMeshes},  … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L248)

```diff
-           EI.push(`${wI} ${GI(II,iI)}${void 0===MI?"":` of ${jI(JI,iI)}`}`)
+           jw.push(`${ow} ${Sw(ww,Uw)}${void 0===Lw?"":` of ${iw(Pw,Uw)}`}`)
```

#### 22. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L250)

```diff
-         return `gl calls ${GI(rI,iI)} a drawn frame (${EI.join(", ")}, other ${GI(mI,iI)})`
+         return `gl calls ${Sw(Dw,Uw)} a drawn frame (${jw.join(", ")}, other ${Sw(uw,Uw)})`
```

#### 23. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L253-L254) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L253-L254)

```diff
-       const EI = null === JI.gpuBytesBefore ? "" : ` (${JI.gpuBytes>=JI.gpuBytesBefore?"+":"-"}${WI(Math.abs(JI.gpuBytes-JI.gpuBytesBefore))})`;
-       return pI.push(`gpu mem ${WI(JI.gpuBytes)} MiB${EI}`), pI.push(`pending ${JI.pending}`, "terrain " + (JI.terrainDrawn ? "drawn" : "not drawn yet")), JI.eventsUnlogged > 0 && pI.push(`${JI.eventsUnlogged} events unlogged`), pI.join("; ")
+       const jw = null === Pw.gpuBytesBefore ? "" : ` (${Pw.gpuBytes>=Pw.gpuBytesBefore?"+":"-"}${Yw(Math.abs(Pw.gpuBytes-Pw.gpuBytesBefore))})`;
+       return Fw.push(`gpu mem ${Yw(Pw.gpuBytes)} MiB${jw}`), Fw.push(`pending ${Pw.pending}`, "terrain " + (Pw.terrainDrawn ? "drawn" : "not drawn yet")), Pw.eventsUnlogged > 0 && Fw.push(`${Pw.eventsUnlogged} events unlogged`), Fw.join("; ")
```

#### 24. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L261) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L261)

```diff
-         return this.logged >= 20 || this.seen.has(II) ? (this.unlogged++, null) : (this.seen.add(II), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${II}` : II)
+         return this.logged >= 20 || this.seen.has(ww) ? (this.unlogged++, null) : (this.seen.add(ww), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${ww}` : ww)
```

#### 25. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L270) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L270)

```diff
-       (0, PI.k)("renderlite", II)
+       (0, hw.i)("renderlite", ww)
```

#### 26. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L274)

```diff
-         this.frames = new bI, this.slowFrames = new cI, this.stalls = new VI, this.decodeLines = 0, this.events = new tI, this.programLines = new qI, this.compileSummary = new HI("webgpu compiles"), this.hidden = new LI.c, this.session = null, this.sampled = null, this.gpuTimed = … [truncated]
+         this.frames = new zw, this.slowFrames = new dw, this.stalls = new Bw, this.decodeLines = 0, this.events = new vw, this.programLines = new nw, this.compileSummary = new Ww("webgpu compiles"), this.hidden = new Zw.e, this.session = null, this.sampled = null, this.gpuTimed = … [truncated]
```

#### 27. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L278)

```diff
-             return iI < 20 && II.width * II.height * 4 < 1048576 ? null : `image decode ${null===II.url?"bytes":null!==(JI=II.url.split("?")[0].split("/").pop())&&void 0!==JI?JI:II.url} ${II.width}x${II.height} (${Math.round(II.bytes/1024)} KB PNG) +${Math.round(II.startMs)}: cal … [truncated]
+             return Uw < 20 && ww.width * ww.height * 4 < 1048576 ? null : `image decode ${null===ww.url?"bytes":null!==(Pw=ww.url.split("?")[0].split("/").pop())&&void 0!==Pw?Pw:ww.url} ${ww.width}x${ww.height} (${Math.round(ww.bytes/1024)} KB PNG) +${Math.round(ww.startMs)}: cal … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L284` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L284) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L284)

```diff
-         }, this.Tx = () => {
+         }, this.yt = () => {
```

#### 29. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L287) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L287)

```diff
-             rI = (0, xI.i)(),
+             Dw = (0, tw.k)(),
```

#### 30. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L297-L298` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L297-L298) · [Before (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L297-L298)

```diff
-           const MI = iI.headerWord(gI.I.GpuTimed),
-             kI = iI.headerWord(gI.I.GpuFrameUs),
+           const Lw = Uw.headerWord(pw.J.GpuTimed),
+             ew = Uw.headerWord(pw.J.GpuFrameUs),
```

#### 31. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L303)

```diff
-             PI = (0, wI.e)(rI.api),
+             hw = (0, ow.h)(Dw.api),
```

#### 32. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L306)

```diff
-           const LI = null !== (II = null === (JI = (0, uI.Z)((0, pI.D)())) || void 0 === JI ? void 0 : JI.oR()) && void 0 !== II ? II : 0;
+           const Zw = null !== (ww = null === (Pw = (0, Kw.Z)((0, Fw.x)())) || void 0 === Pw ? void 0 : Pw.xJ()) && void 0 !== ww ? ww : 0;
```

#### 33. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L314-L315` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L314-L315) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L314-L315)

```diff
-             pending: iI.headerWord(gI.I.RenderPending),
-             terrainDrawn: 0 !== (iI.headerWord(gI.I.LoadSteps) & gI.Y.TerrainDrawn),
+             pending: Uw.headerWord(pw.J.RenderPending),
+             terrainDrawn: 0 !== (Uw.headerWord(pw.J.LoadSteps) & pw._.TerrainDrawn),
```

#### 34. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L319-L320` → after: `L319-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L319-L320) · [Before (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L319-L320)

```diff
-           void 0 !== (null === XI || void 0 === XI ? void 0 : XI.meshMaterials) && (SI(`mesh materials ${XI.meshMaterials}`), delete XI.meshMaterials), this.gpuBytes = LI, this.windowStart = mI
-         }, this.webGpu = "webgpu" === (null === II || void 0 === II ? void 0 : II.backend), SI(`${(0,hI.c)(II)}; client ${rI.r.client} (${rI.r.reason})`), setInterval(this.Tx, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, eI.i)(this.decoded)
+           void 0 !== (null === gw || void 0 === gw ? void 0 : gw.meshMaterials) && (Cw(`mesh materials ${gw.meshMaterials}`), delete gw.meshMaterials), this.gpuBytes = Zw, this.windowStart = uw
+         }, this.webGpu = "webgpu" === (null === ww || void 0 === ww ? void 0 : ww.backend), Cw(`${(0,sw.b)(ww)}; client ${Dw.m.client} (${Dw.m.reason})`), setInterval(this.yt, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Qw.n)(this.decoded)
```

#### 35. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L327-L328` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L327-L328) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L327-L328)

```diff
-         const mI = II.headerWord(gI.I.RenderUs);
-         this.frames.frame(iI.coreStartMs, JI, "drawn" === JI ? mI : 0);
+         const uw = ww.headerWord(pw.J.RenderUs);
+         this.frames.frame(Uw.coreStartMs, Pw, "drawn" === Pw ? uw : 0);
```

#### 36. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L337) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L337)

```diff
-             tickUs: II.headerWord(gI.I.TickUs),
+             tickUs: ww.headerWord(pw.J.TickUs),
```

#### 37. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L339)

```diff
-             ticks: II.headerWord(gI.I.TicksRun),
+             ticks: ww.headerWord(pw.J.TicksRun),
```

#### 38. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L343) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L343)

```diff
-         const uI = (0, xI.i)(),
+         const Kw = (0, tw.k)(),
```

#### 39. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L348-L350` → after: `L348-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L348-L350) · [Before (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L348-L350)

```diff
-             census: !0 === (null === uI || void 0 === uI ? void 0 : uI.isCoreRunning) ? (0, wI.e)(uI.api) : null,
-             gpuTimed: II.headerWord(gI.I.GpuTimed),
-             gpuUs: II.headerWord(gI.I.GpuFrameUs)
+             census: !0 === (null === Kw || void 0 === Kw ? void 0 : Kw.isCoreRunning) ? (0, ow.h)(Kw.api) : null,
+             gpuTimed: ww.headerWord(pw.J.GpuTimed),
+             gpuUs: ww.headerWord(pw.J.GpuFrameUs)
```

#### 40. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L361` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L361) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L361)

```diff
-           if (pI >= gI.n.RenderDeviceLost && pI <= gI.n.RenderSerialLinks) this.event(`render error ${(0,MI.ie)(pI)}${null!==(JI=null===(iI=(0,kI.i)(pI,rI))||void 0===iI?void 0:iI.words)&&void 0!==JI?JI:""} (detail ${rI})`)
+           if (Fw >= pw.o.RenderDeviceLost && Fw <= pw.o.RenderSerialLinks) this.event(`render error ${(0,Lw.$d)(Fw)}${null!==(Pw=null===(Uw=(0,ew.g)(Fw,Dw))||void 0===Uw?void 0:Uw.words)&&void 0!==Pw?Pw:""} (detail ${Dw})`)
```

#### 41. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L365` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L365) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L365)

```diff
-         this.censusAtStart = null, this.event(`render reload: ${II?"webgpu":"gl"} ${iI}, losses ${JI}${void 0===pI?"":`: ${pI}`}`)
+         this.censusAtStart = null, this.event(`render reload: ${ww?"webgpu":"gl"} ${Uw}, losses ${Pw}${void 0===Fw?"":`: ${Fw}`}`)
```

#### 42. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L369-L370` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L369-L370) · [Before (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L369-L370)

```diff
-           rI = 3 === (null === pI || void 0 === pI ? void 0 : pI.length) ? `vertex arrays ${pI[0]}, keyed draws peak ${pI[1]} (sweep floor ${pI[2]})` : "vertex arrays unnoted";
-         this.censusAtStart = null, this.event(`gl context lost ${II?"in game":"at home"}: ${rI}, render distance ${null!==iI&&void 0!==iI?iI:"none"}`)
+           Dw = 3 === (null === Fw || void 0 === Fw ? void 0 : Fw.length) ? `vertex arrays ${Fw[0]}, keyed draws peak ${Fw[1]} (sweep floor ${Fw[2]})` : "vertex arrays unnoted";
+         this.censusAtStart = null, this.event(`gl context lost ${ww?"in game":"at home"}: ${Dw}, render distance ${null!==Uw&&void 0!==Uw?Uw:"none"}`)
```

#### 43. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L380) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L380)

```diff
-           return `first view playable at ${JI} ms, ${null===iI?"player never bound":`${Math.round(iI)} ms since the player was bound`}, ${null!==rI?`by the ${rI.backstop} backstop, ${rI.cause}`:pI?"drawn whole":"no renderer"}`
+           return `first view playable at ${Pw} ms, ${null===Uw?"player never bound":`${Math.round(Uw)} ms since the player was bound`}, ${null!==Dw?`by the ${Dw.backstop} backstop, ${Dw.cause}`:Fw?"drawn whole":"no renderer"}`
```

#### 44. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L389-L391` → after: `L389-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L389-L391) · [Before (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L389-L391)

```diff
-         const rI = null !== pI && 0 !== pI.lastError ? `, last error ${(0,MI.ie)(pI.lastError)} (detail ${pI.lastErrorDetail})` : "",
-           mI = iI instanceof Error ? `${iI.name}: ${iI.message}` : null === iI || void 0 === iI ? "" : String(iI);
-         this.event(`core stopped at ${JI}${rI}${mI&&`: ${mI}`}`)
+         const Dw = null !== Fw && 0 !== Fw.lastError ? `, last error ${(0,Lw.$d)(Fw.lastError)} (detail ${Fw.lastErrorDetail})` : "",
+           uw = Uw instanceof Error ? `${Uw.name}: ${Uw.message}` : null === Uw || void 0 === Uw ? "" : String(Uw);
+         this.event(`core stopped at ${Pw}${Dw}${uw&&`: ${uw}`}`)
```

#### 45. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L400-L401` → after: `L400-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L400-L401) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L400-L401)

```diff
-           iI = (0, xI.i)();
-         this.censusAtStart = null === JI || JI.isStopped || !0 !== (null === iI || void 0 === iI ? void 0 : iI.isCoreRunning) ? null : (0, wI.e)(iI.api), null === JI || JI.isStopped ? this.sampled = null : (this.sampled = JI, this.gpuTimed = JI.headerWord(gI.I.GpuTimed), this.gpu … [truncated]
+           Uw = (0, tw.k)();
+         this.censusAtStart = null === Pw || Pw.isStopped || !0 !== (null === Uw || void 0 === Uw ? void 0 : Uw.isCoreRunning) ? null : (0, ow.h)(Uw.api), null === Pw || Pw.isStopped ? this.sampled = null : (this.sampled = Pw, this.gpuTimed = Pw.headerWord(pw.J.GpuTimed), this.gpu … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L413-L414` → after: `L413-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L413-L414) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L413-L414)

```diff
-           const II = (0, mI.g)();
-           SI(`prejoin ${JI.prejoin}${null===II?"":`; ${II}`}`)
+           const ww = (0, uw.h)();
+           Cw(`prejoin ${Pw.prejoin}${null===ww?"":`; ${ww}`}`)
```

#### 47. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L416) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L416)

```diff
-         void 0 !== (null === JI || void 0 === JI ? void 0 : JI.underwaterPrewarm) && JI.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = JI.underwaterPrewarm, SI(`underwater ${JI.underwaterPrewarm}`))
+         void 0 !== (null === Pw || void 0 === Pw ? void 0 : Pw.underwaterPrewarm) && Pw.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = Pw.underwaterPrewarm, Cw(`underwater ${Pw.underwaterPrewarm}`))
```

#### 48. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L421` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L421) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L421)

```diff
-         this.gridLogged || void 0 === JI || (this.gridLogged = !0, SI(`gl1 grid ${JI}`))
+         this.gridLogged || void 0 === Pw || (this.gridLogged = !0, Cw(`gl1 grid ${Pw}`))
```

#### 49. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L428-L430` → after: `L428-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L428-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L428-L430) · [Before (L428-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L428-L430)

```diff
-           pI = (0, EI.w)(),
-           rI = void 0 === (null === iI || void 0 === iI ? void 0 : iI.parallelCompile) ? "" : `; parallel compile ${iI.parallelCompile}`;
-         SI(`renderer gl ${pI?`${pI.vendor} / ${pI.renderer}`:"(not read)"}; terrain fetch ${null!==(II=null===iI||void 0===iI?void 0:iI.fetch)&&void 0!==II?II:"(not noted)"}${rI}`), SI(`renderer caps ${null!==(JI=null===iI||void 0===iI?void 0:iI.caps)&&void 0!==JI?JI:"(not noted) … [truncated]
+           Fw = (0, jw.D)(),
+           Dw = void 0 === (null === Uw || void 0 === Uw ? void 0 : Uw.parallelCompile) ? "" : `; parallel compile ${Uw.parallelCompile}`;
+         Cw(`renderer gl ${Fw?`${Fw.vendor} / ${Fw.renderer}`:"(not read)"}; terrain fetch ${null!==(ww=null===Uw||void 0===Uw?void 0:Uw.fetch)&&void 0!==ww?ww:"(not noted)"}${Dw}`), Cw(`renderer caps ${null!==(Pw=null===Uw||void 0===Uw?void 0:Uw.caps)&&void 0!==Pw?Pw:"(not noted) … [truncated]
```

#### 50. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L436) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L436)

```diff
-       return (0, DI.g)(), dI ??= new TI(II), dI
+       return (0, Ew.i)(), Rw ??= new yw(ww), Rw
```

#### 51. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L439)

```diff
-   7676: (II, JI, iI) => {
+   7594: (ww, Pw, Uw) => {
```

#### 52. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L442-L443` → after: `L442-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L442-L443) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L442-L443)

```diff
-       const JI = II.adapter ? `${II.adapter.vendor}/${II.adapter.architecture}` : "none";
-       return `backend ${II.backend}: reason ${II.reason}, source ${II.source}, adapter ${JI}`
+       const Pw = ww.adapter ? `${ww.adapter.vendor}/${ww.adapter.architecture}` : "none";
+       return `backend ${ww.backend}: reason ${ww.reason}, source ${ww.source}, adapter ${Pw}`
```

#### 53. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L446) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L446)

```diff
-       c: () => pI
+       b: () => Fw
```

#### 54. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L449)

```diff
-   38559: (II, JI, iI) => {
+   38221: (ww, Pw, Uw) => {
```

#### 55. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L451) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L451)

```diff
-       return `hidden ${II.changes} changes, ${Math.round(II.hiddenMs)} ms`
+       return `hidden ${ww.changes} changes, ${Math.round(ww.hiddenMs)} ms`
```

#### 56. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L454-L455` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L454-L455) · [Before (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L454-L455)

```diff
-       c: () => rI,
-       d: () => pI
+       e: () => Dw,
+       f: () => Fw
```

#### 57. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L462)

```diff
-         this.changes++, document.hidden ? this.hiddenSinceMs = II : this.hiddenSinceMs >= 0 && (this.hiddenMs += II - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+         this.changes++, document.hidden ? this.hiddenSinceMs = ww : this.hiddenSinceMs >= 0 && (this.hiddenMs += ww - this.hiddenSinceMs, this.hiddenSinceMs = -1)
```

#### 58. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L472)

```diff
-   44568: (II, JI, iI) => {
+   44067: (ww, Pw, Uw) => {
```

#### 59. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L476` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L475-L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L476)

```diff
-       h: () => gI
+       h: () => uw,
+       j: () => pw
```

#### 60. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L478-L479` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L478-L479) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L478-L479)

```diff
-     var pI = iI(44180),
-       rI = iI(41948);
+     var Fw = Uw(43663),
+       Dw = Uw(41463);
```

#### 61. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L496-L497` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L496-L497) · [Before (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L496-L497)

```diff
-       if (II.queries.drawCensus() < pI.vb.BYTES) return null;
-       const JI = II.memoryData(II.scratch(), pI.vb.BYTES, 4, "the draw census");
+       if (ww.queries.drawCensus() < Fw.Ab.BYTES) return null;
+       const Pw = ww.memoryData(ww.scratch(), Fw.Ab.BYTES, 4, "the draw census");
```

#### 62. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L499-L524` → after: `L499-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L499-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L499-L524) · [Before (L499-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L499-L524)

```diff
-         terrainOpaque: pI.vb.terrainOpaque(JI, 0),
-         terrainTransparent: pI.vb.terrainTransparent(JI, 0),
-         terrainPack: pI.vb.terrainPack(JI, 0),
-         earthSky: pI.vb.earthSky(JI, 0),
-         skyMeshes: pI.vb.skyMeshes(JI, 0),
-         regular: pI.vb.regular(JI, 0),
-         thin: pI.vb.thin(JI, 0),
-         line: pI.vb.line(JI, 0),
-         text: pI.vb.text(JI, 0),
-         particles: pI.vb.particles(JI, 0),
-         terrainParts: pI.vb.terrainParts(JI, 0),
-         terrainCompiling: pI.vb.terrainCompiling(JI, 0),
-         ringCopiesMax: pI.vb.ringCopiesMax(JI, 0),
-         ringBusyWrites: pI.vb.ringBusyWrites(JI, 0),
-         glCalls: pI.vb.glCalls(JI, 0),
-         glDraws: pI.vb.glDraws(JI, 0),
- ... (10 more removed lines; see GitHub link above)
+         terrainOpaque: Fw.Ab.terrainOpaque(Pw, 0),
+         terrainTransparent: Fw.Ab.terrainTransparent(Pw, 0),
+         terrainPack: Fw.Ab.terrainPack(Pw, 0),
+         earthSky: Fw.Ab.earthSky(Pw, 0),
+         skyMeshes: Fw.Ab.skyMeshes(Pw, 0),
+         regular: Fw.Ab.regular(Pw, 0),
+         thin: Fw.Ab.thin(Pw, 0),
+         line: Fw.Ab.line(Pw, 0),
+         text: Fw.Ab.text(Pw, 0),
+         particles: Fw.Ab.particles(Pw, 0),
+         terrainParts: Fw.Ab.terrainParts(Pw, 0),
+         terrainCompiling: Fw.Ab.terrainCompiling(Pw, 0),
+         ringCopiesMax: Fw.Ab.ringCopiesMax(Pw, 0),
+         ringBusyWrites: Fw.Ab.ringBusyWrites(Pw, 0),
+         glCalls: Fw.Ab.glCalls(Pw, 0),
+         glDraws: Fw.Ab.glDraws(Pw, 0),
+ ... (10 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L544) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L544)

```diff
-       const II = (0, rI.i)();
+       const ww = (0, Dw.k)();
```

#### 64. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L562) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L562)

```diff
-           value: `${EI(JI)}`
+           value: `${jw(Pw)}`
```

#### 65. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L565)

```diff
-           value: `${iI} opaque / ${pI} transparent (${rI} shader pack)`
+           value: `${Uw} opaque / ${Fw} transparent (${Dw} shader pack)`
```

#### 66. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L568` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L568) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L568)

```diff
-           value: `${MI} / ${uI}`
+           value: `${Lw} / ${Kw}`
```

#### 67. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L571)

```diff
-           value: `${kI} / ${xI}`
+           value: `${ew} / ${tw}`
```

#### 68. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L574` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderLite.js#L574) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderLite.js#L574)

```diff
-           value: `${gI+wI} / ${eI}`
+           value: `${pw+ow} / ${Qw}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderProbe.js` (kqlyxh.90a31328 → awn0ps.888c7eee)

- **File**: `bundles/bloxd.io/chunks/js/renderProbe.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff)

#### 1. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderProbe.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderProbe.js#L4)

```diff
-   57168: (II, JI, iI) => {
+   56416: (ww, Pw, Uw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11)

```diff
-     var pI = iI(789),
-       rI = iI(6886),
-       mI = iI(1746),
-       EI = iI(7020);
+     var Fw = Uw(802),
+       Dw = Uw(6823),
+       uw = Uw(1691),
+       jw = Uw(6933);
```

#### 3. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderProbe.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderProbe.js#L24)

```diff
-       return `${II}; ${iI?`os ${iI.os}, gpu ${null!==(rI=iI.gpuFamily)&&void 0!==rI?rI:"unknown"} ${null!==(mI=iI.gpuModel)&&void 0!==mI?mI:"unknown"}`:"device unknown"}, version ${pI.c}; ${JI}`
+       return `${ww}; ${Uw?`os ${Uw.os}, gpu ${null!==(Dw=Uw.gpuFamily)&&void 0!==Dw?Dw:"unknown"} ${null!==(uw=Uw.gpuModel)&&void 0!==uw?uw:"unknown"}`:"device unknown"}, version ${Fw.d}; ${Pw}`
```

#### 4. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderProbe.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderProbe.js#L29)

```diff
-       const iI = null !== (JI = null === II || void 0 === II ? void 0 : II.backend) && void 0 !== JI ? JI : "none";
+       const Uw = null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.backend) && void 0 !== Pw ? Pw : "none";
```

#### 5. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderProbe.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderProbe.js#L31)

```diff
-         const II = (0, EI.g)();
+         const ww = (0, jw.i)();
```

#### 6. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderProbe.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderProbe.js#L36)

```diff
-         return void(0, mI.k)("renderprobe", `decode and particle probes not run: the renderer is ${iI}, and they read WebGL2's draws`)
+         return void(0, uw.i)("renderprobe", `decode and particle probes not run: the renderer is ${Uw}, and they read WebGL2's draws`)
```

#### 7. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderProbe.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderProbe.js#L38)

```diff
-       const pI = (0, EI.g)();
+       const Fw = (0, jw.i)();
```

#### 8. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/renderProbe.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/renderProbe.js#L44)

```diff
-         void 0 !== II && (0, mI.k)("renderprobe", uI(kI, II, (0, rI.b)(!1)))
+         void 0 !== ww && (0, uw.i)("renderprobe", Kw(ew, ww, (0, Dw.b)(!1)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (kqlyxh.90a31328 → awn0ps.888c7eee)

- **File**: `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9)

#### 1. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4)

```diff
-   66787: (II, JI, iI) => {
+   66263: (ww, Pw, Uw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11)

```diff
-     var pI = iI(780),
-       rI = iI(4034),
-       mI = iI(56031);
+     var Fw = Uw(789),
+       Dw = Uw(4014),
+       uw = Uw(55275);
```

#### 3. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14)

```diff
-       if (II.metaInfo === pI.d || "Iron Guardian" === II.type || "Gold Guardian" === II.type) return !0;
+       if (ww.metaInfo === Fw.e || "Iron Guardian" === ww.type || "Gold Guardian" === ww.type) return !0;
```

#### 4. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20)

```diff
-         const pI = (0, rI.j)(II);
+         const Fw = (0, Dw.h)(ww);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/scrollDebug.js` (kqlyxh.90a31328 → awn0ps.888c7eee)

- **File**: `bundles/bloxd.io/chunks/js/scrollDebug.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d)

#### 1. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/scrollDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/scrollDebug.js#L4)

```diff
-   7679: (II, JI, iI) => {
+   7602: (ww, Pw, Uw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L16-L17` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17)

```diff
-     var pI = iI(12),
-       rI = iI(1746);
+     var Fw = Uw(18),
+       Dw = Uw(1691);
```

#### 3. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/scrollDebug.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/scrollDebug.js#L59)

```diff
-       return `${MI[II]} ${JI}`
+       return `${Lw[ww]} ${Pw}`
```

#### 4. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/scrollDebug.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/scrollDebug.js#L71)

```diff
-         return [PI(rI, `${mI?`${II[rI]} -> ${JI[rI]}`:String(JI[rI])}${EI?` (via ${iI[rI]}..${pI[rI]})`:""}`)]
+         return [hw(Dw, `${uw?`${ww[Dw]} -> ${Pw[Dw]}`:String(Pw[Dw])}${jw?` (via ${Uw[Dw]}..${Fw[Dw]})`:""}`)]
```

#### 5. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82)

```diff
-       const iI = (null !== (JI = II.getAttribute("class")) && void 0 !== JI ? JI : "").trim().replace(/\s+/g, ".").slice(0, 40);
-       return `${II.tagName.toLowerCase()}${iI?`.${iI}`:""}`
+       const Uw = (null !== (Pw = ww.getAttribute("class")) && void 0 !== Pw ? Pw : "").trim().replace(/\s+/g, ".").slice(0, 40);
+       return `${ww.tagName.toLowerCase()}${Uw?`.${Uw}`:""}`
```

#### 6. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/scrollDebug.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/scrollDebug.js#L89)

```diff
-         "auto" !== II && iI.push(`${II} on ${HI(pI)}`)
+         "auto" !== ww && Uw.push(`${ww} on ${Ww(Fw)}`)
```

#### 7. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/scrollDebug.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/scrollDebug.js#L91)

```diff
-       return `${HI(II)} touch-action ${JI(II)}${iI.length>0?` (${iI.join(", ")})`:""}`
+       return `${Ww(ww)} touch-action ${Pw(ww)}${Uw.length>0?` (${Uw.join(", ")})`:""}`
```

#### 8. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/scrollDebug.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/scrollDebug.js#L110)

```diff
-           if (this.lines === gI) return this.capped = !0, void this.deps.log(`further changes unlogged: ${gI} lines logged`);
+           if (this.lines === pw) return this.capped = !0, void this.deps.log(`further changes unlogged: ${pw} lines logged`);
```

#### 9. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L112-L115` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115)

```diff
-           const DI = null === wI ? "no touch yet" : `touch on ${wI.text}, ${Math.round(this.burstStartMs-wI.atMs)} ms before`,
-             qI = null === rI ? "" : `; inner scroll ${HI(rI)} scrollTop ${kI(rI.scrollTop,1)}`;
-           this.deps.log(`moved over ${Math.round(II-this.burstStartMs)} ms; ${DI}${qI}: ${LI(pI,iI,MI,xI)}`)
-         }, this.last = II.read(), this.low = this.last, this.high = this.last, II.log(`start: ${DI(this.last)}`)
+           const Ew = null === ow ? "no touch yet" : `touch on ${ow.text}, ${Math.round(this.burstStartMs-ow.atMs)} ms before`,
+             nw = null === Dw ? "" : `; inner scroll ${Ww(Dw)} scrollTop ${ew(Dw.scrollTop,1)}`;
+           this.deps.log(`moved over ${Math.round(ww-this.burstStartMs)} ms; ${Ew}${nw}: ${Zw(Fw,Uw,Lw,tw)}`)
+         }, this.last = ww.read(), this.low = this.last, this.high = this.last, ww.log(`start: ${Ew(this.last)}`)
```

#### 10. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/scrollDebug.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/scrollDebug.js#L125)

```diff
-         this.low = XI(this.low, pI, Math.min), this.high = XI(this.high, pI, Math.max), this.innerScrolled = null !== II && void 0 !== II ? II : this.innerScrolled
+         this.low = gw(this.low, Fw, Math.min), this.high = gw(this.high, Fw, Math.max), this.innerScrolled = null !== ww && void 0 !== ww ? ww : this.innerScrolled
```

#### 11. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/scrollDebug.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/scrollDebug.js#L136)

```diff
-           (0, rI.k)("scroll", II)
+           (0, Dw.i)("scroll", ww)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (kqlyxh.90a31328 → awn0ps.888c7eee)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (198 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4)

```diff
-   9985: (II, JI, iI) => {
+   9753: (ww, Pw, Uw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L6)

```diff
-       d: () => uI,
+       b: () => Kw,
+       c: () => tw,
+       e: () => pw,
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L8-L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L8-L10)

```diff
-       i: () => gI,
-       l: () => EI,
-       n: () => wI
+       i: () => ow
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L12)

```diff
-     var pI = iI(1089);
+     var Fw = Uw(1091);
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L29)

```diff
-         const JI = (0, pI.h)(II.userAgent);
+         const Pw = (0, Fw.e)(ww.userAgent);
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L53)

```diff
-           why: `the user agent says ${mI}, frozen from iOS 26`
+           why: `the user agent says ${uw}, frozen from iOS 26`
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L72-L74` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74)

```diff
-       if ("none" === JI.source) return JI.why ? `? (${JI.why})` : "?";
-       const iI = "client_hints" === JI.source && "windows" === II.os ? `${wI(JI.version)}, ` : "";
-       return `${JI.version} (${iI}${mI[JI.source]})`
+       if ("none" === Pw.source) return Pw.why ? `? (${Pw.why})` : "?";
+       const Uw = "client_hints" === Pw.source && "windows" === ww.os ? `${ow(Pw.version)}, ` : "";
+       return `${Pw.version} (${Uw}${uw[Pw.source]})`
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L84)

```diff
-       return (null !== (JI = II.fullVersionList) && void 0 !== JI ? JI : []).filter((II => {
+       return (null !== (Pw = ww.fullVersionList) && void 0 !== Pw ? Pw : []).filter((ww => {
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L100-L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101)

```diff
-         }))) && void 0 !== JI ? JI : iI[0];
-       return null !== pI && void 0 !== pI ? pI : null
+         }))) && void 0 !== Pw ? Pw : Uw[0];
+       return null !== Fw && void 0 !== Fw ? Fw : null
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L110)

```diff
-         return `${JI} ${iI}`
+         return `${Pw} ${Uw}`
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112)

```diff
-       return `${II.platform} ${II.platformVersion||"?"}, ${JI.join(", ")||"?"}, ${II.architecture||"?"} ${II.bitness||"?"}-bit, model ${II.model||"?"}, mobile ${II.mobile}`
+       return `${ww.platform} ${ww.platformVersion||"?"}, ${Pw.join(", ")||"?"}, ${ww.architecture||"?"} ${ww.bitness||"?"}-bit, model ${ww.model||"?"}, mobile ${ww.mobile}`
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115)

```diff
-   42956: (II, JI, iI) => {
+   42484: (ww, Pw, Uw) => {
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L119-L121` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121) · [Before (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121)

```diff
-     var pI = iI(5765),
-       rI = iI(42958),
-       mI = iI(42950);
+     var Fw = Uw(5631),
+       Dw = Uw(42493),
+       uw = Uw(42476);
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L155-L156` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156)

```diff
-       let iI = LI(`?${JI}`).slice(1);
-       return iI === JI && (iI = DI(JI)), iI === JI ? II : encodeURIComponent(iI)
+       let Uw = Zw(`?${Pw}`).slice(1);
+       return Uw === Pw && (Uw = Ew(Pw)), Uw === Pw ? ww : encodeURIComponent(Uw)
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L162-L164` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164) · [Before (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164)

```diff
-         const mI = (null !== (rI = PI(iI)) && void 0 !== rI ? rI : iI).toLowerCase();
-         if (gI.has(mI)) return `${JI}${iI}=${MI}`;
-         if (wI.has(mI) && "" !== pI) return `${JI}${iI}=<masked>`;
+         const uw = (null !== (Dw = hw(Uw)) && void 0 !== Dw ? Dw : Uw).toLowerCase();
+         if (pw.has(uw)) return `${Pw}${Uw}=${Lw}`;
+         if (ow.has(uw) && "" !== Fw) return `${Pw}${Uw}=<masked>`;
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L166-L167` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167)

```diff
-         return EI === pI ? II : `${JI}${iI}=${EI}`
-       })).replace(xI, `$1${MI}`) : II
+         return jw === Fw ? ww : `${Pw}${Uw}=${jw}`
+       })).replace(tw, `$1${Lw}`) : ww
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L176)

```diff
-       return eI.test(II) ? MI : LI(II)
+       return Qw.test(ww) ? Lw : Zw(ww)
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200)

```diff
-               iI && "object" === typeof iI && (JI.type === pI.b.Plugin && "string" === typeof II.plugin && II.plugin.includes("console") ? ZI(iI) : hI(iI))
+               Uw && "object" === typeof Uw && (Pw.type === Fw.d.Plugin && "string" === typeof ww.plugin && ww.plugin.includes("console") ? aw(Uw) : sw(Uw))
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L213)

```diff
-       return "style" === pI ? JI.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : CI.has(pI) && "A" !== iI.tagName ? HI(II, JI) : yI.has(pI) || cI.has(pI) || pI.startsWith("data-pad-") && !nI.has(pI) ? JI : JI.replace(/\S/g, "*")
+       return "style" === Fw ? Pw.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : qw.has(Fw) && "A" !== Uw.tagName ? Ww(ww, Pw) : lw.has(Fw) || dw.has(Fw) || Fw.startsWith("data-pad-") && !Hw.has(Fw) ? Pw : Pw.replace(/\S/g, "*")
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225)

```diff
-       const [iI = "", ...pI] = JI.pathname.split("/").slice(1), rI = `/${iI}${pI.some((II=>""!==II))?"/*":""}`;
-       return II.startsWith("/") ? rI : `${JI.origin}${rI}`
+       const [Uw = "", ...Fw] = Pw.pathname.split("/").slice(1), Dw = `/${Uw}${Fw.some((ww=>""!==ww))?"/*":""}`;
+       return ww.startsWith("/") ? Dw : `${Pw.origin}${Dw}`
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240)

```diff
-       }(II.properties.$snapshot_data), bI(II.properties), "$screen" === II.event && String(II.properties.$screen_name).startsWith("custom: ") && (II.properties.$screen_name = `custom: ${String(II.properties.game_analytics_id)}`), bI(II.properties.$set), bI(II.properties.$set_once … [truncated]
+       }(ww.properties.$snapshot_data), zw(ww.properties), "$screen" === ww.event && String(ww.properties.$screen_name).startsWith("custom: ") && (ww.properties.$screen_name = `custom: ${String(ww.properties.game_analytics_id)}`), zw(ww.properties.$set), zw(ww.properties.$set_once … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242)

```diff
-     const GI = pI.i.map((II => `.${II}`)).join(", "),
+     const Sw = Fw.i.map((ww => `.${ww}`)).join(", "),
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265)

```diff
-       return null !== JI && void 0 !== JI && JI.closest(GI) && !JI.closest(jI) ? II : II.replace(/\S/g, "*")
+       return null !== Pw && void 0 !== Pw && Pw.closest(Sw) && !Pw.closest(iw) ? ww : ww.replace(/\S/g, "*")
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275)

```diff
-             maskTextFn: II.showsChat ? TI : null,
+             maskTextFn: ww.showsChat ? yw : null,
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L282-L283` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283)

```diff
-             blockSelector: [...SI, (JI = II.ownOrigins, `img[src^="http"]${JI.map((II=>`:not([src^="${II}/"])`)).join("")}`)].join(", "),
-             maskTextSelector: II.showsChat ? jI : `${jI}, ${GI}`,
+             blockSelector: [...Cw, (Pw = ww.ownOrigins, `img[src^="http"]${Pw.map((ww=>`:not([src^="${ww}/"])`)).join("")}`)].join(", "),
+             maskTextSelector: ww.showsChat ? iw : `${iw}, ${Sw}`,
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285)

```diff
-             maskInputFn: II.showsInputs ? sI : null
+             maskInputFn: ww.showsInputs ? Gw : null
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L360-L373` → after: `L360-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L360-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L373) · [Before (L360-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L373)

```diff
-     var OI = iI(5974),
-       YI = iI(6877),
-       RI = iI(5929),
-       QI = iI(986),
-       UI = iI(991),
-       lI = iI(5961),
-       vI = iI(2358),
-       zI = iI(9985),
-       BI = iI(9981),
-       IJ = iI(114),
-       JJ = iI(998),
-       iJ = iI(1102),
-       pJ = iI(1005),
-       rJ = iI(6911);
+     var Tw = Uw(5877),
+       Jw = Uw(6814),
+       Vw = Uw(5834),
+       rw = Uw(989),
+       Iw = Uw(997),
+       Xw = Uw(5854),
+       Nw = Uw(2308),
+       bw = Uw(9753),
+       wP = Uw(9749),
+       PP = Uw(127),
+       UP = Uw(1002),
+       FP = Uw(1098),
+       DP = Uw(1004),
+       uP = Uw(6842);
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L383) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L383)

```diff
-       const JI = (0, JJ.e)();
+       const Pw = (0, UP.c)();
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L385) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L385)

```diff
-         ["device_pixel_ratio", Math.round(100 * (0, pJ.g)()) / 100],
+         ["device_pixel_ratio", Math.round(100 * (0, DP.e)()) / 100],
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L387) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L387)

```diff
-         ["display_gamut", null !== (II = ["rec2020", "p3"].find((II => matchMedia(`(color-gamut: ${II})`).matches))) && void 0 !== II ? II : "srgb"],
+         ["display_gamut", null !== (ww = ["rec2020", "p3"].find((ww => matchMedia(`(color-gamut: ${ww})`).matches))) && void 0 !== ww ? ww : "srgb"],
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L398-L400` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400) · [Before (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400)

```diff
-         ["gpu_family", (0, UI.p)()],
-         ["gpu_class", (0, QI.q)(II)],
-         ["gpu_model", (0, UI.r)()]
+         ["gpu_family", (0, Iw.s)()],
+         ["gpu_class", (0, rw.m)(ww)],
+         ["gpu_model", (0, Iw.v)()]
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L405) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L405)

```diff
-       return void 0 !== II && EJ.test(II) ? II : null
+       return void 0 !== ww && pP.test(ww) ? ww : null
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412)

```diff
-         Promise.all([(0, BI.e)(), (0, rJ.r)()]).then((II => {
+         Promise.all([(0, wP.d)(), (0, uP.t)()]).then((ww => {
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L418) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L418)

```diff
-               mI = null === II ? null : (0, zI.d)(II),
+               uw = null === ww ? null : (0, bw.b)(ww),
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L420` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L420) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L420)

```diff
-               gI = (0, zI.l)({
+               pw = (0, bw.g)({
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L425) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L425)

```diff
-                 hintsPlatformVersion: null !== rI && void 0 !== rI ? rI : void 0
+                 hintsPlatformVersion: null !== Dw && void 0 !== Dw ? Dw : void 0
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L429-L430` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L429-L430) · [Before (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L429-L430)

```diff
-               ["android_model", (0, rJ.b)()],
-               ["cpu_architecture", (0, rJ.j)()],
+               ["android_model", (0, uP.d)()],
+               ["cpu_architecture", (0, uP.k)()],
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L432-L435` → after: `L432-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L432-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L435) · [Before (L432-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L435)

```diff
-               ["browser_full_version", null !== mI && null !== EI ? `${mI.brand.slice(0,40)} ${EI}` : null],
-               ["real_os_version", null !== (JI = null === wI || void 0 === wI ? void 0 : wI.version) && void 0 !== JI ? JI : null],
-               ["real_os_version_source", null !== (iI = null === wI || void 0 === wI ? void 0 : wI.source) && void 0 !== iI ? iI : null],
-               ["windows_release", "windows" === pI && null !== rI ? (0, zI.n)(rI) : null]
+               ["browser_full_version", null !== uw && null !== jw ? `${uw.brand.slice(0,40)} ${jw}` : null],
+               ["real_os_version", null !== (Pw = null === ow || void 0 === ow ? void 0 : ow.version) && void 0 !== Pw ? Pw : null],
+               ["real_os_version_source", null !== (Uw = null === ow || void 0 === ow ? void 0 : ow.source) && void 0 !== Uw ? Uw : null],
+               ["windows_release", "windows" === Fw && null !== Dw ? (0, bw.i)(Dw) : null]
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L441) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L441)

```diff
-             const iI = null !== (II = null === (JI = vI.appBridge.appHello) || void 0 === JI ? void 0 : JI.build) && void 0 !== II ? II : "";
+             const Uw = null !== (ww = null === (Pw = Nw.appBridge.appHello) || void 0 === Pw ? void 0 : Pw.build) && void 0 !== ww ? ww : "";
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L443-L444` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L443-L444) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L443-L444)

```diff
-               ["app_version", (0, YI.d)()],
-               ["app_build", mJ.test(iI) ? iI : null]
+               ["app_version", (0, Jw.e)()],
+               ["app_build", jP.test(Uw) ? Uw : null]
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447)

```diff
-         })), (0, lI.m)((II => {
+         })), (0, Xw.p)((ww => {
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452)

```diff
-         const JI = (0, OI.m)(II, "Mw");
+         const Pw = (0, Tw.l)(ww, "Po");
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L457) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L457)

```diff
-           ["refresh_hz_band", (0, RI.j)(iI)]
+           ["refresh_hz_band", (0, Vw.m)(Uw)]
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L464-L465` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465)

```diff
-     var kJ = iI(789),
-       eJ = iI(870);
+     var QP = Uw(802),
+       hP = Uw(868);
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L491` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L491) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L491)

```diff
-         panel_entry_reason: null !== (JI = iI.recording_reason) && void 0 !== JI ? JI : "unknown",
+         panel_entry_reason: null !== (Pw = Uw.recording_reason) && void 0 !== Pw ? Pw : "unknown",
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L509)

```diff
-       for (const [pI, rI] of Object.entries(JI)) iI[`${II}${pI}`] = rI;
+       for (const [Fw, Dw] of Object.entries(Pw)) Uw[`${ww}${Fw}`] = Dw;
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L512-L513` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513)

```diff
-     var HJ = iI(1259),
-       qJ = iI(7374);
+     var nP = Uw(1235),
+       sP = Uw(7292);
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L525) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L525)

```diff
-           suppressed: null !== (pI = null === (rI = iI) || void 0 === rI ? void 0 : rI.suppressed) && void 0 !== pI ? pI : 0
+           suppressed: null !== (Fw = null === (Dw = Uw) || void 0 === Dw ? void 0 : Dw.suppressed) && void 0 !== Fw ? Fw : 0
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L545)

```diff
-       return pI.pathname = `${pI.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(JI)}`, pI.searchParams.set("timestamp", String(Math.round(iI - 5e3))), pI.toString()
+       return Fw.pathname = `${Fw.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Pw)}`, Fw.searchParams.set("timestamp", String(Math.round(Uw - 5e3))), Fw.toString()
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L560) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L560)

```diff
-           error_fingerprint: null !== (rI = JI.fingerprint) && void 0 !== rI ? rI : null,
+           error_fingerprint: null !== (Dw = Pw.fingerprint) && void 0 !== Dw ? Dw : null,
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L606) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L606)

```diff
-           this.unboundKeyPresses.set(iI, (null !== (JI = this.unboundKeyPresses.get(iI)) && void 0 !== JI ? JI : 0) + pI)
+           this.unboundKeyPresses.set(Uw, (null !== (Pw = this.unboundKeyPresses.get(Uw)) && void 0 !== Pw ? Pw : 0) + Fw)
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L618) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L618)

```diff
-             first_game: null !== (II = this.gamesJoined[0]) && void 0 !== II ? II : "",
+             first_game: null !== (ww = this.gamesJoined[0]) && void 0 !== ww ? ww : "",
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L653-L673` → after: `L653-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L653-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L673) · [Before (L653-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L673)

```diff
-         const iI = null !== (JI = this.firstGame.leftAtMs) && void 0 !== JI ? JI : II;
-         return null !== iI && iI - this.firstGame.joinedAtMs < pI.r
-       }
-     }
-     var nJ = iI(441),
-       CJ = iI(800),
-       FJ = iI(468),
-       NJ = iI(1395),
-       AJ = iI(792),
-       VJ = iI(12),
-       bJ = iI(2679),
-       WJ = iI(1836),
-       GJ = iI(19),
-       jJ = iI(1829),
-       oJ = iI(1689),
-       fJ = iI(2072),
- ... (5 more removed lines; see GitHub link above)
+         const Uw = null !== (Pw = this.firstGame.leftAtMs) && void 0 !== Pw ? Pw : ww;
+         return null !== Uw && Uw - this.firstGame.joinedAtMs < Fw.s
+       }
+     }
+     var qP = Uw(448),
+       MP = Uw(812),
+       mP = Uw(472),
+       fP = Uw(1366),
+       BP = Uw(810),
+       zP = Uw(18),
+       YP = Uw(2629),
+       SP = Uw(1790),
+       iP = Uw(25),
+       kP = Uw(1784),
+       xP = Uw(1644),
+       GP = Uw(2005),
+ ... (5 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L687)

```diff
-             this.captureError("error", II.message, II.filename ? `${II.filename}:${II.lineno}:${II.colno}` : null, JI instanceof Error ? JI.name : null, (0, TJ.b)(II))
+             this.captureError("error", ww.message, ww.filename ? `${ww.filename}:${ww.lineno}:${ww.colno}` : null, Pw instanceof Error ? Pw.name : null, (0, RP.b)(ww))
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L691) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L691)

```diff
-           })), GJ.p.subscribe("unrecoverableError", (II => {
+           })), iP.l.subscribe("unrecoverableError", (ww => {
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L702) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L702)

```diff
-                   EI = !(null !== pI && JI.startTime - pI.endMs < 50) || JI.duration >= 3 * (null !== (iI = null === (rI = pI) || void 0 === rI ? void 0 : rI.durationMs) && void 0 !== iI ? iI : 0);
+                   jw = !(null !== Fw && Pw.startTime - Fw.endMs < 50) || Pw.duration >= 3 * (null !== (Uw = null === (Dw = Fw) || void 0 === Dw ? void 0 : Dw.durationMs) && void 0 !== Uw ? Uw : 0);
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L708` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L708) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L708)

```diff
-                   mainThreadMs: (0, dJ.p)(JI)
+                   mainThreadMs: (0, OP.l)(Pw)
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721)

```diff
-         const JI = (0, oJ.$)().gameRender();
+         const Pw = (0, xP.eb)().gameRender();
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L729) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L729)

```diff
-         const iI = null !== (II = JI.contextEvents) && void 0 !== II ? II : JI.canvas;
+         const Uw = null !== (ww = Pw.contextEvents) && void 0 !== ww ? ww : Pw.canvas;
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L739` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L739) · [Before (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L739)

```diff
-         const gI = this.errorThrottle.allow(`${II}:${EI}`, Date.now());
+         const pw = this.errorThrottle.allow(`${ww}:${jw}`, Date.now());
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L756` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L756) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L756)

```diff
-         (0, tJ.v)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(JI));
+         (0, CP.q)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Pw));
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L759) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L759)

```diff
-           kw: Math.round(JI),
+           uo: Math.round(Pw),
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L766-L768` → after: `L766-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L766-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768) · [Before (L766-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768)

```diff
-     var OJ = iI(9698),
-       YJ = iI(453),
-       RJ = iI(1441);
+     var TP = Uw(9457),
+       JP = Uw(459),
+       VP = Uw(1409);
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841)

```diff
-         JI - (null !== iI && void 0 !== iI ? iI : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && pI && rI && mI && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
+         Pw - (null !== Uw && void 0 !== Uw ? Uw : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && Fw && Dw && uw && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L855-L856` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856)

```diff
-     const zJ = OJ.e.indexOf("first_input"),
-       BJ = OJ.e.indexOf("first_move"),
+     const bP = TP.j.indexOf("first_input"),
+       wU = TP.j.indexOf("first_move"),
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L864` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L864) · [Before (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L864)

```diff
-         this.replay = II, this.quitContext = JI, this.deps = iI, this.ladder = new QJ(OJ.c, "first_move"), this.frustration = void 0, this.frustrationThrottle = new hJ({
+         this.replay = ww, this.quitContext = Pw, this.deps = Uw, this.ladder = new rP(TP.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new aP({
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L876) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L876)

```diff
-         this.reachStep("page_loaded"), GJ.p.subscribe("sessionReplayStayOpened", (II => {
+         this.reachStep("page_loaded"), iP.l.subscribe("sessionReplayStayOpened", (ww => {
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L878) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L878)

```diff
-         })), GJ.p.subscribe("pointerLockUpdate", (II => {
+         })), iP.l.subscribe("pointerLockUpdate", (ww => {
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L880` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L880) · [Before (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L880)

```diff
-         })), GJ.p.subscribe("localBlockMined", (() => {
+         })), iP.l.subscribe("localBlockMined", (() => {
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L882) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L882)

```diff
-         })), GJ.p.subscribe("blockChangeRefused", (() => {
+         })), iP.l.subscribe("blockChangeRefused", (() => {
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L884` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L884) · [Before (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L884)

```diff
-         })), GJ.p.subscribe("controlsTutorialShown", (II => {
+         })), iP.l.subscribe("controlsTutorialShown", (ww => {
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L886` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L886) · [Before (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L886)

```diff
-         })), GJ.p.subscribe("showShopTouchTutorial", (() => {
+         })), iP.l.subscribe("showShopTouchTutorial", (() => {
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L888)

```diff
-         })), GJ.p.subscribe("appManagerUpdated|menuStack", (II => {
+         })), iP.l.subscribe("appManagerUpdated|menuStack", (ww => {
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L892) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L892)

```diff
-         })), null === (II = (0, SJ.d)()) || void 0 === II || II.onUnboundKey((() => {
+         })), null === (ww = (0, yP.e)()) || void 0 === ww || ww.onUnboundKey((() => {
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L908) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L908)

```diff
-           ladder: new QJ(OJ.e, "first_move"),
+           ladder: new rP(TP.j, "first_move"),
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L931` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L931) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L931)

```diff
-           lastInputAtMs: Math.max(null !== (II = this.quitContext.getLastInputAtMs()) && void 0 !== II ? II : 0, null !== (JI = null === (iI = this.currentStay) || void 0 === iI ? void 0 : iI.playableAtMs) && void 0 !== JI ? JI : 0),
+           lastInputAtMs: Math.max(null !== (ww = this.quitContext.getLastInputAtMs()) && void 0 !== ww ? ww : 0, null !== (Pw = null === (Uw = this.currentStay) || void 0 === Uw ? void 0 : Uw.playableAtMs) && void 0 !== Pw ? Pw : 0),
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L954) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L954)

```diff
-         const iI = (0, RJ.D)(II);
+         const Uw = (0, VP.z)(ww);
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L957-L958` → after: `L957-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957-L958) · [Before (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957-L958)

```diff
-         const pI = "pause" === iI.kind || iI.page === YJ.r.SETTINGS;
-         this.menuOpened("pause" === iI.kind ? "pause" : iI.page, pI ? "first_settings_open" : null), pI && !(0, RJ.g)(JI) && null !== this.currentStay && this.noteFrustration("menu_toggling")
+         const Fw = "pause" === Uw.kind || Uw.page === JP.p.SETTINGS;
+         this.menuOpened("pause" === Uw.kind ? "pause" : Uw.page, Fw ? "first_settings_open" : null), Fw && !(0, VP.f)(Pw) && null !== this.currentStay && this.noteFrustration("menu_toggling")
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L964) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L964)

```diff
-         const JI = `controls_tutorial_${II}`;
+         const Pw = `controls_tutorial_${ww}`;
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L973) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L973)

```diff
-         null !== II && II.unboundKeyPresses < OJ.i && (II.unboundKeyPresses++, this.deps.publishStayProgress({
+         null !== ww && ww.unboundKeyPresses < TP.k && (ww.unboundKeyPresses++, this.deps.publishStayProgress({
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L993) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L993)

```diff
-           furthest_step: null !== (II = this.ladder.furthest) && void 0 !== II ? II : "",
+           furthest_step: null !== (ww = this.ladder.furthest) && void 0 !== ww ? ww : "",
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L999` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L999) · [Before (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L999)

```diff
-           step: OJ.c.indexOf(II)
+           step: TP.e.indexOf(ww)
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1006` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006) · [Before (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006)

```diff
-           furthestStep: null !== (iI = JI.ladder.furthest) && void 0 !== iI ? iI : void 0,
+           furthestStep: null !== (Uw = Pw.ladder.furthest) && void 0 !== Uw ? Uw : void 0,
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1032` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032) · [Before (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032)

```diff
-           pI = null !== (II = null === (JI = this.currentStay) || void 0 === JI ? void 0 : JI.playableAtMs) && void 0 !== II ? II : null;
+           Fw = null !== (ww = null === (Pw = this.currentStay) || void 0 === Pw ? void 0 : Pw.playableAtMs) && void 0 !== ww ? ww : null;
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1040` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1040) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1040)

```diff
-           signal: OJ.d.indexOf(II)
+           signal: TP.i.indexOf(ww)
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1052` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1052) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1052)

```diff
-         if (0 === this.moveSubscriptions.length && (null !== (II = null === (JI = this.currentStay) || void 0 === JI ? void 0 : JI.ladder.furthestStepIndex) && void 0 !== II ? II : 1 / 0) < BJ) {
+         if (0 === this.moveSubscriptions.length && (null !== (ww = null === (Pw = this.currentStay) || void 0 === Pw ? void 0 : Pw.ladder.furthestStepIndex) && void 0 !== ww ? ww : 1 / 0) < wU) {
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1056) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1056)

```diff
-           this.moveSubscriptions = [GJ.p.subscribe("usedKeyboard", II), GJ.p.subscribe("stickMoved", II)]
+           this.moveSubscriptions = [iP.l.subscribe("usedKeyboard", ww), iP.l.subscribe("stickMoved", ww)]
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1060` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1060) · [Before (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1060)

```diff
-         for (const II of this.moveSubscriptions) GJ.p.unsubscribe(II);
+         for (const ww of this.moveSubscriptions) iP.l.unsubscribe(ww);
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1069) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1069)

```diff
-       return null !== (JI = ri.find((JI => II.includes(JI)))) && void 0 !== JI ? JI : "none"
+       return null !== (Pw = DU.find((Pw => ww.includes(Pw)))) && void 0 !== Pw ? Pw : "none"
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1123` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1123) · [Before (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1123)

```diff
-             return Ei(JI.lastHitchAtMs, II.nowMs, 15e3) && rI.push("quit_after_hitch"), Ei(JI.lastDeathAtMs, II.nowMs, 15e3) && rI.push("quit_after_death"), II.loading ? rI.push("quit_during_load") : "page" !== II.quitFrom || II.inGame && !II.menuOpen || rI.push("quit_in_menu"),  … [truncated]
+             return jU(Pw.lastHitchAtMs, ww.nowMs, 15e3) && Dw.push("quit_after_hitch"), jU(Pw.lastDeathAtMs, ww.nowMs, 15e3) && Dw.push("quit_after_death"), ww.loading ? Dw.push("quit_during_load") : "page" !== ww.quitFrom || ww.inGame && !ww.menuOpen || Dw.push("quit_in_menu"),  … [truncated]
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1127) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1127)

```diff
-             return Ei(JI.lastDeathAtMs, II, 1e4) || Ei(null !== (iI = JI.lastErrorAtMs) && void 0 !== iI ? iI : null, II, 1e4)
+             return jU(Pw.lastDeathAtMs, ww, 1e4) || jU(null !== (Uw = Pw.lastErrorAtMs) && void 0 !== Uw ? Uw : null, ww, 1e4)
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1138-L1139` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139)

```diff
-         JI.includes("quit_during_load") && (pI.last_load_step = null !== (rI = this.lastLoadStep) && void 0 !== rI ? rI : "none");
-         null !== II.gameName && (pI.game_name_with_variation = II.gameName, pI.game_name = (0, FJ.Xb)(II.gameName));
+         Pw.includes("quit_during_load") && (Fw.last_load_step = null !== (Dw = this.lastLoadStep) && void 0 !== Dw ? Dw : "none");
+         null !== ww.gameName && (Fw.game_name_with_variation = ww.gameName, Fw.game_name = (0, mP.Wb)(ww.gameName));
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1248` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1248) · [Before (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1248)

```diff
-     var Mi = iI(9704);
+     var LU = Uw(9469);
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1264` → after: `L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1264) · [Before (L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1264)

```diff
-             menu_open: (0, tJ.v)(),
+             menu_open: (0, CP.q)(),
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1267` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1267) · [Before (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1267)

```diff
-         })), GJ.p.subscribe("leaveGame", (() => {
+         })), iP.l.subscribe("leaveGame", (() => {
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1275` → after: `L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1275) · [Before (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1275)

```diff
-         const pI = (0, jJ.c)().gameNameWithVariation;
+         const Fw = (0, kP.e)().gameNameWithVariation;
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1277-L1278` → after: `L1277-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1277-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278) · [Before (L1277-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278)

```diff
-         const rI = null !== (JI = (0, Mi.f)(II)) && void 0 !== JI ? JI : II;
-         this.counts.set(rI, (null !== (iI = this.counts.get(rI)) && void 0 !== iI ? iI : 0) + 1), this.timer ??= setTimeout((() => {
+         const Dw = null !== (Pw = (0, LU.k)(ww)) && void 0 !== Pw ? Pw : ww;
+         this.counts.set(Dw, (null !== (Uw = this.counts.get(Dw)) && void 0 !== Uw ? Uw : 0) + 1), this.timer ??= setTimeout((() => {
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1296` → after: `L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1296) · [Before (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1296)

```diff
-           game_name: null === this.game ? null : (0, FJ.Xb)(this.game),
+           game_name: null === this.game ? null : (0, mP.Wb)(this.game),
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1302) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1302)

```diff
-     var xi = iI(765);
+     var tU = Uw(776);
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1306` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306) · [Before (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306)

```diff
-       return null !== (JI = null === (iI = xi.n[II]) || void 0 === iI ? void 0 : iI.toLowerCase()) && void 0 !== JI ? JI : String(II)
+       return null !== (Pw = null === (Uw = tU.n[ww]) || void 0 === Uw ? void 0 : Uw.toLowerCase()) && void 0 !== Pw ? Pw : String(ww)
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1351` → after: `L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1351) · [Before (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1351)

```diff
-     var Pi = iI(822);
+     var hU = Uw(833);
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1391` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391) · [Before (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391)

```diff
-         const II = (0, Pi.b)();
+         const ww = (0, hU.d)();
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472) · [Before (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472)

```diff
-             load_ms: Math.round(null !== (II = null === (JI = Hi()) || void 0 === JI ? void 0 : JI.loadEventStart) && void 0 !== II ? II : performance.now())
+             load_ms: Math.round(null !== (ww = null === (Pw = WU()) || void 0 === Pw ? void 0 : Pw.loadEventStart) && void 0 !== ww ? ww : performance.now())
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1485` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485) · [Before (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485)

```diff
-         GJ.p.subscribe("purchaseStarted", (II => {
+         iP.l.subscribe("purchaseStarted", (ww => {
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1492) · [Before (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1492)

```diff
-         })), GJ.p.subscribe("purchaseEnded", (II => {
+         })), iP.l.subscribe("purchaseEnded", (ww => {
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1499` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1499) · [Before (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1499)

```diff
-         })), GJ.p.subscribe("adRequested", (II => {
+         })), iP.l.subscribe("adRequested", (ww => {
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1509` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1509) · [Before (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1509)

```diff
-         })), GJ.p.subscribe("appManagerUpdated|soundOnFromAd", (II => {
+         })), iP.l.subscribe("appManagerUpdated|soundOnFromAd", (ww => {
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1511-L1512` → after: `L1511-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1511-L1512) · [Before (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1511-L1512)

```diff
-         })), GJ.p.subscribe("appManagerUpdated|clientEscMenuOptions", (II => {
-           VJ.d.isApplyingDefaults ? this.settings = II : this.onSettingsChanged(II)
+         })), iP.l.subscribe("appManagerUpdated|clientEscMenuOptions", (ww => {
+           zP.d.isApplyingDefaults ? this.settings = ww : this.onSettingsChanged(ww)
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1520-L1521` → after: `L1520-L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1520-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521) · [Before (L1520-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521)

```diff
-           ad_kind: null !== (II = null === pI || void 0 === pI ? void 0 : pI.adKind) && void 0 !== II ? II : "unknown",
-           provider: null !== (JI = null === pI || void 0 === pI ? void 0 : pI.provider) && void 0 !== JI ? JI : null,
+           ad_kind: null !== (ww = null === Fw || void 0 === Fw ? void 0 : Fw.adKind) && void 0 !== ww ? ww : "unknown",
+           provider: null !== (Pw = null === Fw || void 0 === Fw ? void 0 : Fw.provider) && void 0 !== Pw ? Pw : null,
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1556-L1557` → after: `L1556-L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1556-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1556-L1557) · [Before (L1556-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1556-L1557)

```diff
-       switch ((0, nJ.m)(II)) {
-         case CJ.c.DISCORD_GUILD:
+       switch ((0, qP.s)(ww)) {
+         case MP.e.DISCORD_GUILD:
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1559` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1559) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1559)

```diff
-         case CJ.c.DISCORD_DM:
+         case MP.e.DISCORD_DM:
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1562` → after: `L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1562) · [Before (L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1562)

```diff
-           return (0, nJ.w)(II) ? "public" : "private"
+           return (0, qP.I)(ww) ? "public" : "private"
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580)

```diff
-             GJ.p.Mx("sessionReplayGameQuit", {
+             iP.l.Kt("sessionReplayGameQuit", {
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1582` → after: `L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582) · [Before (L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582)

```diff
-               gameName: "string" === typeof pI ? pI : null
+               gameName: "string" === typeof Fw ? Fw : null
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1585-L1586` → after: `L1585-L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1585-L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585-L1586) · [Before (L1585-L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585-L1586)

```diff
-           isMenuOpen: tJ.v,
-           isJoinAbandoned: sJ.f,
+           isMenuOpen: CP.q,
+           isJoinAbandoned: vP.e,
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1596` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1596) · [Before (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1596)

```diff
-               GJ.p.Mx("sessionReplayStayProgress", II)
+               iP.l.Kt("sessionReplayStayProgress", ww)
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1602` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1602) · [Before (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1602)

```diff
-         const II = (0, SJ.d)(),
+         const ww = (0, yP.e)(),
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1606` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1606) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1606)

```diff
-         "inGame" === iI ? this.joinConnectedGame() : "loadingScreen" !== iI && "findingLobby" !== iI || this.leaves.joinStarted(), this.subscribeToGameFlow(), new Zi(this.replay, this.leaves.quitContext).start(), new Li(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
+         "inGame" === Uw ? this.joinConnectedGame() : "loadingScreen" !== Uw && "findingLobby" !== Uw || this.leaves.joinStarted(), this.subscribeToGameFlow(), new sU(this.replay, this.leaves.quitContext).start(), new ZU(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1609` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1609) · [Before (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1609)

```diff
-           this.oq()
+           this.uH()
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1620` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620) · [Before (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620)

```diff
-           const pI = null !== (JI = null === (iI = this.flows.stay) || void 0 === iI ? void 0 : iI.playableAtMs) && void 0 !== JI ? JI : null;
+           const Fw = null !== (Pw = null === (Uw = this.flows.stay) || void 0 === Uw ? void 0 : Uw.playableAtMs) && void 0 !== Pw ? Pw : null;
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1629` → after: `L1629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1629) · [Before (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1629)

```diff
-         GJ.p.subscribe("joinedGame", (II => {
+         iP.l.subscribe("joinedGame", (ww => {
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1634-L1635` → after: `L1634-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1634-L1635) · [Before (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1634-L1635)

```diff
-           (0, sJ.f)() || this.onJoinedGame(JI, iI)
-         })), GJ.p.subscribe("leaveGame", (() => {
+           (0, vP.e)() || this.onJoinedGame(Pw, Uw)
+         })), iP.l.subscribe("leaveGame", (() => {
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637) · [Before (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637)

```diff
-           const iI = null !== (II = null === (JI = this.flows.stay) || void 0 === JI ? void 0 : JI.name) && void 0 !== II ? II : null;
+           const Uw = null !== (ww = null === (Pw = this.flows.stay) || void 0 === Pw ? void 0 : Pw.name) && void 0 !== ww ? ww : null;
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1639` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1639) · [Before (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1639)

```diff
-         })), GJ.p.subscribe("replayViewer|replayLoaded", (() => {
+         })), iP.l.subscribe("replayViewer|replayLoaded", (() => {
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1642` → after: `L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1642) · [Before (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1642)

```diff
-         })), GJ.p.subscribe("matchmakeAndPlayStepCompleted", (II => {
+         })), iP.l.subscribe("matchmakeAndPlayStepCompleted", (ww => {
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1647` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1647) · [Before (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1647)

```diff
-         })), GJ.p.subscribe("leftPlayPage", (() => {
+         })), iP.l.subscribe("leftPlayPage", (() => {
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1649` → after: `L1649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1649) · [Before (L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1649)

```diff
-         })), GJ.p.subscribe("joinFailed", (II => {
+         })), iP.l.subscribe("joinFailed", (ww => {
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1657` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1657) · [Before (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1657)

```diff
-             game_name_with_variation: (0, jJ.c)().requestedGameNameWithVariation,
+             game_name_with_variation: (0, kP.e)().requestedGameNameWithVariation,
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1660` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1660) · [Before (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1660)

```diff
-         })), GJ.p.subscribe("kickedForAfk", (() => {
+         })), iP.l.subscribe("kickedForAfk", (() => {
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1662-L1663` → after: `L1662-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1662-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1662-L1663) · [Before (L1662-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1662-L1663)

```diff
-           this.leaves.kickedForAfk(null !== (II = null === (JI = this.flows.stay) || void 0 === JI ? void 0 : JI.name) && void 0 !== II ? II : null)
-         })), GJ.p.subscribe("unwantedLeftGame", (II => {
+           this.leaves.kickedForAfk(null !== (ww = null === (Pw = this.flows.stay) || void 0 === Pw ? void 0 : Pw.name) && void 0 !== ww ? ww : null)
+         })), iP.l.subscribe("unwantedLeftGame", (ww => {
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1670` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1670) · [Before (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1670)

```diff
-         })), GJ.p.subscribe("appManagerUpdated|gameState", (II => {
+         })), iP.l.subscribe("appManagerUpdated|gameState", (ww => {
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1676` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1676) · [Before (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1676)

```diff
-         })), GJ.p.subscribe("appManagerUpdated|gameEntrySource", (II => {
+         })), iP.l.subscribe("appManagerUpdated|gameEntrySource", (ww => {
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1680` → after: `L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680) · [Before (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680)

```diff
-         })), GJ.p.subscribe("sessionReplayPlayerKill", (II => {
+         })), iP.l.subscribe("sessionReplayPlayerKill", (ww => {
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1690` → after: `L1690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690) · [Before (L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690)

```diff
-         (0, sJ.f)() || (0, jJ.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
+         (0, vP.e)() || (0, kP.g)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1696` → after: `L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696) · [Before (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696)

```diff
-         if ((0, jJ.f)()) return;
+         if ((0, kP.g)()) return;
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1700` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1700) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1700)

```diff
-         } = (0, jJ.c)();
+         } = (0, kP.e)();
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1705` → after: `L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1705) · [Before (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1705)

```diff
-         const iI = (0, nJ.w)(JI),
+         const Uw = (0, qP.I)(Pw),
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1710` → after: `L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710) · [Before (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710)

```diff
-             game_name: (0, FJ.Xb)(II),
+             game_name: (0, mP.Wb)(ww),
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1713-L1714` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1713-L1714) · [Before (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1713-L1714)

```diff
-             game_analytics_id: (0, NJ.g)(II, iI),
-             is_custom_game: (0, AJ.k)(II),
+             game_analytics_id: (0, fP.f)(ww, Uw),
+             is_custom_game: (0, BP.j)(ww),
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1723` → after: `L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1723) · [Before (L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1723)

```diff
-           $screen_name: mI.is_custom_game ? `custom: ${mI.game_analytics_id}` : mI.game_name
+           $screen_name: uw.is_custom_game ? `custom: ${uw.game_analytics_id}` : uw.game_name
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1773` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773) · [Before (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773)

```diff
-         this.flows.Tx();
+         this.flows.yt();
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1775-L1776` → after: `L1775-L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1775-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776) · [Before (L1775-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776)

```diff
-         this.replay.addFpsSample(mI && iI && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / JI : null);
-         const EI = mI ? (0, WJ.c)() : null;
+         this.replay.addFpsSample(uw && Uw && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Pw : null);
+         const jw = uw ? (0, SP.e)() : null;
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1778` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778) · [Before (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778)

```diff
-         (null !== EI && this.replay.addPingSample(EI), this.framesThisTick = 0, this.lastTickMs = II, this.ticks++, this.ticks % 2 === 0) && (mI && (this.inputSinceActiveMarker || !0 === (null === (gI = (0, SJ.d)()) || void 0 === gI ? void 0 : gI.isHeld())) && this.replay.addRepl … [truncated]
+         (null !== jw && this.replay.addPingSample(jw), this.framesThisTick = 0, this.lastTickMs = ww, this.ticks++, this.ticks % 2 === 0) && (uw && (this.inputSinceActiveMarker || !0 === (null === (pw = (0, yP.e)()) || void 0 === pw ? void 0 : pw.isHeld())) && this.replay.addRepl … [truncated]
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1782-L1786` → after: `L1782-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1782-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786) · [Before (L1782-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786)

```diff
-     var ci = iI(42876),
-       ni = iI(1592),
-       Ci = iI(1574),
-       Fi = iI(42882),
-       Ni = iI(42965);
+     var lU = Uw(42421),
+       dU = Uw(1555),
+       HU = Uw(1538),
+       qU = Uw(42423),
+       MU = Uw(42495);
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1805` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805) · [Before (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805)

```diff
-       return Fi.h.fetch(II, {
+       return qU.d.fetch(ww, {
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1811` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811) · [Before (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811)

```diff
-         signal: (0, ni.v)(3e4)
+         signal: (0, dU.t)(3e4)
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1818` → after: `L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818) · [Before (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818)

```diff
-         this.uploadToken = II, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (JI = … [truncated]
+         this.uploadToken = ww, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Pw = … [truncated]
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1851-L1852` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852) · [Before (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852)

```diff
-           pI = (0, Fi.k)(JSON.stringify(iI));
-         iI.properties.length > ci.i || iI.event.length > ci.g || Vi(this.uploadToken) + pI > ci.c ? console.warn(`Session replay timeline event ${iI.event.slice(0,ci.g)} is too large for index-server; dropped.`) : (this.queue.push({
+           Fw = (0, qU.h)(JSON.stringify(Uw));
+         Uw.properties.length > lU.l || Uw.event.length > lU.k || fU(this.uploadToken) + Fw > lU.c ? console.warn(`Session replay timeline event ${Uw.event.slice(0,lU.k)} is too large for index-server; dropped.`) : (this.queue.push({
```
