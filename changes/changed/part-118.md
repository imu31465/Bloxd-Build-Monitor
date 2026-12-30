# Changed — Bundle Modifications Report (Part 118 / 135)

- **Updated at**: `2026-12-30T17:22 JST`
- **Part**: `118 / 135` (**413** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 117](part-117.md) · [Part 119 →](part-119.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/spawnDebug.js` (49qi7v.a32b8f7a → damc28.c01b215b · continued)

- **File**: `bundles/bloxd.io/chunks/js/spawnDebug.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a)

#### 6. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/spawnDebug.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/spawnDebug.js#L51)

```diff
-         if (VK && rK)(0, pK.l)("spawn", `chunk and chunk under stored ${Math.round(KK-this.spawnMs)} ms after spawn, at ${AK(wK)}`), this.stop();
+         if (Ow && Ww)(0, sw.h)("spawn", `chunk and chunk under stored ${Math.round(ww-this.spawnMs)} ms after spawn, at ${ow(dw)}`), this.stop();
```

#### 7. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L53-L54` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/spawnDebug.js#L53-L54) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/spawnDebug.js#L53-L54)

```diff
-           const KK = iK ? `at ${AK(wK)}: chunk ${XK(VK)}, chunk under ${XK(rK)}` : "position unknown";
-           (0, pK.l)("spawn", `chunks still not both stored 60 s after spawn, ${KK}`), this.stop()
+           const ww = xw ? `at ${ow(dw)}: chunk ${vw(Ow)}, chunk under ${vw(Ww)}` : "position unknown";
+           (0, sw.h)("spawn", `chunks still not both stored 60 s after spawn, ${ww}`), this.stop()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/stallDebug.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/stallDebug.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a)

#### 1. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L4)

```diff
-   8323: (KK, wK, iK) => {
+   8238: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L9-L13` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L11-L12) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L9-L13)

```diff
-       L: () => jK,
-       M: () => YK,
-       P: () => qK,
-       Q: () => LK,
-       U: () => PK,
+       N: () => Iw,
+       R: () => Nw,
```

#### 3. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L17-L18` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L16) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L17-L18)

```diff
-       b: () => rK,
-       d: () => QK,
+       bb: () => Vw,
```

#### 4. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L20-L22` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L18-L21) · [Before (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L20-L22)

```diff
-       f: () => pK,
-       j: () => tK,
-       n: () => VK,
+       g: () => Sw,
+       i: () => Cw,
+       l: () => sw,
+       o: () => Yw,
```

#### 5. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L24-L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L25)

```diff
-       z: () => aK
+       w: () => bw,
+       x: () => Kw
```

#### 6. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L110)

```diff
-       return KK.replace(`\nvec3 ${aK} = vec3(0);\n`, `\nout vec3 ${aK};\n`)
+       return ww.replace(`\nvec3 ${Kw} = vec3(0);\n`, `\nout vec3 ${Kw};\n`)
```

#### 7. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L125)

```diff
-       return null === KK.name ? `#${KK.id}` : `#${KK.id} ${KK.name}`
+       return null === ww.name ? `#${ww.id}` : `#${ww.id} ${ww.name}`
```

#### 8. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L146)

```diff
-   8330: (KK, wK, iK) => {
+   8242: (ww, dw, xw) => {
```

#### 9. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L149)

```diff
-       e: () => AK,
+       d: () => ow,
```

#### 10. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L151)

```diff
-       j: () => VK
+       l: () => Ow
```

#### 11. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L153)

```diff
-     var pK = iK(8333);
+     var sw = xw(8244);
```

#### 12. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L163)

```diff
-         KK[wK] = AK, (0, pK.k)(AK, aK)
+         ww[dw] = ow, (0, sw.f)(ow, Kw)
```

#### 13. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L167)

```diff
-   56097: (KK, wK, iK) => {
+   55935: (ww, dw, xw) => {
```

#### 14. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L171-L175` → after: `L171-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L171-L175) · [Before (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L171-L175)

```diff
-     var pK = iK(8645),
-       aK = iK(2373),
-       AK = iK(7649),
-       XK = iK(8323),
-       VK = iK(8330);
+     var sw = xw(8527),
+       Kw = xw(2482),
+       ow = xw(7586),
+       vw = xw(8238),
+       Ow = xw(8242);
```

#### 15. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L232-L234` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L232-L234) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L232-L234)

```diff
-         case sK:
-         case jK:
-         case tK:
+         case mw:
+         case Dw:
+         case Yw:
```

#### 16. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L236-L239` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L236-L239) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L236-L239)

```diff
-         case RK:
-         case cK:
-         case PK:
-         case uK:
+         case tw:
+         case Mw:
+         case nw:
+         case Vw:
```

#### 17. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L241)

```diff
-         case YK:
+         case Iw:
```

#### 18. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L246-L248` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L246-L248) · [Before (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L246-L248)

```diff
-           case qK:
-           case gK:
-           case IK:
+           case Nw:
+           case Pw:
+           case yw:
```

#### 19. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L250-L251` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L250-L251) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L250-L251)

```diff
-           case LK:
-           case HK:
+           case Ew:
+           case fw:
```

#### 20. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L253-L254) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L253-L254)

```diff
-           case hK:
-           case NK:
+           case Jw:
+           case pw:
```

#### 21. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L264)

```diff
-       return null !== (wK = bK.get(KK)) && void 0 !== wK ? wK : 4
+       return null !== (dw = Tw.get(ww)) && void 0 !== dw ? dw : 4
```

#### 22. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L281)

```diff
-         AK = iK > 0 ? iK : aK - wK;
+         ow = xw > 0 ? xw : Kw - dw;
```

#### 23. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L286)

```diff
-       return "number" === typeof KK ? KK : 0
+       return "number" === typeof ww ? ww : 0
```

#### 24. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L294)

```diff
-           const QK = null !== (wK = null === (iK = KK.constructor) || void 0 === iK ? void 0 : iK.name) && void 0 !== wK ? wK : "image",
+           const Sw = null !== (dw = null === (xw = ww.constructor) || void 0 === xw ? void 0 : xw.name) && void 0 !== dw ? dw : "image",
```

#### 25. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L296-L297` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L296-L297) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L296-L297)

```diff
-             UK = null !== (pK = null !== (aK = null !== (AK = WK.naturalWidth) && void 0 !== AK ? AK : WK.videoWidth) && void 0 !== aK ? aK : WK.displayWidth) && void 0 !== pK ? pK : WK.width,
-             vK = null !== (XK = null !== (VK = null !== (rK = WK.naturalHeight) && void 0 !== rK ? rK : WK.videoHeight) && void 0 !== VK ? VK : WK.displayHeight) && void 0 !== XK ? XK : WK.height;
+             Hw = null !== (sw = null !== (Kw = null !== (ow = Cw.naturalWidth) && void 0 !== ow ? ow : Cw.videoWidth) && void 0 !== Kw ? Kw : Cw.displayWidth) && void 0 !== sw ? sw : Cw.width,
+             bw = null !== (vw = null !== (Ow = null !== (Ww = Cw.naturalHeight) && void 0 !== Ww ? Ww : Cw.videoHeight) && void 0 !== Ow ? Ow : Cw.displayHeight) && void 0 !== vw ? vw : Cw.height;
```

#### 26. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L304-L305` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L304-L305) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L304-L305)

```diff
-         QK = "number" === typeof pK ? pK : null !== (AK = null === rK || void 0 === rK ? void 0 : rK.width) && void 0 !== AK ? AK : 0,
-         WK = "number" === typeof aK ? aK : null !== (XK = null === rK || void 0 === rK ? void 0 : rK.height) && void 0 !== XK ? XK : 0;
+         Sw = "number" === typeof sw ? sw : null !== (ow = null === Ww || void 0 === Ww ? void 0 : Ww.width) && void 0 !== ow ? ow : 0,
+         Cw = "number" === typeof Kw ? Kw : null !== (vw = null === Ww || void 0 === Ww ? void 0 : Ww.height) && void 0 !== vw ? vw : 0;
```

#### 27. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L311)

```diff
-         kind: null !== (VK = null === rK || void 0 === rK ? void 0 : rK.kind) && void 0 !== VK ? VK : "image"
+         kind: null !== (Ow = null === Ww || void 0 === Ww ? void 0 : Ww.kind) && void 0 !== Ow ? Ow : "image"
```

#### 28. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L342)

```diff
-         bytes: "number" === typeof KK ? KK : MK(KK),
+         bytes: "number" === typeof ww ? ww : Aw(ww),
```

#### 29. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L458)

```diff
-           this.unit = iK - XK.f.TEXTURE0
+           this.unit = xw - vw.l.TEXTURE0
```

#### 30. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L466)

```diff
-           wK[0] === XK.f.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = pK : this.elements.set(this.vao, pK) : this.buffers.set(wK[0], pK)
+           dw[0] === vw.l.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = sw : this.elements.set(this.vao, sw) : this.buffers.set(dw[0], sw)
```

#### 31. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L470)

```diff
-           this.frame.binds++, this.vao = null !== iK && void 0 !== iK ? iK : null
+           this.frame.binds++, this.vao = null !== xw && void 0 !== xw ? xw : null
```

#### 32. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L475)

```diff
-           this.frame.binds++, this.program = null !== iK && void 0 !== iK ? iK : null
+           this.frame.binds++, this.program = null !== xw && void 0 !== xw ? xw : null
```

#### 33. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L478-L479` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L478-L479) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L478-L479)

```diff
-           if (this.frame.binds++, iK !== XK.f.FRAMEBUFFER && iK !== XK.f.DRAW_FRAMEBUFFER) return;
-           const aK = null !== pK && void 0 !== pK ? pK : null;
+           if (this.frame.binds++, xw !== vw.l.FRAMEBUFFER && xw !== vw.l.DRAW_FRAMEBUFFER) return;
+           const Kw = null !== sw && void 0 !== sw ? sw : null;
```

#### 34. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L509)

```diff
-         null !== aK && void 0 !== aK && aK.link && null === aK.link[kK] && (aK.link[kK] = pK), this.pipes.push([pK, null !== (KK = null === aK || void 0 === aK ? void 0 : aK.name) && void 0 !== KK ? KK : "?", null !== (wK = null === aK || void 0 === aK ? void 0 : aK.id) && void 0 … [truncated]
+         null !== Kw && void 0 !== Kw && Kw.link && null === Kw.link[Bw] && (Kw.link[Bw] = sw), this.pipes.push([sw, null !== (ww = null === Kw || void 0 === Kw ? void 0 : Kw.name) && void 0 !== ww ? ww : "?", null !== (dw = null === Kw || void 0 === Kw ? void 0 : Kw.id) && void 0 … [truncated]
```

#### 35. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L556) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L556)

```diff
-             this.ups.push([xK(pK), AK, iK.kind ? `${KK}:${iK.kind}` : KK, iK.w, iK.h, iK.bytes, xK(aK)])
+             this.ups.push([Qw(sw), ow, xw.kind ? `${ww}:${xw.kind}` : ww, xw.w, xw.h, xw.bytes, Qw(Kw)])
```

#### 36. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L564)

```diff
-         if (KK.startsWith("buffer")) iK = wK !== XK.f.ELEMENT_ARRAY_BUFFER ? this.buffers.get(wK) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
+         if (ww.startsWith("buffer")) xw = dw !== vw.l.ELEMENT_ARRAY_BUFFER ? this.buffers.get(dw) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
```

#### 37. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L566)

```diff
-           const KK = wK > XK.f.TEXTURE_CUBE_MAP && wK <= XK.f.TEXTURE_CUBE_MAP + 7 ? XK.f.TEXTURE_CUBE_MAP : wK;
+           const ww = dw > vw.l.TEXTURE_CUBE_MAP && dw <= vw.l.TEXTURE_CUBE_MAP + 7 ? vw.l.TEXTURE_CUBE_MAP : dw;
```

#### 38. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L578)

```diff
-           const AK = null !== (iK = this.attached.get(pK)) && void 0 !== iK ? iK : [];
+           const ow = null !== (xw = this.attached.get(sw)) && void 0 !== xw ? xw : [];
```

#### 39. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L583)

```diff
-           const aK = null !== (iK = this.programs.get(pK)) && void 0 !== iK ? iK : {
+           const Kw = null !== (xw = this.programs.get(sw)) && void 0 !== xw ? xw : {
```

#### 40. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L591` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L591) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L591)

```diff
-           const aK = wK[1] === XK.f.LINK_STATUS && this.counted(KK) ? this.programs.get(wK[0]) : void 0;
+           const Kw = dw[1] === vw.l.LINK_STATUS && this.counted(ww) ? this.programs.get(dw[0]) : void 0;
```

#### 41. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L601)

```diff
-         for (const aK of null !== (wK = this.attached.get(KK)) && void 0 !== wK ? wK : []) {
+         for (const Kw of null !== (dw = this.attached.get(ww)) && void 0 !== dw ? dw : []) {
```

#### 42. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L603)

```diff
-           const KK = null === (iK = XK.G.exec(null !== (pK = this.sources.get(aK)) && void 0 !== pK ? pK : "")) || void 0 === iK ? void 0 : iK[1];
+           const ww = null === (xw = vw.D.exec(null !== (sw = this.sources.get(Kw)) && void 0 !== sw ? sw : "")) || void 0 === xw ? void 0 : xw[1];
```

#### 43. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L611)

```diff
-       (0, VK.j)(KK, wK, (KK => function() {
+       (0, Ow.l)(ww, dw, (ww => function() {
```

#### 44. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L661)

```diff
-         this.clock = KK, this.vI = wK, this.rows = new FK(iw, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.wv = () => {
+         this.clock = ww, this.vI = dw, this.rows = new lw(sd, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.rb = () => {
```

#### 45. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L678)

```diff
-         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.wv, 4)
+         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.rb, 4)
```

#### 46. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L684)

```diff
-         this.run = this.rows.push(pK) && iK ? pK : null
+         this.run = this.rows.push(sw) && xw ? sw : null
```

#### 47. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L687)

```diff
-     var aw = iK(1711);
+     var od = xw(1767);
```

#### 48. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L705)

```diff
-       const wK = String(null !== KK && void 0 !== KK ? KK : ""),
+       const dw = String(null !== ww && void 0 !== ww ? ww : ""),
```

#### 49. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L707)

```diff
-       return (iK < 0 ? wK : wK.slice(0, iK)).slice(0, 300)
+       return (xw < 0 ? dw : dw.slice(0, xw)).slice(0, 300)
```

#### 50. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L711` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L711) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L711)

```diff
-       const wK = String(null !== KK && void 0 !== KK ? KK : "");
+       const dw = String(null !== ww && void 0 !== ww ? ww : "");
```

#### 51. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L721) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L721)

```diff
-       return KK.supported = null !== (0, aw.d)("long-animation-frame", (wK => {
+       return ww.supported = null !== (0, od.b)("long-animation-frame", (dw => {
```

#### 52. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L726)

```diff
-             return [String(null !== (wK = KK.name) && void 0 !== wK ? wK : "").slice(0, 80), Ww(KK.invoker), String(null !== (iK = KK.invokerType) && void 0 !== iK ? iK : ""), Qw(KK.sourceURL), String(null !== (pK = KK.sourceFunctionName) && void 0 !== pK ? pK : "").slice(0, 120) … [truncated]
+             return [String(null !== (dw = ww.name) && void 0 !== dw ? dw : "").slice(0, 80), Hd(ww.invoker), String(null !== (xw = ww.invokerType) && void 0 !== xw ? xw : ""), Cd(ww.sourceURL), String(null !== (sw = ww.sourceFunctionName) && void 0 !== sw ? sw : "").slice(0, 120) … [truncated]
```

#### 53. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L740) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L740)

```diff
-         this.gl = KK, this.clock = iK, this.options = aK, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.wv =  … [truncated]
+         this.gl = ww, this.clock = xw, this.options = Kw, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.rb =  … [truncated]
```

#### 54. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L751)

```diff
-         }, this.fences = new Kw(wK), this.heartbeat = new pw(iK, this.wv), KK.onTargetSwitch = this.targetSwitch, KK.onBigUpload = this.bigUpload;
+         }, this.fences = new dd(dw), this.heartbeat = new Kd(xw, this.rb), ww.onTargetSwitch = this.targetSwitch, ww.onBigUpload = this.bigUpload;
```

#### 55. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L796) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L796)

```diff
-         const XK = KK.headerWord(pK.mb.FrameIndex);
+         const vw = ww.headerWord(sw.jb.FrameIndex);
```

#### 56. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L799) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L799)

```diff
-         const VK = KK.headerWord(pK.mb.Pacing) & pK.Db.AheadMask,
+         const Ow = ww.headerWord(sw.jb.Pacing) & sw.Fb.AheadMask,
```

#### 57. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L836` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/stallDebug.js#L836) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/stallDebug.js#L836)

```diff
-           segFences: "0" !== (0, aK.m)("stallSegs")
+           segFences: "0" !== (0, Kw.l)("stallSegs")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/textureNameTable.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/textureNameTable.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310)

#### 1. `bundles/bloxd.io/chunks/js/textureNameTable.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/textureNameTable.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/textureNameTable.js#L4)

```diff
-   56186: (KK, wK, iK) => {
+   55990: (ww, dw, xw) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/texturePackFeed.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/texturePackFeed.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879)

#### 1. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackFeed.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackFeed.js#L4)

```diff
-   56155: (KK, wK, iK) => {
+   55973: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackFeed.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackFeed.js#L8-L10)

```diff
-     var pK = iK(1505),
-       aK = iK(36),
-       AK = iK(56144);
+     var sw = xw(1584),
+       Kw = xw(30),
+       ow = xw(55964);
```

#### 3. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L13-L14` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackFeed.js#L13-L14) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackFeed.js#L13-L14)

```diff
-       const iK = new AK.d({
-         store: aK.c,
+       const xw = new ow.e({
+         store: Kw.h,
```

#### 4. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackFeed.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackFeed.js#L18)

```diff
-           const wK = await fetch(`${pK.clientSideServerUrls.texturePackUrl}/${KK}.json`, {
+           const dw = await fetch(`${sw.clientSideServerUrls.texturePackUrl}/${ww}.json`, {
```

#### 5. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackFeed.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackFeed.js#L21)

```diff
-           if (!wK.ok) throw new Error(`fetching texture pack ${KK} answered HTTP ${wK.status}`);
+           if (!dw.ok) throw new Error(`fetching texture pack ${ww} answered HTTP ${dw.status}`);
```

#### 6. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackFeed.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackFeed.js#L25)

```diff
-       return (0, AK.e)(iK), iK
+       return (0, ow.g)(xw), xw
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/texturePackStorage.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/texturePackStorage.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383)

#### 1. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackStorage.js#L4)

```diff
-   40044: (KK, wK, iK) => {
+   40135: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackStorage.js#L6-L7)

```diff
-       announceStoredTexturePack: () => aK.b,
-       takeOneShotTexturePack: () => pK.g
+       announceStoredTexturePack: () => Kw.c,
+       takeOneShotTexturePack: () => sw.f
```

#### 3. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackStorage.js#L9-L10)

```diff
-     var pK = iK(40052),
-       aK = iK(40057)
+     var sw = xw(40144),
+       Kw = xw(40148)
```

#### 4. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackStorage.js#L12)

```diff
-   40057: (KK, wK, iK) => {
+   40148: (ww, dw, xw) => {
```

#### 5. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackStorage.js#L14)

```diff
-       b: () => aK,
+       c: () => Kw,
```

#### 6. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackStorage.js#L17)

```diff
-     var pK = iK(6891);
+     var sw = xw(6828);
```

#### 7. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackStorage.js#L23)

```diff
-         const wK = new BroadcastChannel(pK.n);
+         const dw = new BroadcastChannel(sw.j);
```

#### 8. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackStorage.js#L35)

```diff
-       return "string" === typeof wK ? wK : null
+       return "string" === typeof dw ? dw : null
```

#### 9. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackStorage.js#L38)

```diff
-   40052: (KK, wK, iK) => {
+   40144: (ww, dw, xw) => {
```

#### 10. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L40-L42` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L40-L42) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackStorage.js#L40-L42)

```diff
-       d: () => XK,
-       f: () => aK,
-       g: () => AK
+       c: () => vw,
+       e: () => Kw,
+       f: () => ow
```

#### 11. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackStorage.js#L44)

```diff
-     var pK = iK(6891);
+     var sw = xw(6828);
```

#### 12. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackStorage.js#L47)

```diff
-       const AK = XK(await KK.getItem(pK.h, wK));
+       const ow = vw(await ww.getItem(sw.e, dw));
```

#### 13. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackStorage.js#L49)

```diff
-       const VK = await KK.getItem(pK.k, wK);
+       const Ow = await ww.getItem(sw.i, dw);
```

#### 14. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackStorage.js#L51)

```diff
-         await Promise.all([KK.removeItem(pK.h), KK.removeItem(pK.k)])
+         await Promise.all([ww.removeItem(sw.e), ww.removeItem(sw.i)])
```

#### 15. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackStorage.js#L54)

```diff
-         source: "string" === typeof VK ? VK : null
+         source: "string" === typeof Ow ? Ow : null
```

#### 16. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackStorage.js#L59)

```diff
-       return (0, pK.w)() ? Promise.resolve(null) : aK(KK, !1, (KK => {
+       return (0, sw.p)() ? Promise.resolve(null) : Kw(ww, !1, (ww => {
```

#### 17. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/texturePackStorage.js#L61)

```diff
-       }), pK.w)
+       }), sw.p)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/touchAudit.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/touchAudit.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87)

#### 1. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L4)

```diff
-   8385: (KK, wK, iK) => {
+   8280: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L8-L10)

```diff
-     var pK = iK(26),
-       aK = iK(1610),
-       AK = iK(8389);
+     var sw = xw(14),
+       Kw = xw(1688),
+       ow = xw(8284);
```

#### 3. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L30)

```diff
-       return iK > 0 && pK > 0 ? iK * pK : 0
+       return xw > 0 && sw > 0 ? xw * sw : 0
```

#### 4. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L41)

```diff
-     var WK = iK(2925);
+     var Cw = xw(3009);
```

#### 5. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L46)

```diff
-       tK = `#${jK}, .HudPreviewInGameUi`;
+       Yw = `#${Dw}, .HudPreviewInGameUi`;
```

#### 6. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L50-L52` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L50-L52) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L50-L52)

```diff
-       const pK = [...KK.classList].slice(0, 2).map((KK => `.${KK}`)).join(""),
-         aK = (null !== (wK = null !== (iK = KK.getAttribute("aria-label")) && void 0 !== iK ? iK : KK.textContent) && void 0 !== wK ? wK : "").trim().replace(/\s+/g, " ").slice(0, 24);
-       return `${KK.tagName.toLowerCase()}${pK}${aK?` "${aK}"`:""}`
+       const sw = [...ww.classList].slice(0, 2).map((ww => `.${ww}`)).join(""),
+         Kw = (null !== (dw = null !== (xw = ww.getAttribute("aria-label")) && void 0 !== xw ? xw : ww.textContent) && void 0 !== dw ? dw : "").trim().replace(/\s+/g, " ").slice(0, 24);
+       return `${ww.tagName.toLowerCase()}${sw}${Kw?` "${Kw}"`:""}`
```

#### 7. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L67)

```diff
-       if (!(0, WK.d)(KK)) return null;
+       if (!(0, Cw.e)(ww)) return null;
```

#### 8. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L114)

```diff
-     var gK = iK(2373);
+     var Pw = xw(2482);
```

#### 9. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L128)

```diff
-       (0, gK.h)("touch", (() => iK.textContent));
+       (0, Pw.g)("touch", (() => xw.textContent));
```

#### 10. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L130)

```diff
-         const KK = !(0, aK.z)(),
+         const ww = !(0, Kw.F)(),
```

#### 11. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L165)

```diff
-                   VK.push(`${RK(UK)} under ${RK(WK)}`);
+                   Ow.push(`${tw(Hw)} under ${tw(Cw)}`);
```

#### 12. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L168)

```diff
-                 jK = RK(null !== pK && void 0 !== pK ? pK : WK)
+                 Dw = tw(null !== sw && void 0 !== sw ? sw : Cw)
```

#### 13. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L220)

```diff
-           NK = "inGame" === pK.e.get("gameState") && !KK && LK > HK,
+           pw = "inGame" === sw.c.get("gameState") && !ww && Ew > fw,
```

#### 14. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L241)

```diff
-               if ((XK.x < -1 || XK.y < -1 || XK.x + XK.w > iK + 1 || XK.y + XK.h > pK + 1) && UK("off-screen", "error", XK, `${XK.w}\xd7${XK.h} at ${XK.x},${XK.y} runs off the ${iK}\xd7${pK} screen`), null !== XK.coveredBy && UK("covered", "error", XK, `a tap on its centre lands  … [truncated]
+               if ((vw.x < -1 || vw.y < -1 || vw.x + vw.w > xw + 1 || vw.y + vw.h > sw + 1) && Hw("off-screen", "error", vw, `${vw.w}\xd7${vw.h} at ${vw.x},${vw.y} runs off the ${xw}\xd7${sw} screen`), null !== vw.coveredBy && Hw("covered", "error", vw, `a tap on its centre lands  … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L245)

```diff
-                 aK > AK.b.reachPx && UK("out-of-reach", "warn", XK, `centre ${Math.round(aK)} px from the nearer thumb, beyond ${AK.b.reachPx} px`)
+                 Kw > ow.c.reachPx && Hw("out-of-reach", "warn", vw, `centre ${Math.round(Kw)} px from the nearer thumb, beyond ${ow.c.reachPx} px`)
```

#### 16. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L256)

```diff
-                 rK(wK, iK) > 1 ? (UK("overlap", "error", wK, `overlaps ${iK.label}: a tap there is ambiguous`), UK("overlap", "error", iK, `overlaps ${wK.label}: a tap there is ambiguous`)) : !QK && pK < AK.b.minGap && (UK("crowded", "warn", wK, `${pK} px from ${iK.label}, under  … [truncated]
+                 Ww(dw, xw) > 1 ? (Hw("overlap", "error", dw, `overlaps ${xw.label}: a tap there is ambiguous`), Hw("overlap", "error", xw, `overlaps ${dw.label}: a tap there is ambiguous`)) : !Sw && sw < ow.c.minGap && (Hw("crowded", "warn", dw, `${sw} px from ${xw.label}, under  … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L259)

```diff
-               XK.size < AK.b.minText && WK.push({
+               vw.size < ow.c.minText && Cw.push({
```

#### 18. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L264)

```diff
-                 detail: `${XK.size} px text, under ${AK.b.minText} px`
+                 detail: `${vw.size} px text, under ${ow.c.minText} px`
```

#### 19. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L268)

```diff
-                 !XK.within.includes(KK.id) && wK && UK("text-over-target", "warn", KK, `${XK.label} lies over it: a tap there may miss, and the text hides the control`)
+                 !vw.within.includes(ww.id) && dw && Hw("text-over-target", "warn", ww, `${vw.label} lies over it: a tap there may miss, and the text hides the control`)
```

#### 20. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L273)

```diff
-         let CK = `<svg width="${LK}" height="${HK}" style="position:absolute;inset:0">`;
+         let Uw = `<svg width="${Ew}" height="${fw}" style="position:absolute;inset:0">`;
```

#### 21. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L275)

```diff
-           for (const wK of [0, LK]) CK += `<circle cx="${wK}" cy="${HK}" r="${AK.b.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
+           for (const dw of [0, Ew]) Uw += `<circle cx="${dw}" cy="${fw}" r="${ow.c.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
```

#### 22. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L277)

```diff
-           CK += `<rect x="${KK.x}" y="${KK.y}" width="${KK.w}" height="${KK.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
+           Uw += `<rect x="${ww.x}" y="${ww.y}" width="${ww.w}" height="${ww.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
```

#### 23. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L279)

```diff
-         wK.innerHTML = `${CK}</svg>`;
+         dw.innerHTML = `${Uw}</svg>`;
```

#### 24. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L283)

```diff
-           pK.style.cssText = `position:absolute;left:${iK.x}px;top:${iK.y}px;width:${iK.w}px;height:${iK.h}px;box-sizing:border-box;border:2px solid ${KK}`;
+           sw.style.cssText = `position:absolute;left:${xw.x}px;top:${xw.y}px;width:${xw.w}px;height:${xw.h}px;box-sizing:border-box;border:2px solid ${ww}`;
```

#### 25. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L285)

```diff
-           aK.textContent = `${iK.w}\xd7${iK.h}`, aK.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${KK};color:#000`, pK.append(aK), wK.append(pK)
+           Kw.textContent = `${xw.w}\xd7${xw.h}`, Kw.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${ww};color:#000`, sw.append(Kw), dw.append(sw)
```

#### 26. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L290-L291` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L290-L291) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L290-L291)

```diff
-           OK = `touch audit ${LK}\xd7${HK}${NK?", game HUD":""}: ${hK.length} targets${MK.length>0?`, smallest ${Math.min(...MK)} px`:""}, ${DK.length} errors, ${JK.length} warnings`;
-         iK.textContent = [OK, ...[...DK, ...JK].map((KK => `${KK.severity} ${KK.rule}: ${KK.label}: ${KK.detail}`)), ...jK.underOverlay.map((KK => `left out: ${KK}`)), "targets:", ...hK.map((KK => `${KK.label} ${KK.w}\xd7${KK.h} at ${KK.x},${KK.y}${KK.frequent?" (frequent)":""}`) … [truncated]
+           jw = `touch audit ${Ew}\xd7${fw}${pw?", game HUD":""}: ${Jw.length} targets${Aw.length>0?`, smallest ${Math.min(...Aw)} px`:""}, ${iw.length} errors, ${aw.length} warnings`;
+         xw.textContent = [jw, ...[...iw, ...aw].map((ww => `${ww.severity} ${ww.rule}: ${ww.label}: ${ww.detail}`)), ...Dw.underOverlay.map((ww => `left out: ${ww}`)), "targets:", ...Jw.map((ww => `${ww.label} ${ww.w}\xd7${ww.h} at ${ww.x},${ww.y}${ww.frequent?" (frequent)":""}`) … [truncated]
```

#### 27. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L296)

```diff
-   8389: (KK, wK, iK) => {
+   8284: (ww, dw, xw) => {
```

#### 28. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/touchAudit.js#L298) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/touchAudit.js#L298)

```diff
-       b: () => pK
+       c: () => sw
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1455 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4)

```diff
-   54857: (KK, wK, iK) => {
+   54745: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7)

```diff
-       g: () => rK,
+       h: () => Ww,
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10)

```diff
-       m: () => jK
+       l: () => Dw
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12-L15` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12-L15) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12-L15)

```diff
-     var pK = iK(850),
-       aK = iK(4706),
-       AK = iK(3748),
-       XK = iK(407);
+     var sw = xw(942),
+       Kw = xw(4736),
+       ow = xw(3770),
+       vw = xw(448);
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L18-L19)

```diff
-       shownBand: pK.g,
-       nearBand: pK.g
+       shownBand: sw.d,
+       nearBand: sw.d
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L33) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L33)

```diff
-       for (const wK of aK.t) KK[wK] = 0
+       for (const dw of Kw.q) ww[dw] = 0
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L48)

```diff
-       return void 0 !== aK && "default" !== (null !== (iK = null === (pK = (0, AK.i)(wK, aK)) || void 0 === pK ? void 0 : pK.cosmeticPack) && void 0 !== iK ? iK : "default")
+       return void 0 !== Kw && "default" !== (null !== (xw = null === (sw = (0, ow.j)(dw, Kw)) || void 0 === sw ? void 0 : sw.cosmeticPack) && void 0 !== xw ? xw : "default")
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L52)

```diff
-       KK.players++, KK.aura += iK ? 1 : 0, KK.pet += pK ? 1 : 0, KK.cape += void 0 !== wK.cape && wK.cape !== XK.f ? 1 : 0, KK.other += sK(wK, "walk") || sK(wK, "hands") ? 1 : 0
+       ww.players++, ww.aura += xw ? 1 : 0, ww.pet += sw ? 1 : 0, ww.cape += void 0 !== dw.cape && dw.cape !== vw.e ? 1 : 0, ww.other += mw(dw, "walk") || mw(dw, "hands") ? 1 : 0
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L56)

```diff
-       for (const iK of aK.t) WK[iK] += KK[iK];
+       for (const xw of Kw.q) Cw[xw] += ww[xw];
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L69-L71` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L69-L71) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L69-L71)

```diff
-         wearers: aK.t.map((KK => WK[KK] / vK)),
-         shownBand: RK(UK / vK, [1, 4, 12], pK.L),
-         nearBand: RK(WK.players / vK, [2, 6, 16], pK.y)
+         wearers: Kw.q.map((ww => Cw[ww] / bw)),
+         shownBand: tw(Hw / bw, [1, 4, 12], sw.J),
+         nearBand: tw(Cw.players / bw, [2, 6, 16], sw.x)
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L76)

```diff
-   45799: (KK, wK, iK) => {
+   45838: (ww, dw, xw) => {
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L78-L79` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L78-L79) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L78-L79)

```diff
-       e: () => AK,
-       i: () => XK
+       b: () => ow,
+       d: () => vw
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L81-L82) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L81-L82)

```diff
-     var pK = iK(137),
-       aK = iK(39863);
+     var sw = xw(149),
+       Kw = xw(39954);
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L85)

```diff
-       return "pet" === KK || "aura" === KK ? (0, aK.c)(wK, KK) : null
+       return "pet" === ww || "aura" === ww ? (0, Kw.d)(dw, ww) : null
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L90)

```diff
-       return null !== (iK = null !== (AK = (0, pK.b)(KK, wK)) && void 0 !== AK ? AK : null === (XK = (0, aK.e)(wK)) || void 0 === XK ? void 0 : XK.ownInFirstPerson) && void 0 !== iK && iK
+       return null !== (xw = null !== (ow = (0, sw.e)(ww, dw)) && void 0 !== ow ? ow : null === (vw = (0, Kw.h)(dw)) || void 0 === vw ? void 0 : vw.ownInFirstPerson) && void 0 !== xw && xw
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L93)

```diff
-   11011: (KK, wK, iK) => {
+   10813: (ww, dw, xw) => {
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L95-L96` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L95-L96) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L95-L96)

```diff
-       b: () => XK,
-       d: () => AK
+       d: () => vw,
+       g: () => ow
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L98)

```diff
-     var pK = iK(11001);
+     var sw = xw(10795);
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L101)

```diff
-         throw new Error(pK.d.viewerLoadFailed.text)
+         throw new Error(sw.c.viewerLoadFailed.text)
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L117)

```diff
-   54842: (KK, wK, iK) => {
+   54737: (ww, dw, xw) => {
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L119-L120` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L119-L120) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L119-L120)

```diff
-       e: () => AK,
-       f: () => aK
+       c: () => ow,
+       g: () => Kw
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L132)

```diff
-   11001: (KK, wK, iK) => {
+   10795: (ww, dw, xw) => {
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L136-L137` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L137) · [Before (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L136-L137)

```diff
-       f: () => WK,
-       j: () => rK
+       g: () => Ww
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L139)

```diff
-     var pK = iK(29);
+     var sw = xw(17);
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L258)

```diff
-       pK.m.OU("hideBottomMessage", KK.text)
+       sw.m.Mb("hideBottomMessage", ww.text)
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L263-L264` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L263-L264) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L263-L264)

```diff
-       const iK = null !== (wK = KK.timeoutMs) && void 0 !== wK ? wK : "Error" === KK.type ? aK : AK;
-       pK.m.OU("showBottomMessage", {
+       const xw = null !== (dw = ww.timeoutMs) && void 0 !== dw ? dw : "Error" === ww.type ? Kw : ow;
+       sw.m.Mb("showBottomMessage", {
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L271) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L271)

```diff
-   45790: (KK, wK, iK) => {
+   45832: (ww, dw, xw) => {
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L284` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L284) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L284)

```diff
-       e: () => XK,
+       c: () => vw,
```

#### 29. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L286)

```diff
-       h: () => pK
+       j: () => sw
```

#### 30. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L292)

```diff
-   54849: (KK, wK, iK) => {
+   54741: (ww, dw, xw) => {
```

#### 31. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L294)

```diff
-       return wK < 0 || KK < wK ? KK : KK - wK
+       return dw < 0 || ww < dw ? ww : ww - dw
```

#### 32. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L297)

```diff
-       e: () => pK
+       b: () => sw
```

#### 33. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L300)

```diff
-   14003: (KK, wK, iK) => {
+   13755: (ww, dw, xw) => {
```

#### 34. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L302)

```diff
-       c: () => XK
+       b: () => vw
```

#### 35. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L304-L306` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L304-L306) · [Before (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L304-L306)

```diff
-     var pK = iK(26),
-       aK = iK(1130),
-       AK = iK(96);
+     var sw = xw(14),
+       Kw = xw(1183),
+       ow = xw(106);
```

#### 36. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L309-L310` → after: `L309-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L309-L310) · [Before (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L309-L310)

```diff
-       const KK = pK.e.get("clientEscMenuOptions");
-       return pK.e.get("isTouchScreen") || (0, AK.isMobile)() ? (0, aK.t)(KK) : KK.mouseSensitivity
+       const ww = sw.c.get("clientEscMenuOptions");
+       return sw.c.get("isTouchScreen") || (0, ow.isMobile)() ? (0, Kw.v)(ww) : ww.mouseSensitivity
```

#### 37. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L313` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L313) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L313)

```diff
-   54835: (KK, wK, iK) => {
+   54733: (ww, dw, xw) => {
```

#### 38. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L315-L316` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L315-L316) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L315-L316)

```diff
-       b: () => pK,
-       d: () => aK
+       c: () => sw,
+       g: () => Kw
```

#### 39. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L325) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L325)

```diff
-   44427: (KK, wK, iK) => {
+   44460: (ww, dw, xw) => {
```

#### 40. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L327` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L327) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L327)

```diff
-       d: () => QK,
+       c: () => Sw,
```

#### 41. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L331-L332` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L331-L332) · [Before (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L331-L332)

```diff
-     var pK = iK(1561),
-       aK = iK(44404);
+     var sw = xw(1635),
+       Kw = xw(44435);
```

#### 42. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L338)

```diff
-       if (iK === aK.zc) return;
+       if (xw === Kw.Qc) return;
```

#### 43. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L343) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L343)

```diff
-       return (0, pK.c)(rK, !1, VK === aK.Ed ? null : VK)
+       return (0, sw.d)(Ww, !1, Ow === Kw.ge ? null : Ow)
```

#### 44. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L348) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L348)

```diff
-       if (pK.length > aK.zb) return !1;
+       if (sw.length > Kw.Fb) return !1;
```

#### 45. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L355)

```diff
-       if (XK === aK.zc) return;
+       if (vw === Kw.Qc) return;
```

#### 46. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L360) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L360)

```diff
-   39704: (KK, wK, iK) => {
+   39792: (ww, dw, xw) => {
```

#### 47. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L362-L363` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L362-L363) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L362-L363)

```diff
-       d: () => VK,
-       h: () => rK
+       c: () => Ow,
+       e: () => Ww
```

#### 48. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L365` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L365) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L365)

```diff
-     var pK = iK(26);
+     var sw = xw(14);
```

#### 49. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L372` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L372) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L372)

```diff
-       return null === (KK = pK.e.get("showDistantNametags")) || void 0 === KK || KK
+       return null === (ww = sw.c.get("showDistantNametags")) || void 0 === ww || ww
```

#### 50. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L381) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L381)

```diff
-       }()) && void 0 !== KK ? KK : VK() ? 0 : aK
+       }()) && void 0 !== ww ? ww : Ow() ? 0 : Kw
```

#### 51. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L384)

```diff
-   45786: (KK, wK, iK) => {
+   45825: (ww, dw, xw) => {
```

#### 52. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L390) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L390)

```diff
-       drainTextRerasters: () => bU.e,
+       drainTextRerasters: () => aH.d,
```

#### 53. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L397-L398` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L397-L398) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L397-L398)

```diff
-       loadTextIcons: () => bU.f,
-       rasterText: () => NU.d,
+       loadTextIcons: () => aH.e,
+       rasterText: () => iH.b,
```

#### 54. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L400-L403` → after: `L400-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L400-L403) · [Before (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L400-L403)

```diff
-       readDrawCensus: () => kj.i,
-       reloadTextImages: () => bU.q,
-       setTextHost: () => bU.u,
-       setTextLocalPlayer: () => bU.y,
+       readDrawCensus: () => LD.e,
+       reloadTextImages: () => aH.k,
+       setTextHost: () => aH.o,
+       setTextLocalPlayer: () => aH.p,
```

#### 55. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L408)

```diff
-       textChanged: () => bU.G,
+       textChanged: () => aH.u,
```

#### 56. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L413-L416` → after: `L413-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L413-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L413-L416) · [Before (L413-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L413-L416)

```diff
-     var pK = iK(78),
-       aK = (iK(42714), iK(1342)),
-       AK = iK(42914),
-       XK = iK(146);
+     var sw = xw(77),
+       Kw = (xw(42785), xw(1417)),
+       ow = xw(42980),
+       vw = xw(161);
```

#### 57. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L418-L433` → after: `L418-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L418-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L418-L433) · [Before (L418-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L418-L433)

```diff
-     var rK = iK(29),
-       QK = iK(7056),
-       WK = iK(42912),
-       UK = iK(1610),
-       vK = iK(420),
-       sK = iK(154),
-       jK = iK(425);
-     const tK = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...jK.l.map((KK => `${KK} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "S … [truncated]
-     var RK = iK(8638),
-       cK = iK(42339),
-       PK = iK(44404);
-     const uK = PK.Db / 4,
-       YK = PK.m.PlaySound,
-       qK = PK.m.SoundReset,
-       gK = RK.gb.ReplayFailed,
-       IK = RK.gb.RecorderEvent;
+     var Ww = xw(17),
+       Sw = xw(6988),
+       Cw = xw(42978),
+       Hw = xw(1688),
+       bw = xw(460),
+       mw = xw(168),
+       Dw = xw(469);
+     const Yw = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...Dw.o.map((ww => `${ww} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "S … [truncated]
+     var tw = xw(8524),
+       Mw = xw(42417),
+       nw = xw(44435);
+     const Vw = nw.Lb / 4,
+       Iw = nw.n.PlaySound,
+       Nw = nw.n.SoundReset,
+       Pw = tw.nb.ReplayFailed,
+       yw = tw.nb.RecorderEvent;
```

#### 58. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L437` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L437) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L437)

```diff
-         this.core = KK, this.memory = wK, this.audio = iK, this.serverIds = new Int32Array(256).fill(PK.Nc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
+         this.core = ww, this.memory = dw, this.audio = xw, this.serverIds = new Int32Array(256).fill(nw.nd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
```

#### 59. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L442)

```diff
-         return this.scratchPtr < 0 && (this.scratchPtr = this.core.iKK(), this.ensureViews()), this.scratchPtr
+         return this.scratchPtr < 0 && (this.scratchPtr = this.core.Sww(), this.ensureViews()), this.scratchPtr
```

#### 60. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L455` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L455) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L455)

```diff
-         return PK.r.localId(this.apiView, 0)
+         return nw.u.localId(this.apiView, 0)
```

#### 61. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L458)

```diff
-         return PK.r.localDeaths(this.apiView, 0)
+         return nw.u.localDeaths(this.apiView, 0)
```

#### 62. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L462-L464` → after: `L462-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L462-L464) · [Before (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L462-L464)

```diff
-           wK = PK.r.entRenderPtr(KK, 0),
-           iK = PK.r.entVisPtr(KK, 0),
-           pK = PK.r.entCapacity(KK, 0);
+           dw = nw.u.entRenderPtr(ww, 0),
+           xw = nw.u.entVisPtr(ww, 0),
+           sw = nw.u.entCapacity(ww, 0);
```

#### 63. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L469)

```diff
-           this.renderCapacity = KK && aK ? pK : 0, this.render = KK && aK ? KK : new Float32Array(0), this.vis = KK && aK ? aK : new Uint8Array(0)
+           this.renderCapacity = ww && Kw ? sw : 0, this.render = ww && Kw ? ww : new Float32Array(0), this.vis = ww && Kw ? Kw : new Uint8Array(0)
```

#### 64. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L474` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L474) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L474)

```diff
-           return (0, cK.q)(KK, this.memory().buffer, wK, iK, pK)
+           return (0, Mw.r)(ww, this.memory().buffer, dw, xw, sw)
```

#### 65. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L481)

```diff
-           return (0, cK.d)(this.memory().buffer, KK, wK, iK, pK)
+           return (0, Mw.f)(this.memory().buffer, ww, dw, xw, sw)
```

#### 66. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L489` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L489) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L489)

```diff
-         return (null === pK || void 0 === pK ? void 0 : pK.buffer) === this.memory().buffer && pK.byteOffset === iK && pK.byteLength >= KK ? pK : (this.scratchView = this.memoryData(iK, KK, 8, wK), this.scratchView)
+         return (null === sw || void 0 === sw ? void 0 : sw.buffer) === this.memory().buffer && sw.byteOffset === xw && sw.byteLength >= ww ? sw : (this.scratchView = this.memoryData(xw, ww, 8, dw), this.scratchView)
```

#### 67. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L492` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L492) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L492)

```diff
-         this.keepCorruption(new cK.c(KK))
+         this.keepCorruption(new Mw.e(ww))
```

#### 68. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L495) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L495)

```diff
-         if (!(KK instanceof cK.c)) throw KK;
+         if (!(ww instanceof Mw.e)) throw ww;
```

#### 69. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L513-L514` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L513-L514) · [Before (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L513-L514)

```diff
-             aK = QK + RK.eb;
-           if (iK === PK.m.EntitySpawned) {
+             Kw = Sw + tw.kb;
+           if (xw === nw.n.EntitySpawned) {
```

#### 70. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L516-L520` → after: `L516-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L516-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L516-L520) · [Before (L516-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L516-L520)

```diff
-             if (pK !== PK.Gb.BYTES) throw CK(iK, QK, pK);
-             const KK = PK.Gb.serverId(AK, aK);
-             this.spawned(KK, PK.Gb.index(AK, aK), PK.Gb.kind(AK, aK)), null === (XK = wK.entityAdded) || void 0 === XK || XK.call(wK, KK)
-           } else if ((iK === PK.m.ChunkSlot || iK === PK.m.EntityInfoChanged) && !(0, PK.Td)(iK, AK, aK, pK, wK)) throw CK(iK, QK, pK);
-           QK = aK + (0, RK.Qe)(pK)
+             if (sw !== nw.Rb.BYTES) throw Uw(xw, Sw, sw);
+             const ww = nw.Rb.serverId(ow, Kw);
+             this.spawned(ww, nw.Rb.index(ow, Kw), nw.Rb.kind(ow, Kw)), null === (vw = dw.entityAdded) || void 0 === vw || vw.call(dw, ww)
+           } else if ((xw === nw.n.ChunkSlot || xw === nw.n.EntityInfoChanged) && !(0, nw.te)(xw, ow, Kw, sw, dw)) throw Uw(xw, Sw, sw);
+           Sw = Kw + (0, tw._e)(sw)
```

#### 71. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L526) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L526)

```diff
-           throw rK instanceof cK.c && (this.corruption ??= rK), rK
+           throw Ww instanceof Mw.e && (this.corruption ??= Ww), Ww
```

#### 72. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L535-L537` → after: `L535-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L535-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L535-L537) · [Before (L535-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L535-L537)

```diff
-             AK = aK + RK.eb;
-           if ((65535 & KK) === PK.m.EntityDespawned && KK >>> 16 === PK.Gb.BYTES) {
-             const KK = PK.Gb.serverId(iK, AK);
+             ow = Kw + tw.kb;
+           if ((65535 & ww) === nw.n.EntityDespawned && ww >>> 16 === nw.Rb.BYTES) {
+             const ww = nw.Rb.serverId(xw, ow);
```

#### 73. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L539` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L539) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L539)

```diff
-             if (this.despawned(KK, PK.Gb.index(iK, AK))) null === (pK = wK.entityRemoved) || void 0 === pK || pK.call(wK, KK)
+             if (this.despawned(ww, nw.Rb.index(xw, ow))) null === (sw = dw.entityRemoved) || void 0 === sw || sw.call(dw, ww)
```

#### 74. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L541` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L541) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L541)

```diff
-           aK = AK + (0, RK.Qe)(KK >>> 16)
+           Kw = ow + (0, tw._e)(ww >>> 16)
```

#### 75. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L558) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L558)

```diff
-             NK = LK + RK.eb,
+             pw = Ew + tw.kb,
```

#### 76. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L562-L563` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L562-L563) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L562-L563)

```diff
-             let QK = NK + (0, RK.Qe)(hK);
-             for (VK++; QK < pK && VK < aK.length && AK[VK] === QK && rK.joins(aK[VK]);) QK += RK.eb + (0, RK.Qe)(XK.getUint32(QK, !0) >>> 16), VK++;
+             let Sw = pw + (0, tw._e)(Jw);
+             for (Ow++; Sw < sw && Ow < Kw.length && ow[Ow] === Sw && Ww.joins(Kw[Ow]);) Sw += tw.kb + (0, tw._e)(vw.getUint32(Sw, !0) >>> 16), Ow++;
```

#### 77. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L573) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L573)

```diff
-           else if (HK === RK.gb.LocalPlayerBound) {
+           else if (fw === tw.nb.LocalPlayerBound) {
```

#### 78. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L575` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L575) · [Before (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L575)

```diff
-             if (hK !== RK.Wb) throw CK(HK, LK, hK);
+             if (Jw !== tw.Zb) throw Uw(fw, Ew, Jw);
```

#### 79. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L577` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L577) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L577)

```diff
-           } else if (HK === RK.gb.LocalHurt) {
+           } else if (fw === tw.nb.LocalHurt) {
```

#### 80. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L579)

```diff
-             if (hK !== RK.Ub) throw CK(HK, LK, hK);
+             if (Jw !== tw.Yb) throw Uw(fw, Ew, Jw);
```

#### 81. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L581` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L581) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L581)

```diff
-           } else if (HK === RK.gb.AttackHit) {
+           } else if (fw === tw.nb.AttackHit) {
```

#### 82. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L583)

```diff
-             if (hK !== RK.i) throw CK(HK, LK, hK);
+             if (Jw !== tw.o) throw Uw(fw, Ew, Jw);
```

#### 83. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L588-L589` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L588-L589) · [Before (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L588-L589)

```diff
-             null === (UK = wK.attackHit) || void 0 === UK || UK.call(wK, KK, iK, pK, 0 !== (aK & RK.v.Crit), 0 !== (aK & RK.v.HitSelf))
-           } else if (HK === RK.gb.PhysicsType) {
+             null === (Hw = dw.attackHit) || void 0 === Hw || Hw.call(dw, ww, xw, sw, 0 !== (Kw & tw.C.Crit), 0 !== (Kw & tw.C.HitSelf))
+           } else if (fw === tw.nb.PhysicsType) {
```

#### 84. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L591` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L591) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L591)

```diff
-             if (hK !== RK.yc) throw CK(HK, LK, hK);
+             if (Jw !== tw.wc) throw Uw(fw, Ew, Jw);
```

#### 85. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L593)

```diff
-           } else if (HK === RK.gb.VehicleEffect) {
+           } else if (fw === tw.nb.VehicleEffect) {
```

#### 86. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L598` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L598) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L598)

```diff
-           } else if (HK === RK.gb.ZoomChanged) {
+           } else if (fw === tw.nb.ZoomChanged) {
```

#### 87. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L600)

```diff
-             if (hK !== RK.xe) throw CK(HK, LK, hK);
+             if (Jw !== tw.Fe) throw Uw(fw, Ew, Jw);
```

#### 88. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L602)

```diff
-           } else if (HK === RK.gb.ZoomDisabled) {
+           } else if (fw === tw.nb.ZoomDisabled) {
```

#### 89. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L606) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L606)

```diff
-           } else if (HK === RK.gb.BhopDisabled) {
+           } else if (fw === tw.nb.BhopDisabled) {
```

#### 90. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L610` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L610) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L610)

```diff
-           } else if (HK === RK.gb.GameCamera) {
+           } else if (fw === tw.nb.GameCamera) {
```

#### 91. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L613` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L613) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L613)

```diff
-           } else if (HK === PK.m.ChunkSlot || HK === PK.m.EntityInfoChanged);
+           } else if (fw === nw.n.ChunkSlot || fw === nw.n.EntityInfoChanged);
```

#### 92. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L621-L622` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L621-L622) · [Before (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L621-L622)

```diff
-           } else if (HK >= PK.dd && HK <= PK.ed && HK !== RK.gb.EnvLighting) {
-             if (!(0, PK.Td)(HK, XK, NK, hK, wK)) throw CK(HK, LK, hK);
+           } else if (fw >= nw.Dd && fw <= nw.Fd && fw !== tw.nb.EnvLighting) {
+             if (!(0, nw.te)(fw, vw, pw, Jw, dw)) throw Uw(fw, Ew, Jw);
```

#### 93. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L629` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L629) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L629)

```diff
-           LK = NK + (0, RK.Qe)(hK)
+           Ew = pw + (0, tw._e)(Jw)
```

#### 94. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L636)

```diff
-         const wK = PK.r.audioViewPtr(this.apiView, 0),
+         const dw = nw.u.audioViewPtr(this.apiView, 0),
```

#### 95. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L639` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L639) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L639)

```diff
-         (null === (KK = pK) || void 0 === KK ? void 0 : KK.buffer) === iK && pK.byteOffset === wK || (pK = (0, cK.d)(iK, wK, PK.u.BYTES, 8, "the audio view"), this.audioView = pK), pK && this.audio.applyListener(pK)
+         (null === (ww = sw) || void 0 === ww ? void 0 : ww.buffer) === xw && sw.byteOffset === dw || (sw = (0, Mw.f)(xw, dw, nw.x.BYTES, 8, "the audio view"), this.audioView = sw), sw && this.audio.applyListener(sw)
```

#### 96. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L642)

```diff
-         return this.indexById.get("number" === typeof KK ? KK : +KK)
+         return this.indexById.get("number" === typeof ww ? ww : +ww)
```

#### 97. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L645)

```diff
-         return KK !== PK.Nc && KK === PK.r.localId(this.apiView, 0)
+         return ww !== nw.nd && ww === nw.u.localId(this.apiView, 0)
```

#### 98. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L649` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L649) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L649)

```diff
-         return this.readPosition("number" === typeof KK ? KK : +KK, wK) ? wK : null
+         return this.readPosition("number" === typeof ww ? ww : +ww, dw) ? dw : null
```

#### 99. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L654)

```diff
-           for (let KK = 0; KK < 3; KK++) wK[KK] = PK.r.localPos(iK, 0, KK);
+           for (let ww = 0; ww < 3; ww++) dw[ww] = nw.u.localPos(xw, 0, ww);
```

#### 100. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L664` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L664) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L664)

```diff
-         for (let AK = 0; AK < 3; AK++) wK[AK] = this.render[aK + AK] + PK.r.origin(iK, 0, AK);
+         for (let ow = 0; ow < 3; ow++) dw[ow] = this.render[Kw + ow] + nw.u.origin(xw, 0, ow);
```

#### 101. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L675` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L675) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L675)

```diff
-         return 0 === iK ? null : 0 !== (iK & PK.Rd.Alive)
+         return 0 === xw ? null : 0 !== (xw & nw.se.Alive)
```

#### 102. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L679` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L679) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L679)

```diff
-         return void 0 === wK ? this.isLocal("number" === typeof KK ? KK : +KK) ? "Player" : null : hK(this.kinds[wK])
+         return void 0 === dw ? this.isLocal("number" === typeof ww ? ww : +ww) ? "Player" : null : Jw(this.kinds[dw])
```

#### 103. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L682)

```diff
-         if (wK >= 1048576) throw new cK.c(`entity ${KK} spawned at index ${wK}`);
+         if (dw >= 1048576) throw new Mw.e(`entity ${ww} spawned at index ${dw}`);
```

#### 104. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L687)

```diff
-         return this.indexById.get(KK) === wK && (this.indexById.delete(KK), iK = !0), wK < this.serverIds.length && this.serverIds[wK] === KK && (this.serverIds[wK] = PK.Nc, this.kinds[wK] = 0, this.idStr[wK] = null), iK
+         return this.indexById.get(ww) === dw && (this.indexById.delete(ww), xw = !0), dw < this.serverIds.length && this.serverIds[dw] === ww && (this.serverIds[dw] = nw.nd, this.kinds[dw] = 0, this.idStr[dw] = null), xw
```

#### 105. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L694)

```diff
-         const pK = new Int32Array(iK).fill(PK.Nc);
+         const sw = new Int32Array(xw).fill(nw.nd);
```

#### 106. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L706` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L706) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L706)

```diff
-         this.buffer = KK, this.viewPtr < 0 && (this.viewPtr = this.core.Nk()), this.view = new DataView(KK, this.viewPtr, PK.r.BYTES), this.rereadDirectory()
+         this.buffer = ww, this.viewPtr < 0 && (this.viewPtr = this.core.iL()), this.view = new DataView(ww, this.viewPtr, nw.u.BYTES), this.rereadDirectory()
```

#### 107. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L711` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L711) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L711)

```diff
-       return KK >>> PK.c === PK.n.Item
+       return ww >>> nw.d === nw.r.Item
```

#### 108. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L717-L722` → after: `L717-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L717-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L717-L722) · [Before (L717-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L717-L722)

```diff
-       switch (KK >>> PK.c) {
-         case PK.n.Lifeform:
-           return null !== (wK = vK.j[pK]) && void 0 !== wK ? wK : null;
-         case PK.n.Throwable:
-           return null !== (iK = tK[pK]) && void 0 !== iK ? iK : null;
-         case PK.n.Mesh:
+       switch (ww >>> nw.d) {
+         case nw.r.Lifeform:
+           return null !== (dw = bw.i[sw]) && void 0 !== dw ? dw : null;
+         case nw.r.Throwable:
+           return null !== (xw = Yw[sw]) && void 0 !== xw ? xw : null;
+         case nw.r.Mesh:
```

#### 109. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L724` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L724) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L724)

```diff
-         case PK.n.Audio:
+         case nw.r.Audio:
```

#### 110. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L726)

```diff
-         case PK.n.Item:
+         case nw.r.Item:
```

#### 111. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L735` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L735) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L735)

```diff
-       if (iK < RK.Xd.HEAD_BYTES) return null;
+       if (xw < tw.fe.HEAD_BYTES) return null;
```

#### 112. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L739-L740` → after: `L739-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L739-L740) · [Before (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L739-L740)

```diff
-         XK = RK.Xd.HEAD_BYTES + (0, RK.Qe)(aK);
-       if (pK !== RK.Xd.UPDATE && pK !== RK.Xd.REMOVE || aK > iK || XK + AK > iK) return null;
+         vw = tw.fe.HEAD_BYTES + (0, tw._e)(Kw);
+       if (sw !== tw.fe.UPDATE && sw !== tw.fe.REMOVE || Kw > xw || vw + ow > xw) return null;
```

#### 113. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L747` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L747) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L747)

```diff
-         name: VK(RK.Xd.HEAD_BYTES, aK),
+         name: Ow(tw.fe.HEAD_BYTES, Kw),
```

#### 114. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L753-L764` → after: `L753-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L753-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L753-L764) · [Before (L753-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L753-L764)

```diff
-       return new cK.c(`event ${KK} at ${wK} of ${iK} bytes`)
-     }
-     var DK = iK(43084),
-       JK = iK(710),
-       MK = iK(44490);
-     var OK = iK(14408),
-       dK = iK(42936),
-       fK = iK(2760),
-       eK = iK(13733),
-       oK = iK(44829),
-       FK = iK(2708),
-       ZK = iK(42848);
+       return new Mw.e(`event ${ww} at ${dw} of ${xw} bytes`)
+     }
+     var iw = xw(43126),
+       aw = xw(801),
+       Aw = xw(44532);
+     var jw = xw(14143),
+       hw = xw(42994),
+       qw = xw(2844),
+       uw = xw(13484),
+       rw = xw(44855),
+       lw = xw(2792),
+       kw = xw(42912);
```

#### 115. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L801` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L801) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L801)

```diff
-     var jw = iK(43123);
+     var Yd = xw(43166);
```

#### 116. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L806` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L806) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L806)

```diff
-       return Math.abs(wK - aK) < 1e-9 ? wK : aK
+       return Math.abs(dw - Kw) < 1e-9 ? dw : Kw
```

#### 117. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L810` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L810) · [Before (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L810)

```diff
-         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.gI = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
+         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.mI = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
```

#### 118. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L855` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L855) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L855)

```diff
-           this.phase = "hold", this.gI = 0, pK = Math.max(0, KK - aK), iK = !0
+           this.phase = "hold", this.mI = 0, sw = Math.max(0, ww - Kw), xw = !0
```

#### 119. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L859-L860` → after: `L859-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L859-L860) · [Before (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L859-L860)

```diff
-           this.gI += pK;
-           const KK = Math.min(this.gI - this.holdMs, this.sinceTurnMs - ww);
+           this.mI += sw;
+           const ww = Math.min(this.mI - this.holdMs, this.sinceTurnMs - xd);
```

#### 120. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L868-L869` → after: `L868-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L868-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L868-L869) · [Before (L868-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L868-L869)

```diff
-       HJ: 0,
-       bJ: 0
+       jU: 0,
+       hU: 0
```

#### 121. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L905) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L905)

```diff
-       return "string" === typeof KK ? KK : qw(KK, 3) ? bw(KK) : void 0
+       return "string" === typeof ww ? ww : Id(ww, 3) ? pd(ww) : void 0
```

#### 122. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L931` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L931) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L931)

```diff
-       if (void 0 !== KK) return "string" === typeof KK ? Iw.includes(KK) ? KK : void 0 : qw(KK, 4) ? [hw(KK[0], 0, 1, 0), hw(KK[1], Uw, vw, 0), hw(KK[2], 0, 1, 1), hw(KK[3], Uw, vw, 1)] : "linear"
+       if (void 0 !== ww) return "string" === typeof ww ? Pd.includes(ww) ? ww : void 0 : Id(ww, 4) ? [fd(ww[0], 0, 1, 0), fd(ww[1], bd, md, 0), fd(ww[2], 0, 1, 1), fd(ww[3], bd, md, 1)] : "linear"
```

#### 123. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L951` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L951) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L951)

```diff
-         holdMs: hw(null !== (wK = KK.holdMs) && void 0 !== wK ? wK : 0, 0, iK, 0),
+         holdMs: fd(null !== (dw = ww.holdMs) && void 0 !== dw ? dw : 0, 0, xw, 0),
```

#### 124. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L988-L989` → after: `L988-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L988-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L988-L989) · [Before (L988-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L988-L989)

```diff
-     var zw = iK(43128),
-       Sw = iK(4777);
+     var ed = xw(43171),
+       Gd = xw(4795);
```

#### 125. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L997` → after: `L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L997) · [Before (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L997)

```diff
-       return null !== (iK = KK.fov) && void 0 !== iK ? iK : wK.getDefaultFov()
+       return null !== (xw = ww.fov) && void 0 !== xw ? xw : dw.getDefaultFov()
```

#### 126. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1012` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1012) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1012)

```diff
-         this.settings = KK, this.pv = wK, this.targets = iK, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.pD = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
+         this.settings = ww, this.kb = dw, this.targets = xw, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.RJ = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
```

#### 127. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1016-L1019` → after: `L1016-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1016-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1016-L1019) · [Before (L1016-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1016-L1019)

```diff
-           heading: (0, ZK.z)((0, FK.g)(null !== (aK = KK.viewHeading) && void 0 !== aK ? aK : 0)),
-           pitch: (0, ZK.m)((0, FK.g)(null !== (AK = KK.viewElevation) && void 0 !== AK ? AK : 45))
-         }, this.closestDistance = null !== (XK = KK.closestDistance) && void 0 !== XK ? XK : Math.min(6, null !== (VK = KK.furthestDistance) && void 0 !== VK ? VK : 1 / 0), this.furthestDistance = null !== (rK = KK.furthestDistance) && void 0 !== rK ? rK : Math.max(64, this.close … [truncated]
-         const QK = (0, ZK.i)(this.base.heading, this.base.pitch, this.forward),
+           heading: (0, kw.r)((0, lw.l)(null !== (Kw = ww.viewHeading) && void 0 !== Kw ? Kw : 0)),
+           pitch: (0, kw.h)((0, lw.l)(null !== (ow = ww.viewElevation) && void 0 !== ow ? ow : 45))
+         }, this.closestDistance = null !== (vw = ww.closestDistance) && void 0 !== vw ? vw : Math.min(6, null !== (Ow = ww.furthestDistance) && void 0 !== Ow ? Ow : 1 / 0), this.furthestDistance = null !== (Ww = ww.furthestDistance) && void 0 !== Ww ? Ww : Math.max(64, this.close … [truncated]
+         const Sw = (0, kw.g)(this.base.heading, this.base.pitch, this.forward),
```

#### 128. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1026-L1029` → after: `L1026-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1026-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1026-L1029) · [Before (L1026-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1026-L1029)

```diff
-         this.placeGoal(null !== (pK = this.settings.fov) && void 0 !== pK ? pK : this.pv.getBaseFov()), this.goal[4] = (0, ZK.C)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
-         const AK = null !== (aK = this.settings.smoothMs) && void 0 !== aK ? aK : 400;
-         !this.started || AK < 1 ? (mw(this.goal, this.smoothed), this.pD.fill(0), this.started = !0) : Gw(this.smoothed, this.pD, this.goal, AK, KK), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, ZK.m)(this.smoothed[5]), wK.apply(this.angles, iK);
-         const XK = (0, ZK.i)(iK.heading, iK.pitch, this.forward);
+         this.placeGoal(null !== (sw = this.settings.fov) && void 0 !== sw ? sw : this.kb.getBaseFov()), this.goal[4] = (0, kw.w)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
+         const ow = null !== (Kw = this.settings.smoothMs) && void 0 !== Kw ? Kw : 400;
+         !this.started || ow < 1 ? (Fd(this.goal, this.smoothed), this.RJ.fill(0), this.started = !0) : Xd(this.smoothed, this.RJ, this.goal, ow, ww), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, kw.h)(this.smoothed[5]), dw.apply(this.angles, xw);
+         const vw = (0, kw.g)(xw.heading, xw.pitch, this.forward);
```

#### 129. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1031` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1031) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1031)

```diff
-         iK.fov = Tw(this.settings, this.pv)
+         xw.fov = Zd(this.settings, this.kb)
```

#### 130. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1034` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1034) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1034)

```diff
-         KK instanceof Ew && (mw(KK.goal, this.goal), mw(KK.smoothed, this.smoothed), mw(KK.pD, this.pD), this.framedTargets = KK.framedTargets, this.started = KK.started)
+         ww instanceof Bd && (Fd(ww.goal, this.goal), Fd(ww.smoothed, this.smoothed), Fd(ww.RJ, this.RJ), this.framedTargets = ww.framedTargets, this.started = ww.started)
```

#### 131. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1037` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1037) · [Before (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1037)

```diff
-         this.pD.fill(0), this.started = !1
+         this.RJ.fill(0), this.started = !1
```

#### 132. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1048` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1048) · [Before (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1048)

```diff
-           const KK = this.targets.aimPoint(this.pv.localPlayerId);
+           const ww = this.targets.aimPoint(this.kb.localPlayerId);
```

#### 133. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1064-L1067` → after: `L1064-L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1064-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1064-L1067) · [Before (L1064-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1064-L1067)

```diff
-         const AK = Math.tan((0, FK.g)(KK) / 2),
-           XK = Math.atan(AK * (!0 === this.settings.letterbox ? Sw.e : 1)),
-           VK = Math.atan(AK * this.pv.getAspectRatio()),
-           rK = (aK + (null !== (wK = this.settings.padding) && void 0 !== wK ? wK : 2)) / Math.sin(Math.min(XK, VK));
+         const ow = Math.tan((0, lw.l)(ww) / 2),
+           vw = Math.atan(ow * (!0 === this.settings.letterbox ? Gd.f : 1)),
+           Ow = Math.atan(ow * this.kb.getAspectRatio()),
+           Ww = (Kw + (null !== (dw = this.settings.padding) && void 0 !== dw ? dw : 2)) / Math.sin(Math.min(vw, Ow));
```

#### 134. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1079` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1079) · [Before (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1079)

```diff
-         this.limits = KK, this.yawOffset = 0, this.pitchOffset = 0, this.uZ = 0, this.pointedAt = null
+         this.limits = ww, this.yawOffset = 0, this.pitchOffset = 0, this.Vk = 0, this.pointedAt = null
```

#### 135. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1082` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1082) · [Before (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1082)

```diff
-         this.limits && (this.yawOffset = KK.yawOffset, this.pitchOffset = KK.pitchOffset, this.uZ = KK.uZ)
+         this.limits && (this.yawOffset = ww.yawOffset, this.pitchOffset = ww.pitchOffset, this.Vk = ww.Vk)
```

#### 136. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1087-L1089` → after: `L1087-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1087-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1087-L1089) · [Before (L1087-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1087-L1089)

```diff
-         const pK = Number.isFinite(wK.HJ) ? wK.HJ : 0,
-           aK = Number.isFinite(wK.bJ) ? wK.bJ : 0;
-         if (wK.pointedAt) this.uZ = 0, this.pointedAt = {
+         const sw = Number.isFinite(dw.jU) ? dw.jU : 0,
+           Kw = Number.isFinite(dw.hU) ? dw.hU : 0;
+         if (dw.pointedAt) this.Vk = 0, this.pointedAt = {
```

#### 137. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1093` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1093) · [Before (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1093)

```diff
-         else if (0 !== pK || 0 !== aK) this.uZ = 0, this.yawOffset += pK, this.pitchOffset += aK;
+         else if (0 !== sw || 0 !== Kw) this.Vk = 0, this.yawOffset += sw, this.pitchOffset += Kw;
```

#### 138. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1095-L1096` → after: `L1095-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1095-L1096) · [Before (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1095-L1096)

```diff
-           const wK = Math.max(0, this.uZ + KK - 200) - Math.max(0, this.uZ - 200);
-           if (this.uZ += KK, void 0 !== iK.returnMs && wK > 0) {
+           const dw = Math.max(0, this.Vk + ww - 200) - Math.max(0, this.Vk - 200);
+           if (this.Vk += ww, void 0 !== xw.returnMs && dw > 0) {
```

#### 139. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1104` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1104) · [Before (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1104)

```diff
-         if (KK.maxYaw >= 180) this.yawOffset = (0, ZK.B)(0, this.yawOffset);
+         if (ww.maxYaw >= 180) this.yawOffset = (0, kw.t)(0, this.yawOffset);
```

#### 140. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1106` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1106) · [Before (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1106)

```diff
-           const wK = (0, FK.g)(KK.maxYaw);
+           const dw = (0, lw.l)(ww.maxYaw);
```

#### 141. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1109` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1109) · [Before (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1109)

```diff
-         const wK = (0, FK.g)(KK.maxPitch);
+         const dw = (0, lw.l)(ww.maxPitch);
```

#### 142. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1113-L1115` → after: `L1113-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1113-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1113-L1115) · [Before (L1113-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1113-L1115)

```diff
-         this.pointedAt && this.limits && (this.yawOffset = (0, ZK.B)(KK.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - KK.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
-         const iK = (0, ZK.m)(KK.pitch + this.pitchOffset);
-         this.pitchOffset = iK - KK.pitch, wK.heading = (0, ZK.z)(KK.heading + this.yawOffset), wK.pitch = iK
+         this.pointedAt && this.limits && (this.yawOffset = (0, kw.t)(ww.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ww.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
+         const xw = (0, kw.h)(ww.pitch + this.pitchOffset);
+         this.pitchOffset = xw - ww.pitch, dw.heading = (0, kw.r)(ww.heading + this.yawOffset), dw.pitch = xw
```

#### 143. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1118` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1118) · [Before (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1118)

```diff
-         wK.heading = (0, ZK.z)(KK.heading - this.yawOffset), wK.pitch = (0, ZK.m)(KK.pitch - this.pitchOffset)
+         dw.heading = (0, kw.r)(ww.heading - this.yawOffset), dw.pitch = (0, kw.h)(ww.pitch - this.pitchOffset)
```

#### 144. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1146` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1146) · [Before (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1146)

```diff
-       for (let XK = 0; XK < 3; XK++) AK[XK] = aK ? KK[XK] * pK : iK[XK] - wK[XK];
+       for (let vw = 0; vw < 3; vw++) ow[vw] = Kw ? ww[vw] * sw : xw[vw] - dw[vw];
```

#### 145. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1169-L1172` → after: `L1169-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1169-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1169-L1172) · [Before (L1169-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1169-L1172)

```diff
-       const VK = AK ? KK : 2 * wK - iK,
-         rK = XK ? iK : 2 * wK - KK,
-         QK = AK ? pK : aK,
-         WK = XK ? aK : pK,
+       const Ow = ow ? ww : 2 * dw - xw,
+         Ww = vw ? xw : 2 * dw - ww,
+         Sw = ow ? sw : Kw,
+         Cw = vw ? Kw : sw,
```

#### 146. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1191` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1191) · [Before (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1191)

```diff
-       return Math.abs(KK.pitch) >= ZK.b
+       return Math.abs(ww.pitch) >= kw.c
```

#### 147. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1219` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1219) · [Before (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1219)

```diff
-         if (AK > 0 && "aim" !== QK && "aim" !== WK && this.liveTangent(KK, VK)) return iK.heading = (0, ZK.z)(VK.heading), void(iK.pitch = VK.pitch);
+         if (ow > 0 && "aim" !== Sw && "aim" !== Cw && this.liveTangent(ww, Ow)) return xw.heading = (0, kw.r)(Ow.heading), void(xw.pitch = Ow.pitch);
```

#### 148. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1221` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1221) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1221)

```diff
-         !XK && AK > 0 && ("tangent" === QK && this.liveTangent(KK, VK), "tangent" === WK && this.liveTangent(KK, rK)), "none" === QK ? (0, ZK.n)(rK, VK) : "none" === WK && (0, ZK.n)(VK, rK);
+         !vw && ow > 0 && ("tangent" === Sw && this.liveTangent(ww, Ow), "tangent" === Cw && this.liveTangent(ww, Ww)), "none" === Sw ? (0, kw.j)(Ww, Ow) : "none" === Cw && (0, kw.j)(Ow, Ww);
```

#### 149. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1224-L1226` → after: `L1224-L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1224-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1224-L1226) · [Before (L1224-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1224-L1226)

```diff
-           sK = (0, ZK.C)(VK.heading, rK.heading),
-           jK = Vi(KK, UK ? (0, ZK.C)(VK.heading, this.beforeAngles.heading) : 0, VK.heading, sK, vK ? (0, ZK.C)(sK, this.afterAngles.heading) : 0, UK, vK);
-         iK.heading = (0, ZK.z)(jK), iK.pitch = (0, ZK.m)(Vi(KK, this.beforeAngles.pitch, VK.pitch, rK.pitch, this.afterAngles.pitch, UK, vK))
+           mw = (0, kw.w)(Ow.heading, Ww.heading),
+           Dw = Wx(ww, Hw ? (0, kw.w)(Ow.heading, this.beforeAngles.heading) : 0, Ow.heading, mw, bw ? (0, kw.w)(mw, this.afterAngles.heading) : 0, Hw, bw);
+         xw.heading = (0, kw.r)(Dw), xw.pitch = (0, kw.h)(Wx(ww, this.beforeAngles.pitch, Ow.pitch, Ww.pitch, this.afterAngles.pitch, Hw, bw))
```

#### 150. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1238` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1238) · [Before (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1238)

```diff
-         if (aK.lookDirection) return (0, ZK.r)(aK.lookDirection, pK), "aim";
+         if (Kw.lookDirection) return (0, kw.n)(Kw.lookDirection, sw), "aim";
```

#### 151. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1241` → after: `L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1241) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1241)

```diff
-           if (KK) return (0, ZK.v)(wK, KK, pK), "aim"
+           if (ww) return (0, kw.q)(dw, ww, sw), "aim"
```

#### 152. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1244` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1244) · [Before (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1244)

```diff
-         return AK ? ((0, ZK.n)(AK, pK), "tangent") : "none"
+         return ow ? ((0, kw.j)(ow, sw), "tangent") : "none"
```

#### 153. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1251` → after: `L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1251) · [Before (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1251)

```diff
-         return nw(aK) > 1e-9 ? ((0, ZK.r)(aK, wK), !0) : !(wi(iK, pK) < lw) && ((0, ZK.r)(ai(iK, pK, KK.u < .5 ? KK.toTangent : KK.fromTangent, aK), wK), !0)
+         return wx(Kw) > 1e-9 ? ((0, kw.n)(Kw, dw), !0) : !(sx(xw, sw) < gd) && ((0, kw.n)(ox(xw, sw, ww.u < .5 ? ww.toTangent : ww.fromTangent, Kw), dw), !0)
```

#### 154. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1256` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1256) · [Before (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1256)

```diff
-         if (nw(aK) > 1e-9) return (0, ZK.r)(aK, {
+         if (wx(Kw) > 1e-9) return (0, kw.n)(Kw, {
```

#### 155. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1260-L1261` → after: `L1260-L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1260-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1260-L1261) · [Before (L1260-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1260-L1261)

```diff
-         const AK = null !== (pK = this.restDirectionTo(iK, iK + 1, KK, wK)) && void 0 !== pK ? pK : this.restDirectionTo(iK, iK - 1, KK, wK);
-         return AK ? (0, ZK.r)(AK, {
+         const ow = null !== (sw = this.restDirectionTo(xw, xw + 1, ww, dw)) && void 0 !== sw ? sw : this.restDirectionTo(xw, xw - 1, ww, dw);
+         return ow ? (0, kw.n)(ow, {
```

#### 156. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1281` → after: `L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1281) · [Before (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1281)

```diff
-       }(KK.lookDirection, wK.lookDirection) : (pK = KK.lookAt, aK = wK.lookAt, "object" !== typeof pK || "object" !== typeof aK ? pK === aK : wi(pK, aK) < lw);
+       }(ww.lookDirection, dw.lookDirection) : (sw = ww.lookAt, Kw = dw.lookAt, "object" !== typeof sw || "object" !== typeof Kw ? sw === Kw : sx(sw, Kw) < gd);
```

#### 157. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1308` → after: `L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1308) · [Before (L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1308)

```diff
-             easing: (0, jw.n)(null !== (wK = KK.easing) && void 0 !== wK ? wK : "linear")
+             easing: (0, Yd.s)(null !== (dw = ww.easing) && void 0 !== dw ? dw : "linear")
```

#### 158. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1322-L1325` → after: `L1322-L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1322-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1322-L1325) · [Before (L1322-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1322-L1325)

```diff
-             const XK = null !== KK && void 0 !== KK ? KK : Ai(null !== iK && void 0 !== iK ? iK : wK, wK),
-               VK = null !== iK && void 0 !== iK ? iK : Ai(null !== KK && void 0 !== KK ? KK : wK, wK),
-               rK = KK ? pK : aK,
-               QK = iK ? aK : pK,
+             const vw = null !== ww && void 0 !== ww ? ww : vx(null !== xw && void 0 !== xw ? xw : dw, dw),
+               Ow = null !== xw && void 0 !== xw ? xw : vx(null !== ww && void 0 !== ww ? ww : dw, dw),
+               Ww = ww ? sw : Kw,
+               Sw = xw ? Kw : sw,
```

#### 159. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1362` → after: `L1362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1362) · [Before (L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1362)

```diff
-         return iK.index = pK, iK.toIndex = aK, iK.segmentMs = AK, iK.u = AK > 0 ? (0, jw.j)((KK - wK[pK].timeMs) / AK, wK[pK].easing) : 1, iK.curved = this.smooth && AK > 0, iK.beforeIndex = this.prevNodes[pK], iK.afterIndex = this.nextNodes[aK], iK.beforeMs = this.prevGaps[pK],  … [truncated]
+         return xw.index = sw, xw.toIndex = Kw, xw.segmentMs = ow, xw.u = ow > 0 ? (0, Yd.q)((ww - dw[sw].timeMs) / ow, dw[sw].easing) : 1, xw.curved = this.smooth && ow > 0, xw.beforeIndex = this.prevNodes[sw], xw.afterIndex = this.nextNodes[Kw], xw.beforeMs = this.prevGaps[sw],  … [truncated]
```

#### 160. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1376` → after: `L1376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1376) · [Before (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1376)

```diff
-         return null !== (iK = this.nodes[KK].keyframe.fov) && void 0 !== iK ? iK : wK
+         return null !== (xw = this.nodes[ww].keyframe.fov) && void 0 !== xw ? xw : dw
```

#### 161. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1381` → after: `L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1381) · [Before (L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1381)

```diff
-         return pK >= 0 && pK <= iK ? pK : this.loopMs <= 0 || iK < 2 ? -1 : pK < 0 ? iK - 1 : 1
+         return sw >= 0 && sw <= xw ? sw : this.loopMs <= 0 || xw < 2 ? -1 : sw < 0 ? xw - 1 : 1
```

#### 162. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1389` → after: `L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1389) · [Before (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1389)

```diff
-         const pK = 0 === KK ? iK : KK;
+         const sw = 0 === ww ? xw : ww;
```

#### 163. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1399` → after: `L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1399) · [Before (L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1399)

```diff
-         this.pv = KK, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = wK => KK.getEntityPosition(wK), this.readAimP … [truncated]
+         this.kb = ww, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = dw => ww.getEntityPosition(dw), this.readAimP … [truncated]
```

#### 164. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1402` → after: `L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1402) · [Before (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1402)

```diff
-         return "string" !== typeof KK ? qw(KK, 3) ? KK : null : this.resolve(KK, this.readAimPoint, this.lastAimPoints)
+         return "string" !== typeof ww ? Id(ww, 3) ? ww : null : this.resolve(ww, this.readAimPoint, this.lastAimPoints)
```

#### 165. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1405-L1406` → after: `L1405-L1406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1405-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1405-L1406) · [Before (L1405-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1405-L1406)

```diff
-         const wK = "string" === typeof KK ? this.pv.getEntityAimPoint(KK) : KK;
-         return wK && qw(wK, 3) ? wK : null
+         const dw = "string" === typeof ww ? this.kb.getEntityAimPoint(ww) : ww;
+         return dw && Id(dw, 3) ? dw : null
```

#### 166. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1412-L1413` → after: `L1412-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1412-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1412-L1413) · [Before (L1412-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1412-L1413)

```diff
-         const wK = vi(this.lastHeadings, KK, this.pv.getEntityHeading(KK));
-         return void 0 !== wK ? wK : KK === this.pv.localPlayerId ? 0 : this.heading(this.pv.localPlayerId)
+         const dw = mx(this.lastHeadings, ww, this.kb.getEntityHeading(ww));
+         return void 0 !== dw ? dw : ww === this.kb.localPlayerId ? 0 : this.heading(this.kb.localPlayerId)
```

#### 167. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1417` → after: `L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1417) · [Before (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1417)

```diff
-         return null !== (wK = vi(this.lastPitches, KK, this.pv.getEntityPitch(KK))) && void 0 !== wK ? wK : 0
+         return null !== (dw = mx(this.lastPitches, ww, this.kb.getEntityPitch(ww))) && void 0 !== dw ? dw : 0
```

#### 168. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1421` → after: `L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1421) · [Before (L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1421)

```diff
-         return null !== (wK = vi(this.lastLookHeadings, KK, this.pv.getEntityLookHeading(KK))) && void 0 !== wK ? wK : this.heading(KK)
+         return null !== (dw = mx(this.lastLookHeadings, ww, this.kb.getEntityLookHeading(ww))) && void 0 !== dw ? dw : this.heading(ww)
```

#### 169. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1426` → after: `L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1426) · [Before (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1426)

```diff
-         return pK && qw(pK, 3) ? (aK || (aK = [0, 0, 0], iK.set(KK, aK)), aK[0] = pK[0], aK[1] = pK[1], aK[2] = pK[2], aK) : aK || (KK === this.pv.localPlayerId ? null : this.resolve(this.pv.localPlayerId, wK, iK))
+         return sw && Id(sw, 3) ? (Kw || (Kw = [0, 0, 0], xw.set(ww, Kw)), Kw[0] = sw[0], Kw[1] = sw[1], Kw[2] = sw[2], Kw) : Kw || (ww === this.kb.localPlayerId ? null : this.resolve(this.kb.localPlayerId, dw, xw))
```

#### 170. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1442` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1442) · [Before (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1442)

```diff
-           VK = XK < 0 || AK <= XK ? AK : AK + (XK - AK) * Math.exp(-pK / 150);
+           Ow = vw < 0 || ow <= vw ? ow : ow + (vw - ow) * Math.exp(-sw / 150);
```

#### 171. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1448` → after: `L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1448) · [Before (L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1448)

```diff
-       XwK(KK) {
+       tdw(ww) {
```

#### 172. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1473` → after: `L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1473) · [Before (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1473)

```diff
-       Number.isFinite(KK.heading) && Number.isFinite(KK.pitch) || (0, ZK.n)(wK, KK)
+       Number.isFinite(ww.heading) && Number.isFinite(ww.pitch) || (0, kw.j)(dw, ww)
```

#### 173. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1477` → after: `L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1477) · [Before (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1477)

```diff
-       if (wK) return void(0, ZK.r)(wK, aK);
+       if (dw) return void(0, kw.n)(dw, Kw);
```

#### 174. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1479` → after: `L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1479) · [Before (L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1479)

```diff
-       AK && (0, ZK.v)(KK, AK, aK)
+       ow && (0, kw.q)(ww, ow, Kw)
```

#### 175. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1483` → after: `L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1483) · [Before (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1483)

```diff
-         this.settings = KK, this.pv = wK, this.targets = iK, this.base = void 0, this.base = ci(pK)
+         this.settings = ww, this.kb = dw, this.targets = xw, this.base = void 0, this.base = Mx(sw)
```

#### 176. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1488` → after: `L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1488) · [Before (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1488)

```diff
-         uw(aK.position, iK.position), ui(aK.position, aK.lookDirection, null !== (pK = aK.lookAt) && void 0 !== pK ? pK : this.pv.localPlayerId, this.targets, this.base), wK.apply(this.base, iK), iK.fov = Tw(aK, this.pv)
+         nd(Kw.position, xw.position), Vx(Kw.position, Kw.lookDirection, null !== (sw = Kw.lookAt) && void 0 !== sw ? sw : this.kb.localPlayerId, this.targets, this.base), dw.apply(this.base, xw), xw.fov = Zd(Kw, this.kb)
```

#### 177. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1491` → after: `L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1491) · [Before (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1491)

```diff
-         KK instanceof Yi && (0, ZK.n)(KK.base, this.base)
+         ww instanceof Ix && (0, kw.j)(ww.base, this.base)
```

#### 178. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1499` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1499) · [Before (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1499)

```diff
-         this.settings = KK, this.pv = wK, this.targets = iK, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.pD = [0, 0, 0], this.started = !1, this.pull = new Ri, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
+         this.settings = ww, this.kb = dw, this.targets = xw, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.RJ = [0, 0, 0], this.started = !1, this.pull = new cx, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
```

#### 179. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1507` → after: `L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1507) · [Before (L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1507)

```diff
-           VK = null !== (aK = XK.target) && void 0 !== aK ? aK : this.pv.localPlayerId,
+           Ow = null !== (Kw = vw.target) && void 0 !== Kw ? Kw : this.kb.localPlayerId,
```

#### 180. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1514-L1516` → after: `L1514-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1514-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1514-L1516) · [Before (L1514-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1514-L1516)

```diff
-         rK && (UK = this.foundFeet && wi(this.lastFeet, rK) > 32 + .1 * KK, uw(rK, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (vK = QK ? this.targets.aimPoint(VK) : null) && void 0 !== vK ? vK : rK, VK), WK || this.drag.orbit(this.goal, null !== (sK = this.targe … [truncated]
-         const jK = null !== (AK = XK.smoothMs) && void 0 !== AK ? AK : 0;
-         !this.started || jK < 1 || UK ? (uw(this.goal, this.smoothed), this.pD.fill(0), this.started = !0) : Gw(this.smoothed, this.pD, this.goal, jK, KK), UK && this.pull.reset(), uw(this.smoothed, iK.position);
+         Ww && (Hw = this.foundFeet && sx(this.lastFeet, Ww) > 32 + .1 * ww, nd(Ww, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (bw = Sw ? this.targets.aimPoint(Ow) : null) && void 0 !== bw ? bw : Ww, Ow), Cw || this.drag.orbit(this.goal, null !== (mw = this.targe … [truncated]
+         const Dw = null !== (ow = vw.smoothMs) && void 0 !== ow ? ow : 0;
+         !this.started || Dw < 1 || Hw ? (nd(this.goal, this.smoothed), this.RJ.fill(0), this.started = !0) : Xd(this.smoothed, this.RJ, this.goal, Dw, ww), Hw && this.pull.reset(), nd(this.smoothed, xw.position);
```

#### 181. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1528` → after: `L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1528) · [Before (L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1528)

```diff
-             aK = (0, ZK.z)(this.eyeHeading + (0, ZK.B)(this.eyeHeading, wK) * pK),
+             Kw = (0, kw.r)(this.eyeHeading + (0, kw.t)(this.eyeHeading, dw) * sw),
```

#### 182. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1530-L1531` → after: `L1530-L1531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1530-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1530-L1531) · [Before (L1530-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1530-L1531)

```diff
-             XK = VK !== this.pv.localPlayerId && Number.isFinite(aK) && Number.isFinite(AK) && !UK;
-           this.eyeHeading = XK ? aK : (0, ZK.z)(wK), this.eyePitch = XK ? AK : iK, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
+             vw = Ow !== this.kb.localPlayerId && Number.isFinite(Kw) && Number.isFinite(ow) && !Hw;
+           this.eyeHeading = vw ? Kw : (0, kw.r)(dw), this.eyePitch = vw ? ow : xw, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
```

#### 183. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1534` → after: `L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1534) · [Before (L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1534)

```diff
-           this.eyeHeading = NaN, this.eyePitch = NaN, ui(RK, XK.lookDirection, null !== (cK = XK.lookAt) && void 0 !== cK ? cK : VK, this.targets, this.base)
+           this.eyeHeading = NaN, this.eyePitch = NaN, Vx(tw, vw.lookDirection, null !== (Mw = vw.lookAt) && void 0 !== Mw ? Mw : Ow, this.targets, this.base)
```

#### 184. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1536` → after: `L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1536) · [Before (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1536)

```diff
-         wK.apply(WK && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, iK), iK.fov = Tw(XK, this.pv)
+         dw.apply(Cw && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, xw), xw.fov = Zd(vw, this.kb)
```

#### 185. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1539` → after: `L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1539) · [Before (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1539)

```diff
-         KK instanceof qi && mK(KK.settings.target, this.settings.target) && ((0, ZK.n)(KK.base, this.base), uw(KK.goal, this.goal), uw(KK.lastFeet, this.lastFeet), this.foundFeet = KK.foundFeet, uw(KK.smoothed, this.smoothed), uw(KK.pD, this.pD), this.started = KK.started, this.e … [truncated]
+         ww instanceof Nx && Gw(ww.settings.target, this.settings.target) && ((0, kw.j)(ww.base, this.base), nd(ww.goal, this.goal), nd(ww.lastFeet, this.lastFeet), this.foundFeet = ww.foundFeet, nd(ww.smoothed, this.smoothed), nd(ww.RJ, this.RJ), this.started = ww.started, this.e … [truncated]
```

#### 186. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1542` → after: `L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1542) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1542)

```diff
-         Pi(this.base, KK), this.pD.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
+         nx(this.base, ww), this.RJ.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
```

#### 187. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1554) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1554)

```diff
-         }(this.pv, pK, XK, AK), AK, XK, wK);
+         }(this.kb, sw, vw, ow), ow, vw, dw);
```

#### 188. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1575` → after: `L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1575) · [Before (L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1575)

```diff
-         this.settings = KK, this.pv = wK, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = KK.keyframes.length > 0 ? new Ui(KK.keyframes, null === (aK = KK.smooth) || void 0 === aK || aK, null !== (AK = KK.loop) && void 0  … [truncated]
+         this.settings = ww, this.kb = dw, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ww.keyframes.length > 0 ? new bx(ww.keyframes, null === (Kw = ww.smooth) || void 0 === Kw || Kw, null !== (ow = ww.loop) && void 0  … [truncated]
```

#### 189. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1584` → after: `L1584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1584) · [Before (L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1584)

```diff
-         const pK = Tw(this.settings, this.pv);
+         const sw = Zd(this.settings, this.kb);
```

#### 190. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1603` → after: `L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1603) · [Before (L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1603)

```diff
-         this.settings = KK, this.pv = wK, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
+         this.settings = ww, this.kb = dw, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
```

#### 191. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1616` → after: `L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1616) · [Before (L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1616)

```diff
-         }), this.look = new kw(KK.playerLook), this.targets = null !== (pK = null === iK || void 0 === iK ? void 0 : iK.targets) && void 0 !== pK ? pK : new si(wK);
+         }), this.look = new Ld(ww.playerLook), this.targets = null !== (sw = null === xw || void 0 === xw ? void 0 : xw.targets) && void 0 !== sw ? sw : new Dx(dw);
```

#### 192. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1637) · [Before (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1637)

```diff
-         return this.look.update(KK, wK), this.mode.update(KK, this.look, this.pose, wK), gw(this.pose) ? Yw(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), … [truncated]
+         return this.look.update(ww, dw), this.mode.update(ww, this.look, this.pose, dw), Nd(this.pose) ? Vd(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), … [truncated]
```

#### 193. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1646` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1646) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1646)

```diff
-         this.pv = KK, this.settings = {
+         this.kb = ww, this.settings = {
```

#### 194. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1682` → after: `L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1682) · [Before (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1682)

```diff
-             playerFacing: (aK = KK.playerFacing, Lw.includes(aK) ? aK : void 0),
+             playerFacing: (Kw = ww.playerFacing, yd.includes(Kw) ? Kw : void 0),
```

#### 195. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1693` → after: `L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1693) · [Before (L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1693)

```diff
-                 ...KK, ...pK, target: "string" === typeof KK.target ? KK.target : void 0, anchor: (XK = KK.anchor, Hw.includes(XK) ? XK : void 0), lookAt: Cw(KK.lookAt), offset: (AK = KK.offset, Array.isArray(AK) ? [hw(AK[0], -kK, kK, 0), hw(AK[1], -kK, kK, 0), hw(AK[2], -kK, kK, … [truncated]
+                 ...ww, ...sw, target: "string" === typeof ww.target ? ww.target : void 0, anchor: (vw = ww.anchor, Ed.includes(vw) ? vw : void 0), lookAt: Td(ww.lookAt), offset: (ow = ww.offset, Array.isArray(ow) ? [fd(ow[0], -Bw, Bw, 0), fd(ow[1], -Bw, Bw, 0), fd(ow[2], -Bw, Bw, … [truncated]
```

#### 196. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1711` → after: `L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1711) · [Before (L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1711)

```diff
-           shot: "default" === wK.mode ? null : new Li(wK, this.pv, null)
+           shot: "default" === dw.mode ? null : new Ex(dw, this.kb, null)
```

#### 197. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1722` → after: `L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1722) · [Before (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1722)

```diff
-           XK = Yw(this.hasOutput ? this.output : this.pv.getDefaultPose(), {
+           vw = Vd(this.hasOutput ? this.output : this.kb.getDefaultPose(), {
```

#### 198. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1728-L1729` → after: `L1728-L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1728-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1728-L1729) · [Before (L1728-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1728-L1729)

```diff
-         if (this.shot = "default" === KK.mode ? null : new Li(KK, this.pv, wK ? null : this.shot), aK) return;
-         const VK = wK || !this.shot && !this.hasOutput ? 0 : null !== (iK = KK.blendInMs) && void 0 !== iK ? iK : 0;
+         if (this.shot = "default" === ww.mode ? null : new Ex(ww, this.kb, dw ? null : this.shot), Kw) return;
+         const Ow = dw || !this.shot && !this.hasOutput ? 0 : null !== (xw = ww.blendInMs) && void 0 !== xw ? xw : 0;
```

#### 199. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1731` → after: `L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1731) · [Before (L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1731)

```diff
-         const rK = (0, jw.n)(null !== (pK = KK.blendEasing) && void 0 !== pK ? pK : "easeInOut");
+         const Ww = (0, Yd.s)(null !== (sw = ww.blendEasing) && void 0 !== sw ? sw : "easeInOut");
```

#### 200. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1754` → after: `L1754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1754) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1754)

```diff
-         const iK = Number.isFinite(KK) && KK > 0 ? KK : 0;
+         const xw = Number.isFinite(ww) && ww > 0 ? ww : 0;
```

#### 201. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1768` → after: `L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1768) · [Before (L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1768)

```diff
-         const aK = this.shot ? this.shot.update(iK, wK) : this.pv.getDefaultPose();
+         const Kw = this.shot ? this.shot.update(xw, dw) : this.kb.getDefaultPose();
```

#### 202. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1774` → after: `L1774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1774) · [Before (L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1774)

```diff
-         if (AK.headingDelta = Number.isFinite(AK.headingDelta) ? (0, ZK.C)(AK.headingDelta, aK.heading - AK.from.heading) : (0, ZK.B)(AK.from.heading, aK.heading), function(KK, wK, iK, pK, aK) {
+         if (ow.headingDelta = Number.isFinite(ow.headingDelta) ? (0, kw.w)(ow.headingDelta, Kw.heading - ow.from.heading) : (0, kw.t)(ow.from.heading, Kw.heading), function(ww, dw, xw, sw, Kw) {
```

#### 203. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1776-L1777` → after: `L1776-L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1776-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1776-L1777) · [Before (L1776-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1776-L1777)

```diff
-             aK.heading = (0, ZK.z)(KK.heading + iK * pK), aK.pitch = KK.pitch + (wK.pitch - KK.pitch) * pK, aK.fov = KK.fov + (wK.fov - KK.fov) * pK
-           }(AK.from, aK, AK.headingDelta, (0, jw.j)(XK, AK.easing), this.mixed), XK >= 1) {
+             Kw.heading = (0, kw.r)(ww.heading + xw * sw), Kw.pitch = ww.pitch + (dw.pitch - ww.pitch) * sw, Kw.fov = ww.fov + (dw.fov - ww.fov) * sw
+           }(ow.from, Kw, ow.headingDelta, (0, Yd.q)(vw, ow.easing), this.mixed), vw >= 1) {
```

#### 204. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1790-L1791` → after: `L1790-L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1790-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1790-L1791) · [Before (L1790-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1790-L1791)

```diff
-         gw(KK) ? Yw(KK, wK) : this.hasOutput || Yw(this.pv.getDefaultPose(), wK), wK.pitch = (0, ZK.m)(wK.pitch);
-         const iK = this.pv.getDefaultFov(),
+         Nd(ww) ? Vd(ww, dw) : this.hasOutput || Vd(this.kb.getDefaultPose(), dw), dw.pitch = (0, kw.h)(dw.pitch);
+         const xw = this.kb.getDefaultFov(),
```

#### 205. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1798-L1800` → after: `L1798-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1798-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1798-L1800) · [Before (L1798-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1798-L1800)

```diff
-     var bi = iK(44443),
-       Ci = iK(4969),
-       Di = iK(438);
+     var px = xw(44478),
+       Tx = xw(4968),
+       Ux = xw(486);
```

#### 206. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1804` → after: `L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1804) · [Before (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1804)

```diff
-         case Di.t.next:
+         case Ux.u.next:
```

#### 207. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1806` → after: `L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1806) · [Before (L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1806)

```diff
-         case Di.t.previous:
+         case Ux.u.previous:
```

#### 208. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1808` → after: `L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1808) · [Before (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1808)

```diff
-         case Di.t.view:
+         case Ux.u.view:
```

#### 209. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1820` → after: `L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1820) · [Before (L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1820)

```diff
-         return null !== (KK = null === (wK = this.predicted) || void 0 === wK ? void 0 : wK.settings) && void 0 !== KK ? KK : null
+         return null !== (ww = null === (dw = this.predicted) || void 0 === dw ? void 0 : dw.settings) && void 0 !== ww ? ww : null
```

#### 210. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1825` → after: `L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1825) · [Before (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1825)

```diff
-         const iK = "number" === typeof wK && Number.isInteger(wK) && wK >= 0 ? wK : void 0,
+         const xw = "number" === typeof dw && Number.isInteger(dw) && dw >= 0 ? dw : void 0,
```

#### 211. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1827` → after: `L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1827) · [Before (L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1827)

```diff
-         if (this.serverSeq = iK, void 0 === iK || void 0 !== pK && iK < pK) return this.sent = null !== iK && void 0 !== iK ? iK : 0, this.drop(), !0;
+         if (this.serverSeq = xw, void 0 === xw || void 0 !== sw && xw < sw) return this.sent = null !== xw && void 0 !== xw ? xw : 0, this.drop(), !0;
```

#### 212. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1844` → after: `L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1844) · [Before (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1844)

```diff
-             const XK = (0, Di.Rc)(AK, iK.target, aK);
+             const vw = (0, Ux.bd)(ow, xw.target, Kw);
```

#### 213. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1848` → after: `L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1848) · [Before (L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1848)

```diff
-             const [rK, QK, WK] = VK, UK = AK.includes(iK.target) ? pK(iK.target) : null, vK = null !== UK && Math.hypot(UK[0] - rK, UK[1] - QK, UK[2] - WK) <= Di.v;
+             const [Ww, Sw, Cw] = Ow, Hw = ow.includes(xw.target) ? sw(xw.target) : null, bw = null !== Hw && Math.hypot(Hw[0] - Ww, Hw[1] - Sw, Hw[2] - Cw) <= Ux.w;
```

#### 214. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1854` → after: `L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1854) · [Before (L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1854)

```diff
-           }(KK, wK, null !== (aK = null === (AK = this.predicted) || void 0 === AK ? void 0 : AK.settings) && void 0 !== aK ? aK : iK, pK);
+           }(ww, dw, null !== (Kw = null === (ow = this.predicted) || void 0 === ow ? void 0 : ow.settings) && void 0 !== Kw ? Kw : xw, sw);
```

#### 215. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1880` → after: `L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1880) · [Before (L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1880)

```diff
-       return (0 | wK) === wK ? wK : null
+       return (0 | dw) === dw ? dw : null
```

#### 216. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1889` → after: `L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1889) · [Before (L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1889)

```diff
-         }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Lp = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localI … [truncated]
+         }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Rs = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localI … [truncated]
```

#### 217. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1892-L1894` → after: `L1892-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1892-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1892-L1894) · [Before (L1892-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1892-L1894)

```diff
-         this.defaultPoseRead = !1, this.Lp = null;
-         const KK = this.api.queries.directorView() >= PK.wb.BYTES ? this.api.scratchData(PK.wb.BYTES, "the director's view") : null;
-         null !== KK && (this.defaultFov = (0, FK.p)(PK.wb.fov(KK, 0)), this.baseFov = (0, FK.p)(PK.wb.baseFov(KK, 0)), this.aspect = PK.wb.aspect(KK, 0), this.bodyHeading = PK.wb.bodyHeading(KK, 0))
+         this.defaultPoseRead = !1, this.Rs = null;
+         const ww = this.api.queries.directorView() >= nw.zb.BYTES ? this.api.scratchData(nw.zb.BYTES, "the director's view") : null;
+         null !== ww && (this.defaultFov = (0, lw.v)(nw.zb.fov(ww, 0)), this.baseFov = (0, lw.v)(nw.zb.baseFov(ww, 0)), this.aspect = nw.zb.aspect(ww, 0), this.bodyHeading = nw.zb.bodyHeading(ww, 0))
```

#### 218. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1903` → after: `L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1903) · [Before (L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1903)

```diff
-         const KK = PK.r.localId(this.api.apiView, 0);
+         const ww = nw.u.localId(this.api.apiView, 0);
```

#### 219. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1915-L1916` → after: `L1915-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1915-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1915-L1916) · [Before (L1915-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1915-L1916)

```diff
-         const iK = PK.r.localId(this.api.apiView, 0);
-         return wK === iK && iK !== PK.Nc ? this.viewHeading : this.readEntity(KK) ? this.entityHeading : null
+         const xw = nw.u.localId(this.api.apiView, 0);
+         return dw === xw && xw !== nw.nd ? this.viewHeading : this.readEntity(ww) ? this.entityHeading : null
```

#### 220. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1926` → after: `L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1926) · [Before (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1926)

```diff
-         return pK < iK - 1e-6 ? pK : null
+         return sw < xw - 1e-6 ? sw : null
```

#### 221. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1933` → after: `L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1933) · [Before (L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1933)

```diff
-         const wK = this.api.queries.directorDefaultPose() >= PK.ob.BYTES ? this.api.scratchData(PK.ob.BYTES, "the director's default pose") : null;
+         const dw = this.api.queries.directorDefaultPose() >= nw.vb.BYTES ? this.api.scratchData(nw.vb.BYTES, "the director's default pose") : null;
```

#### 222. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1935-L1936` → after: `L1935-L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1935-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1935-L1936) · [Before (L1935-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1935-L1936)

```diff
-         for (let iK = 0; iK < 3; iK++) KK.position[iK] = PK.ob.eye(wK, 0, iK);
-         return KK.heading = PK.ob.heading(wK, 0), KK.pitch = PK.ob.pitch(wK, 0), KK
+         for (let xw = 0; xw < 3; xw++) ww.position[xw] = nw.vb.eye(dw, 0, xw);
+         return ww.heading = nw.vb.heading(dw, 0), ww.pitch = nw.vb.pitch(dw, 0), ww
```

#### 223. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1950-L1952` → after: `L1950-L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1950-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1950-L1952) · [Before (L1950-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1950-L1952)

```diff
-         if (wK === this.Lp) return this.entityLive;
-         this.Lp = wK;
-         const iK = this.api.queries.directorEntity(wK) >= PK.pb.BYTES ? this.api.scratchData(PK.pb.BYTES, "the director's entity") : null;
+         if (dw === this.Rs) return this.entityLive;
+         this.Rs = dw;
+         const xw = this.api.queries.directorEntity(dw) >= nw.wb.BYTES ? this.api.scratchData(nw.wb.BYTES, "the director's entity") : null;
```

#### 224. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1954-L1956` → after: `L1954-L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1954-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1954-L1956) · [Before (L1954-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1954-L1956)

```diff
-         for (let AK = 0; AK < 3; AK++) this.entityFeet[AK] = PK.pb.feet(iK, 0, AK), this.entityAim[AK] = this.entityFeet[AK];
-         this.entityAim[1] += PK.pb.eyeHeight(iK, 0), this.entityHeading = PK.pb.heading(iK, 0);
-         const pK = PK.pb.pitch(iK, 0);
+         for (let ow = 0; ow < 3; ow++) this.entityFeet[ow] = nw.wb.feet(xw, 0, ow), this.entityAim[ow] = this.entityFeet[ow];
+         this.entityAim[1] += nw.wb.eyeHeight(xw, 0), this.entityHeading = nw.wb.heading(xw, 0);
+         const sw = nw.wb.pitch(xw, 0);
```

#### 225. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1958` → after: `L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1958) · [Before (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1958)

```diff
-         const aK = PK.pb.lookHeading(iK, 0);
+         const Kw = nw.wb.lookHeading(xw, 0);
```

#### 226. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1975-L1977` → after: `L1975-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1975-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1975-L1977) · [Before (L1975-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1975-L1977)

```diff
-         this.options = KK, this.pv = void 0, this.director = void 0, this.latest = fi, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
-           HJ: 0,
-           bJ: 0
+         this.options = ww, this.kb = void 0, this.director = void 0, this.latest = hx, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
+           jU: 0,
+           hU: 0
```

#### 227. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1986` → after: `L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1986) · [Before (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1986)

```diff
-         }, this.lastAnswer = PK.lb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.PD = new Int32Array(3 * PK.Bd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * PK.Bd), this.switchPrediction = void 0, this.pv = new di(KK.api … [truncated]
+         }, this.lastAnswer = nw.tb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Cp = new Int32Array(3 * nw.de), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * nw.de), this.switchPrediction = void 0, this.kb = new jx(ww.api … [truncated]
```

#### 228. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1991` → after: `L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1991) · [Before (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1991)

```diff
-           wK = (0, bi.e)(KK)
+           dw = (0, px.c)(ww)
```

#### 229. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1996` → after: `L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1996) · [Before (L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1996)

```diff
-         const iK = this.switchPrediction.click(KK, wK, this.latest, (KK => this.pv.getEntityPosition(KK)));
+         const xw = this.switchPrediction.click(ww, dw, this.latest, (ww => this.kb.getEntityPosition(ww)));
```

#### 230. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2002` → after: `L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2002) · [Before (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2002)

```diff
-         const rK = this.answeredPose && 0 === (pK & PK.sb.Held);
+         const Ww = this.answeredPose && 0 === (sw & nw.xb.Held);
```

#### 231. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2008) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2008)

```diff
-           QK = !this.threw && this.answeredPose && !rK ? this.sendLastPose() : PK.lb.None, this.threw = !0
+           Sw = !this.threw && this.answeredPose && !Ww ? this.sendLastPose() : nw.tb.None, this.threw = !0
```

#### 232. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2010` → after: `L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2010) · [Before (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2010)

```diff
-         return this.answeredPose = QK !== PK.lb.None, this.holding = this.answeredPose && !rK, null === (XK = (VK = this.options).showFacing) || void 0 === XK || XK.call(VK, this.holding ? this.facing : null), QK
+         return this.answeredPose = Sw !== nw.tb.None, this.holding = this.answeredPose && !Ww, null === (vw = (Ow = this.options).showFacing) || void 0 === vw || vw.call(Ow, this.holding ? this.facing : null), Sw
```

#### 233. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2018` → after: `L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2018) · [Before (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2018)

```diff
-           pv: XK
+           kb: vw
```

#### 234. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2021` → after: `L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2021) · [Before (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2021)

```diff
-         if (0 !== (pK & PK.sb.Held) || XK.setViewHeading((0, ZK.z)(XK.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
+         if (0 !== (sw & nw.xb.Held) || vw.setViewHeading((0, kw.r)(vw.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
```

#### 235. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2025` → after: `L2025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2025) · [Before (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2025)

```diff
-         this.readLook((0, Ci.e)(wK), (0, Ci.e)(iK), pK, (0, Ci.e)(aK), (0, Ci.e)(AK));
+         this.readLook((0, Tx.d)(dw), (0, Tx.d)(xw), sw, (0, Tx.d)(Kw), (0, Tx.d)(ow));
```

#### 236. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2027` → after: `L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2027) · [Before (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2027)

```diff
-         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !VK) return PK.lb.None;
+         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Ow) return nw.tb.None;
```

#### 237. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2029` → after: `L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2029) · [Before (L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2029)

```diff
-         return uw(VK.position, rK.position), rK.heading = (0, ZK.z)(VK.heading), rK.pitch = (0, ZK.m)(VK.pitch), rK.fovRadians = (0, FK.g)(VK.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
+         return nd(Ow.position, Ww.position), Ww.heading = (0, kw.r)(Ow.heading), Ww.pitch = (0, kw.h)(Ow.pitch), Ww.fovRadians = (0, lw.l)(Ow.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
```

#### 238. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2032` → after: `L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2032) · [Before (L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2032)

```diff
-         if ("default" === this.director.getSettings().mode) return PK.lb.Pose;
+         if ("default" === this.director.getSettings().mode) return nw.tb.Pose;
```

#### 239. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2035` → after: `L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2035) · [Before (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2035)

```diff
-             return PK.lb.FaceCamera;
+             return nw.tb.FaceCamera;
```

#### 240. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2037` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2037) · [Before (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2037)

```diff
-             return PK.lb.FaceCursor;
+             return nw.tb.FaceCursor;
```

#### 241. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2039` → after: `L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2039) · [Before (L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2039)

```diff
-             return PK.lb.FaceMovement
+             return nw.tb.FaceMovement
```

#### 242. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2049` → after: `L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2049) · [Before (L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2049)

```diff
-         return 0 === this.options.api.queries.directorPose(KK[0], KK[1], KK[2], wK, iK, pK) ? PK.lb.None : this.lastAnswer
+         return 0 === this.options.api.queries.directorPose(ww[0], ww[1], ww[2], dw, xw, sw) ? nw.tb.None : this.lastAnswer
```

#### 243. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2063` → after: `L2063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2063) · [Before (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2063)

```diff
-         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new Ni(this.pv), this.pending = null !== (KK = this.switchPrediction.shown()) && void 0 !== KK ? KK : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseT … [truncated]
+         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new Jx(this.kb), this.pending = null !== (ww = this.switchPrediction.shown()) && void 0 !== ww ? ww : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseT … [truncated]
```

#### 244. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2071` → after: `L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2071) · [Before (L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2071)

```diff
-           const iK = "default" === KK.mode ? "movement" : null !== (wK = KK.playerFacing) && void 0 !== wK ? wK : "movement";
+           const xw = "default" === ww.mode ? "movement" : null !== (dw = ww.playerFacing) && void 0 !== dw ? dw : "movement";
```

#### 245. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2084-L2086` → after: `L2084-L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2084-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2084-L2086) · [Before (L2084-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2084-L2086)

```diff
-         (0, zw.i)(AK);
-         const XK = 0 !== (iK & PK.sb.LookPointed);
-         if (null === this.mouseTurns && !XK) return AK.HJ = 0, AK.bJ = 0, void(AK.pointedAt = void 0);
+         (0, ed.m)(ow);
+         const vw = 0 !== (xw & nw.xb.LookPointed);
+         if (null === this.mouseTurns && !vw) return ow.jU = 0, ow.hU = 0, void(ow.pointedAt = void 0);
```

#### 246. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2090` → after: `L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2090) · [Before (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2090)

```diff
-           pv: rK
+           kb: Ww
```

#### 247. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2093` → after: `L2093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2093) · [Before (L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2093)

```diff
-           return AK.HJ = 0, AK.bJ = 0, AK.pointedAt = void 0, void 0 !== pK ? aK ? (AK.pointedAt = pK, KK) : (0, ZK.z)(pK.heading) : aK ? (AK.HJ = wK, AK.bJ = iK, KK) : (0, ZK.z)(KK + wK)
+           return ow.jU = 0, ow.hU = 0, ow.pointedAt = void 0, void 0 !== sw ? Kw ? (ow.pointedAt = sw, ww) : (0, kw.r)(sw.heading) : Kw ? (ow.jU = dw, ow.hU = xw, ww) : (0, kw.r)(ww + dw)
```

#### 248. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2098` → after: `L2098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2098) · [Before (L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2098)

```diff
-           iK = Math.min(KK.length, PK.Bd);
+           xw = Math.min(ww.length, nw.de);
```

#### 249. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2100` → after: `L2100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2100) · [Before (L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2100)

```diff
-           for (let iK = 0; iK < 3; iK++) wK[3 * pK + iK] = Math.floor(KK[pK][iK] / PK.B);
+           for (let xw = 0; xw < 3; xw++) dw[3 * sw + xw] = Math.floor(ww[sw][xw] / nw.H);
```

#### 250. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2105` → after: `L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2105) · [Before (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2105)

```diff
-           PD: wK,
+           Cp: dw,
```

#### 251. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2114` → after: `L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2114) · [Before (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2114)

```diff
-         null !== KK && (0, PK.Cf)(KK, 0, this.PD, this.centresLen) && (this.centresUnsent = !1)
+         null !== ww && (0, nw.If)(ww, 0, this.Cp, this.centresLen) && (this.centresUnsent = !1)
```

#### 252. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2118` → after: `L2118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2118) · [Before (L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2118)

```diff
-         return null !== (KK = null === (wK = (iK = this.options).screen) || void 0 === wK ? void 0 : wK.call(iK)) && void 0 !== KK ? KK : ei
+         return null !== (ww = null === (dw = (xw = this.options).screen) || void 0 === dw ? void 0 : dw.call(xw)) && void 0 !== ww ? ww : qx
```

#### 253. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2122` → after: `L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2122) · [Before (L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2122)

```diff
-         return (null !== (KK = this.options.isPageHidden) && void 0 !== KK ? KK : oi)()
+         return (null !== (ww = this.options.isPageHidden) && void 0 !== ww ? ww : ux)()
```

#### 254. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2126` → after: `L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2126) · [Before (L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2126)

```diff
-         return null !== (KK = null === (wK = (iK = this.options).now) || void 0 === wK ? void 0 : wK.call(iK)) && void 0 !== KK ? KK : performance.now()
+         return null !== (ww = null === (dw = (xw = this.options).now) || void 0 === dw ? void 0 : dw.call(xw)) && void 0 !== ww ? ww : performance.now()
```

#### 255. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2129-L2133` → after: `L2129-L2133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2129-L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2129-L2133) · [Before (L2129-L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2129-L2133)

```diff
-     var Zi = iK(866);
-     var xi = iK(42350);
-     const yi = PK.B * PK.B * PK.B,
-       zi = Math.log2(PK.B),
-       Si = PK.B - 1,
+     var lx = xw(952);
+     var kx = xw(42432);
+     const Qx = nw.H * nw.H * nw.H,
+       Rx = Math.log2(nw.H),
+       zx = nw.H - 1,
```

#### 256. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2135` → after: `L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2135) · [Before (L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2135)

```diff
-       Ti = PK.Q.BYTES / 4,
+       Gx = nw.W.BYTES / 4,
```

#### 257. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2139` → after: `L2139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2139) · [Before (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2139)

```diff
-       return KK * PK.B * PK.B + wK * PK.B + iK
+       return ww * nw.H * nw.H + dw * nw.H + xw
```

#### 258. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2159` → after: `L2159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2159) · [Before (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2159)

```diff
-         this.table = KK, this.slot = wK, this.generation = iK, this.epoch = pK, this.Gs = new ki(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = Gi, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
+         this.table = ww, this.slot = dw, this.generation = xw, this.epoch = sw, this.oD = new Xx(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = Fx, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
```

#### 259. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2161` → after: `L2161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2161) · [Before (L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2161)

```diff
-       get QwK() {
+       get ndw() {
```

#### 260. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2164` → after: `L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2164) · [Before (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2164)

```diff
-       get VwK() {
+       get cdw() {
```

#### 261. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2166` → after: `L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2166) · [Before (L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2166)

```diff
-           wK = this.layers ??= new Uint16Array(PK.B);
+           dw = this.layers ??= new Uint16Array(nw.H);
```

#### 262. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2223-L2224` → after: `L2223-L2224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2223-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2223-L2224) · [Before (L2223-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2223-L2224)

```diff
-       const iK = KK[wK * PK.B];
-       for (let pK = 0; pK < PK.B; pK++) {
+       const xw = ww[dw * nw.H];
+       for (let sw = 0; sw < nw.H; sw++) {
```

#### 263. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2226` → after: `L2226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2226) · [Before (L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2226)

```diff
-         for (let wK = 0; wK < PK.B; wK++)
+         for (let dw = 0; dw < nw.H; dw++)
```

#### 264. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2241-L2242` → after: `L2241-L2242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2241-L2242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2241-L2242) · [Before (L2241-L2242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2241-L2242)

```diff
-         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, AK === PK.R.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
-         if (AK !== PK.R.Stored && AK !== PK.R.Unloaded) throw new cK.c(`ChunkSlot flags ${AK}`);
+         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, ow === nw.X.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
+         if (ow !== nw.X.Stored && ow !== nw.X.Unloaded) throw new Mw.e(`ChunkSlot flags ${ow}`);
```

#### 265. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2245` → after: `L2245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2245) · [Before (L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2245)

```diff
-         if (AK === PK.R.Unloaded) return this.chunks.delete(XK), null;
+         if (ow === nw.X.Unloaded) return this.chunks.delete(vw), null;
```

#### 266. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2255-L2256` → after: `L2255-L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2255-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2255-L2256) · [Before (L2255-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2255-L2256)

```diff
-           wK = PK.r.chunkSlotsPtr(KK, 0),
-           iK = PK.r.chunkSlotsLen(KK, 0);
+           dw = nw.u.chunkSlotsPtr(ww, 0),
+           xw = nw.u.chunkSlotsLen(ww, 0);
```

#### 267. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2261-L2262` → after: `L2261-L2262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2261-L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2261-L2262) · [Before (L2261-L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2261-L2262)

```diff
-           wK = PK.r.walkThroughPtr(KK, 0),
-           iK = PK.r.walkThroughLen(KK, 0);
+           dw = nw.u.walkThroughPtr(ww, 0),
+           xw = nw.u.walkThroughLen(ww, 0);
```

#### 268. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2275` → after: `L2275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2275) · [Before (L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2275)

```diff
-         KK !== this.slotsBuffer && (this.slotsBuffer = KK, this.slots = null !== (wK = (0, cK.q)(Uint32Array, KK, this.slotsPtr, this.slotsLen * Ti, "the chunk directory")) && void 0 !== wK ? wK : Kp);
+         ww !== this.slotsBuffer && (this.slotsBuffer = ww, this.slots = null !== (dw = (0, Mw.r)(Uint32Array, ww, this.slotsPtr, this.slotsLen * Gx, "the chunk directory")) && void 0 !== dw ? dw : ws);
```

#### 269. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2281` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2281) · [Before (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2281)

```diff
-           return null !== (iK = (0, cK.q)(Uint16Array, KK, wK, yi, "a chunk's voxels")) && void 0 !== iK ? iK : Gi
+           return null !== (xw = (0, Mw.r)(Uint16Array, ww, dw, Qx, "a chunk's voxels")) && void 0 !== xw ? xw : Fx
```

#### 270. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2283` → after: `L2283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2283) · [Before (L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2283)

```diff
-           if (!(pK instanceof cK.c)) throw pK;
+           if (!(sw instanceof Mw.e)) throw sw;
```

#### 271. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2289` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2289) · [Before (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2289)

```diff
-         return null !== (pK = this.chunks.get((0, xi.e)(KK, wK, iK))) && void 0 !== pK ? pK : null
+         return null !== (sw = this.chunks.get((0, kx.e)(ww, dw, xw))) && void 0 !== sw ? sw : null
```

#### 272. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2302` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2302) · [Before (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2302)

```diff
-         return null !== (pK = VK.written(rK)) && void 0 !== pK ? pK : VK.voxelData()[rK]
+         return null !== (sw = Ow.written(Ww)) && void 0 !== sw ? sw : Ow.voxelData()[Ww]
```

#### 273. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2311` → after: `L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2311) · [Before (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2311)

```diff
-         return null !== (pK = null === (aK = this.chunks.get((0, xi.e)(KK, wK, iK))) || void 0 === aK ? void 0 : aK.QwK) && void 0 !== pK ? pK : null
+         return null !== (sw = null === (Kw = this.chunks.get((0, kx.e)(ww, dw, xw))) || void 0 === Kw ? void 0 : Kw.ndw) && void 0 !== sw ? sw : null
```

#### 274. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2314` → after: `L2314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2314) · [Before (L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2314)

```diff
-         const rK = PK.B;
+         const Ww = nw.H;
```

#### 275. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2328` → after: `L2328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2328) · [Before (L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2328)

```diff
-                 uK = tK.VwK,
+                 Vw = Yw.cdw,
```

#### 276. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2350` → after: `L2350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2350) · [Before (L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2350)

```diff
-           const UK = Zi.k.TU,
+           const Hw = lx.f.Ub,
```

#### 277. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2367-L2368` → after: `L2367-L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2367-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2367-L2368) · [Before (L2367-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2367-L2368)

```diff
-                   LK = YK.VwK,
-                   HK = YK.Gs,
+                   Ew = Iw.cdw,
+                   fw = Iw.oD,
```

#### 278. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2389` → after: `L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2389) · [Before (L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2389)

```diff
-           return null !== (pK = this.chunks.get((0, xi.e)(KK, wK, iK))) && void 0 !== pK ? pK : null
+           return null !== (sw = this.chunks.get((0, kx.e)(ww, dw, xw))) && void 0 !== sw ? sw : null
```

#### 279. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2408` → after: `L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2408) · [Before (L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2408)

```diff
-         KK !== this.walkBuffer && (this.walkBuffer = KK, this.walk = null !== (wK = (0, cK.q)(Uint32Array, KK, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== wK ? wK : Kp);
+         ww !== this.walkBuffer && (this.walkBuffer = ww, this.walk = null !== (dw = (0, Mw.r)(Uint32Array, ww, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== dw ? dw : ws);
```

#### 280. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2417-L2422` → after: `L2417-L2422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2417-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2417-L2422) · [Before (L2417-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2417-L2422)

```diff
-     var pp = iK(45790),
-       ap = iK(54828),
-       Ap = iK(10591),
-       Xp = iK(10697);
-     const Vp = (0, Xp.n)("Placed Water", 1),
-       rp = (Ap.k.Water.id, Ap.k.Ice.id, Ap.k["River Water"].id, Ap.k[Vp].id, new Set(Xp.q.filter((KK => {
+     var ss = xw(45832),
+       Ks = xw(54725),
+       os = xw(10389),
+       vs = xw(10477);
+     const Os = (0, vs.q)("Placed Water", 1),
+       Ws = (os.m.Water.id, os.m.Ice.id, os.m["River Water"].id, os.m[Os].id, new Set(vs.t.filter((ww => {
```

#### 281. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2432-L2433` → after: `L2432-L2433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2432-L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2432-L2433) · [Before (L2432-L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2432-L2433)

```diff
-         return [wK, ...(0, Xp.j)(wK, iK), (0, Xp.g)(wK)]
-       })).map((KK => Ap.k[KK].id))), [
+         return [dw, ...(0, vs.m)(dw, xw), (0, vs.k)(dw)]
+       })).map((ww => os.m[ww].id))), [
```

#### 282. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2440` → after: `L2440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2440) · [Before (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2440)

```diff
-     var Qp = iK(54832);
+     var Ss = xw(54730);
```

#### 283. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2442` → after: `L2442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2442) · [Before (L2442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2442)

```diff
-         RQ: .25,
+         XS: .25,
```

#### 284. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2452` → after: `L2452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2452) · [Before (L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2452)

```diff
-         canAutoStepByBlock: Object.fromEntries(XK.Yb.map((KK => [KK, !0]))),
+         canAutoStepByBlock: Object.fromEntries(vw.$b.map((ww => [ww, !0]))),
```

#### 285. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2461` → after: `L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2461) · [Before (L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2461)

```diff
-         speedMultiplierByBlock: Object.fromEntries(XK.Yb.map((KK => [KK, 40]))),
+         speedMultiplierByBlock: Object.fromEntries(vw.$b.map((ww => [ww, 40]))),
```

#### 286. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2468-L2469` → after: `L2468-L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2468-L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2468-L2469) · [Before (L2468-L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2468-L2469)

```diff
-         [DK.f.WOOD]: {},
-         [DK.f.OBSIDIAN]: {
+         [iw.e.WOOD]: {},
+         [iw.e.OBSIDIAN]: {
```

#### 287. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2475` → after: `L2475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2475) · [Before (L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2475)

```diff
-         [DK.f.SPEED]: {
+         [iw.e.SPEED]: {
```

#### 288. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2501` → after: `L2501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2501) · [Before (L2501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2501)

```diff
-         RQ: 2.5,
+         XS: 2.5,
```

#### 289. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2532` → after: `L2532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2532) · [Before (L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2532)

```diff
-         RQ: 3,
+         XS: 3,
```

#### 290. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2571-L2574` → after: `L2571-L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2571-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2571-L2574) · [Before (L2571-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2571-L2574)

```diff
-       [DK.j.KART]: {},
-       [DK.j.OFF_ROADER]: tp,
-       [DK.j.CAR]: {
-         RQ: 2.75,
+       [iw.g.KART]: {},
+       [iw.g.OFF_ROADER]: Ys,
+       [iw.g.CAR]: {
+         XS: 2.75,
```

#### 291. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2599-L2604` → after: `L2599-L2604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2599-L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2599-L2604) · [Before (L2599-L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2599-L2604)

```diff
-       [DK.j.GOLD_MINING_DRILL]: Rp("Gold Mining Drill", 5),
-       [DK.j.IRON_MINING_DRILL]: Rp("Iron Mining Drill", 4),
-       [DK.j.DIAMOND_MINING_DRILL]: Rp("Diamond Mining Drill", 6),
-       [DK.j.MOONSTONE_MINING_DRILL]: Rp("Moonstone Mining Drill", 7),
-       [DK.j.ARMORED_CAR]: {
-         RQ: 4.5,
+       [iw.g.GOLD_MINING_DRILL]: ts("Gold Mining Drill", 5),
+       [iw.g.IRON_MINING_DRILL]: ts("Iron Mining Drill", 4),
+       [iw.g.DIAMOND_MINING_DRILL]: ts("Diamond Mining Drill", 6),
+       [iw.g.MOONSTONE_MINING_DRILL]: ts("Moonstone Mining Drill", 7),
+       [iw.g.ARMORED_CAR]: {
+         XS: 4.5,
```

#### 292. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2657` → after: `L2657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2657) · [Before (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2657)

```diff
-           activeMovementType: DK.m.GLIDING,
+           activeMovementType: iw.l.GLIDING,
```

#### 293. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2664-L2665` → after: `L2664-L2665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2664-L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2664-L2665) · [Before (L2664-L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2664-L2665)

```diff
-         [DK.k.WOOD]: {},
-         [DK.k.IRON]: {
+         [iw.i.WOOD]: {},
+         [iw.i.IRON]: {
```

#### 294. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2668` → after: `L2668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2668) · [Before (L2668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2668)

```diff
-         [DK.k.GOLD]: {
+         [iw.i.GOLD]: {
```

#### 295. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2671` → after: `L2671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2671) · [Before (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2671)

```diff
-         [DK.k.DIAMOND]: {
+         [iw.i.DIAMOND]: {
```

#### 296. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2680` → after: `L2680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2680) · [Before (L2680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2680)

```diff
-           activeMovementType: DK.m.FLOATING,
+           activeMovementType: iw.l.FLOATING,
```

#### 297. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2694-L2709` → after: `L2694-L2709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2694-L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2694-L2709) · [Before (L2694-L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2694-L2709)

```diff
-         [DK.d.YELLOW]: Lp("Yellow"),
-         [DK.d.WHITE]: Lp("White"),
-         [DK.d.RED]: Lp("Red"),
-         [DK.d.PURPLE]: Lp("Purple"),
-         [DK.d.PINK]: Lp("Pink"),
-         [DK.d.ORANGE]: Lp("Orange"),
-         [DK.d.MAGENTA]: Lp("Magenta"),
-         [DK.d.LIME]: Lp("Lime"),
-         [DK.d.LIGHT_GRAY]: Lp("Light Gray"),
-         [DK.d.LIGHT_BLUE]: Lp("Light Blue"),
-         [DK.d.GREEN]: Lp("Green"),
-         [DK.d.GRAY]: Lp("Gray"),
-         [DK.d.CYAN]: Lp("Cyan"),
-         [DK.d.BROWN]: Lp("Brown"),
-         [DK.d.BLUE]: Lp("Blue"),
-         [DK.d.BLACK]: Lp("Black")
+         [iw.b.YELLOW]: Ps("Yellow"),
+         [iw.b.WHITE]: Ps("White"),
+         [iw.b.RED]: Ps("Red"),
+         [iw.b.PURPLE]: Ps("Purple"),
+         [iw.b.PINK]: Ps("Pink"),
+         [iw.b.ORANGE]: Ps("Orange"),
+         [iw.b.MAGENTA]: Ps("Magenta"),
+         [iw.b.LIME]: Ps("Lime"),
+         [iw.b.LIGHT_GRAY]: Ps("Light Gray"),
+         [iw.b.LIGHT_BLUE]: Ps("Light Blue"),
+         [iw.b.GREEN]: Ps("Green"),
+         [iw.b.GRAY]: Ps("Gray"),
+         [iw.b.CYAN]: Ps("Cyan"),
+         [iw.b.BROWN]: Ps("Brown"),
+         [iw.b.BLUE]: Ps("Blue"),
+         [iw.b.BLACK]: Ps("Black")
```

#### 298. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2716` → after: `L2716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2716) · [Before (L2716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2716)

```diff
-           icon: `${KK} Balloon`,
+           icon: `${ww} Balloon`,
```

#### 299. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2722` → after: `L2722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2722) · [Before (L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2722)

```diff
-       [DK.r.ROTATION_1]: {
+       [iw.t.ROTATION_1]: {
```

#### 300. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2725` → after: `L2725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2725) · [Before (L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2725)

```diff
-       [DK.r.ROTATION_2]: {
+       [iw.t.ROTATION_2]: {
```

#### 301. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2728` → after: `L2728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2728) · [Before (L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2728)

```diff
-       [DK.r.ROTATION_3]: {
+       [iw.t.ROTATION_3]: {
```

#### 302. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2731` → after: `L2731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2731) · [Before (L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2731)

```diff
-       [DK.r.ROTATION_4]: {
+       [iw.t.ROTATION_4]: {
```
