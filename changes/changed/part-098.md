# Changed — Bundle Modifications Report (Part 098 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `98 / 117` (**399** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 097](part-097.md) · [Part 099 →](part-099.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderDebug.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/renderDebug.js` (236 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9)

#### 91. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L539-L541` → after: `L539-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L539-L541) · [Before (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L539-L541)

```diff
-       if (Jf(`decode probe (${ff.reason}): ${tf.mismatches}/${tf.vertices} vertices differ from the CPU decode over ${ff.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (tf.mismatches ? ` by direction [${If}] diagonal [0: ${tf … [truncated]
-         Jf(`decode probe input: ${ff.fed.differing}/${ff.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ff.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ff.fed.fa … [truncated]
-         for (const tf of ff.fed.first) Jf(`  ${tf}`)
+       if (Gx(`decode probe (${xx.reason}): ${Ex.mismatches}/${Ex.vertices} vertices differ from the CPU decode over ${xx.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (Ex.mismatches ? ` by direction [${Hx}] diagonal [0: ${Ex … [truncated]
+         Gx(`decode probe input: ${xx.fed.differing}/${xx.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (xx.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (xx.fed.fa … [truncated]
+         for (const Ex of xx.fed.first) Gx(`  ${Ex}`)
```

#### 92. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L545)

```diff
-         Jf(`  mismatch part ${ef.group} r0 ${ff.toString(16)} r1 ${tf.toString(16)} r2 ${If.toString(16)} slot ${ef.slot} (${nf[Ef(If)]}): expected ${ef.expected.map(hf).join(",")} gpu ${ef.gpu.map(hf).join(",")}`)
+         Gx(`  mismatch part ${rx.group} r0 ${xx.toString(16)} r1 ${Ex.toString(16)} r2 ${Hx.toString(16)} slot ${rx.slot} (${Bx[ox(Hx)]}): expected ${rx.expected.map(yx).join(",")} gpu ${rx.gpu.map(yx).join(",")}`)
```

#### 93. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L547) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L547)

```diff
-       rf(`decode probe translations: ${[...tf.translations].map((ff=>{let[tf,If]=ff;return`${tf}: ${If.map(hf).join(",")}`})).join("; ")}`)
+       ux(`decode probe translations: ${[...Ex.translations].map((xx=>{let[Ex,Hx]=xx;return`${Ex}: ${Hx.map(yx).join(",")}`})).join("; ")}`)
```

#### 94. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L559) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L559)

```diff
-       return null !== of.P.pendingCheck ? Promise.resolve() : new Promise((tf => {
+       return null !== jx.M.pendingCheck ? Promise.resolve() : new Promise((Ex => {
```

#### 95. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L575` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L575) · [Before (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L575)

```diff
-         of.P.pendingCheck = bf;
+         jx.M.pendingCheck = Kx;
```

#### 96. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L577` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L577) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L577)

```diff
-             of.P.pendingCheck = null;
+             jx.M.pendingCheck = null;
```

#### 97. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L580) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L580)

```diff
-                 Jf(`draw ranges (${ff.reason}): ${ff.terrainDraws} terrain draws in the frame, the first ${ff.draws.length} here`);
+                 Gx(`draw ranges (${xx.reason}): ${xx.terrainDraws} terrain draws in the frame, the first ${xx.draws.length} here`);
```

#### 98. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L582` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L582) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L582)

```diff
-                   const ff = tf.zD.slice(0, 8).map((ff => {
+                   const xx = Ex.Ph.slice(0, 8).map((xx => {
```

#### 99. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L584` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L584) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L584)

```diff
-                       return `${tf}+${If}`
+                       return `${Ex}+${Hx}`
```

#### 100. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L586-L587` → after: `L586-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L586-L587) · [Before (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L586-L587)

```diff
-                     If = tf.zD.length > 8 ? ` (+${tf.zD.length-8} ranges)` : "";
-                   Jf(`  ${(0,of.$)(tf.program)} ${tf.program.terrain} ${tf.call} ${ff}${If} x${tf.instances}${tf.group>=0?` part ${tf.group} chunk ${tf.chunk}`:""} | ${tf.attributes.join(" | ")}`)
+                     Hx = Ex.Ph.length > 8 ? ` (+${Ex.Ph.length-8} ranges)` : "";
+                   Gx(`  ${(0,jx.W)(Ex.program)} ${Ex.program.terrain} ${Ex.call} ${xx}${Hx} x${Ex.instances}${Ex.group>=0?` part ${Ex.group} chunk ${Ex.chunk}`:""} | ${Ex.attributes.join(" | ")}`)
```

#### 101. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L603)

```diff
-                   const ff = of.db.get(bf);
+                   const xx = jx.X.get(Kx);
```

#### 102. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L605) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L605)

```diff
-                     tf.push(`${ef.kind}#${(0,of.R)(bf)}: no CPU copy (${of.P.uncopied} pages over the copy budget)`);
+                     Ex.push(`${rx.kind}#${(0,jx.Q)(Kx)}: no CPU copy (${jx.M.uncopied} pages over the copy budget)`);
```

#### 103. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L609) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L609)

```diff
-                     tf.push(Pf(`buf#${ff.id}`, ff, Yf(Lf, ef.buffer, 0, ff.bytes.length)));
+                     Ex.push(Vx(`buf#${xx.id}`, xx, wx(vx, rx.buffer, 0, xx.bytes.length)));
```

#### 104. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L614)

```diff
-                   tf.push(Pf(`tex#${ff.id} (${16===ff.texelBytes?"records":"light"})`, ff, nf))
+                   Ex.push(Vx(`tex#${xx.id} (${16===xx.texelBytes?"records":"light"})`, xx, Bx))
```

#### 105. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L616` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L616) · [Before (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L616)

```diff
-                 for (const bf of tf) Jf(`page readback ${bf}`)
+                 for (const Kx of Ex) Gx(`page readback ${Kx}`)
```

#### 106. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L619)

```diff
-               Jf(`check failed: ${String(ff)}`)
+               Gx(`check failed: ${String(xx)}`)
```

#### 107. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L632) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L632)

```diff
-     var Nf = If(6816);
+     var kx = Hx(6996);
```

#### 108. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L668` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L668) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L668)

```diff
-         Lf = If ? If * bf : ff.byteLength - tf * bf;
+         vx = Hx ? Hx * Kx : xx.byteLength - Ex * Kx;
```

#### 109. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L675-L688` → after: `L675-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L675-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L675-L688) · [Before (L675-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L675-L688)

```diff
-           case of.h.ARRAY_BUFFER:
-             return of.h.ARRAY_BUFFER_BINDING;
-           case of.h.ELEMENT_ARRAY_BUFFER:
-             return of.h.ELEMENT_ARRAY_BUFFER_BINDING;
-           case of.h.COPY_READ_BUFFER:
-             return of.h.COPY_READ_BUFFER_BINDING;
-           case of.h.COPY_WRITE_BUFFER:
-             return of.h.COPY_WRITE_BUFFER_BINDING;
-           case of.h.UNIFORM_BUFFER:
-             return of.h.UNIFORM_BUFFER_BINDING;
-           case of.h.PIXEL_UNPACK_BUFFER:
-             return of.h.PIXEL_UNPACK_BUFFER_BINDING;
-           case of.h.TRANSFORM_FEEDBACK_BUFFER:
-             return of.h.TRANSFORM_FEEDBACK_BUFFER_BINDING;
+           case jx.k.ARRAY_BUFFER:
+             return jx.k.ARRAY_BUFFER_BINDING;
+           case jx.k.ELEMENT_ARRAY_BUFFER:
+             return jx.k.ELEMENT_ARRAY_BUFFER_BINDING;
+           case jx.k.COPY_READ_BUFFER:
+             return jx.k.COPY_READ_BUFFER_BINDING;
+           case jx.k.COPY_WRITE_BUFFER:
+             return jx.k.COPY_WRITE_BUFFER_BINDING;
+           case jx.k.UNIFORM_BUFFER:
+             return jx.k.UNIFORM_BUFFER_BINDING;
+           case jx.k.PIXEL_UNPACK_BUFFER:
+             return jx.k.PIXEL_UNPACK_BUFFER_BINDING;
+           case jx.k.TRANSFORM_FEEDBACK_BUFFER:
+             return jx.k.TRANSFORM_FEEDBACK_BUFFER_BINDING;
```

#### 110. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L697-L698` → after: `L697-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L697-L698) · [Before (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L697-L698)

```diff
-       const tf = of.db.get(ff);
-       tf && (of.P.shadowBytes -= tf.bytes.length, of.db.delete(ff))
+       const Ex = jx.X.get(xx);
+       Ex && (jx.M.shadowBytes -= Ex.bytes.length, jx.X.delete(xx))
```

#### 111. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L705-L706` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L705-L706) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L705-L706)

```diff
-       ft(ff), of.P.shadowBytes + tf > of.J ? of.P.uncopied++ : (of.P.shadowBytes += tf, of.db.set(ff, {
-         id: (0, of.R)(ff),
+       Cx(xx), jx.M.shadowBytes + Ex > jx.I ? jx.M.uncopied++ : (jx.M.shadowBytes += Ex, jx.X.set(xx, {
+         id: (0, jx.Q)(xx),
```

#### 112. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L716` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L716) · [Before (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L716)

```diff
-       for (const If of ["deleteBuffer", "deleteTexture"])(0, Nf.j)(ff, If, (ff => function() {
+       for (const Hx of ["deleteBuffer", "deleteTexture"])(0, kx.m)(xx, Hx, (xx => function() {
```

#### 113. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L718` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L718) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L718)

```diff
-         return If[0] && ft(If[0]), (0, Nf.h)(ff, this, If)
+         return Hx[0] && Cx(Hx[0]), (0, kx.i)(xx, this, Hx)
```

#### 114. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L720) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L720)

```diff
-       (0, Nf.j)(ff, "shaderSource", (ff => function() {
+       (0, kx.m)(xx, "shaderSource", (xx => function() {
```

#### 115. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L722-L723` → after: `L722-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L722-L723) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L722-L723)

```diff
-         return If[0] && "string" === typeof If[1] && Zf.set(If[0], If[1]), (0, Nf.h)(ff, this, If)
-       })), (0, Nf.j)(ff, "attachShader", (ff => function() {
+         return Hx[0] && "string" === typeof Hx[1] && Jx.set(Hx[0], Hx[1]), (0, kx.i)(xx, this, Hx)
+       })), (0, kx.m)(xx, "attachShader", (xx => function() {
```

#### 116. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L726-L728` → after: `L726-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L726-L728) · [Before (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L726-L728)

```diff
-           nf = null !== (tf = xf.get(Lf)) && void 0 !== tf ? tf : [];
-         return nf.push(bf[1]), xf.set(Lf, nf), (0, Nf.h)(ff, this, bf)
-       })), (0, Nf.j)(ff, "linkProgram", (ff => function() {
+           Bx = null !== (Ex = ex.get(vx)) && void 0 !== Ex ? Ex : [];
+         return Bx.push(Kx[1]), ex.set(vx, Bx), (0, kx.i)(xx, this, Kx)
+       })), (0, kx.m)(xx, "linkProgram", (xx => function() {
```

#### 117. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L730-L731` → after: `L730-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L730-L731) · [Before (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L730-L731)

```diff
-         const ef = (0, Nf.h)(ff, this, If);
-         return of.P.inProbe || function(ff, tf) {
+         const rx = (0, kx.i)(xx, this, Hx);
+         return jx.M.inProbe || function(xx, Ex) {
```

#### 118. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L737) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L737)

```diff
-               Wf.lost < Nf.c && (Wf.lost++, Jf(`${tf}${"statusMessage"in ff?`: ${String(ff.statusMessage)}`:""}`))
+               Lx.lost < kx.e && (Lx.lost++, Gx(`${Ex}${"statusMessage"in xx?`: ${String(xx.statusMessage)}`:""}`))
```

#### 119. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L740-L741` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L740-L741) · [Before (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L740-L741)

```diff
-           of.P.context ??= ff;
-           const Lf = null !== (If = xf.get(tf)) && void 0 !== If ? If : [];
+           jx.M.context ??= xx;
+           const vx = null !== (Hx = ex.get(Ex)) && void 0 !== Hx ? Hx : [];
```

#### 120. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L746-L747` → after: `L746-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L746-L747) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L746-L747)

```diff
-             const ff = null !== (af = Zf.get(sf)) && void 0 !== af ? af : "";
-             /\bgl_Position\b/.test(ff) ? nf = ff : Ef = ff
+             const xx = null !== (fx = Jx.get(Tx)) && void 0 !== fx ? fx : "";
+             /\bgl_Position\b/.test(xx) ? Bx = xx : ox = xx
```

#### 121. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L750-L751` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L750-L751) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L750-L751)

```diff
-             id: (0, of.R)(tf),
-             name: null !== (bf = null === (ef = of.D.exec(nf)) || void 0 === ef ? void 0 : ef[1]) && void 0 !== bf ? bf : null,
+             id: (0, jx.Q)(Ex),
+             name: null !== (Kx = null === (rx = jx.D.exec(Bx)) || void 0 === rx ? void 0 : rx[1]) && void 0 !== Kx ? Kx : null,
```

#### 122. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L759) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L759)

```diff
-           if (Mf.set(tf, df), of.V.push([tf, df]), null !== df.terrain) {
+           if (mx.set(Ex, cx), jx.T.push([Ex, cx]), null !== cx.terrain) {
```

#### 123. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L762` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L762) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L762)

```diff
-               return null !== (If = ff.getShaderInfoLog(tf)) && void 0 !== If ? If : ""
+               return null !== (Hx = xx.getShaderInfoLog(Ex)) && void 0 !== Hx ? Hx : ""
```

#### 124. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L764` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L764) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L764)

```diff
-             tf.length > 0 && rf(`program ${(0,of.$)(df)} (${df.terrain}) shader logs:\n${Tf(tf.join("\n"))}`)
+             Ex.length > 0 && ux(`program ${(0,jx.W)(cx)} (${cx.terrain}) shader logs:\n${ax(Ex.join("\n"))}`)
```

#### 125. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L767` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L767) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L767)

```diff
-       })), (0, Nf.j)(ff, "bufferData", (ff => function() {
+       })), (0, kx.m)(xx, "bufferData", (xx => function() {
```

#### 126. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L769-L770` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L769-L770) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L769-L770)

```diff
-         const ef = (0, Nf.h)(ff, this, If);
-         if (!of.P.inProbe) {
+         const rx = (0, kx.i)(xx, this, Hx);
+         if (!jx.M.inProbe) {
```

#### 127. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L774)

```diff
-             const tf = "number" === typeof If[1] ? null : Ff(If[1], null !== (Lf = If[3]) && void 0 !== Lf ? Lf : 0, null !== (nf = If[4]) && void 0 !== nf ? nf : 0);
+             const Ex = "number" === typeof Hx[1] ? null : zx(Hx[1], null !== (vx = Hx[3]) && void 0 !== vx ? vx : 0, null !== (Bx = Hx[4]) && void 0 !== Bx ? Bx : 0);
```

#### 128. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L776` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L776) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L776)

```diff
-             if (tt(ff, "number" === typeof If[1] ? If[1] : null !== (Ef = null === tf || void 0 === tf ? void 0 : tf.length) && void 0 !== Ef ? Ef : 0), tf) null === (af = of.db.get(ff)) || void 0 === af || af.bytes.set(tf)
+             if (sx(xx, "number" === typeof Hx[1] ? Hx[1] : null !== (ox = null === Ex || void 0 === Ex ? void 0 : Ex.length) && void 0 !== ox ? ox : 0), Ex) null === (fx = jx.X.get(xx)) || void 0 === fx || fx.bytes.set(Ex)
```

#### 129. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L780` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L780) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L780)

```diff
-       })), (0, Nf.j)(ff, "bufferSubData", (ff => function() {
+       })), (0, kx.m)(xx, "bufferSubData", (xx => function() {
```

#### 130. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L782-L783` → after: `L782-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L782-L783) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L782-L783)

```diff
-         const ef = (0, Nf.h)(ff, this, If);
-         if (!of.P.inProbe) {
+         const rx = (0, kx.i)(xx, this, Hx);
+         if (!jx.M.inProbe) {
```

#### 131. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L786-L787` → after: `L786-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L786-L787) · [Before (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L786-L787)

```diff
-             tf = ff ? of.db.get(ff) : void 0,
-             bf = Ff(If[2], null !== (Lf = If[3]) && void 0 !== Lf ? Lf : 0, null !== (nf = If[4]) && void 0 !== nf ? nf : 0);
+             Ex = xx ? jx.X.get(xx) : void 0,
+             Kx = zx(Hx[2], null !== (vx = Hx[3]) && void 0 !== vx ? vx : 0, null !== (Bx = Hx[4]) && void 0 !== Bx ? Bx : 0);
```

#### 132. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L794` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L794) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L794)

```diff
-       })), tf && ((0, Nf.j)(ff, "copyBufferSubData", (ff => function() {
+       })), Ex && ((0, kx.m)(xx, "copyBufferSubData", (xx => function() {
```

#### 133. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L796-L798` → after: `L796-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L796-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L796-L798) · [Before (L796-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L796-L798)

```diff
-         const ef = (0, Nf.h)(ff, this, If);
-         if (!of.P.inProbe) {
-           const [ff, tf, bf, ef, Lf] = If, nf = Hf(this, ff), Ef = Hf(this, tf), af = nf ? of.db.get(nf) : void 0, df = Ef ? of.db.get(Ef) : void 0;
+         const rx = (0, kx.i)(xx, this, Hx);
+         if (!jx.M.inProbe) {
+           const [xx, Ex, Kx, rx, vx] = Hx, Bx = Nx(this, xx), ox = Nx(this, Ex), fx = Bx ? jx.X.get(Bx) : void 0, cx = ox ? jx.X.get(ox) : void 0;
```

#### 134. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L802` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L802) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L802)

```diff
-       })), (0, Nf.j)(ff, "texStorage2D", (ff => function() {
+       })), (0, kx.m)(xx, "texStorage2D", (xx => function() {
```

#### 135. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L804` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L804) · [Before (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L804)

```diff
-         const ef = (0, Nf.h)(ff, this, If),
+         const rx = (0, kx.i)(xx, this, Hx),
```

#### 136. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L806-L809` → after: `L806-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L806-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L806-L809) · [Before (L806-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L806-L809)

```diff
-         if (!of.P.inProbe && (Lf === of.h.RGBA32UI || Lf === of.h.RGBA16UI)) {
-           const ff = this.getParameter(of.h.TEXTURE_BINDING_2D),
-             tf = Lf === of.h.RGBA32UI ? 16 : 8;
-           ff && (of.N.set(ff, tf), tt(ff, nf * Ef * tf, nf, Ef, tf))
+         if (!jx.M.inProbe && (vx === jx.k.RGBA32UI || vx === jx.k.RGBA16UI)) {
+           const xx = this.getParameter(jx.k.TEXTURE_BINDING_2D),
+             Ex = vx === jx.k.RGBA32UI ? 16 : 8;
+           xx && (jx.J.set(xx, Ex), sx(xx, Bx * ox * Ex, Bx, ox, Ex))
```

#### 137. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L812` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L812) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L812)

```diff
-       })), (0, Nf.j)(ff, "texSubImage2D", (ff => function() {
+       })), (0, kx.m)(xx, "texSubImage2D", (xx => function() {
```

#### 138. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L814-L815` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L814-L815) · [Before (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L814-L815)

```diff
-         const ef = (0, Nf.h)(ff, this, If);
-         return !of.P.inProbe && If.length >= 9 && If[0] === of.h.TEXTURE_2D && 0 === If[1] && function(ff, tf) {
+         const rx = (0, kx.i)(xx, this, Hx);
+         return !jx.M.inProbe && Hx.length >= 9 && Hx[0] === jx.k.TEXTURE_2D && 0 === Hx[1] && function(xx, Ex) {
```

#### 139. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L817-L818` → after: `L817-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L817-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L817-L818) · [Before (L817-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L817-L818)

```diff
-           const bf = ff.getParameter(of.h.TEXTURE_BINDING_2D),
-             ef = bf ? of.db.get(bf) : void 0;
+           const Kx = xx.getParameter(jx.k.TEXTURE_BINDING_2D),
+             rx = Kx ? jx.X.get(Kx) : void 0;
```

#### 140. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L821` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L821) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L821)

```diff
-           let df = Ff(tf[8], null !== (If = tf[9]) && void 0 !== If ? If : 0);
+           let cx = zx(Ex[8], null !== (Hx = Ex[9]) && void 0 !== Hx ? Hx : 0);
```

#### 141. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L823-L824` → after: `L823-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L823-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L823-L824) · [Before (L823-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L823-L824)

```diff
-             const If = Hf(ff, of.h.PIXEL_UNPACK_BUFFER),
-               bf = If ? of.db.get(If) : void 0;
+             const Hx = Nx(xx, jx.k.PIXEL_UNPACK_BUFFER),
+               Kx = Hx ? jx.X.get(Hx) : void 0;
```

#### 142. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L828-L830` → after: `L828-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L828-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L828-L830) · [Before (L828-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L828-L830)

```diff
-           const sf = ff.getParameter(of.h.UNPACK_ROW_LENGTH) || Ef,
-             Df = ff.getParameter(of.h.UNPACK_SKIP_ROWS),
-             zf = ff.getParameter(of.h.UNPACK_SKIP_PIXELS),
+           const Tx = xx.getParameter(jx.k.UNPACK_ROW_LENGTH) || ox,
+             px = xx.getParameter(jx.k.UNPACK_SKIP_ROWS),
+             hx = xx.getParameter(jx.k.UNPACK_SKIP_PIXELS),
```

#### 143. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L839` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L839) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L839)

```diff
-       })), (0, Nf.j)(ff, "copyTexSubImage2D", (ff => function() {
+       })), (0, kx.m)(xx, "copyTexSubImage2D", (xx => function() {
```

#### 144. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L841-L843` → after: `L841-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L841-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L841-L843) · [Before (L841-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L841-L843)

```diff
-         const ef = If[0] === of.h.TEXTURE_2D ? this.getParameter(of.h.TEXTURE_BINDING_2D) : null,
-           Lf = ef ? of.db.get(ef) : void 0;
-         return Lf && Lf.missed++, (0, Nf.h)(ff, this, If)
+         const rx = Hx[0] === jx.k.TEXTURE_2D ? this.getParameter(jx.k.TEXTURE_BINDING_2D) : null,
+           vx = rx ? jx.X.get(rx) : void 0;
+         return vx && vx.missed++, (0, kx.i)(xx, this, Hx)
```

#### 145. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L845` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L845) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L845)

```diff
-       for (const If of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Nf.j)(ff, If, (ff => function() {
+       for (const Hx of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, kx.m)(xx, Hx, (xx => function() {
```

#### 146. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L847-L848` → after: `L847-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L847-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L847-L848) · [Before (L847-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L847-L848)

```diff
-         const Lf = (0, Nf.h)(ff, this, bf);
-         return of.P.inProbe || nt(this, If, bf), Lf
+         const vx = (0, kx.i)(xx, this, Kx);
+         return jx.M.inProbe || rE(this, Hx, Kx), vx
```

#### 147. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L850)

```diff
-       (0, Nf.j)(ff, "getExtension", (ff => function() {
+       (0, kx.m)(xx, "getExtension", (xx => function() {
```

#### 148. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L852` → after: `L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L852) · [Before (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L852)

```diff
-         const ef = (0, Nf.h)(ff, this, If);
+         const rx = (0, kx.i)(xx, this, Hx);
```

#### 149. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L864-L865` → after: `L864-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L864-L865) · [Before (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L864-L865)

```diff
-               const Ef = (0, Nf.h)(tf, If, Lf);
-               return of.P.inProbe || nt(ff, ef, Lf), Ef
+               const ox = (0, kx.i)(Ex, Hx, vx);
+               return jx.M.inProbe || rE(xx, rx, vx), ox
```

#### 150. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L873` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L873) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L873)

```diff
-       gf[ff] += bf, pf < 32 && tf.bytes.length >= 1 << 20 && (pf++, rf(`upload ${ff} #${tf.id} +${If} ${bf} B`))
+       Wx[xx] += Kx, ix < 32 && Ex.bytes.length >= 1 << 20 && (ix++, ux(`upload ${xx} #${Ex.id} +${Hx} ${Kx} B`))
```

#### 151. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L885-L886` → after: `L885-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L885-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L885-L886) · [Before (L885-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L885-L886)

```diff
-       const ef = ff.getProgramParameter(tf, of.h.LINK_STATUS),
-         Lf = (null !== (bf = ff.getProgramInfoLog(tf)) && void 0 !== bf ? bf : "").trim();
+       const rx = xx.getProgramParameter(Ex, jx.k.LINK_STATUS),
+         vx = (null !== (Kx = xx.getProgramInfoLog(Ex)) && void 0 !== Kx ? Kx : "").trim();
```

#### 152. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L888)

```diff
-       null === If.terrain && ef || (Jf(`program ${(0,of.$)(If)} ${null!==(nf=If.terrain)&&void 0!==nf?nf:"other"} link ${ef?"ok":"FAILED"}${Lf?`: ${Tf(Lf,300)}`:""}`), Lf && rf(`program ${(0,of.$)(If)} link log:\n${Tf(Lf)}`))
+       null === Hx.terrain && rx || (Gx(`program ${(0,jx.W)(Hx)} ${null!==(Bx=Hx.terrain)&&void 0!==Bx?Bx:"other"} link ${rx?"ok":"FAILED"}${vx?`: ${ax(vx,300)}`:""}`), vx && ux(`program ${(0,jx.W)(Hx)} link log:\n${ax(vx)}`))
```

#### 153. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L893` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L893) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L893)

```diff
-       const ef = ff.getParameter(of.h.CURRENT_PROGRAM),
+       const rx = xx.getParameter(jx.k.CURRENT_PROGRAM),
```

#### 154. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L896` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L896) · [Before (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L896)

```diff
-       const nf = null !== (bf = Lf.terrain) && void 0 !== bf ? bf : "other",
+       const Bx = null !== (Kx = vx.terrain) && void 0 !== Kx ? Kx : "other",
```

#### 155. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L898` → after: `L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L898) · [Before (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L898)

```diff
-           zD: Ef,
+           Ph: ox,
```

#### 156. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L904` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L904) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L904)

```diff
-                 zD: [
+                 Ph: [
```

#### 157. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L911` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L911) · [Before (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L911)

```diff
-                 zD: [
+                 Ph: [
```

#### 158. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L917` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L917) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L917)

```diff
-                 zD: [
+                 Ph: [
```

#### 159. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L924)

```diff
-                 zD: [
+                 Ph: [
```

#### 160. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L936` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L936) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L936)

```diff
-                 zD: Lf,
+                 Ph: vx,
```

#### 161. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L942) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L942)

```diff
-                 zD: [], instances: 0
+                 Ph: [], instances: 0
```

#### 162. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L946) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L946)

```diff
-         df = "inst" === Lf.terrain ? af : Ef.reduce(((ff, tf) => {
+         cx = "inst" === vx.terrain ? fx : ox.reduce(((xx, Ex) => {
```

#### 163. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L951` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L951) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L951)

```diff
-       if (of.P.context = ff, !Lf.firstDraw) {
+       if (jx.M.context = xx, !vx.firstDraw) {
```

#### 164. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L954) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L954)

```diff
-           const If = ff.getParameter(of.h.DEPTH_FUNC),
+           const Hx = xx.getParameter(jx.k.DEPTH_FUNC),
```

#### 165. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L964) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L964)

```diff
-           if ("DRAW_FRAMEBUFFER" in ff && ff.getParameter(of.h.DRAW_FRAMEBUFFER_BINDING)) {
+           if ("DRAW_FRAMEBUFFER" in xx && xx.getParameter(jx.k.DRAW_FRAMEBUFFER_BINDING)) {
```

#### 166. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L966` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L966) · [Before (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L966)

```diff
-             ef = tf.getFramebufferAttachmentParameter(of.h.DRAW_FRAMEBUFFER, of.h.DEPTH_ATTACHMENT, of.h.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(tf.getFramebufferAttachmentParameter(of.h.DRAW_FRAMEBUFFER,of.h.DEPTH_ATTACHMENT,of.h.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE)) … [truncated]
+             rx = Ex.getFramebufferAttachmentParameter(jx.k.DRAW_FRAMEBUFFER, jx.k.DEPTH_ATTACHMENT, jx.k.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(Ex.getFramebufferAttachmentParameter(jx.k.DRAW_FRAMEBUFFER,jx.k.DEPTH_ATTACHMENT,jx.k.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE)) … [truncated]
```

#### 167. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L968-L969` → after: `L968-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L968-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L968-L969) · [Before (L968-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L968-L969)

```diff
-           const Lf = ff.getParameter(of.h.DEPTH_CLEAR_VALUE);
-           return `depth ${null!==(tf=bf[If])&&void 0!==tf?tf:`0x${If.toString(16)}`} clear ${Lf}${516===If||518===If?" (reverse-Z)":""}, samples ${String(ff.getParameter(of.h.SAMPLES))}, ${ef}`
+           const vx = xx.getParameter(jx.k.DEPTH_CLEAR_VALUE);
+           return `depth ${null!==(Ex=Kx[Hx])&&void 0!==Ex?Ex:`0x${Hx.toString(16)}`} clear ${vx}${516===Hx||518===Hx?" (reverse-Z)":""}, samples ${String(xx.getParameter(jx.k.SAMPLES))}, ${rx}`
```

#### 168. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L972) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L972)

```diff
-         If !== of.h.NO_ERROR && Wf.gl < Nf.c && (Wf.gl++, Jf(`GL error 0x${If.toString(16)} after program ${(0,of.$)(Lf)}'s first terrain draw (${tf})`))
+         Hx !== jx.k.NO_ERROR && Lx.gl < kx.e && (Lx.gl++, Gx(`GL error 0x${Hx.toString(16)} after program ${(0,jx.W)(vx)}'s first terrain draw (${Ex})`))
```

#### 169. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L974-L975` → after: `L974-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L974-L975) · [Before (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L974-L975)

```diff
-       const sf = of.P.pendingCheck;
-       null !== sf && (sf.terrainDraws++, sf.draws.length < Nf.f && Of(ff, ef, Lf, tf, Ef, af))
+       const Tx = jx.M.pendingCheck;
+       null !== Tx && (Tx.terrainDraws++, Tx.draws.length < kx.h && Rx(xx, rx, vx, Ex, ox, fx))
```

#### 170. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L979-L980` → after: `L979-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L979-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L979-L980) · [Before (L979-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L979-L980)

```diff
-     var ct = If(6245),
-       st = If(6827);
+     var oE = Hx(6382),
+       fE = Hx(7008);
```

#### 171. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1009-L1011` → after: `L1009-L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1009-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1009-L1011) · [Before (L1009-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1009-L1011)

```diff
-       const If = null !== ff && void 0 !== ff ? ff : {},
-         bf = null !== tf && void 0 !== tf ? tf : Object.keys(Object.getPrototypeOf(If)).concat(Object.keys(If));
-       return [...new Set(bf)].filter((ff => "number" === typeof If[ff])).map((ff => `${ff} ${String(If[ff])}`)).join(", ")
+       const Hx = null !== xx && void 0 !== xx ? xx : {},
+         Kx = null !== Ex && void 0 !== Ex ? Ex : Object.keys(Object.getPrototypeOf(Hx)).concat(Object.keys(Hx));
+       return [...new Set(Kx)].filter((xx => "number" === typeof Hx[xx])).map((xx => `${xx} ${String(Hx[xx])}`)).join(", ")
```

#### 172. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1016` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1016) · [Before (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1016)

```diff
-       const bf = null !== (If = tf.vertex) && void 0 !== If ? If : {};
+       const Kx = null !== (Hx = Ex.vertex) && void 0 !== Hx ? Hx : {};
```

#### 173. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1019` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1019) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1019)

```diff
-         const If = String(null !== (ef = bf.entryPoint) && void 0 !== ef ? ef : "");
+         const Hx = String(null !== (rx = Kx.entryPoint) && void 0 !== rx ? rx : "");
```

#### 174. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1023-L1026` → after: `L1023-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1023-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1023-L1026) · [Before (L1023-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1023-L1026)

```diff
-           const ff = null !== (Lf = tf.depthStencil) && void 0 !== Lf ? Lf : {},
-             bf = null !== (nf = tf.multisample) && void 0 !== nf ? nf : {},
-             ef = String(null !== (Ef = ff.depthCompare) && void 0 !== Ef ? Ef : "");
-           Jf(`WebGPU terrain pipeline ${If}: depth ${String(null!==(af=ff.format)&&void 0!==af?af:"none")} ${ef}${ef.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(df=bf.count)&&void 0!==df?df:1)}`)
+           const xx = null !== (vx = Ex.depthStencil) && void 0 !== vx ? vx : {},
+             Kx = null !== (Bx = Ex.multisample) && void 0 !== Bx ? Bx : {},
+             rx = String(null !== (ox = xx.depthCompare) && void 0 !== ox ? ox : "");
+           Gx(`WebGPU terrain pipeline ${Hx}: depth ${String(null!==(fx=xx.format)&&void 0!==fx?fx:"none")} ${rx}${rx.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(cx=Kx.count)&&void 0!==cx?cx:1)}`)
```

#### 175. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1032` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1032) · [Before (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1032)

```diff
-       (0, Nf.j)(ff, "setPipeline", (ff => function() {
+       (0, kx.m)(xx, "setPipeline", (xx => function() {
```

#### 176. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1034` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1034) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1034)

```diff
-         return ot.set(this, If[0]), (0, Nf.h)(ff, this, If)
+         return PE.set(this, Hx[0]), (0, kx.i)(xx, this, Hx)
```

#### 177. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1036` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1036) · [Before (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1036)

```diff
-       for (const tf of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Nf.j)(ff, tf, (ff => function() {
+       for (const Ex of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, kx.m)(xx, Ex, (xx => function() {
```

#### 178. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1040` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1040) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1040)

```diff
-         return void 0 !== bf && Bt(tf, bf, Lf), (0, Nf.h)(ff, this, Lf)
+         return void 0 !== Kx && AE(Ex, Kx, vx), (0, kx.i)(xx, this, vx)
```

#### 179. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1046-L1047` → after: `L1046-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1046-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1046-L1047) · [Before (L1046-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1046-L1047)

```diff
-       (rt.draws++, "draw" === ff || "drawIndexed" === ff) && (rt.faces += If[0] * (null !== (bf = If[1]) && void 0 !== bf ? bf : 1) / 6);
-       if (null !== Jt && Jt.length < Nf.f) {
+       (dE.draws++, "draw" === xx || "drawIndexed" === xx) && (dE.faces += Hx[0] * (null !== (Kx = Hx[1]) && void 0 !== Kx ? Kx : 1) / 6);
+       if (null !== SE && SE.length < kx.h) {
```

#### 180. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1050` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1050) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1050)

```diff
-           return `${tf} ${String(null!==ef&&void 0!==ef?ef:"instances"===tf?1:0)}`
+           return `${Ex} ${String(null!==rx&&void 0!==rx?rx:"instances"===Ex?1:0)}`
```

#### 181. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1052` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1052) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1052)

```diff
-         Jt.push(`  ${tf} ${ff} ${bf.join(" ")}`)
+         SE.push(`  ${Ex} ${xx} ${Kx.join(" ")}`)
```

#### 182. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1058` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1058) · [Before (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1058)

```diff
-       zt = !0, (0, Nf.j)(Tt("GPU"), "requestAdapter", (ff => function() {
+       TE = !0, (0, kx.m)(GE("GPU"), "requestAdapter", (xx => function() {
```

#### 183. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1060` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1060) · [Before (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1060)

```diff
-         return (0, Nf.h)(ff, this, If).then((ff => {
+         return (0, kx.i)(xx, this, Hx).then((xx => {
```

#### 184. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1064-L1066` → after: `L1064-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1064-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1064-L1066) · [Before (L1064-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1064-L1066)

```diff
-             const If = null !== (tf = ff.info) && void 0 !== tf ? tf : {};
-             Jf(`WebGPU adapter ${["vendor","architecture","device","description"].map((ff=>{var tf;return`${ff} "${String(null!==(tf=If[ff])&&void 0!==tf?tf:"")}"`})).join(" ")}${ff.isFallbackAdapter?" (fallback)":""}`), Jf(`WebGPU adapter features ${Ot(ff.features)}`), Jf(`WebGP … [truncated]
-           }(ff) : Jf(`WebGPU requestAdapter(${JSON.stringify(null!==(tf=If[0])&&void 0!==tf?tf:{})}) gave none`);
+             const Hx = null !== (Ex = xx.info) && void 0 !== Ex ? Ex : {};
+             Gx(`WebGPU adapter ${["vendor","architecture","device","description"].map((xx=>{var Ex;return`${xx} "${String(null!==(Ex=Hx[xx])&&void 0!==Ex?Ex:"")}"`})).join(" ")}${xx.isFallbackAdapter?" (fallback)":""}`), Gx(`WebGPU adapter features ${uE(xx.features)}`), Gx(`WebGP … [truncated]
+           }(xx) : Gx(`WebGPU requestAdapter(${JSON.stringify(null!==(Ex=Hx[0])&&void 0!==Ex?Ex:{})}) gave none`);
```

#### 185. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1069) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1069)

```diff
-       })), (0, Nf.j)(Tt("GPUAdapter"), "requestDevice", (ff => function() {
+       })), (0, kx.m)(GE("GPUAdapter"), "requestDevice", (xx => function() {
```

#### 186. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1071-L1073` → after: `L1071-L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1071-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1071-L1073) · [Before (L1071-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1071-L1073)

```diff
-         return (0, Nf.h)(ff, this, If).then((ff => (function(ff) {
-           Jf(`WebGPU device features ${Ot(ff.features)}`), Jf(`WebGPU device limits ${kt(ff.limits,Dt)}`), ff.addEventListener("uncapturederror", (ff => {
-             if (Ct.uncaptured < Nf.c) {
+         return (0, kx.i)(xx, this, Hx).then((xx => (function(xx) {
+           Gx(`WebGPU device features ${uE(xx.features)}`), Gx(`WebGPU device limits ${aE(xx.limits,cE)}`), xx.addEventListener("uncapturederror", (xx => {
+             if (ZE.uncaptured < kx.e) {
```

#### 187. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1077` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1077) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1077)

```diff
-               Jf(`WebGPU uncaptured ${null!==(tf=null===ef||void 0===ef||null===(If=ef.constructor)||void 0===If?void 0:If.name)&&void 0!==tf?tf:"error"}: ${Tf(String(null!==(bf=null===ef||void 0===ef?void 0:ef.message)&&void 0!==bf?bf:""),600)}`)
+               Gx(`WebGPU uncaptured ${null!==(Ex=null===rx||void 0===rx||null===(Hx=rx.constructor)||void 0===Hx?void 0:Hx.name)&&void 0!==Ex?Ex:"error"}: ${ax(String(null!==(Kx=null===rx||void 0===rx?void 0:rx.message)&&void 0!==Kx?Kx:""),600)}`)
```

#### 188. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1083` → after: `L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1083) · [Before (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1083)

```diff
-             Jf(`WebGPU device lost (${String(ff.reason)}): ${Tf(String(null!==(tf=ff.message)&&void 0!==tf?tf:""),600)}`)
+             Gx(`WebGPU device lost (${String(xx.reason)}): ${ax(String(null!==(Ex=xx.message)&&void 0!==Ex?Ex:""),600)}`)
```

#### 189. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1086` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1086) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1086)

```diff
-           throw Jf(`WebGPU requestDevice failed: ${String(ff)}`), ff
+           throw Gx(`WebGPU requestDevice failed: ${String(xx)}`), xx
```

#### 190. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1090` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1090) · [Before (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1090)

```diff
-       (0, Nf.j)(ff, "createShaderModule", (ff => function() {
+       (0, kx.m)(xx, "createShaderModule", (xx => function() {
```

#### 191. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1092` → after: `L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1092) · [Before (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1092)

```diff
-         const nf = (0, Nf.h)(ff, this, ef);
+         const Bx = (0, kx.i)(xx, this, rx);
```

#### 192. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1102` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1102) · [Before (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1102)

```diff
-               tf[String(If.type)] = (null !== (bf = tf[String(If.type)]) && void 0 !== bf ? bf : 0) + 1
+               Ex[String(Hx.type)] = (null !== (Kx = Ex[String(Hx.type)]) && void 0 !== Kx ? Kx : 0) + 1
```

#### 193. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1104-L1105` → after: `L1104-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1104-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1104-L1105) · [Before (L1104-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1104-L1105)

```diff
-             const ef = ff.messages.map((ff => `${String(ff.type)} ${String(ff.lineNum)}:${String(ff.linePos)} ${String(ff.message)}`)).join("\n");
-             Ct.compile < Nf.c && (Ct.compile++, Jf(`WebGPU ${If?"terrain ":""}shader module compiled: ${JSON.stringify(tf)}${ef?` first: ${Tf(ef.split("\n")[0],300)}`:""}`)), ef && rf(`WebGPU shader module messages:\n${Tf(ef)}`)
+             const rx = xx.messages.map((xx => `${String(xx.type)} ${String(xx.lineNum)}:${String(xx.linePos)} ${String(xx.message)}`)).join("\n");
+             ZE.compile < kx.e && (ZE.compile++, Gx(`WebGPU ${Hx?"terrain ":""}shader module compiled: ${JSON.stringify(Ex)}${rx?` first: ${ax(rx.split("\n")[0],300)}`:""}`)), rx && ux(`WebGPU shader module messages:\n${ax(rx)}`)
```

#### 194. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1107-L1108` → after: `L1107-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1107-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1107-L1108) · [Before (L1107-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1107-L1108)

```diff
-         }(nf, String(null !== (tf = (null !== (If = ef[0]) && void 0 !== If ? If : {}).code) && void 0 !== tf ? tf : "")), nf
-       })), (0, Nf.j)(ff, "createRenderPipeline", (ff => function() {
+         }(Bx, String(null !== (Ex = (null !== (Hx = rx[0]) && void 0 !== Hx ? Hx : {}).code) && void 0 !== Ex ? Ex : "")), Bx
+       })), (0, kx.m)(xx, "createRenderPipeline", (xx => function() {
```

#### 195. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1110-L1112` → after: `L1110-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1110-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1110-L1112) · [Before (L1110-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1110-L1112)

```diff
-         const Lf = (0, Nf.h)(ff, this, bf);
-         return Kt(Lf, null !== (tf = bf[0]) && void 0 !== tf ? tf : {}), Lf
-       })), (0, Nf.j)(ff, "createRenderPipelineAsync", (ff => function() {
+         const vx = (0, kx.i)(xx, this, Kx);
+         return RE(vx, null !== (Ex = Kx[0]) && void 0 !== Ex ? Ex : {}), vx
+       })), (0, kx.m)(xx, "createRenderPipelineAsync", (xx => function() {
```

#### 196. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1114)

```diff
-         return (0, Nf.h)(ff, this, If).then((ff => {
+         return (0, kx.i)(xx, this, Hx).then((xx => {
```

#### 197. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1116` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1116) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1116)

```diff
-           return Kt(ff, null !== (tf = If[0]) && void 0 !== tf ? tf : {}), ff
+           return RE(xx, null !== (Ex = Hx[0]) && void 0 !== Ex ? Ex : {}), xx
```

#### 198. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1121` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1121) · [Before (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1121)

```diff
-             if (Ct.rejected >= Nf.c) return;
+             if (ZE.rejected >= kx.e) return;
```

#### 199. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1126-L1128` → after: `L1126-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1126-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1126-L1128) · [Before (L1126-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1126-L1128)

```diff
-             } = null !== tf && void 0 !== tf ? tf : {}, Ef = String(null !== (If = (null !== (bf = ff.vertex) && void 0 !== bf ? bf : {}).entryPoint) && void 0 !== If ? If : "");
-             Jf(`WebGPU pipeline "${String(null!==(ef=ff.label)&&void 0!==ef?ef:"")}" ${Ef} rejected (${String(null!==Lf&&void 0!==Lf?Lf:"no reason")}): ${Tf(String(null!==nf&&void 0!==nf?nf:tf),600)}`)
-           }(null !== (tf = If[0]) && void 0 !== tf ? tf : {}, ff), ff
+             } = null !== Ex && void 0 !== Ex ? Ex : {}, ox = String(null !== (Hx = (null !== (Kx = xx.vertex) && void 0 !== Kx ? Kx : {}).entryPoint) && void 0 !== Hx ? Hx : "");
+             Gx(`WebGPU pipeline "${String(null!==(rx=xx.label)&&void 0!==rx?rx:"")}" ${ox} rejected (${String(null!==vx&&void 0!==vx?vx:"no reason")}): ${ax(String(null!==Bx&&void 0!==Bx?Bx:Ex),600)}`)
+           }(null !== (Ex = Hx[0]) && void 0 !== Ex ? Ex : {}, xx), xx
```

#### 200. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1130` → after: `L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1130) · [Before (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1130)

```diff
-       })), (0, Nf.j)(Tt("GPUCanvasContext"), "configure", (ff => function() {
+       })), (0, kx.m)(GE("GPUCanvasContext"), "configure", (xx => function() {
```

#### 201. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1132` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1132) · [Before (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1132)

```diff
-         const Lf = null !== (tf = bf[0]) && void 0 !== tf ? tf : {};
+         const vx = null !== (Ex = Kx[0]) && void 0 !== Ex ? Ex : {};
```

#### 202. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1134-L1135` → after: `L1134-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1134-L1135) · [Before (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1134-L1135)

```diff
-         wt++ < 3 && Jf(`WebGPU canvas ${String(Lf.format)} ${String(null!==(nf=Lf.colorSpace)&&void 0!==nf?nf:"srgb")} alpha ${String(null!==(Ef=Lf.alphaMode)&&void 0!==Ef?Ef:"opaque")}`);
-         return (0, Nf.h)(ff, this, bf)
+         jE++ < 3 && Gx(`WebGPU canvas ${String(vx.format)} ${String(null!==(Bx=vx.colorSpace)&&void 0!==Bx?Bx:"srgb")} alpha ${String(null!==(ox=vx.alphaMode)&&void 0!==ox?ox:"opaque")}`);
+         return (0, kx.i)(xx, this, Kx)
```

#### 203. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1146` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1146) · [Before (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1146)

```diff
-         ...ct.b
+         ...oE.d
```

#### 204. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1159` → after: `L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1159) · [Before (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1159)

```diff
-         ...ct.b
+         ...oE.d
```

#### 205. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1161-L1163` → after: `L1161-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1161-L1163) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1161-L1163)

```diff
-         faceCull: "0" === (0, Lf.k)("faceCull") ? "0" : "1",
-         adrenoProbe: null !== (ff = (0, Lf.k)("adrenoProbe")) && void 0 !== ff ? ff : ""
-       }), Jf("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Gf || "undefined" === typeof window || (Gf = !0, "undefined" !== typeof WebGL2RenderingContext && It(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
+         faceCull: "0" === (0, vx.p)("faceCull") ? "0" : "1",
+         adrenoProbe: null !== (xx = (0, vx.p)("adrenoProbe")) && void 0 !== xx ? xx : ""
+       }), Gx("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Mx || "undefined" === typeof window || (Mx = !0, "undefined" !== typeof WebGL2RenderingContext && xE(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
```

#### 206. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1170-L1172` → after: `L1170-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1170-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1170-L1172) · [Before (L1170-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1170-L1172)

```diff
-       Zt(), Rt = null !== (tf = null === ff || void 0 === ff ? void 0 : ff.backend) && void 0 !== tf ? tf : null;
-       const bf = `, renderer param ${null!==(If=(0,Lf.k)("renderer"))&&void 0!==If?If:"none"}, faceCull ${"0"===yt.faceCull?"off (whole parts)":"on"}, adrenoProbe ${yt.adrenoProbe||"none"}`;
-       Jf(`${(0,st.b)(ff)}${null===ff?"":bf}`)
+       kE(), XE = null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.backend) && void 0 !== Ex ? Ex : null;
+       const Kx = `, renderer param ${null!==(Hx=(0,vx.p)("renderer"))&&void 0!==Hx?Hx:"none"}, faceCull ${"0"===gE.faceCull?"off (whole parts)":"on"}, adrenoProbe ${gE.adrenoProbe||"none"}`;
+       Gx(`${(0,fE.d)(xx)}${null===xx?"":Kx}`)
```

#### 207. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1177-L1178` → after: `L1177-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1177-L1178) · [Before (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1177-L1178)

```diff
-         tf = Mt(Gt, Yt, At).then((tf => gt(`${Math.round((performance.now()-ff)/1e3)} s after playable${tf?"":", no terrain drawn yet"}`)));
-       (0, ef.e)(Jf, (async () => {
+         Ex = eE(UE, QE, nE).then((Ex => OE(`${Math.round((performance.now()-xx)/1e3)} s after playable${Ex?"":", no terrain drawn yet"}`)));
+       (0, rx.c)(Gx, (async () => {
```

#### 208. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1183-L1184` → after: `L1183-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1183-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1183-L1184) · [Before (L1183-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1183-L1184)

```diff
-       const ef = (0, bf.c)(If).then((() => !1));
-       return await (0, bf.c)(tf), Promise.race([ff.then((() => !0)), ef])
+       const rx = (0, Kx.e)(Hx).then((() => !1));
+       return await (0, Kx.e)(Ex), Promise.race([xx.then((() => !0)), rx])
```

#### 209. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1196-L1197` → after: `L1196-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1196-L1197) · [Before (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1196-L1197)

```diff
-       (mt = !0, Jf(`renderer caps ${null!==(ff=yt.caps)&&void 0!==ff?ff:"(not noted)"}; terrain fetch ${null!==(tf=yt.fetch)&&void 0!==tf?tf:"(not noted)"}`), yt.adrenoProbe) && Jf(`adrenoProbe ${yt.adrenoProbe} asked; in force (storage fetch only): ${null!==(If=yt.probe)&&void 0 … [truncated]
-       const bf = of.P.context;
+       (VE = !0, Gx(`renderer caps ${null!==(xx=gE.caps)&&void 0!==xx?xx:"(not noted)"}; terrain fetch ${null!==(Ex=gE.fetch)&&void 0!==Ex?Ex:"(not noted)"}`), gE.adrenoProbe) && Gx(`adrenoProbe ${gE.adrenoProbe} asked; in force (storage fetch only): ${null!==(Hx=gE.probe)&&void 0 … [truncated]
+       const Kx = jx.M.context;
```

#### 210. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1205` → after: `L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1205) · [Before (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1205)

```diff
-             If.push(`GL ${String(ff.getParameter(ff.VERSION))} | ${String(ff.getParameter(ff.SHADING_LANGUAGE_VERSION))} | ${String(ff.getParameter(ff.VENDOR))} / ${String(ff.getParameter(ff.RENDERER))}`), If.push(`GL unmasked ${ef} / ${Lf}`);
+             Hx.push(`GL ${String(xx.getParameter(xx.VERSION))} | ${String(xx.getParameter(xx.SHADING_LANGUAGE_VERSION))} | ${String(xx.getParameter(xx.VENDOR))} / ${String(xx.getParameter(xx.RENDERER))}`), Hx.push(`GL unmasked ${rx} / ${vx}`);
```

#### 211. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1215` → after: `L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1215) · [Before (L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1215)

```diff
-             "MAX_UNIFORM_BLOCK_SIZE" in ff && nf.push(["MAX_UNIFORM_BLOCK_SIZE", ff.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ff.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ff.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ff.MAX_TRANSFORM_FEEDBACK_I … [truncated]
+             "MAX_UNIFORM_BLOCK_SIZE" in xx && Bx.push(["MAX_UNIFORM_BLOCK_SIZE", xx.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", xx.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", xx.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", xx.MAX_TRANSFORM_FEEDBACK_I … [truncated]
```

#### 212. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1219` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1219) · [Before (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1219)

```diff
-               return `${If} highp float ${bf?`${bf.rangeMin}/${bf.rangeMax}/${bf.precision}`:"?"} int ${ef?`${ef.rangeMin}/${ef.rangeMax}/${ef.precision}`:"?"}`
+               return `${Hx} highp float ${Kx?`${Kx.rangeMin}/${Kx.rangeMax}/${Kx.precision}`:"?"} int ${rx?`${rx.rangeMin}/${rx.rangeMax}/${rx.precision}`:"?"}`
```

#### 213. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1221` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1221) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1221)

```diff
-             If.push(`GL precision ${Ef(ff.VERTEX_SHADER,"VS")}, ${Ef(ff.FRAGMENT_SHADER,"FS")}`);
+             Hx.push(`GL precision ${ox(xx.VERTEX_SHADER,"VS")}, ${ox(xx.FRAGMENT_SHADER,"FS")}`);
```

#### 214. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1223` → after: `L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1223) · [Before (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1223)

```diff
-             return If.push(`GL context ${JSON.stringify(af)} drawingBuffer ${ff.drawingBufferWidth}x${ff.drawingBufferHeight}${"drawingBufferFormat"in ff?` format 0x${Number(ff.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ff?` ${String(ff.drawingBufferColo … [truncated]
+             return Hx.push(`GL context ${JSON.stringify(fx)} drawingBuffer ${xx.drawingBufferWidth}x${xx.drawingBufferHeight}${"drawingBufferFormat"in xx?` format 0x${Number(xx.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in xx?` ${String(xx.drawingBufferColo … [truncated]
```

#### 215. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1226` → after: `L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1226) · [Before (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1226)

```diff
-           if (!of.P.context) return;
+           if (!jx.M.context) return;
```

#### 216. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1229-L1230` → after: `L1229-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1229-L1230) · [Before (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1229-L1230)

```diff
-           for (const [If, bf] of of.V) !bf.gl.isContextLost() && bf.gl.isProgram(If) && (tf++, Lt(bf.gl, If, bf), null !== bf.terrain && ff++);
-           Jf(`programs: ${tf} live of ${of.V.length} linked, ${ff} packed terrain; CPU page copies ${Math.round(of.P.shadowBytes/1048576)} MiB (${of.P.uncopied} over budget)`)
+           for (const [Hx, Kx] of jx.T) !Kx.gl.isContextLost() && Kx.gl.isProgram(Hx) && (Ex++, KE(Kx.gl, Hx, Kx), null !== Kx.terrain && xx++);
+           Gx(`programs: ${Ex} live of ${jx.T.length} linked, ${xx} packed terrain; CPU page copies ${Math.round(jx.M.shadowBytes/1048576)} MiB (${jx.M.uncopied} over budget)`)
```

#### 217. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1243` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1243) · [Before (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1243)

```diff
-                 Jt = null, Jf(`WebGPU draw ranges (${ff}): ${tf.length} terrain draws recorded in a second (first ${Nf.f}; bundles replay without new ones)`);
+                 SE = null, Gx(`WebGPU draw ranges (${xx}): ${Ex.length} terrain draws recorded in a second (first ${kx.h}; bundles replay without new ones)`);
```

#### 218. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1249` → after: `L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1249) · [Before (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1249)

```diff
-             if (await (0, ct.g)(yt, "slotCheck", ["1"], Vt, jt), "1" === yt.slotCheck) return void Jf(`slot check: no answer in ${Vt} ms (only the storage fetch has one; a later answer logs on its own)`);
+             if (await (0, oE.i)(gE, "slotCheck", ["1"], DE, FE), "1" === gE.slotCheck) return void Gx(`slot check: no answer in ${DE} ms (only the storage fetch has one; a later answer logs on its own)`);
```

#### 219. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1252` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1252) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1252)

```diff
-         Jf(`check (${ff}) done: bloxdDebug.save() downloads it all`)
+         Gx(`check (${xx}) done: bloxdDebug.save() downloads it all`)
```

#### 220. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1254) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1254)

```diff
-         Jf(`check (${ff}) failed: ${String(tf)}`)
+         Gx(`check (${xx}) failed: ${String(Ex)}`)
```

#### 221. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1298-L1299` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1298-L1299) · [Before (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1298-L1299)

```diff
-       const ef = "webgpu" === Rt ? [`terrain ${ff(tf.draws)} draws ${ff(tf.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ff => If[ff].draws > 0)).map((tf => `${tf} ${ff(If[tf].draws)} draws ${ff(If[tf].faces)} faces a frame`));
-       Jf(`${vt} frames: ${ef.join(", ")||"no draws"}; uploaded ${Math.round(bf.buffer/1024)} KiB to buffers, ${Math.round(bf.texture/1024)} KiB to data textures`), vt = 0
+       const rx = "webgpu" === XE ? [`terrain ${xx(Ex.draws)} draws ${xx(Ex.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((xx => Hx[xx].draws > 0)).map((Ex => `${Ex} ${xx(Hx[Ex].draws)} draws ${xx(Hx[Ex].faces)} faces a frame`));
+       Gx(`${lE} frames: ${rx.join(", ")||"no draws"}; uploaded ${Math.round(Kx.buffer/1024)} KiB to buffers, ${Math.round(Kx.texture/1024)} KiB to data textures`), lE = 0
```

#### 222. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1302) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1302)

```diff
-   6810: (ff, tf, If) => {
+   6989: (xx, Ex, Hx) => {
```

#### 223. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1308` → after: `L1306-L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1306-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1306-L1307) · [Before (L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1308)

```diff
-       F: () => nf,
+       H: () => Bx,
+       I: () => Zx,
```

#### 224. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1310-L1315` → after: `L1309-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1309-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1309-L1314) · [Before (L1310-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1310-L1315)

```diff
-       N: () => rf,
-       P: () => Tf,
-       R: () => Kf,
-       V: () => Uf,
-       Y: () => Lf,
-       b: () => af,
+       M: () => ax,
+       Q: () => Ax,
+       T: () => dx,
+       U: () => vx,
+       W: () => Sx,
+       X: () => Gx,
```

#### 225. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1319-L1320` → after: `L1317-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1317-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1317-L1319) · [Before (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1319-L1320)

```diff
-       h: () => bf,
-       k: () => of,
+       j: () => Tx,
+       k: () => Kx,
+       m: () => jx,
```

#### 226. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1323` → after: `L1322-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1322-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1322-L1323) · [Before (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1323)

```diff
-       w: () => zf
+       t: () => hx,
+       x: () => rx
```

#### 227. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1408` → after: `L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1408) · [Before (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1408)

```diff
-       return ff.replace(`\nvec3 ${ef} = vec3(0);\n`, `\nout vec3 ${ef};\n`)
+       return xx.replace(`\nvec3 ${rx} = vec3(0);\n`, `\nout vec3 ${rx};\n`)
```

#### 228. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1419` → after: `L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1419) · [Before (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1419)

```diff
-       of = 65536,
+       jx = 65536,
```

#### 229. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1423` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1423) · [Before (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1423)

```diff
-       return null === ff.name ? `#${ff.id}` : `#${ff.id} ${ff.name}`
+       return null === xx.name ? `#${xx.id}` : `#${xx.id} ${xx.name}`
```

#### 230. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1444` → after: `L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1444) · [Before (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1444)

```diff
-   6816: (ff, tf, If) => {
+   6996: (xx, Ex, Hx) => {
```

#### 231. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1446-L1447` → after: `L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1446) · [Before (L1446-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1446-L1447)

```diff
-       c: () => ef,
-       f: () => Lf,
+       e: () => rx,
```

#### 232. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1449` → after: `L1448-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1448-L1449) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1449)

```diff
-       j: () => Ef
+       i: () => Bx,
+       m: () => ox
```

#### 233. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1451` → after: `L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1451) · [Before (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1451)

```diff
-     var bf = If(6818);
+     var Kx = Hx(6999);
```

#### 234. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1465` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1465) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1465)

```diff
-   6827: (ff, tf, If) => {
+   7008: (xx, Ex, Hx) => {
```

#### 235. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1468-L1469` → after: `L1468-L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1468-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1468-L1469) · [Before (L1468-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1468-L1469)

```diff
-       const tf = ff.adapter ? `${ff.adapter.vendor}/${ff.adapter.architecture}` : "none";
-       return `backend ${ff.backend}: reason ${ff.reason}, source ${ff.source}, adapter ${tf}`
+       const Ex = xx.adapter ? `${xx.adapter.vendor}/${xx.adapter.architecture}` : "none";
+       return `backend ${xx.backend}: reason ${xx.reason}, source ${xx.source}, adapter ${Ex}`
```

#### 236. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderDebug.js#L1472) · [Before (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderDebug.js#L1472)

```diff
-       b: () => bf
+       d: () => Kx
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderLite.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/renderLite.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070)

#### 1. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L4)

```diff
-   54215: (ff, tf, If) => {
+   54392: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L8-L20` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L8-L21) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L8-L20)

```diff
-     var bf = If(3087),
-       ef = If(2256),
-       Lf = If(5298),
-       nf = If(791),
-       Ef = If(6964),
-       af = If(42253),
-       df = If(6959),
-       sf = If(39749),
-       Df = If(39900),
-       zf = If(39848),
-       uf = If(42122),
-       Xf = If(2847);
-     var of = If(6245), Cf = If(37203);
+     var Kx = Hx(3139),
+       rx = Hx(2275),
+       vx = Hx(5450),
+       Bx = Hx(792),
+       ox = Hx(7158),
+       fx = Hx(42435),
+       cx = Hx(7155),
+       Tx = Hx(39939),
+       px = Hx(40091),
+       hx = Hx(40040),
+       Px = Hx(42323),
+       Zx = Hx(2888);
+     var jx = Hx(6382),
+       Yx = Hx(37299);
```

#### 3. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L31` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L32) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L31)

```diff
-         return void 0 === ff || ff === this.noted || tf - this.atMs < If ? null : (this.noted = ff, this.lines++, this.atMs = tf, `${this.label}: ${ff}`)
+         return void 0 === xx || xx === this.noted || Ex - this.atMs < Hx ? null : (this.noted = xx, this.lines++, this.atMs = Ex, `${this.label}: ${xx}`)
```

#### 4. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L41` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L42) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L41)

```diff
-         return this.linkLinesLogged = bf + If.length, ef > 0 ? [`gl link lines: ${ef} not logged`, ...Lf] : Lf
+         return this.linkLinesLogged = Kx + Hx.length, rx > 0 ? [`gl link lines: ${rx} not logged`, ...vx] : vx
```

#### 5. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L47-L48` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L48-L49) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L47-L48)

```diff
-             const [If, bf] = ff.split(":"), ef = null !== (tf = wf.get(If.slice(-1))) && void 0 !== tf ? tf : "";
-             return `gl link failed: program row ${parseInt(If)}${ef}, read ${bf} ms after issue`
+             const [Hx, Kx] = xx.split(":"), rx = null !== (Ex = Sx.get(Hx.slice(-1))) && void 0 !== Ex ? Ex : "";
+             return `gl link failed: program row ${parseInt(Hx)}${rx}, read ${Kx} ms after issue`
```

#### 6. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L53` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L54) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L53)

```diff
-         return this.heldLogged || void 0 === ff ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ff}`)
+         return this.heldLogged || void 0 === xx ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${xx}`)
```

#### 7. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L57-L61` → after: `L58-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L58-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L58-L62) · [Before (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L57-L61)

```diff
-         return [ef && `${ef}; tab ${(0,Cf.e)(bf)}`, this.programUse.line(tf, If)].filter((ff => null !== ff))
-       }
-     }
-     var rf = If(6827),
-       Tf = If(11335);
+         return [rx && `${rx}; tab ${(0,Yx.h)(Kx)}`, this.programUse.line(Ex, Hx)].filter((xx => null !== xx))
+       }
+     }
+     var ux = Hx(7008),
+       ax = Hx(11533);
```

#### 8. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L83-L84` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L84-L85) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L83-L84)

```diff
-             Lf = "first" === tf ? "the first frame" : "visibility" === tf ? "the first frame since the tab was hidden or shown" : "nested" === tf ? "inside another frame's call" : `${(0,Tf.b)(tf)} ms since the last frame's call${ff.skippedAnimationFrames>0?` (${ff.skippedAnimatio … [truncated]
-           return `slow frame +${Math.round(ff.enteredMs)} (${ff.raf?"animation frame":"event's frame"}, ${ff.kind}): ${Lf}; feeds ${(0,Tf.b)(ff.coreStartMs-ff.enteredMs)} ms, core ${(0,Tf.b)(If)} ms (before ticks ${(0,Tf.b)(Math.max(0,If-bf-ef))}, ${ff.ticks} ticks ${(0,Tf.b)(bf) … [truncated]
+             vx = "first" === Ex ? "the first frame" : "visibility" === Ex ? "the first frame since the tab was hidden or shown" : "nested" === Ex ? "inside another frame's call" : `${(0,ax.c)(Ex)} ms since the last frame's call${xx.skippedAnimationFrames>0?` (${xx.skippedAnimatio … [truncated]
+           return `slow frame +${Math.round(xx.enteredMs)} (${xx.raf?"animation frame":"event's frame"}, ${xx.kind}): ${vx}; feeds ${(0,ax.c)(xx.coreStartMs-xx.enteredMs)} ms, core ${(0,ax.c)(Hx)} ms (before ticks ${(0,ax.c)(Math.max(0,Hx-Kx-rx))}, ${xx.ticks} ticks ${(0,ax.c)(Kx) … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L86` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L87) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L86)

```diff
-         return 30 === this.lines ? `${ef}; later slow frames unlogged` : ef
+         return 30 === this.lines ? `${rx}; later slow frames unlogged` : rx
```

#### 10. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L125` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L126) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L125)

```diff
-       return If >= 10 ? `${Math.round(If)}` : If.toFixed(1).replace(/\.0$/, "")
+       return Hx >= 10 ? `${Math.round(Hx)}` : Hx.toFixed(1).replace(/\.0$/, "")
```

#### 11. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L129` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L130) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L129)

```diff
-       return `${(ff/tf/1024).toFixed(1)} KiB`
+       return `${(xx/Ex/1024).toFixed(1)} KiB`
```

#### 12. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L146-L147` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L147-L148) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L146-L147)

```diff
-         bf = [`${Math.round(If)}s: ${ff.drawn} drawn (${(ff.drawn/If).toFixed(1)}/s), ${ff.paced} paced, ${ff.frames-ff.drawn-ff.paced} skipped`, `gap max ${Math.round(ff.gapMaxMs)} ms, ${ff.longGaps} over 50 ms`, `render cpu ${ff.drawn?(ff.renderUs/ff.drawn/1e3).toFixed(2):"-"}  … [truncated]
-       null !== tf.gpu && bf.push(`gpu ${tf.gpu.timed?(tf.gpu.us/tf.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${tf.gpu.timed} timed`);
+         Kx = [`${Math.round(Hx)}s: ${xx.drawn} drawn (${(xx.drawn/Hx).toFixed(1)}/s), ${xx.paced} paced, ${xx.frames-xx.drawn-xx.paced} skipped`, `gap max ${Math.round(xx.gapMaxMs)} ms, ${xx.longGaps} over 50 ms`, `render cpu ${xx.drawn?(xx.renderUs/xx.drawn/1e3).toFixed(2):"-"}  … [truncated]
+       null !== Ex.gpu && Kx.push(`gpu ${Ex.gpu.timed?(Ex.gpu.us/Ex.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Ex.gpu.timed} timed`);
```

#### 13. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L149` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L150) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L149)

```diff
-       bf.push(null === ef ? "draws none yet" : `draws ${(0,af.c)(ef)} (terrain ${ef.terrainOpaque}+${ef.terrainTransparent}, pack ${ef.terrainPack}, meshes ${ef.regular+ef.thin+ef.line+ef.text} (${ef.text} text, ${ef.thin} thin, ${ef.line} line), sky ${ef.earthSky+ef.skyMeshes},  … [truncated]
+       Kx.push(null === rx ? "draws none yet" : `draws ${(0,fx.d)(rx)} (terrain ${rx.terrainOpaque}+${rx.terrainTransparent}, pack ${rx.terrainPack}, meshes ${rx.regular+rx.thin+rx.line+rx.text} (${rx.text} text, ${rx.thin} thin, ${rx.line} line), sky ${rx.earthSky+rx.skyMeshes},  … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L160` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L161) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L160)

```diff
-           nf.push(`${af} ${lf(ff,If)}${void 0===df?"":` of ${Bf(tf,If)}`}`)
+           Bx.push(`${fx} ${bx(xx,Hx)}${void 0===cx?"":` of ${Qx(Ex,Hx)}`}`)
```

#### 15. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L162` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L163) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L162)

```diff
-         return `gl calls ${lf(ef,If)} a drawn frame (${nf.join(", ")}, other ${lf(Lf,If)})`
+         return `gl calls ${bx(rx,Hx)} a drawn frame (${Bx.join(", ")}, other ${bx(vx,Hx)})`
```

#### 16. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L165-L166` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L166-L167) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L165-L166)

```diff
-       const nf = null === tf.gpuBytesBefore ? "" : ` (${tf.gpuBytes>=tf.gpuBytesBefore?"+":"-"}${Kf(Math.abs(tf.gpuBytes-tf.gpuBytesBefore))})`;
-       return bf.push(`gpu mem ${Kf(tf.gpuBytes)} MiB${nf}`), bf.push(`pending ${tf.pending}`, "terrain " + (tf.terrainDrawn ? "drawn" : "not drawn yet")), tf.eventsUnlogged > 0 && bf.push(`${tf.eventsUnlogged} events unlogged`), bf.join("; ")
+       const Bx = null === Ex.gpuBytesBefore ? "" : ` (${Ex.gpuBytes>=Ex.gpuBytesBefore?"+":"-"}${Ax(Math.abs(Ex.gpuBytes-Ex.gpuBytesBefore))})`;
+       return Kx.push(`gpu mem ${Ax(Ex.gpuBytes)} MiB${Bx}`), Kx.push(`pending ${Ex.pending}`, "terrain " + (Ex.terrainDrawn ? "drawn" : "not drawn yet")), Ex.eventsUnlogged > 0 && Kx.push(`${Ex.eventsUnlogged} events unlogged`), Kx.join("; ")
```

#### 17. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L173` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L174) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L173)

```diff
-         return this.logged >= 20 || this.seen.has(ff) ? (this.unlogged++, null) : (this.seen.add(ff), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${ff}` : ff)
+         return this.logged >= 20 || this.seen.has(xx) ? (this.unlogged++, null) : (this.seen.add(xx), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${xx}` : xx)
```

#### 18. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L182` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L183) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L182)

```diff
-       (0, Xf.i)("renderlite", ff)
+       (0, Zx.m)("renderlite", xx)
```

#### 19. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L186` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L187) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L186)

```diff
-         this.frames = new kf, this.slowFrames = new Of, this.decodeLines = 0, this.events = new Sf, this.programLines = new Jf, this.compileSummary = new Uf("webgpu compiles"), this.hidden = new Cf.d, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, th … [truncated]
+         this.frames = new tx, this.slowFrames = new Rx, this.decodeLines = 0, this.events = new Fx, this.programLines = new Gx, this.compileSummary = new dx("webgpu compiles"), this.hidden = new Yx.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, th … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L190` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L191) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L190)

```diff
-             return If < 20 && ff.width * ff.height * 4 < 1048576 ? null : `image decode ${null===ff.url?"bytes":null!==(tf=ff.url.split("?")[0].split("/").pop())&&void 0!==tf?tf:ff.url} ${ff.width}x${ff.height} (${Math.round(ff.bytes/1024)} KB PNG) +${Math.round(ff.startMs)}: cal … [truncated]
+             return Hx < 20 && xx.width * xx.height * 4 < 1048576 ? null : `image decode ${null===xx.url?"bytes":null!==(Ex=xx.url.split("?")[0].split("/").pop())&&void 0!==Ex?Ex:xx.url} ${xx.width}x${xx.height} (${Math.round(xx.bytes/1024)} KB PNG) +${Math.round(xx.startMs)}: cal … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L196` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L197) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L196)

```diff
-         }, this.tD = () => {
+         }, this.zp = () => {
```

#### 22. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L209-L210` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L210-L211) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L209-L210)

```diff
-           const df = If.headerWord(Ef.K.GpuTimed),
-             zf = If.headerWord(Ef.K.GpuFrameUs),
+           const cx = Hx.headerWord(ox.I.GpuTimed),
+             hx = Hx.headerWord(ox.I.GpuFrameUs),
```

#### 23. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L215-L216` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L216-L217) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L215-L216)

```diff
-             Xf = (0, af.g)(ef.api),
-             of = this.sampled === If ? this.censusAtStart : null;
+             Zx = (0, fx.f)(rx.api),
+             jx = this.sampled === Hx ? this.censusAtStart : null;
```

#### 24. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L218` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L219) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L218)

```diff
-           const Cf = null !== (ff = null === (tf = (0, sf.ab)((0, bf.x)())) || void 0 === tf ? void 0 : tf.lG()) && void 0 !== ff ? ff : 0;
+           const Yx = null !== (xx = null === (Ex = (0, Tx.ib)((0, Kx.D)())) || void 0 === Ex ? void 0 : Ex.oN()) && void 0 !== xx ? xx : 0;
```

#### 25. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L223` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L224) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L223)

```diff
-             censusBefore: of,
+             censusBefore: jx,
```

#### 26. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L226-L227` → after: `L227-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L227-L228) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L226-L227)

```diff
-             pending: If.headerWord(Ef.K.RenderPending),
-             terrainDrawn: 0 !== (If.headerWord(Ef.K.LoadSteps) & Ef.$.TerrainDrawn),
+             pending: Hx.headerWord(ox.I.RenderPending),
+             terrainDrawn: 0 !== (Hx.headerWord(ox.I.LoadSteps) & ox.X.TerrainDrawn),
```

#### 27. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L231-L232` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L232-L233) · [Before (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L231-L232)

```diff
-           void 0 !== (null === wf || void 0 === wf ? void 0 : wf.meshMaterials) && (Vf(`mesh materials ${wf.meshMaterials}`), delete wf.meshMaterials), this.gpuBytes = Cf, this.windowStart = Lf
-         }, this.webGpu = "webgpu" === (null === ff || void 0 === ff ? void 0 : ff.backend), Vf(`${(0,rf.b)(ff)}; client ${ef.n.client} (${ef.n.reason})`), setInterval(this.tD, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, uf.p)(this.decoded)
+           void 0 !== (null === Sx || void 0 === Sx ? void 0 : Sx.meshMaterials) && (Xx(`mesh materials ${Sx.meshMaterials}`), delete Sx.meshMaterials), this.gpuBytes = Yx, this.windowStart = vx
+         }, this.webGpu = "webgpu" === (null === xx || void 0 === xx ? void 0 : xx.backend), Xx(`${(0,ux.d)(xx)}; client ${rx.v.client} (${rx.v.reason})`), setInterval(this.zp, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Px.l)(this.decoded)
```

#### 28. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L239-L240` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L240-L241) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L239-L240)

```diff
-         const Lf = ff.headerWord(Ef.K.RenderUs);
-         this.frames.frame(If.coreStartMs, tf, "drawn" === tf ? Lf : 0);
+         const vx = xx.headerWord(ox.I.RenderUs);
+         this.frames.frame(Hx.coreStartMs, Ex, "drawn" === Ex ? vx : 0);
```

#### 29. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L245` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L246) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L245)

```diff
-           tickUs: ff.headerWord(Ef.K.TickUs),
+           tickUs: xx.headerWord(ox.I.TickUs),
```

#### 30. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L247` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L248) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L247)

```diff
-           ticks: ff.headerWord(Ef.K.TicksRun),
+           ticks: xx.headerWord(ox.I.TicksRun),
```

#### 31. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L262` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L263) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L262)

```diff
-           if (bf >= Ef.p.RenderDeviceLost && bf <= Ef.p.RenderSerialLinks) this.event(`render error ${(0,df.Td)(bf)}${null!==(tf=null===(If=(0,zf.b)(bf,ef))||void 0===If?void 0:If.words)&&void 0!==tf?tf:""} (detail ${ef})`)
+           if (Kx >= ox.m.RenderDeviceLost && Kx <= ox.m.RenderSerialLinks) this.event(`render error ${(0,cx.re)(Kx)}${null!==(Ex=null===(Hx=(0,hx.e)(Kx,rx))||void 0===Hx?void 0:Hx.words)&&void 0!==Ex?Ex:""} (detail ${rx})`)
```

#### 32. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L266` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L267) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L266)

```diff
-         this.censusAtStart = null, this.event(`render reload: ${ff?"webgpu":"gl"} ${If}, losses ${tf}${void 0===bf?"":`: ${bf}`}`)
+         this.censusAtStart = null, this.event(`render reload: ${xx?"webgpu":"gl"} ${Hx}, losses ${Ex}${void 0===Kx?"":`: ${Kx}`}`)
```

#### 33. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L270-L271` → after: `L271-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L271-L272) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L270-L271)

```diff
-           ef = 3 === (null === bf || void 0 === bf ? void 0 : bf.length) ? `vertex arrays ${bf[0]}, keyed draws peak ${bf[1]} (sweep floor ${bf[2]})` : "vertex arrays unnoted";
-         this.censusAtStart = null, this.event(`gl context lost ${ff?"in game":"at home"}: ${ef}, render distance ${null!==If&&void 0!==If?If:"none"}`)
+           rx = 3 === (null === Kx || void 0 === Kx ? void 0 : Kx.length) ? `vertex arrays ${Kx[0]}, keyed draws peak ${Kx[1]} (sweep floor ${Kx[2]})` : "vertex arrays unnoted";
+         this.censusAtStart = null, this.event(`gl context lost ${xx?"in game":"at home"}: ${rx}, render distance ${null!==Hx&&void 0!==Hx?Hx:"none"}`)
```

#### 34. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L281` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L282) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L281)

```diff
-           return `first view playable at ${tf} ms, ${null===If?"player never bound":`${Math.round(If)} ms since the player was bound`}, ${null!==ef?`by the ${ef.backstop} backstop, ${ef.cause}`:bf?"drawn whole":"no renderer"}`
+           return `first view playable at ${Ex} ms, ${null===Hx?"player never bound":`${Math.round(Hx)} ms since the player was bound`}, ${null!==rx?`by the ${rx.backstop} backstop, ${rx.cause}`:Kx?"drawn whole":"no renderer"}`
```

#### 35. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L290-L292` → after: `L291-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L291-L293) · [Before (L290-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L290-L292)

```diff
-         const ef = null !== bf && 0 !== bf.lastError ? `, last error ${(0,df.Td)(bf.lastError)} (detail ${bf.lastErrorDetail})` : "",
-           Lf = If instanceof Error ? `${If.name}: ${If.message}` : null === If || void 0 === If ? "" : String(If);
-         this.event(`core stopped at ${tf}${ef}${Lf&&`: ${Lf}`}`)
+         const rx = null !== Kx && 0 !== Kx.lastError ? `, last error ${(0,cx.re)(Kx.lastError)} (detail ${Kx.lastErrorDetail})` : "",
+           vx = Hx instanceof Error ? `${Hx.name}: ${Hx.message}` : null === Hx || void 0 === Hx ? "" : String(Hx);
+         this.event(`core stopped at ${Ex}${rx}${vx&&`: ${vx}`}`)
```

#### 36. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L302` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L303) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L302)

```diff
-         this.censusAtStart = null === tf || tf.isStopped || !0 !== (null === If || void 0 === If ? void 0 : If.isCoreRunning) ? null : (0, af.g)(If.api), null === tf || tf.isStopped ? this.sampled = null : (this.sampled = tf, this.gpuTimed = tf.headerWord(Ef.K.GpuTimed), this.gpu … [truncated]
+         this.censusAtStart = null === Ex || Ex.isStopped || !0 !== (null === Hx || void 0 === Hx ? void 0 : Hx.isCoreRunning) ? null : (0, fx.f)(Hx.api), null === Ex || Ex.isStopped ? this.sampled = null : (this.sampled = Ex, this.gpuTimed = Ex.headerWord(ox.I.GpuTimed), this.gpu … [truncated]
```

#### 37. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L314-L315` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L315-L316) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L314-L315)

```diff
-           const ff = (0, Lf.k)();
-           Vf(`prejoin ${tf.prejoin}${null===ff?"":`; ${ff}`}`)
+           const xx = (0, vx.g)();
+           Xx(`prejoin ${Ex.prejoin}${null===xx?"":`; ${xx}`}`)
```

#### 38. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L317` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L318) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L317)

```diff
-         void 0 !== (null === tf || void 0 === tf ? void 0 : tf.underwaterPrewarm) && tf.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = tf.underwaterPrewarm, Vf(`underwater ${tf.underwaterPrewarm}`))
+         void 0 !== (null === Ex || void 0 === Ex ? void 0 : Ex.underwaterPrewarm) && Ex.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = Ex.underwaterPrewarm, Xx(`underwater ${Ex.underwaterPrewarm}`))
```

#### 39. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L322` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L323) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L322)

```diff
-         this.gridLogged || void 0 === tf || (this.gridLogged = !0, Vf(`gl1 grid ${tf}`))
+         this.gridLogged || void 0 === Ex || (this.gridLogged = !0, Xx(`gl1 grid ${Ex}`))
```

#### 40. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L329-L331` → after: `L330-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L330-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L330-L332) · [Before (L329-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L329-L331)

```diff
-           bf = (0, nf.y)(),
-           ef = void 0 === (null === If || void 0 === If ? void 0 : If.parallelCompile) ? "" : `; parallel compile ${If.parallelCompile}`;
-         Vf(`renderer gl ${bf?`${bf.vendor} / ${bf.renderer}`:"(not read)"}; terrain fetch ${null!==(ff=null===If||void 0===If?void 0:If.fetch)&&void 0!==ff?ff:"(not noted)"}${ef}`), Vf(`renderer caps ${null!==(tf=null===If||void 0===If?void 0:If.caps)&&void 0!==tf?tf:"(not noted) … [truncated]
+           Kx = (0, Bx.t)(),
+           rx = void 0 === (null === Hx || void 0 === Hx ? void 0 : Hx.parallelCompile) ? "" : `; parallel compile ${Hx.parallelCompile}`;
+         Xx(`renderer gl ${Kx?`${Kx.vendor} / ${Kx.renderer}`:"(not read)"}; terrain fetch ${null!==(xx=null===Hx||void 0===Hx?void 0:Hx.fetch)&&void 0!==xx?xx:"(not noted)"}${rx}`), Xx(`renderer caps ${null!==(Ex=null===Hx||void 0===Hx?void 0:Hx.caps)&&void 0!==Ex?Ex:"(not noted) … [truncated]
```

#### 41. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L337` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L338) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L337)

```diff
-       return (0, of.c)(), Rf ??= new jf(ff), Rf
+       return (0, jx.e)(), gx ??= new qx(xx), gx
```

#### 42. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L340` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L341) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L340)

```diff
-   6827: (ff, tf, If) => {
+   7008: (xx, Ex, Hx) => {
```

#### 43. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L343-L344` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L344-L345) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L343-L344)

```diff
-       const tf = ff.adapter ? `${ff.adapter.vendor}/${ff.adapter.architecture}` : "none";
-       return `backend ${ff.backend}: reason ${ff.reason}, source ${ff.source}, adapter ${tf}`
+       const Ex = xx.adapter ? `${xx.adapter.vendor}/${xx.adapter.architecture}` : "none";
+       return `backend ${xx.backend}: reason ${xx.reason}, source ${xx.source}, adapter ${Ex}`
```

#### 44. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L347` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L348) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L347)

```diff
-       b: () => bf
+       d: () => Kx
```

#### 45. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L350-L352` → after: `L351-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L351-L353) · [Before (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L350-L352)

```diff
-   37203: (ff, tf, If) => {
-     function bf(ff) {
-       return `hidden ${ff.changes} changes, ${Math.round(ff.hiddenMs)} ms`
+   37299: (xx, Ex, Hx) => {
+     function Kx(xx) {
+       return `hidden ${xx.changes} changes, ${Math.round(xx.hiddenMs)} ms`
```

#### 46. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L355-L356` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L356-L357) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L355-L356)

```diff
-       d: () => ef,
-       e: () => bf
+       e: () => rx,
+       h: () => Kx
```

#### 47. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L363` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L364) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L363)

```diff
-         this.changes++, document.hidden ? this.hiddenSinceMs = ff : this.hiddenSinceMs >= 0 && (this.hiddenMs += ff - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+         this.changes++, document.hidden ? this.hiddenSinceMs = xx : this.hiddenSinceMs >= 0 && (this.hiddenMs += xx - this.hiddenSinceMs, this.hiddenSinceMs = -1)
```

#### 48. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L373` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L374) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L373)

```diff
-   42253: (ff, tf, If) => {
+   42435: (xx, Ex, Hx) => {
```

#### 49. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L375-L377` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L376-L378) · [Before (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L375-L377)

```diff
-       c: () => nf,
-       g: () => Lf,
-       j: () => Ef
+       d: () => Bx,
+       f: () => vx,
+       i: () => ox
```

#### 50. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L379-L380` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L380-L381) · [Before (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L379-L380)

```diff
-     var bf = If(41866),
-       ef = If(39900);
+     var Kx = Hx(42067),
+       rx = Hx(40091);
```

#### 51. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L397-L398` → after: `L398-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L398-L399) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L397-L398)

```diff
-       if (ff.queries.drawCensus() < bf.Ob.BYTES) return null;
-       const tf = ff.memoryData(ff.scratch(), bf.Ob.BYTES, 4, "the draw census");
+       if (xx.queries.drawCensus() < Kx.xb.BYTES) return null;
+       const Ex = xx.memoryData(xx.scratch(), Kx.xb.BYTES, 4, "the draw census");
```

#### 52. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L400-L425` → after: `L401-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L401-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L401-L426) · [Before (L400-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L400-L425)

```diff
-         terrainOpaque: bf.Ob.terrainOpaque(tf, 0),
-         terrainTransparent: bf.Ob.terrainTransparent(tf, 0),
-         terrainPack: bf.Ob.terrainPack(tf, 0),
-         earthSky: bf.Ob.earthSky(tf, 0),
-         skyMeshes: bf.Ob.skyMeshes(tf, 0),
-         regular: bf.Ob.regular(tf, 0),
-         thin: bf.Ob.thin(tf, 0),
-         line: bf.Ob.line(tf, 0),
-         text: bf.Ob.text(tf, 0),
-         particles: bf.Ob.particles(tf, 0),
-         terrainParts: bf.Ob.terrainParts(tf, 0),
-         terrainCompiling: bf.Ob.terrainCompiling(tf, 0),
-         ringCopiesMax: bf.Ob.ringCopiesMax(tf, 0),
-         ringBusyWrites: bf.Ob.ringBusyWrites(tf, 0),
-         glCalls: bf.Ob.glCalls(tf, 0),
-         glDraws: bf.Ob.glDraws(tf, 0),
- ... (10 more removed lines; see GitHub link above)
+         terrainOpaque: Kx.xb.terrainOpaque(Ex, 0),
+         terrainTransparent: Kx.xb.terrainTransparent(Ex, 0),
+         terrainPack: Kx.xb.terrainPack(Ex, 0),
+         earthSky: Kx.xb.earthSky(Ex, 0),
+         skyMeshes: Kx.xb.skyMeshes(Ex, 0),
+         regular: Kx.xb.regular(Ex, 0),
+         thin: Kx.xb.thin(Ex, 0),
+         line: Kx.xb.line(Ex, 0),
+         text: Kx.xb.text(Ex, 0),
+         particles: Kx.xb.particles(Ex, 0),
+         terrainParts: Kx.xb.terrainParts(Ex, 0),
+         terrainCompiling: Kx.xb.terrainCompiling(Ex, 0),
+         ringCopiesMax: Kx.xb.ringCopiesMax(Ex, 0),
+         ringBusyWrites: Kx.xb.ringBusyWrites(Ex, 0),
+         glCalls: Kx.xb.glCalls(Ex, 0),
+         glDraws: Kx.xb.glDraws(Ex, 0),
+ ... (10 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L463` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L464) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L463)

```diff
-           value: `${nf(tf)}`
+           value: `${Bx(Ex)}`
```

#### 54. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L466` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L467) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L466)

```diff
-           value: `${If} opaque / ${bf} transparent (${ef} shader pack)`
+           value: `${Hx} opaque / ${Kx} transparent (${rx} shader pack)`
```

#### 55. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L469` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L470) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L469)

```diff
-           value: `${df} / ${sf}`
+           value: `${cx} / ${Tx}`
```

#### 56. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L472` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L473) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L472)

```diff
-           value: `${zf} / ${Df}`
+           value: `${hx} / ${px}`
```

#### 57. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L475` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderLite.js#L476) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderLite.js#L475)

```diff
-           value: `${Ef+af} / ${uf}`
+           value: `${ox+fx} / ${Px}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderProbe.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/renderProbe.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff)

#### 1. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderProbe.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderProbe.js#L4)

```diff
-   54242: (ff, tf, If) => {
+   54413: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11)

```diff
-     var bf = If(736),
-       ef = If(6150),
-       Lf = If(2847),
-       nf = If(6245);
+     var Kx = Hx(738),
+       rx = Hx(6297),
+       vx = Hx(2888),
+       Bx = Hx(6382);
```

#### 3. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderProbe.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderProbe.js#L24)

```diff
-       return `${ff}; ${If?`os ${If.os}, gpu ${null!==(ef=If.gpuFamily)&&void 0!==ef?ef:"unknown"} ${null!==(Lf=If.gpuModel)&&void 0!==Lf?Lf:"unknown"}`:"device unknown"}, version ${bf.e}; ${tf}`
+       return `${xx}; ${Hx?`os ${Hx.os}, gpu ${null!==(rx=Hx.gpuFamily)&&void 0!==rx?rx:"unknown"} ${null!==(vx=Hx.gpuModel)&&void 0!==vx?vx:"unknown"}`:"device unknown"}, version ${Kx.d}; ${Ex}`
```

#### 4. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderProbe.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderProbe.js#L29)

```diff
-       const If = null !== (tf = null === ff || void 0 === ff ? void 0 : ff.backend) && void 0 !== tf ? tf : "none";
+       const Hx = null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.backend) && void 0 !== Ex ? Ex : "none";
```

#### 5. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderProbe.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderProbe.js#L31)

```diff
-         const ff = (0, nf.c)();
+         const xx = (0, Bx.e)();
```

#### 6. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderProbe.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderProbe.js#L36)

```diff
-         return void(0, Lf.i)("renderprobe", `decode and particle probes not run: the renderer is ${If}, and they read WebGL2's draws`)
+         return void(0, vx.m)("renderprobe", `decode and particle probes not run: the renderer is ${Hx}, and they read WebGL2's draws`)
```

#### 7. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderProbe.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderProbe.js#L38)

```diff
-       const bf = (0, nf.c)();
+       const Kx = (0, Bx.e)();
```

#### 8. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L43-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44)

```diff
-         of df)(0, nf.g)(bf, Df, ["1", "pending"], af, Ef).then((ff => {
-         void 0 !== ff && (0, Lf.i)("renderprobe", sf(zf, ff, (0, ef.c)(!1)))
+         of cx)(0, Bx.i)(Kx, px, ["1", "pending"], fx, ox).then((xx => {
+         void 0 !== xx && (0, vx.m)("renderprobe", Tx(hx, xx, (0, rx.d)(!1)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9)

#### 1. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4)

```diff
-   64142: (ff, tf, If) => {
+   64163: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11)

```diff
-     var bf = If(728),
-       ef = If(3658),
-       Lf = If(52839);
+     var Kx = Hx(732),
+       rx = Hx(3722),
+       vx = Hx(53009);
```

#### 3. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14)

```diff
-       if (ff.metaInfo === bf.d || "Iron Guardian" === ff.type || "Gold Guardian" === ff.type) return !0;
+       if (xx.metaInfo === Kx.c || "Iron Guardian" === xx.type || "Gold Guardian" === xx.type) return !0;
```

#### 4. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20)

```diff
-         const bf = (0, ef.i)(ff);
+         const Kx = (0, rx.j)(xx);
```

#### 5. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L24)

```diff
-     }(0, Lf.f)("skyblock", ((ff, tf) => {
+     }(0, vx.h)("skyblock", ((xx, Ex) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/scrollDebug.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/scrollDebug.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d)

#### 1. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/scrollDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/scrollDebug.js#L4)

```diff
-   6830: (ff, tf, If) => {
+   7010: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/scrollDebug.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/scrollDebug.js#L12)

```diff
-       fullStateText: () => of,
+       fullStateText: () => jx,
```

#### 3. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L16-L17` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17)

```diff
-     var bf = If(22),
-       ef = If(2847);
+     var Kx = Hx(25),
+       rx = Hx(2888);
```

#### 4. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/scrollDebug.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/scrollDebug.js#L59)

```diff
-       return `${df[ff]} ${tf}`
+       return `${cx[xx]} ${Ex}`
```

#### 5. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/scrollDebug.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/scrollDebug.js#L62)

```diff
-     function of(ff) {
+     function jx(xx) {
```

#### 6. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/scrollDebug.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/scrollDebug.js#L71)

```diff
-         return [Xf(ef, `${Lf?`${ff[ef]} -> ${tf[ef]}`:String(tf[ef])}${nf?` (via ${If[ef]}..${bf[ef]})`:""}`)]
+         return [Zx(rx, `${vx?`${xx[rx]} -> ${Ex[rx]}`:String(Ex[rx])}${Bx?` (via ${Hx[rx]}..${Kx[rx]})`:""}`)]
```

#### 7. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82)

```diff
-       const If = (null !== (tf = ff.getAttribute("class")) && void 0 !== tf ? tf : "").trim().replace(/\s+/g, ".").slice(0, 40);
-       return `${ff.tagName.toLowerCase()}${If?`.${If}`:""}`
+       const Hx = (null !== (Ex = xx.getAttribute("class")) && void 0 !== Ex ? Ex : "").trim().replace(/\s+/g, ".").slice(0, 40);
+       return `${xx.tagName.toLowerCase()}${Hx?`.${Hx}`:""}`
```

#### 8. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/scrollDebug.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/scrollDebug.js#L89)

```diff
-         "auto" !== ff && If.push(`${ff} on ${Uf(bf)}`)
+         "auto" !== xx && Hx.push(`${xx} on ${dx(Kx)}`)
```

#### 9. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/scrollDebug.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/scrollDebug.js#L91)

```diff
-       return `${Uf(ff)} touch-action ${tf(ff)}${If.length>0?` (${If.join(", ")})`:""}`
+       return `${dx(xx)} touch-action ${Ex(xx)}${Hx.length>0?` (${Hx.join(", ")})`:""}`
```

#### 10. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/scrollDebug.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/scrollDebug.js#L110)

```diff
-           if (this.lines === Ef) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Ef} lines logged`);
+           if (this.lines === ox) return this.capped = !0, void this.deps.log(`further changes unlogged: ${ox} lines logged`);
```

#### 11. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L112-L114` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115) · [Before (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L114)

```diff
-           const of = null === af ? "no touch yet" : `touch on ${af.text}, ${Math.round(this.burstStartMs-af.atMs)} ms before`, Jf = null === ef ? "" : `; inner scroll ${Uf(ef)} scrollTop ${zf(ef.scrollTop,1)}`;
-           this.deps.log(`moved over ${Math.round(ff-this.burstStartMs)} ms; ${of}${Jf}: ${Cf(bf,If,df,Df)}`)
-         }, this.last = ff.read(), this.low = this.last, this.high = this.last, ff.log(`start: ${of(this.last)}`)
+           const jx = null === fx ? "no touch yet" : `touch on ${fx.text}, ${Math.round(this.burstStartMs-fx.atMs)} ms before`,
+             Gx = null === rx ? "" : `; inner scroll ${dx(rx)} scrollTop ${hx(rx.scrollTop,1)}`;
+           this.deps.log(`moved over ${Math.round(xx-this.burstStartMs)} ms; ${jx}${Gx}: ${Yx(Kx,Hx,cx,px)}`)
+         }, this.last = xx.read(), this.low = this.last, this.high = this.last, xx.log(`start: ${jx(this.last)}`)
```

#### 12. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L124` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/scrollDebug.js#L125) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/scrollDebug.js#L124)

```diff
-         this.low = wf(this.low, bf, Math.min), this.high = wf(this.high, bf, Math.max), this.innerScrolled = null !== ff && void 0 !== ff ? ff : this.innerScrolled
+         this.low = Sx(this.low, Kx, Math.min), this.high = Sx(this.high, Kx, Math.max), this.innerScrolled = null !== xx && void 0 !== xx ? xx : this.innerScrolled
```

#### 13. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L132` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/scrollDebug.js#L133) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/scrollDebug.js#L132)

```diff
-         inGame: () => "inGame" === bf.c.get("gameState"),
+         inGame: () => "inGame" === Kx.d.get("gameState"),
```

#### 14. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L135` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/scrollDebug.js#L136) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/scrollDebug.js#L135)

```diff
-           (0, ef.i)("scroll", ff)
+           (0, rx.m)("scroll", xx)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (168 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4)

```diff
-   40946: (ff, tf, If) => {
+   41140: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L8-L10)

```diff
-     var bf = If(5114),
-       ef = If(40949),
-       Lf = If(40933);
+     var Kx = Hx(5214),
+       rx = Hx(41142),
+       vx = Hx(41131);
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L41)

```diff
-     function of(ff) {
+     function jx(xx) {
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L44-L45` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L44-L45) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L44-L45)

```diff
-       let If = Cf(`?${tf}`).slice(1);
-       return If === tf && (If = of(tf)), If === tf ? ff : encodeURIComponent(If)
+       let Hx = Yx(`?${Ex}`).slice(1);
+       return Hx === Ex && (Hx = jx(Ex)), Hx === Ex ? xx : encodeURIComponent(Hx)
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L51-L56` → after: `L51-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L51-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L51-L56) · [Before (L51-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L51-L56)

```diff
-         const Lf = (null !== (ef = Xf(If)) && void 0 !== ef ? ef : If).toLowerCase();
-         if (Ef.has(Lf)) return `${tf}${If}=${df}`;
-         if (af.has(Lf) && "" !== bf) return `${tf}${If}=<masked>`;
-         const nf = of(bf);
-         return nf === bf ? ff : `${tf}${If}=${nf}`
-       })).replace(Df, `$1${df}`) : ff
+         const vx = (null !== (rx = Zx(Hx)) && void 0 !== rx ? rx : Hx).toLowerCase();
+         if (ox.has(vx)) return `${Ex}${Hx}=${cx}`;
+         if (fx.has(vx) && "" !== Kx) return `${Ex}${Hx}=<masked>`;
+         const Bx = jx(Kx);
+         return Bx === Kx ? xx : `${Ex}${Hx}=${Bx}`
+       })).replace(px, `$1${cx}`) : xx
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L65)

```diff
-       return uf.test(ff) ? df : Cf(ff)
+       return Px.test(xx) ? cx : Yx(xx)
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L89)

```diff
-               If && "object" === typeof If && (tf.type === bf.b.Plugin && "string" === typeof ff.plugin && ff.plugin.includes("console") ? Tf(If) : rf(If))
+               Hx && "object" === typeof Hx && (Ex.type === Kx.e.Plugin && "string" === typeof xx.plugin && xx.plugin.includes("console") ? ax(Hx) : ux(Hx))
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L102` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L102) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L102)

```diff
-       return "style" === bf ? tf.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Bf.has(bf) && "A" !== If.tagName ? Uf(ff, tf) : kf.has(bf) || Kf.has(bf) || bf.startsWith("data-pad-") && !lf.has(bf) ? tf : tf.replace(/\S/g, "*")
+       return "style" === Kx ? Ex.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Qx.has(Kx) && "A" !== Hx.tagName ? dx(xx, Ex) : tx.has(Kx) || Ax.has(Kx) || Kx.startsWith("data-pad-") && !bx.has(Kx) ? Ex : Ex.replace(/\S/g, "*")
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L113-L114` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L113-L114) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L113-L114)

```diff
-       const [If = "", ...bf] = tf.pathname.split("/").slice(1), ef = `/${If}${bf.some((ff=>""!==ff))?"/*":""}`;
-       return ff.startsWith("/") ? ef : `${tf.origin}${ef}`
+       const [Hx = "", ...Kx] = Ex.pathname.split("/").slice(1), rx = `/${Hx}${Kx.some((xx=>""!==xx))?"/*":""}`;
+       return xx.startsWith("/") ? rx : `${Ex.origin}${rx}`
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L129)

```diff
-       }(ff.properties.$snapshot_data), Vf(ff.properties), "$screen" === ff.event && String(ff.properties.$screen_name).startsWith("custom: ") && (ff.properties.$screen_name = `custom: ${String(ff.properties.game_analytics_id)}`), Vf(ff.properties.$set), Vf(ff.properties.$set_once … [truncated]
+       }(xx.properties.$snapshot_data), Xx(xx.properties), "$screen" === xx.event && String(xx.properties.$screen_name).startsWith("custom: ") && (xx.properties.$screen_name = `custom: ${String(xx.properties.game_analytics_id)}`), Xx(xx.properties.$set), Xx(xx.properties.$set_once … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L131)

```diff
-     const Rf = bf.j.map((ff => `.${ff}`)).join(", "),
+     const gx = Kx.j.map((xx => `.${xx}`)).join(", "),
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L136)

```diff
-       return null !== tf && void 0 !== tf && tf.closest(Rf) ? ff : ff.replace(/\S/g, "*")
+       return null !== Ex && void 0 !== Ex && Ex.closest(gx) ? xx : xx.replace(/\S/g, "*")
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L146)

```diff
-             maskTextFn: ff.showsChat ? mf : null,
+             maskTextFn: xx.showsChat ? lx : null,
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L152-L153` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L152-L153) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L152-L153)

```diff
-             blockSelector: [...Pf, (tf = ff.ownOrigins, `img[src^="http"]${tf.map((ff=>`:not([src^="${ff}/"])`)).join("")}`)].join(", "),
-             maskTextSelector: ff.showsChat ? yf : `${yf}, ${Rf}`,
+             blockSelector: [...Vx, (Ex = xx.ownOrigins, `img[src^="http"]${Ex.map((xx=>`:not([src^="${xx}/"])`)).join("")}`)].join(", "),
+             maskTextSelector: xx.showsChat ? Ix : `${Ix}, ${gx}`,
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L229) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L229)

```diff
-     var Nf = If(736),
+     var kx = Hx(738),
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L255)

```diff
-         panel_entry_reason: null !== (tf = If.recording_reason) && void 0 !== tf ? tf : "unknown",
+         panel_entry_reason: null !== (Ex = Hx.recording_reason) && void 0 !== Ex ? Ex : "unknown",
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L273)

```diff
-       for (const [bf, ef] of Object.entries(tf)) If[`${ff}${bf}`] = ef;
+       for (const [Kx, rx] of Object.entries(Ex)) Hx[`${xx}${Kx}`] = rx;
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L276-L277` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L276-L277) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L276-L277)

```diff
-     var qf = If(1198),
-       gf = If(6544);
+     var Ox = Hx(1171),
+       Wx = Hx(6703);
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L289)

```diff
-           suppressed: null !== (bf = null === (ef = If) || void 0 === ef ? void 0 : ef.suppressed) && void 0 !== bf ? bf : 0
+           suppressed: null !== (Kx = null === (rx = Hx) || void 0 === rx ? void 0 : rx.suppressed) && void 0 !== Kx ? Kx : 0
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L309)

```diff
-       return bf.pathname = `${bf.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(tf)}`, bf.searchParams.set("timestamp", String(Math.round(If - 5e3))), bf.toString()
+       return Kx.pathname = `${Kx.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Ex)}`, Kx.searchParams.set("timestamp", String(Math.round(Hx - 5e3))), Kx.toString()
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L324)

```diff
-           error_fingerprint: null !== (ef = tf.fingerprint) && void 0 !== ef ? ef : null,
+           error_fingerprint: null !== (rx = Ex.fingerprint) && void 0 !== rx ? rx : null,
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L370` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L370) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L370)

```diff
-           this.unboundKeyPresses.set(If, (null !== (tf = this.unboundKeyPresses.get(If)) && void 0 !== tf ? tf : 0) + bf)
+           this.unboundKeyPresses.set(Hx, (null !== (Ex = this.unboundKeyPresses.get(Hx)) && void 0 !== Ex ? Ex : 0) + Kx)
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L382` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L382) · [Before (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L382)

```diff
-             first_game: null !== (ff = this.gamesJoined[0]) && void 0 !== ff ? ff : "",
+             first_game: null !== (xx = this.gamesJoined[0]) && void 0 !== xx ? xx : "",
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L417-L418` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L417-L418) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L417-L418)

```diff
-         const If = null !== (tf = this.firstGame.leftAtMs) && void 0 !== tf ? tf : ff;
-         return null !== If && If - this.firstGame.joinedAtMs < bf.w
+         const Hx = null !== (Ex = this.firstGame.leftAtMs) && void 0 !== Ex ? Ex : xx;
+         return null !== Hx && Hx - this.firstGame.joinedAtMs < Kx.s
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L421-L423` → after: `L421-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L421-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L421-L423) · [Before (L421-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L421-L423)

```diff
-     var It = If(429),
-       bt = If(750),
-       et = If(452),
+     var xE = Hx(444),
+       EE = Hx(746),
+       HE = Hx(468),
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L425-L438` → after: `L425-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L425-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L425-L438) · [Before (L425-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L425-L438)

```diff
-       nt = If(743),
-       Et = If(5143),
-       dt = If(22),
-       ct = If(2412),
-       st = If(28),
-       Dt = If(1628),
-       zt = If(1490),
-       ut = If(1835),
-       Xt = If(2761),
-       ot = If(1975),
-       Ct = If(40912),
-       wt = If(99),
-       Ut = If(40910),
-       Jt = If(1550);
+       rE = Hx(742),
+       vE = Hx(5250),
+       BE = Hx(25),
+       oE = Hx(2437),
+       fE = Hx(30),
+       cE = Hx(1646),
+       TE = Hx(1520),
+       pE = Hx(1838),
+       hE = Hx(2804),
+       PE = Hx(1987),
+       ZE = Hx(41107),
+       jE = Hx(113),
+       YE = Hx(41099),
+       SE = Hx(1569);
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452)

```diff
-             this.captureError("error", ff.message, ff.filename ? `${ff.filename}:${ff.lineno}:${ff.colno}` : null, tf instanceof Error ? tf.name : null, (0, Ut.c)(ff))
+             this.captureError("error", xx.message, xx.filename ? `${xx.filename}:${xx.lineno}:${xx.colno}` : null, Ex instanceof Error ? Ex.name : null, (0, YE.e)(xx))
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L455-L456` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L455-L456) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L455-L456)

```diff
-             this.captureError("unhandled_rejection", tf instanceof Error ? tf.message : String(tf), null, tf instanceof Error ? tf.name : null, (0, Ut.c)(ff))
-           })), st.f.subscribe("unrecoverableError", (ff => {
+             this.captureError("unhandled_rejection", Ex instanceof Error ? Ex.message : String(Ex), null, Ex instanceof Error ? Ex.name : null, (0, YE.e)(xx))
+           })), fE.l.subscribe("unrecoverableError", (xx => {
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L467)

```diff
-                   nf = !(null !== bf && tf.startTime - bf.endMs < 50) || tf.duration >= 3 * (null !== (If = null === (ef = bf) || void 0 === ef ? void 0 : ef.durationMs) && void 0 !== If ? If : 0);
+                   Bx = !(null !== Kx && Ex.startTime - Kx.endMs < 50) || Ex.duration >= 3 * (null !== (Hx = null === (rx = Kx) || void 0 === rx ? void 0 : rx.durationMs) && void 0 !== Hx ? Hx : 0);
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L473) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L473)

```diff
-                   mainThreadMs: (0, Jt.p)(tf)
+                   mainThreadMs: (0, SE.n)(Ex)
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L486) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L486)

```diff
-         const tf = (0, zt.R)().gameRender();
+         const Ex = (0, TE.W)().gameRender();
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L492` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L492) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L492)

```diff
-         const If = null !== (ff = tf.contextEvents) && void 0 !== ff ? ff : tf.canvas;
+         const Hx = null !== (xx = Ex.contextEvents) && void 0 !== xx ? xx : Ex.canvas;
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L502) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L502)

```diff
-         const Ef = this.errorThrottle.allow(`${ff}:${nf}`, Date.now());
+         const ox = this.errorThrottle.allow(`${xx}:${Bx}`, Date.now());
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L507)

```diff
-         }), this.replay.addReplayMarker(bf.s.error, {
+         }), this.replay.addReplayMarker(Kx.p.error, {
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L519` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L519) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L519)

```diff
-         (0, ot.l)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(tf));
+         (0, PE.r)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Ex));
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L522` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L522) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L522)

```diff
-           bE: Math.round(tf),
+           Rf: Math.round(Ex),
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L529-L530` → after: `L529-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L529-L530) · [Before (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L529-L530)

```diff
-     var Tt = If(8626),
-       Ot = If(440);
+     var GE = Hx(8889),
+       uE = Hx(452);
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L603)

```diff
-         tf - (null !== If && void 0 !== If ? If : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && bf && ef && Lf && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
+         Ex - (null !== Hx && void 0 !== Hx ? Hx : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && Kx && rx && vx && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L617-L618` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L617-L618) · [Before (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L617-L618)

```diff
-     const Qt = Tt.k.indexOf("first_input"),
-       Yt = Tt.k.indexOf("first_move"),
+     const bE = GE.i.indexOf("first_input"),
+       QE = GE.i.indexOf("first_move"),
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L638` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L638) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L638)

```diff
-         this.reachStep("page_loaded"), st.f.subscribe("sessionReplayStayOpened", (ff => {
+         this.reachStep("page_loaded"), fE.l.subscribe("sessionReplayStayOpened", (xx => {
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L640` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L640) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L640)

```diff
-         })), st.f.subscribe("pointerLockUpdate", (ff => {
+         })), fE.l.subscribe("pointerLockUpdate", (xx => {
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L642)

```diff
-         })), st.f.subscribe("localBlockMined", (() => {
+         })), fE.l.subscribe("localBlockMined", (() => {
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L644` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L644) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L644)

```diff
-         })), st.f.subscribe("blockChangeRefused", (() => {
+         })), fE.l.subscribe("blockChangeRefused", (() => {
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L646)

```diff
-         })), st.f.subscribe("controlsTutorialShown", (ff => {
+         })), fE.l.subscribe("controlsTutorialShown", (xx => {
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L648)

```diff
-         })), st.f.subscribe("showShopTouchTutorial", (ff => {
+         })), fE.l.subscribe("showShopTouchTutorial", (xx => {
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L650` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L650) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L650)

```diff
-         })), st.f.subscribe("appManagerUpdated|openInGameMenuName", (ff => {
+         })), fE.l.subscribe("appManagerUpdated|openInGameMenuName", (xx => {
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L652` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L652) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L652)

```diff
-         })), st.f.subscribe("appManagerUpdated|openEverythingMenuName", (ff => {
+         })), fE.l.subscribe("appManagerUpdated|openEverythingMenuName", (xx => {
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L656` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L656) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L656)

```diff
-         })), null === (ff = (0, Ct.c)()) || void 0 === ff || ff.onUnboundKey((() => {
+         })), null === (xx = (0, ZE.e)()) || void 0 === xx || xx.onUnboundKey((() => {
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L672` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L672) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L672)

```diff
-           ladder: new kt(Tt.k, "first_move"),
+           ladder: new aE(GE.i, "first_move"),
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L695` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L695) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L695)

```diff
-           lastInputAtMs: Math.max(null !== (ff = this.quitContext.getLastInputAtMs()) && void 0 !== ff ? ff : 0, null !== (tf = null === (If = this.currentStay) || void 0 === If ? void 0 : If.playableAtMs) && void 0 !== tf ? tf : 0),
+           lastInputAtMs: Math.max(null !== (xx = this.quitContext.getLastInputAtMs()) && void 0 !== xx ? xx : 0, null !== (Ex = null === (Hx = this.currentStay) || void 0 === Hx ? void 0 : Hx.playableAtMs) && void 0 !== Ex ? Ex : 0),
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L720) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L720)

```diff
-         this.everythingMenu = ff, null !== ff && (this.menuOpened(ff, ff === Ot.r.SETTINGS ? "first_settings_open" : null), ff === Ot.r.SETTINGS && tf && null !== this.currentStay && this.noteFrustration("menu_toggling"))
+         this.everythingMenu = xx, null !== xx && (this.menuOpened(xx, xx === uE.l.SETTINGS ? "first_settings_open" : null), xx === uE.l.SETTINGS && Ex && null !== this.currentStay && this.noteFrustration("menu_toggling"))
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L726)

```diff
-         const tf = `controls_tutorial_${ff}`;
+         const Ex = `controls_tutorial_${xx}`;
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L755` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L755) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L755)

```diff
-           furthest_step: null !== (ff = this.ladder.furthest) && void 0 !== ff ? ff : "",
+           furthest_step: null !== (xx = this.ladder.furthest) && void 0 !== xx ? xx : "",
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L760` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L760) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L760)

```diff
-         null !== this.ladder.reach(ff) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(bf.s.step, {
+         null !== this.ladder.reach(xx) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(Kx.p.step, {
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L768` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L768) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L768)

```diff
-           furthestStep: null !== (If = tf.ladder.furthest) && void 0 !== If ? If : void 0,
+           furthestStep: null !== (Hx = Ex.ladder.furthest) && void 0 !== Hx ? Hx : void 0,
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L794` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L794) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L794)

```diff
-           bf = null !== (ff = null === (tf = this.currentStay) || void 0 === tf ? void 0 : tf.playableAtMs) && void 0 !== ff ? ff : null;
+           Kx = null !== (xx = null === (Ex = this.currentStay) || void 0 === Ex ? void 0 : Ex.playableAtMs) && void 0 !== xx ? xx : null;
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L801-L802` → after: `L801-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L801-L802) · [Before (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L801-L802)

```diff
-         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(bf.s.frustration, {
-           signal: Tt.g.indexOf(ff)
+         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(Kx.p.frustration, {
+           signal: GE.h.indexOf(xx)
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L814` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L814) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L814)

```diff
-         if (0 === this.moveSubscriptions.length && (null !== (ff = null === (tf = this.currentStay) || void 0 === tf ? void 0 : tf.ladder.furthestStepIndex) && void 0 !== ff ? ff : 1 / 0) < Yt) {
+         if (0 === this.moveSubscriptions.length && (null !== (xx = null === (Ex = this.currentStay) || void 0 === Ex ? void 0 : Ex.ladder.furthestStepIndex) && void 0 !== xx ? xx : 1 / 0) < QE) {
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L818` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L818) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L818)

```diff
-           this.moveSubscriptions = [st.f.subscribe("usedKeyboard", ff), st.f.subscribe("stickMoved", ff)]
+           this.moveSubscriptions = [fE.l.subscribe("usedKeyboard", xx), fE.l.subscribe("stickMoved", xx)]
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L822` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L822) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L822)

```diff
-         for (const ff of this.moveSubscriptions) st.f.unsubscribe(ff);
+         for (const xx of this.moveSubscriptions) fE.l.unsubscribe(xx);
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L831` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L831) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L831)

```diff
-       return null !== (tf = jt.find((tf => ff.includes(tf)))) && void 0 !== tf ? tf : "none"
+       return null !== (Ex = FE.find((Ex => xx.includes(Ex)))) && void 0 !== Ex ? Ex : "none"
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L885` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L885) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L885)

```diff
-             return Pt(tf.lastHitchAtMs, ff.nowMs, 15e3) && ef.push("quit_after_hitch"), Pt(tf.lastDeathAtMs, ff.nowMs, 15e3) && ef.push("quit_after_death"), ff.loading ? ef.push("quit_during_load") : "page" !== ff.quitFrom || ff.inGame && !ff.menuOpen || ef.push("quit_in_menu"),  … [truncated]
+             return qE(Ex.lastHitchAtMs, xx.nowMs, 15e3) && rx.push("quit_after_hitch"), qE(Ex.lastDeathAtMs, xx.nowMs, 15e3) && rx.push("quit_after_death"), xx.loading ? rx.push("quit_during_load") : "page" !== xx.quitFrom || xx.inGame && !xx.menuOpen || rx.push("quit_in_menu"),  … [truncated]
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L889` → after: `L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L889) · [Before (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L889)

```diff
-             return Pt(tf.lastDeathAtMs, ff, 1e4) || Pt(null !== (If = tf.lastErrorAtMs) && void 0 !== If ? If : null, ff, 1e4)
+             return qE(Ex.lastDeathAtMs, xx, 1e4) || qE(null !== (Hx = Ex.lastErrorAtMs) && void 0 !== Hx ? Hx : null, xx, 1e4)
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L900-L901` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L900-L901) · [Before (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L900-L901)

```diff
-         tf.includes("quit_during_load") && (bf.last_load_step = null !== (ef = this.lastLoadStep) && void 0 !== ef ? ef : "none");
-         null !== ff.gameName && (bf.game_name_with_variation = ff.gameName, bf.game_name = (0, et.Tb)(ff.gameName));
+         Ex.includes("quit_during_load") && (Kx.last_load_step = null !== (rx = this.lastLoadStep) && void 0 !== rx ? rx : "none");
+         null !== xx.gameName && (Kx.game_name_with_variation = xx.gameName, Kx.game_name = (0, HE.Vb)(xx.gameName));
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1010` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1010) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1010)

```diff
-     var ht = If(8642);
+     var IE = Hx(8905);
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1025-L1026` → after: `L1025-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1025-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1025-L1026) · [Before (L1025-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1025-L1026)

```diff
-             in_game: "inGame" === dt.c.get("gameState"),
-             menu_open: (0, ot.l)(),
+             in_game: "inGame" === BE.d.get("gameState"),
+             menu_open: (0, PE.r)(),
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1029` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1029) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1029)

```diff
-         })), st.f.subscribe("leaveGame", (() => {
+         })), fE.l.subscribe("leaveGame", (() => {
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1039-L1040` → after: `L1039-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040) · [Before (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040)

```diff
-         const ef = null !== (tf = (0, ht.j)(ff)) && void 0 !== tf ? tf : ff;
-         this.counts.set(ef, (null !== (If = this.counts.get(ef)) && void 0 !== If ? If : 0) + 1), this.timer ??= setTimeout((() => {
+         const rx = null !== (Ex = (0, IE.h)(xx)) && void 0 !== Ex ? Ex : xx;
+         this.counts.set(rx, (null !== (Hx = this.counts.get(rx)) && void 0 !== Hx ? Hx : 0) + 1), this.timer ??= setTimeout((() => {
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1058` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1058) · [Before (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1058)

```diff
-           game_name: null === this.game ? null : (0, et.Tb)(this.game),
+           game_name: null === this.game ? null : (0, HE.Vb)(this.game),
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1064` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1064) · [Before (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1064)

```diff
-     var Nt = If(723);
+     var yE = Hx(727);
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1068` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1068) · [Before (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1068)

```diff
-       return null !== (tf = null === (If = Nt.o[ff]) || void 0 === If ? void 0 : If.toLowerCase()) && void 0 !== tf ? tf : String(ff)
+       return null !== (Ex = null === (Hx = yE.q[xx]) || void 0 === Hx ? void 0 : Hx.toLowerCase()) && void 0 !== Ex ? Ex : String(xx)
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1113` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1113) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1113)

```diff
-     var xt = If(766);
+     var ME = Hx(771);
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1234` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1234) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1234)

```diff
-             load_ms: Math.round(null !== (ff = null === (tf = qt()) || void 0 === tf ? void 0 : tf.loadEventStart) && void 0 !== ff ? ff : performance.now())
+             load_ms: Math.round(null !== (xx = null === (Ex = LE()) || void 0 === Ex ? void 0 : Ex.loadEventStart) && void 0 !== xx ? xx : performance.now())
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1244` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1244) · [Before (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1244)

```diff
-         this.replay = ff, this.quitContext = tf, this.settings = dt.c.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
+         this.replay = xx, this.quitContext = Ex, this.settings = BE.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1247` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1247) · [Before (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1247)

```diff
-         st.f.subscribe("purchaseStarted", (ff => {
+         fE.l.subscribe("purchaseStarted", (xx => {
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1254) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1254)

```diff
-         })), st.f.subscribe("purchaseEnded", (ff => {
+         })), fE.l.subscribe("purchaseEnded", (xx => {
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1261` → after: `L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1261) · [Before (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1261)

```diff
-         })), st.f.subscribe("adRequested", (ff => {
+         })), fE.l.subscribe("adRequested", (xx => {
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1271` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1271) · [Before (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1271)

```diff
-         })), st.f.subscribe("appManagerUpdated|soundOnFromAd", (ff => {
+         })), fE.l.subscribe("appManagerUpdated|soundOnFromAd", (xx => {
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1273-L1274` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1273-L1274) · [Before (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1273-L1274)

```diff
-         })), st.f.subscribe("appManagerUpdated|clientEscMenuOptions", (ff => {
-           dt.c.isApplyingDefaults ? this.settings = ff : this.onSettingsChanged(ff)
+         })), fE.l.subscribe("appManagerUpdated|clientEscMenuOptions", (xx => {
+           BE.d.isApplyingDefaults ? this.settings = xx : this.onSettingsChanged(xx)
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1282-L1283` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1282-L1283) · [Before (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1282-L1283)

```diff
-           ad_kind: null !== (ff = null === bf || void 0 === bf ? void 0 : bf.adKind) && void 0 !== ff ? ff : "unknown",
-           provider: null !== (tf = null === bf || void 0 === bf ? void 0 : bf.provider) && void 0 !== tf ? tf : null,
+           ad_kind: null !== (xx = null === Kx || void 0 === Kx ? void 0 : Kx.adKind) && void 0 !== xx ? xx : "unknown",
+           provider: null !== (Ex = null === Kx || void 0 === Kx ? void 0 : Kx.provider) && void 0 !== Ex ? Ex : null,
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1300` → after: `L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1300) · [Before (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1300)

```diff
-           in_game: "inGame" === dt.c.get("gameState")
+           in_game: "inGame" === BE.d.get("gameState")
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1318-L1319` → after: `L1318-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1318-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1318-L1319) · [Before (L1318-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1318-L1319)

```diff
-       switch ((0, It.l)(ff)) {
-         case bt.b.DISCORD_GUILD:
+       switch ((0, xE.m)(xx)) {
+         case EE.d.DISCORD_GUILD:
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1321` → after: `L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1321) · [Before (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1321)

```diff
-         case bt.b.DISCORD_DM:
+         case EE.d.DISCORD_DM:
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1324` → after: `L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1324) · [Before (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1324)

```diff
-           return (0, It.w)(ff) ? "public" : "private"
+           return (0, xE.D)(xx) ? "public" : "private"
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1342` → after: `L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1342) · [Before (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1342)

```diff
-             st.f.Os("sessionReplayGameQuit", {
+             fE.l.ap("sessionReplayGameQuit", {
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1344` → after: `L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1344) · [Before (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1344)

```diff
-               gameName: "string" === typeof bf ? bf : null
+               gameName: "string" === typeof Kx ? Kx : null
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1347-L1348` → after: `L1347-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1347-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1347-L1348) · [Before (L1347-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1347-L1348)

```diff
-           isMenuOpen: ot.l,
-           isJoinAbandoned: Xt.c,
+           isMenuOpen: PE.r,
+           isJoinAbandoned: hE.g,
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1353-L1354` → after: `L1353-L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1353-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1353-L1354) · [Before (L1353-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1353-L1354)

```diff
-             isTouchScreen: () => dt.c.get("isTouchScreen"),
-             getInputDevice: () => dt.c.get("activeInputDevice"),
+             isTouchScreen: () => BE.d.get("isTouchScreen"),
+             getInputDevice: () => BE.d.get("activeInputDevice"),
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1358` → after: `L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1358) · [Before (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1358)

```diff
-               st.f.Os("sessionReplayStayProgress", ff)
+               fE.l.ap("sessionReplayStayProgress", xx)
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1364` → after: `L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1364) · [Before (L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1364)

```diff
-         const ff = (0, Ct.c)(),
+         const xx = (0, ZE.e)(),
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1367-L1368` → after: `L1367-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1367-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1367-L1368) · [Before (L1367-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1367-L1368)

```diff
-         const If = dt.c.get("gameState");
-         "inGame" === If ? this.joinConnectedGame() : "loadingScreen" !== If && "findingLobby" !== If || this.leaves.joinStarted(), this.subscribeToGameFlow(), new pt(this.replay, this.leaves.quitContext).start(), new Mt(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
+         const Hx = BE.d.get("gameState");
+         "inGame" === Hx ? this.joinConnectedGame() : "loadingScreen" !== Hx && "findingLobby" !== Hx || this.leaves.joinStarted(), this.subscribeToGameFlow(), new WE(this.replay, this.leaves.quitContext).start(), new eE(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1371` → after: `L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1371) · [Before (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1371)

```diff
-           this.aU()
+           this.wG()
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1382` → after: `L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1382) · [Before (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1382)

```diff
-           const bf = null !== (tf = null === (If = this.flows.stay) || void 0 === If ? void 0 : If.playableAtMs) && void 0 !== tf ? tf : null;
+           const Kx = null !== (Ex = null === (Hx = this.flows.stay) || void 0 === Hx ? void 0 : Hx.playableAtMs) && void 0 !== Ex ? Ex : null;
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1391` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391) · [Before (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391)

```diff
-         st.f.subscribe("joinedGame", (ff => {
+         fE.l.subscribe("joinedGame", (xx => {
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1396-L1397` → after: `L1396-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1396-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1396-L1397) · [Before (L1396-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1396-L1397)

```diff
-           (0, Xt.c)() || this.onJoinedGame(tf, If)
-         })), st.f.subscribe("leaveGame", (() => {
+           (0, hE.g)() || this.onJoinedGame(Ex, Hx)
+         })), fE.l.subscribe("leaveGame", (() => {
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1399` → after: `L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1399) · [Before (L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1399)

```diff
-           const If = null !== (ff = null === (tf = this.flows.stay) || void 0 === tf ? void 0 : tf.name) && void 0 !== ff ? ff : null;
+           const Hx = null !== (xx = null === (Ex = this.flows.stay) || void 0 === Ex ? void 0 : Ex.name) && void 0 !== xx ? xx : null;
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1401` → after: `L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1401) · [Before (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1401)

```diff
-         })), st.f.subscribe("replayViewer|replayLoaded", (() => {
+         })), fE.l.subscribe("replayViewer|replayLoaded", (() => {
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1404` → after: `L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1404) · [Before (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1404)

```diff
-         })), st.f.subscribe("matchmakeAndPlayStepCompleted", (ff => {
+         })), fE.l.subscribe("matchmakeAndPlayStepCompleted", (xx => {
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1409` → after: `L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1409) · [Before (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1409)

```diff
-         })), st.f.subscribe("leftPlayPage", (() => {
+         })), fE.l.subscribe("leftPlayPage", (() => {
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1411` → after: `L1411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1411) · [Before (L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1411)

```diff
-         })), st.f.subscribe("joinFailed", (ff => {
+         })), fE.l.subscribe("joinFailed", (xx => {
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1422` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1422) · [Before (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1422)

```diff
-         })), st.f.subscribe("kickedForAfk", (() => {
+         })), fE.l.subscribe("kickedForAfk", (() => {
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1424-L1425` → after: `L1424-L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1424-L1425) · [Before (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1424-L1425)

```diff
-           this.leaves.kickedForAfk(null !== (ff = null === (tf = this.flows.stay) || void 0 === tf ? void 0 : tf.name) && void 0 !== ff ? ff : null)
-         })), st.f.subscribe("unwantedLeftGame", (ff => {
+           this.leaves.kickedForAfk(null !== (xx = null === (Ex = this.flows.stay) || void 0 === Ex ? void 0 : Ex.name) && void 0 !== xx ? xx : null)
+         })), fE.l.subscribe("unwantedLeftGame", (xx => {
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1432` → after: `L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1432) · [Before (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1432)

```diff
-         })), st.f.subscribe("appManagerUpdated|gameState", (ff => {
+         })), fE.l.subscribe("appManagerUpdated|gameState", (xx => {
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1434` → after: `L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1434) · [Before (L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1434)

```diff
-             entry_source: dt.c.get("gameEntrySource")
+             entry_source: BE.d.get("gameEntrySource")
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1438` → after: `L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1438) · [Before (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1438)

```diff
-         })), st.f.subscribe("appManagerUpdated|gameEntrySource", (ff => {
+         })), fE.l.subscribe("appManagerUpdated|gameEntrySource", (xx => {
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1442` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1442) · [Before (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1442)

```diff
-         })), st.f.subscribe("sessionReplayPlayerKill", (ff => {
+         })), fE.l.subscribe("sessionReplayPlayerKill", (xx => {
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1452` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1452) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1452)

```diff
-         (0, Xt.c)() || (0, Dt.g)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
+         (0, hE.g)() || (0, cE.e)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1458` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1458) · [Before (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1458)

```diff
-         if ((0, Dt.g)()) return;
+         if ((0, cE.e)()) return;
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1467-L1469` → after: `L1467-L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1467-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1467-L1469) · [Before (L1467-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1467-L1469)

```diff
-         const If = (0, It.w)(tf),
-           bf = dt.c.get("gameEntrySource");
-         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ff, "autoReconnect" === bf || "manualReconnect" === bf), "inGame" === dt.c.get("gameState") && this.flows.gamePlayable();
+         const Hx = (0, xE.D)(Ex),
+           Kx = BE.d.get("gameEntrySource");
+         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, xx, "autoReconnect" === Kx || "manualReconnect" === Kx), "inGame" === BE.d.get("gameState") && this.flows.gamePlayable();
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472) · [Before (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472)

```diff
-             game_name: (0, et.Tb)(ff),
+             game_name: (0, HE.Vb)(xx),
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1485` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485) · [Before (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485)

```diff
-           $screen_name: Lf.is_custom_game ? `custom: ${Lf.game_analytics_id}` : Lf.game_name
+           $screen_name: vx.is_custom_game ? `custom: ${vx.game_analytics_id}` : vx.game_name
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1515` → after: `L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1515) · [Before (L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1515)

```diff
-             }), this.replay.addReplayMarker(bf.s.death, Lf)
+             }), this.replay.addReplayMarker(Kx.p.death, vx)
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1535` → after: `L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1535) · [Before (L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1535)

```diff
-         this.flows.tD();
+         this.flows.zp();
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1537-L1538` → after: `L1537-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1537-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1537-L1538) · [Before (L1537-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1537-L1538)

```diff
-         this.replay.addFpsSample(Lf && If && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / tf : null);
-         const nf = Lf ? Et.b.getLastColyseusPingMs() : null;
+         this.replay.addFpsSample(vx && Hx && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Ex : null);
+         const Bx = vx ? vE.e.getLastColyseusPingMs() : null;
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1540` → after: `L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1540) · [Before (L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1540)

```diff
-         (null !== nf && this.replay.addPingSample(nf), this.framesThisTick = 0, this.lastTickMs = ff, this.ticks++, this.ticks % 2 === 0) && (Lf && (this.inputSinceActiveMarker || !0 === (null === (Ef = (0, Ct.c)()) || void 0 === Ef ? void 0 : Ef.isHeld())) && this.replay.addRepl … [truncated]
+         (null !== Bx && this.replay.addPingSample(Bx), this.framesThisTick = 0, this.lastTickMs = xx, this.ticks++, this.ticks % 2 === 0) && (vx && (this.inputSinceActiveMarker || !0 === (null === (ox = (0, ZE.e)()) || void 0 === ox ? void 0 : ox.isHeld())) && this.replay.addRepl … [truncated]
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1544` → after: `L1544-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1544-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1544-L1545) · [Before (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1544)

```diff
-     var fI = If(40864),
+     var NE = Hx(41047),
+       CE = Hx(1415),
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1546-L1548` → after: `L1547-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1547-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1547-L1548) · [Before (L1546-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1546-L1548)

```diff
-       II = If(1387),
-       bI = If(40868),
-       eI = If(40956);
+       xH = Hx(41054),
+       EH = Hx(41148);
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1573` → after: `L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1573) · [Before (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1573)

```diff
-         signal: (0, tI.t)(3e4)
+         signal: (0, CE.z)(3e4)
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580)

```diff
-         this.uploadToken = ff, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (tf = … [truncated]
+         this.uploadToken = xx, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Ex = … [truncated]
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1613-L1614` → after: `L1613-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1613-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1613-L1614) · [Before (L1613-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1613-L1614)

```diff
-           bf = (0, bI.m)(JSON.stringify(If));
-         If.properties.length > fI.n || If.event.length > fI.j || nI(this.uploadToken) + bf > fI.e ? console.warn(`Session replay timeline event ${If.event.slice(0,fI.j)} is too large for index-server; dropped.`) : (this.queue.push({
+           Kx = (0, xH.l)(JSON.stringify(Hx));
+         Hx.properties.length > NE.i || Hx.event.length > NE.g || KH(this.uploadToken) + Kx > NE.c ? console.warn(`Session replay timeline event ${Hx.event.slice(0,NE.g)} is too large for index-server; dropped.`) : (this.queue.push({
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1680-L1681` → after: `L1680-L1681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1680-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680-L1681) · [Before (L1680-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680-L1681)

```diff
-         for (const Lf of ff.events)(++Lf.attempts < 3 ? bf : ef).push(Lf);
-         ef.length > 0 && (this.settle(ff, ef), console.error(`Session replay timeline: dropped ${ef.length} events after 3 attempts.`)), this.rejournal(ff, bf), this.retries.push(...bf), this.trimToCap()
+         for (const vx of xx.events)(++vx.attempts < 3 ? Kx : rx).push(vx);
+         rx.length > 0 && (this.settle(xx, rx), console.error(`Session replay timeline: dropped ${rx.length} events after 3 attempts.`)), this.rejournal(xx, Kx), this.retries.push(...Kx), this.trimToCap()
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1692` → after: `L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1692) · [Before (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1692)

```diff
-           ef = await this.post(this.url, bf, (0, bI.m)(bf), tf), Lf = await (0, eI.e)(ef)
+           rx = await this.post(this.url, Kx, (0, xH.l)(Kx), Ex), vx = await (0, EH.g)(rx)
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1696` → after: `L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696) · [Before (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696)

```diff
-         return "dropped" === Lf.outcome ? console.error(`Session replay timeline upload failed with ${ef.status}; dropped ${ff.events.length} events.`) : "refused" === Lf.outcome && console.warn(`Session replay timeline refused: ${Lf.reason}; dropping this recording's events.`),  … [truncated]
+         return "dropped" === vx.outcome ? console.error(`Session replay timeline upload failed with ${rx.status}; dropped ${xx.events.length} events.`) : "refused" === vx.outcome && console.warn(`Session replay timeline refused: ${vx.reason}; dropping this recording's events.`),  … [truncated]
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1699-L1701` → after: `L1699-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1699-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1699-L1701) · [Before (L1699-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1699-L1701)

```diff
-     var cI = If(40850),
-       sI = If(6513),
-       DI = If(1494);
+     var oH = Hx(41036),
+       fH = Hx(6669),
+       cH = Hx(1524);
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1718` → after: `L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1718) · [Before (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1718)

```diff
-                 supportedCompression: [ef.c.GZipJS],
+                 supportedCompression: [rx.d.GZipJS],
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1735` → after: `L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1735) · [Before (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1735)

```diff
-           }(ff.posthog.projectApiKey), ef.g.init(ff.posthog.projectApiKey, hf({
+           }(xx.posthog.projectApiKey), rx.h.init(xx.posthog.projectApiKey, yx({
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1742` → after: `L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1742) · [Before (L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1742)

```diff
-             allowAutomatedBrowsers: (0, sI.e)((0, sI.l)(), !1),
+             allowAutomatedBrowsers: (0, fH.c)((0, fH.k)(), !1),
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1751` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1751) · [Before (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1751)

```diff
-           })), Ef && ef.g.startSessionRecording({
+           })), ox && rx.h.startSessionRecording({
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1753-L1754` → after: `L1753-L1754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1753-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753-L1754) · [Before (L1753-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753-L1754)

```diff
-           }), this.expectedSessionId = If.recordingId, ef.g.onSessionId((ff => {
-             ff !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ff} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
+           }), this.expectedSessionId = Hx.recordingId, rx.h.onSessionId((xx => {
+             xx !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${xx} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1767` → after: `L1767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1767) · [Before (L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1767)

```diff
-               client_build: Nf.e
+               client_build: kx.d
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1769` → after: `L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1769) · [Before (L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1769)

```diff
-             ef.g.register(bf), null !== ff.videoStatus && ef.g.register({
+             rx.h.register(Kx), null !== xx.videoStatus && rx.h.register({
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1771` → after: `L1771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1771) · [Before (L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1771)

```diff
-             }), ef.g.setPersonProperties(bf, {
+             }), rx.h.setPersonProperties(Kx, {
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1779-L1780` → after: `L1779-L1780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1779-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1779-L1780) · [Before (L1779-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1779-L1780)

```diff
-                 ef.g.register({
-                   replay_visit_key: (0, gf.f)(ff)
+                 rx.h.register({
+                   replay_visit_key: (0, Wx.c)(xx)
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1789` → after: `L1789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1789) · [Before (L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1789)

```diff
-               }), st.f.Os("sessionReplayLowFps", {
+               }), fE.l.ap("sessionReplayLowFps", {
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1798` → after: `L1798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1798) · [Before (L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1798)

```diff
-               }), st.f.Os("sessionReplayLowFps", {
+               }), fE.l.ap("sessionReplayLowFps", {
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1803` → after: `L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1803) · [Before (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1803)

```diff
-             dashboardHost: null !== (tf = ff.posthog.dashboardHost) && void 0 !== tf ? tf : ff.posthog.apiHost,
+             dashboardHost: null !== (Ex = xx.posthog.dashboardHost) && void 0 !== Ex ? Ex : xx.posthog.apiHost,
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1805` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805) · [Before (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805)

```diff
-             getSessionId: () => ef.g.get_session_id(),
+             getSessionId: () => rx.h.get_session_id(),
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1814` → after: `L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1814) · [Before (L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1814)

```diff
-         ef.g.capture(ff, tf)
+         rx.h.capture(xx, Ex)
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1817` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1817) · [Before (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1817)

```diff
-         ef.g.capture(ff, tf, {
+         rx.h.capture(xx, Ex, {
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1823` → after: `L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1823) · [Before (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1823)

```diff
-         ef.g.capture(ff, tf, {
+         rx.h.capture(xx, Ex, {
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1844` → after: `L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1844) · [Before (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1844)

```diff
-         ef.g.register({
+         rx.h.register({
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1856` → after: `L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1856) · [Before (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1856)

```diff
-         this.heldMarkers.add(bf.s.videoPaused, {
+         this.heldMarkers.add(Kx.p.videoPaused, {
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1862` → after: `L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1862) · [Before (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1862)

```diff
-         ef.g.stopSessionRecording(), ef.g.register({
+         rx.h.stopSessionRecording(), rx.h.register({
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1867` → after: `L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1867) · [Before (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1867)

```diff
-         this.stopDomRecording(), ef.g.set_config({
+         this.stopDomRecording(), rx.h.set_config({
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1876` → after: `L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1876) · [Before (L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1876)

```diff
-         return !(null === (ff = ef.g.sessionRecording) || void 0 === ff || !ff.started) && (vf().rrweb.record.takeFullSnapshot(), !0)
+         return !(null === (xx = rx.h.sessionRecording) || void 0 === xx || !xx.started) && (Ux().rrweb.record.takeFullSnapshot(), !0)
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1895` → after: `L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1895) · [Before (L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1895)

```diff
-         this.clockMarked = this.addReplayMarker(bf.s.clock, {
+         this.clockMarked = this.addReplayMarker(Kx.p.clock, {
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1906` → after: `L1906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1906) · [Before (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1906)

```diff
-         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || ef.g.sessionRecordingStarted()) && null !== (tf = null === (If = ef.g.sessionRecording) || void 0 === If ? void 0 : If.tryAddCustomEvent(ff, bf)) && void 0 !== tf && tf
+         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || rx.h.sessionRecordingStarted()) && null !== (Ex = null === (Hx = rx.h.sessionRecording) || void 0 === Hx ? void 0 : Hx.tryAddCustomEvent(xx, Kx)) && void 0 !== Ex && Ex
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1909` → after: `L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1909) · [Before (L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1909)

```diff
-         this.unregisterGameContext(), this.gameContextKeys = Object.keys(tf), ef.g.register(tf), this.firstGameJoined || (this.firstGameJoined = !0, ef.g.setPersonProperties(void 0, {
+         this.unregisterGameContext(), this.gameContextKeys = Object.keys(Ex), rx.h.register(Ex), this.firstGameJoined || (this.firstGameJoined = !0, rx.h.setPersonProperties(void 0, {
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1926` → after: `L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1926) · [Before (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1926)

```diff
-         ef.g.register(ff), tf && ef.g.setPersonProperties(ff)
+         rx.h.register(xx), Ex && rx.h.setPersonProperties(xx)
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1948-L1949` → after: `L1948-L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1948-L1949) · [Before (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1948-L1949)

```diff
-         tf !== this.lastTagsJson && (this.lastTagsJson = tf, ef.g.register(ff), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
-           this.personUpdateTimer = null, ef.g.setPersonProperties(this.tags.toProperties())
+         Ex !== this.lastTagsJson && (this.lastTagsJson = Ex, rx.h.register(xx), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
+           this.personUpdateTimer = null, rx.h.setPersonProperties(this.tags.toProperties())
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1953` → after: `L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1953) · [Before (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1953)

```diff
-         for (const ff of this.gameContextKeys) ef.g.unregister(ff);
+         for (const xx of this.gameContextKeys) rx.h.unregister(xx);
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1958` → after: `L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1958) · [Before (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1958)

```diff
-   40850: (ff, tf, If) => {
+   41036: (xx, Ex, Hx) => {
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1971` → after: `L1971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1971) · [Before (L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1971)

```diff
-   40868: (ff, tf, If) => {
+   41054: (xx, Ex, Hx) => {
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1975` → after: `L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1975) · [Before (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1975)

```diff
-       m: () => Lf
+       l: () => vx
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1977` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1977) · [Before (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1977)

```diff
-     var bf = If(2029);
+     var Kx = Hx(2065);
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2008) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2008)

```diff
-         return (null !== (tf = this.inFlightLabels.get(ff)) && void 0 !== tf ? tf : 0) > 0
+         return (null !== (Ex = this.inFlightLabels.get(xx)) && void 0 !== Ex ? Ex : 0) > 0
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2021` → after: `L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2021) · [Before (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2021)

```diff
-         void 0 !== ff && this.inFlightLabels.set(ff, (null !== (If = this.inFlightLabels.get(ff)) && void 0 !== If ? If : 0) + tf)
+         void 0 !== xx && this.inFlightLabels.set(xx, (null !== (Hx = this.inFlightLabels.get(xx)) && void 0 !== Hx ? Hx : 0) + Ex)
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2030` → after: `L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2030) · [Before (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2030)

```diff
-   40956: (ff, tf, If) => {
+   41148: (xx, Ex, Hx) => {
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2032-L2033` → after: `L2032-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2032-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2032-L2033) · [Before (L2032-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2032-L2033)

```diff
-       b: () => af,
-       e: () => Ef,
+       d: () => fx,
+       g: () => ox,
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2036-L2037` → after: `L2036-L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2036-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2036-L2037) · [Before (L2036-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2036-L2037)

```diff
-     var bf = If(40868),
-       ef = If(1404);
+     var Kx = Hx(41054),
+       rx = Hx(1415);
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2041` → after: `L2041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2041) · [Before (L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2041)

```diff
-       const Lf = (0, bf.m)(JSON.stringify({
+       const vx = (0, Kx.l)(JSON.stringify({
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2050` → after: `L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2050) · [Before (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2050)

```diff
-         const tf = (0, bf.m)(JSON.stringify(df)) + 1;
+         const Ex = (0, Kx.l)(JSON.stringify(cx)) + 1;
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2076` → after: `L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2076) · [Before (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2076)

```diff
-       const bf = (0, ef.t)(Lf);
+       const Kx = (0, rx.z)(vx);
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2084` → after: `L2084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2084) · [Before (L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2084)

```diff
-             signal: void 0 === If ? bf : (0, ef.m)([bf, If])
+             signal: void 0 === Hx ? Kx : (0, rx.n)([Kx, Hx])
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2090` → after: `L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2090) · [Before (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2090)

```diff
-         return "refused" === nf || "dropped" === nf ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==af&&void 0!==af?af:Lf.status}`), nf) : "sent" === nf ? "uploaded" : "retryLater"
+         return "refused" === Bx || "dropped" === Bx ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==fx&&void 0!==fx?fx:vx.status}`), Bx) : "sent" === Bx ? "uploaded" : "retryLater"
```

#### 166. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2096` → after: `L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2096) · [Before (L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2096)

```diff
-   40864: (ff, tf, If) => {
+   41047: (xx, Ex, Hx) => {
```

#### 167. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2098` → after: `L2098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2098) · [Before (L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2098)

```diff
-       e: () => ef,
+       c: () => rx,
```

#### 168. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2100-L2102` → after: `L2100-L2102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2100-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2100-L2102) · [Before (L2100-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2100-L2102)

```diff
-       j: () => nf,
-       n: () => Ef,
-       o: () => bf
+       g: () => Bx,
+       i: () => ox,
+       l: () => Kx
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (197 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4)

```diff
-   40939: () => {
+   41136: () => {
```
