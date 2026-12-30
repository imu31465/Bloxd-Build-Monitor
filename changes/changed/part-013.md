# Changed — Bundle Modifications Report (Part 013 / 092)

- **Updated at**: `2026-12-31T00:15 JST`
- **Part**: `13 / 92` (**300** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 7. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L23-L38` → after: `L36-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L36-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L36-L53) · [Before (L23-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L23-L38)

```diff
-     var xh = Bh(87),
-       Vh = (Bh(6290), Bh(6306)),
-       kh = Bh(6292),
-       Oh = (Bh(8612), Bh(6288)),
-       vh = Bh(1052),
-       Zh = Bh(10922),
-       Rh = Bh(6275),
-       nh = Bh(6304);
-     Bh(10894);
-     const oh = {
-         status: "active",
-         pack: {
-           name: "Low Preset",
-           builtIn: "low",
-           preset: "low",
-           fromTestArm: !0
+     var am = Qm(8762),
+       Xm = Qm(8753),
+       Om = Qm(32),
+       nm = Qm(6520),
+       gm = Qm(1067),
+       Ym = Qm(6464),
+       cm = Qm(11097),
+       Km = Qm(11074);
+     const ym = "shaderPackOwn";
+     let em = null;
+ 
+     function Fm(mm, xm, Qm) {
+       return {
+         manifest: mm.manifest,
+         files: (0, am.v)(mm.files),
+         validation: xm,
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L40-L42` → after: `L55-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L55-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L55-L133) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L40-L42)

```diff
-       },
-       Wh = {
-         status: "none"
+       }
+     }
+ 
+     function bm(mm) {
+       return Object.keys(mm.files).map((xm => ({
+         path: xm,
+         source: mm.files[xm]
+       })))
+     }
+     let Vm = Promise.resolve();
+ 
+     function Dm(mm) {
+       const xm = Vm.then(mm);
+       return Vm = xm.catch((() => {})), xm
+     }
+ 
+ ... (63 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L44-L142` → after: `L135-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L135-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L135-L180) · [Before (L44-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L44-L142)

```diff
-     class Th {
-       constructor() {
-         this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
-       }
-       preload() {
-         if (null === this.stored) {
-           if ((0, Oh.k)(xh.featureFlags.settings.canUseShaderPacks) && !(0, nh.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), Hh().then((hh => {
-             hh && (0, vh.j)(null)
-           })), this.stored;
-           this.prefetchHint() && !(0, vh.g)() && this.compiler().catch((() => {})), this.stored = this.readStored()
-         }
-         return this.stored
-       }
-       prefetchHint() {
-         return (0, Oh.i)(xh.featureFlags.settings.canUseShaderPacks)
-       }
- ... (83 more removed lines; see GitHub link above)
+       if ((0, nm.j)(mm)) return {
+         kind: "active"
+       };
+       if (sm(mm)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (Qm = mm.validation) || void 0 === Qm ? void 0 : Qm.ok) && (mm.validation.failedInGame || !mm.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === xm) return {
+         kind: "none",
+         reason: "noCompiler"
+       };
+       const am = fm(mm, xm);
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L145` → after: `L183-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L183-L189) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L145)

```diff
-       return null
+       return Dm((async () => {
+         (0, gm.k)(null)
+       }))
+     }
+ 
+     function Nm(mm, xm) {
+       null !== mm && rm(mm, xm) && !(0, Ym.shaderPackPresetTestStopsForcing)(mm) ? (0, gm.k)(null !== (0, nm.n)(mm) ? "builtIn" : "active") : (0, gm.k)(null)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L148` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L192) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L148)

```diff
-   10922: (hh, bh, Bh) => {
+   11097: (mm, xm, Qm) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L150-L151` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L194-L195) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L150-L151)

```diff
-       d: () => Vh,
-       e: () => kh
+       b: () => Xm,
+       d: () => Om
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L153` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L197) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L153)

```diff
-     var xh = Bh(34);
+     var am = Qm(32);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L158` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L202) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L158)

```diff
-       return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
+       return null !== (mm = await am.e.getItem(Xm, xm)) && void 0 !== mm ? mm : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L161` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L205) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L161)

```diff
-   10894: (hh, bh, Bh) => {
+   11074: (mm, xm, Qm) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L163` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L207) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L163)

```diff
-       d: () => Oh,
+       c: () => nm,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L166` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L210) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L166)

```diff
-     var xh = Bh(8616);
+     var am = Qm(8762);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L171` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L215) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L171)

```diff
-       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L177` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L221) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L177)

```diff
-         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L186` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L230) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L186)

```diff
-   8616: (hh, bh, Bh) => {
+   8762: (mm, xm, Qm) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L188-L190` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L232) · [Before (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L188-L190)

```diff
-       b: () => vh,
-       d: () => Oh,
-       g: () => xh,
+       e: () => gm,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L192` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L234-L235) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L192)

```diff
-       k: () => oh,
+       j: () => am,
+       l: () => Vm,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L195-L196` → after: `L238-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L238-L240) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L195-L196)

```diff
-       s: () => Rh,
-       t: () => nh,
+       q: () => Om,
+       r: () => cm,
+       v: () => Km,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L216` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L260) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L216)

```diff
-         if ("string" !== typeof xh) return `${Bh} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L225` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L269) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L225)

```diff
-           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L233` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L277) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L233)

```diff
-             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L236` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L280) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L236)

```diff
-           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L261-L264` → after: `L305-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L305-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L305-L308) · [Before (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L261-L264)

```diff
-       if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
-       if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
-       if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
-       return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
+       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
+       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
+       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L297` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L341) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L297)

```diff
-           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/167.js#L2)

```diff
- export const ids = [167, 206];
+ export const ids = [167, 168, 207];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/167.js#L4)

```diff
-   10894: (hh, bh, Bh) => {
+   8753: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L6` → after: `L6-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L6-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L6-L163) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/167.js#L6)

```diff
-       d: () => Oh,
+       d: () => am.j,
+       f: () => Xm,
+       j: () => am.o
+     });
+     var am = Qm(8762);
+     const Xm = [!1, !0].flatMap((mm => ["terrain", "liquid", "model", "sky"].map((xm => ({
+       strict: mm,
+       program: xm
+     })))))
+   },
+   42585: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       ShaderPackPage: () => Fm,
+       harnessShaderPackMode: () => um,
+       setHarnessUrlShaderPack: () => Dm,
+       shaderPackPage: () => Vm
+ ... (142 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L9` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L166) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/167.js#L9)

```diff
-     var xh = Bh(8616);
+     var am = Qm(8762);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L14` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L171) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/167.js#L14)

```diff
-       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L20` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L177) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/167.js#L20)

```diff
-         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L29` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L186) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/167.js#L29)

```diff
-   8616: (hh, bh, Bh) => {
+   8762: (mm, xm, Qm) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L31-L33` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L188) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/167.js#L31-L33)

```diff
-       b: () => vh,
-       d: () => Oh,
-       g: () => xh,
+       e: () => gm,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L35` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L190-L191) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/167.js#L35)

```diff
-       k: () => oh,
+       j: () => am,
+       l: () => Vm,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L38-L39` → after: `L194-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L194-L196) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/167.js#L38-L39)

```diff
-       s: () => Rh,
-       t: () => nh,
+       q: () => Om,
+       r: () => cm,
+       v: () => Km,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L59` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L216) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/167.js#L59)

```diff
-         if ("string" !== typeof xh) return `${Bh} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L68` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L225) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/167.js#L68)

```diff
-           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L76` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L233) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/167.js#L76)

```diff
-             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L79` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L236) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/167.js#L79)

```diff
-           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L104-L107` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L261-L264) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/167.js#L104-L107)

```diff
-       if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
-       if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
-       if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
-       return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
+       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
+       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
+       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L140` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L297) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/167.js#L140)

```diff
-           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L3)

```diff
- export const ids = [168];
+ export const ids = [168, 207];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L5-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L4-L7) · [Before (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L5-L13)

```diff
-   10054: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       Graph: () => ch,
-       debug: () => IB,
-       default: () => SB,
-       graphlib: () => kh,
-       layout: () => TB,
-       util: () => JB,
-       version: () => kb
+   11074: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm,
+       shaderPackTextures: () => gm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L15-L614` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L9-L11) · [Before (L15-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L15-L614)

```diff
-     var xh = Object.defineProperty,
-       Vh = (hh, bh, Bh) => ((hh, bh, Bh) => bh in hh ? xh(hh, bh, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Bh
-       }) : hh[bh] = Bh)(hh, "symbol" != typeof bh ? bh + "" : bh, Bh),
-       kh = {};
-     ((hh, bh) => {
-       for (var Bh in bh) xh(hh, Bh, {
-         get: bh[Bh],
-         enumerable: !0
-       })
-     })(kh, {
-       Graph: () => ch,
-       alg: () => Xh
- ... (584 more removed lines; see GitHub link above)
+     var am = Qm(8762);
+     let Xm = null,
+       Om = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L616-L625` → after: `L13-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L13-L20) · [Before (L616-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L616-L625)

```diff
-     function ah(hh, bh, Bh, xh, Vh) {
-       Array.isArray(bh) || (bh = [bh]);
-       let kh = bh => {
-           var Bh;
-           return null != (Bh = hh.isDirected() ? hh.successors(bh) : hh.neighbors(bh)) ? Bh : []
-         },
-         Oh = {};
-       return bh.forEach((function(bh) {
-         if (!hh.hasNode(bh)) throw new Error("Graph does not have node: " + bh);
-         Vh = Nh(hh, bh, "post" === Bh, Oh, kh, xh, Vh)
+     function nm() {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: xm,
+           textureNameToIndex: Qm,
+           textureAnimationData: Om
+         } = mm;
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L629-L677` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L24-L25) · [Before (L629-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L629-L677)

```diff
-     function Nh(hh, bh, Bh, xh, Vh, kh, Oh) {
-       return bh in xh || (xh[bh] = !0, Bh || (Oh = kh(Oh, bh)), Vh(bh).forEach((function(bh) {
-         Oh = Nh(hh, bh, Bh, xh, Vh, kh, Oh)
-       })), Bh && (Oh = kh(Oh, bh))), Oh
-     }
- 
-     function gh(hh, bh, Bh) {
-       return ah(hh, bh, Bh, (function(hh, bh) {
-         return hh.push(bh), hh
-       }), [])
-     }
- 
-     function Fh(hh, bh) {
-       return gh(hh, bh, "post")
-     }
- 
- ... (33 more removed lines; see GitHub link above)
+     function gm() {
+       if (null === Xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L680-L713` → after: `L28-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L28-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L28-L42) · [Before (L680-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L680-L713)

```diff
- 
-     function zh(hh, bh, Bh, xh) {
-       return function(hh, bh, Bh, xh) {
-         if (void 0 === Bh) return ih(hh, bh, Bh, xh);
-         let Vh = !1,
-           kh = hh.nodes();
-         for (let Oh = 0; Oh < kh.length; Oh++) {
-           let vh = kh[Oh];
-           if (void 0 === vh) continue;
-           let Zh = xh(vh);
-           for (let hh = 0; hh < Zh.length; hh++) {
-             let bh = Zh[hh];
-             if (!bh) continue;
-             let xh = bh.v === vh ? bh.v : bh.w;
-             Bh({
-               v: xh,
- ... (18 more removed lines; see GitHub link above)
+   },
+   8762: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => gm,
+       h: () => nm,
+       j: () => am,
+       l: () => Vm,
+       n: () => ym,
+       o: () => Xm,
+       q: () => Om,
+       r: () => cm,
+       v: () => Km,
+       x: () => em
+     });
+     const am = 5;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L716-L737` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L45) · [Before (L716-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L716-L737)

```diff
-       let bh = new ch({
-         multigraph: hh.isMultigraph()
-       }).setGraph(hh.graph());
-       return hh.nodes().forEach((Bh => {
-         hh.children(Bh).length || bh.setNode(Bh, hh.node(Bh))
-       })), hh.edges().forEach((Bh => {
-         bh.setEdge(Bh, hh.edge(Bh))
-       })), bh
-     }
- 
-     function eh(hh, bh) {
-       let Bh, xh, Vh = hh.x,
-         kh = hh.y,
-         Oh = bh.x - Vh,
-         vh = bh.y - kh,
-         Zh = hh.width / 2,
- ... (6 more removed lines; see GitHub link above)
+       return mm === am
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L741-L771` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L49) · [Before (L741-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L741-L771)

```diff
-       let bh = hb(Uh(hh) + 1).map((() => []));
-       return hh.nodes().forEach((Bh => {
-         let xh = hh.node(Bh),
-           Vh = xh.rank;
-         void 0 !== Vh && (bh[Vh] || (bh[Vh] = []), bh[Vh][xh.order] = Bh)
-       })), bh
-     }
- 
-     function yh(hh, bh, Bh, xh) {
-       let Vh = {
-         width: 0,
-         height: 0
-       };
-       return arguments.length >= 4 && (Vh.rank = Bh, Vh.order = xh), Dh(hh, "border", Vh, bh)
-     }
-     var Ph = 65535;
- ... (15 more removed lines; see GitHub link above)
+       return [...mm.features]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L775-L787` → after: `L56-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L56-L63) · [Before (L775-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L775-L787)

```diff
-       let bh = hh.nodes().map((bh => {
-         let Bh = hh.node(bh).rank;
-         return void 0 === Bh ? Number.MIN_VALUE : Bh
-       }));
-       return rh(Math.max, bh)
-     }
- 
-     function Ah(hh, bh) {
-       let Bh = Date.now();
-       try {
-         return bh()
-       } finally {
-         console.log(hh + " time: " + (Date.now() - Bh) + "ms")
+       if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return "The pack has no files.";
+       const xm = [];
+       for (const [Qm, am] of Object.entries(mm)) {
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
+         xm.push({
+           path: Qm,
+           source: am
+         })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L797-L806` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L84-L85) · [Before (L797-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L797-L806)

```diff
-       return hh + "" + ++Eh
-     }
- 
-     function hb(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == bh && (bh = hh, hh = 0);
-       let xh = hh => hh < bh;
-       Bh < 0 && (xh = hh => bh < hh);
-       let Vh = [];
-       for (let kh = hh; xh(kh); kh += Bh) Vh.push(kh);
+       const xm = {};
+       for (const Qm of mm) xm[Qm.path] = Qm.source;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L811-L842` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L90) · [Before (L811-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L811-L842)

```diff
-       let Bh = {};
-       for (let xh of bh) void 0 !== hh[xh] && (Bh[xh] = hh[xh]);
-       return Bh
-     }
- 
-     function Bb(hh, bh) {
-       let Bh;
-       return Bh = "string" == typeof bh ? hh => hh[bh] : bh, Object.entries(hh).reduce(((hh, bh) => {
-         let [xh, Vh] = bh;
-         return hh[xh] = Bh(Vh, xh), hh
-       }), {})
-     }
-     var xb = "\0";
- 
-     function Vb(hh, bh, Bh) {
-       var xh, Vh, kh, Oh, vh, Zh;
- ... (16 more removed lines; see GitHub link above)
+       return mm < xm ? -1 : mm > xm ? 1 : 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L847-L985` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L94-L97) · [Before (L847-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L847-L985)

```diff
-       hh._prev._next = hh._next, hh._next._prev = hh._prev, delete hh._next, delete hh._prev
-     }
- 
-     function vb(hh, bh) {
-       if ("_next" !== hh && "_prev" !== hh) return bh
-     }
-     var Zb = class {
-         constructor() {
-           Vh(this, "_sentinel");
-           let hh = {};
-           hh._next = hh._prev = hh, this._sentinel = hh
-         }
-         dequeue() {
-           let hh = this._sentinel,
-             bh = hh._prev;
-           if (bh !== hh) return Ob(bh), bh
- ... (123 more removed lines; see GitHub link above)
+       const xm = new TextEncoder;
+       let Qm = 0;
+       for (const {
+           source: am
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L987-L1044` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L99) · [Before (L987-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L987-L1044)

```diff
-         let vh = kh;
-         return bh && "function" == typeof bh.node && (vh = Oh), hh.sources().forEach(vh), hh.nodes().forEach(vh), Bh
-       }(hh, null != bh ? bh : null)).forEach((bh => {
-         let Bh = hh.edge(bh);
-         hh.removeEdge(bh), Bh.forwardName = bh.name, Bh.reversed = !0, hh.setEdge(bh.w, bh.v, Bh, uh("rev"))
-       }))
-     }
- 
-     function Hb(hh) {
-       hh.graph().dummyChains = [], hh.edges().forEach((bh => function(hh, bh) {
-         let Bh, xh, Vh, kh = bh.v,
-           Oh = hh.node(kh).rank,
-           vh = bh.w,
-           Zh = hh.node(vh).rank,
-           Rh = bh.name,
-           nh = hh.edge(bh),
- ... (42 more removed lines; see GitHub link above)
+         of mm) Qm += xm.encode(am).byteLength;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1075-L1122` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L104-L107) · [Before (L1075-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L1075-L1122)

```diff
-       hh = function(hh) {
-         let bh = (new ch).setGraph(hh.graph());
-         return hh.nodes().forEach((Bh => bh.setNode(Bh, hh.node(Bh)))), hh.edges().forEach((Bh => {
-           let xh = bh.edge(Bh.v, Bh.w) || {
-               weight: 0,
-               minlen: 1
-             },
-             Vh = hh.edge(Bh);
-           bh.setEdge(Bh.v, Bh.w, {
-             weight: xh.weight + Vh.weight,
-             minlen: Math.max(xh.minlen, Vh.minlen)
-           })
-         })), bh
-       }(hh), tb(hh);
-       let bh, Bh, xh = Xb(hh);
-       for (pb(xh), Qb(xh, hh); bh = Ib(xh);) Bh = Jb(xh, hh, bh), Sb(xh, hh, bh, Bh)
- ... (32 more removed lines; see GitHub link above)
+       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
+       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
+       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1126-L1283` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L112-L119) · [Before (L1126-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L1126-L1283)

```diff
-       arguments.length < 2 && (bh = hh.nodes()[0]), db(hh, {}, 1, bh)
-     }
- 
-     function db(hh, bh, Bh, xh, Vh) {
-       let kh = Bh,
-         Oh = hh.node(xh);
-       bh[xh] = !0;
-       let vh = hh.neighbors(xh);
-       return vh && vh.forEach((Vh => {
-         Object.hasOwn(bh, Vh) || (Bh = db(hh, bh, Bh, Vh, xh))
-       })), Oh.low = kh, Oh.lim = Bh++, Vh ? Oh.parent = Vh : delete Oh.parent, Bh
-     }
- 
-     function Ib(hh) {
-       return hh.edges().find((bh => hh.edge(bh).cutvalue < 0))
-     }
- ... (142 more removed lines; see GitHub link above)
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
+       const am = new Map;
+       xm.forEach(((mm, xm) => {
+         let {
+           numAnimStates: Qm,
+           animStartIdx: Xm
+         } = mm;
+         for (let Om = 1; Om < Qm; Om++) am.set(Xm + Om - 1, xm)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1285-L1326` → after: `L121-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L121-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L121-L132) · [Before (L1285-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L1285-L1326)

```diff
-       let Rh = yh(hh, "_bt"),
-         nh = yh(hh, "_bb"),
-         oh = hh.node(Oh);
-       hh.setParent(Rh, Oh), oh.borderTop = Rh, hh.setParent(nh, Oh), oh.borderBottom = nh, Zh.forEach((vh => {
-         var Zh;
-         zb(hh, bh, Bh, xh, Vh, kh, vh);
-         let oh = hh.node(vh),
-           Wh = oh.borderTop ? oh.borderTop : vh,
-           Th = oh.borderBottom ? oh.borderBottom : vh,
-           Hh = oh.borderTop ? xh : 2 * xh,
-           th = Wh !== Th ? 1 : Vh - (null != (Zh = kh[Oh]) ? Zh : 0) + 1;
-         hh.setEdge(Rh, Wh, {
-           weight: Hh,
-           minlen: th,
-           nestingEdge: !0
-         }), hh.setEdge(Th, nh, {
- ... (26 more removed lines; see GitHub link above)
+       const Xm = Object.entries(mm),
+         Om = new Map;
+       for (const [Vm, Dm] of Xm) {
+         const mm = bm.exec(Vm);
+         "1" === mm?.[2] && Om.set(mm[1], Dm + 1)
+       }
+       const nm = mm => {
+           const xm = bm.exec(mm);
+           return xm && Om.has(xm[1]) ? {
+             root: xm[1],
+             rotation: Number(xm[2]) - 1
+           } : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1328-L1664` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L134-L137) · [Before (L1328-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L1328-L1664)

```diff
-         vh = Vh[bh][kh - 1],
-         Zh = Dh(hh, "border", Oh, Bh);
-       Vh[bh][kh] = Zh, hh.setParent(Zh, xh), vh && hh.setEdge(vh, Zh, {
-         weight: 1
-       })
-     }
- 
-     function jb(hh) {
-       var bh;
-       let Bh = null == (bh = hh.graph().rankdir) ? void 0 : bh.toLowerCase();
-       ("bt" === Bh || "rl" === Bh) && function(hh) {
-         hh.nodes().forEach((bh => yb(hh.node(bh)))), hh.edges().forEach((bh => {
-           var Bh;
-           let xh = hh.edge(bh);
-           null == (Bh = xh.points) || Bh.forEach(yb), Object.hasOwn(xh, "y") && yb(xh)
-         }))
- ... (321 more removed lines; see GitHub link above)
+         gm = new Set(Xm.map((mm => {
+           let [xm] = mm;
+           return nm(xm)?.root ?? xm
+         }))),
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1666-L2077` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L139-L141) · [Before (L1666-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L1666-L2077)

```diff
-           xh.has(hh) || xh.set(hh, []), xh.get(hh).push(bh)
-         };
-       for (let kh of hh.nodes()) {
-         let bh = hh.node(kh);
-         if ("number" == typeof bh.rank && Vh(bh.rank, kh), "number" == typeof bh.minRank && "number" == typeof bh.maxRank)
-           for (let hh = bh.minRank; hh <= bh.maxRank; hh++) hh !== bh.rank && Vh(hh, kh)
-       }
-       return bh.map((function(bh) {
-         return bB(hh, bh, Bh, xh.get(bh) || [])
-       }))
-     }
- 
-     function VB(hh, bh, Bh, xh) {
-       let Vh = !0,
-         kh = new ch;
-       hh.forEach((function(hh) {
- ... (396 more removed lines; see GitHub link above)
+           const am = mm.replace(/_?0$/, "");
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
+         },
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L2079-L2083` → after: `L143-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L143-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L143-L154) · [Before (L2079-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L2079-L2083)

```diff
-       Vh.forEach((bh => {
-         let Bh = hh.node(bh);
-         Bh && Bh.rankdir && kh[bh] && vh.set(bh, (hh.children(bh) || []).filter((hh => hh !== bh)))
-       }));
-       let Zh = new Set([...vh.values()].flat()),
+       for (const [bm, Vm] of Xm) cm.set(Vm, Ym(nm(bm)?.root ?? bm, Vm));
+       const Km = Xm.reduce(((mm, xm) => {
+           let [, Qm] = xm;
+           return Math.max(mm, Qm + 1)
+         }), 0),
+         ym = Array.from({
+           length: Km
+         }, ((mm, xm) => ({
+           id: xm + 1,
+           rotation: 0
+         }))),
+         em = new Map,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L2085-L2177` → after: `L156-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L156-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L156-L180) · [Before (L2085-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L2085-L2177)

```diff
-       vh.forEach(((bh, Bh) => {
-         Zh.has(Bh) || Rh.set(Bh, (bh => {
-           let Bh = [],
-             xh = (hh.children(bh) || []).filter((hh => hh !== bh));
-           for (; xh.length > 0;) {
-             let bh = xh.shift();
-             Bh.push(bh), (hh.children(bh) || []).filter((hh => hh !== bh)).forEach((hh => xh.push(hh)))
-           }
-           return Bh
-         })(Bh))
-       }));
-       let nh = new Set([...Rh.values()].flat()),
-         oh = hh => {
-           for (let [bh, Bh] of Rh)
-             if (Bh.includes(hh)) return bh;
-           return hh
- ... (77 more removed lines; see GitHub link above)
+       for (const [bm, Vm] of Xm) {
+         const mm = nm(bm),
+           xm = am.get(Vm);
+         if (void 0 !== xm) {
+           const Qm = cm.get(xm);
+           Fm.set(bm, {
+             name: bm,
+             texture: Qm,
+             kind: "frame"
+           }), mm && !Fm.has(mm.root) && Fm.set(mm.root, {
+             name: mm.root,
+             texture: Qm,
+             kind: "frame"
+           });
+           continue
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L2179-L2488` → after: `L182-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L182-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L182-L203) · [Before (L2179-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L2179-L2488)

```diff
-             node: xh,
-             parent: Vh
-           } = bh;
-           hh.setNode(Bh, xh), void 0 !== Vh && hh.setParent(Bh, Vh)
-         })), Oh.forEach((bh => {
-           let {
-             edge: Bh,
-             label: xh
-           } = bh;
-           hh.setEdge(Bh, xh)
-         })), xh.nodes().forEach((bh => {
-           if (bh === Bh) return;
-           let Vh = xh.node(bh),
-             kh = hh.node(bh);
-           kh && Vh && "number" == typeof Vh.x && "number" == typeof Vh.y && (kh.x = nh + (Vh.x - Wh), kh.y = oh + (Vh.y - Th))
-         })), delete Rh._dagreClusterSubgraph
- ... (294 more removed lines; see GitHub link above)
+             rotation: mm.rotation
+           }, em.set(Qm, xm), Fm.set(bm, {
+             name: bm,
+             texture: Qm,
+             kind: "rotation"
+           })
+         } else em.set(Qm, Vm + 1)
+       }
+       for (const bm of em.keys()) Fm.delete(bm);
+       for (const [bm, Vm] of Qm) {
+         const mm = em.get(Vm);
+         void 0 === mm || em.has(bm) || (em.set(bm, mm), Fm.delete(bm))
+       }
+       return {
+         named: [...em].sort(((mm, xm) => {
+           let [Qm] = mm, [am] = xm;
+ ... (6 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L2490-L2493` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L205-L207) · [Before (L2490-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/168.js#L2490-L2493)

```diff
-         }))
-       }(hh))), {
-         graph: hh,
-         rawNodes: Rh
+         })),
+         aliases: [...Fm.values()],
+         layers: ym
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L112` → after: `L5-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L5-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L5-L102) · [Before (L4-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L112)

```diff
-     10110: (hh, bh, Bh) => {
-       Bh.d(bh, {
-         A: () => th,
-         C: () => Jh,
-         e: () => gh,
-         h: () => Rh,
-         k: () => Wh,
-         n: () => Lh,
-         r: () => ch,
-         t: () => Xh,
-         u: () => oh,
-         x: () => Zh
-       });
-       var xh = Bh(10073),
-         Vh = Bh(10112);
-       const kh = {
- ... (93 more removed lines; see GitHub link above)
+   10150: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       Graph: () => pm,
+       debug: () => sQ,
+       default: () => fQ,
+       graphlib: () => Om,
+       layout: () => FQ,
+       util: () => GQ,
+       version: () => nx
+     });
+     var am = Object.defineProperty,
+       Xm = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? am(mm, xm, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Qm
+ ... (82 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L114-L119` → after: `L104-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L104-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L104-L141) · [Before (L114-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L114-L119)

```diff
-           if (!Oh.has(bh)) continue;
-           const lh = Wh.flatMap((hh => {
-               const bh = Rh(hh, th);
-               return null === bh ? [] : [bh]
-             })),
-             Ch = 0 === lh.length ? void 0 : (null !== (fh = Bh.calls) && void 0 !== fh ? fh : []).find((hh => hh.name === bh && (0, Vh.h)(hh.where) === Hh && hh.strings.join("\n") === lh.join("\n") && (void 0 === hh.line || oh(Wh[0], hh.line, Hh, Bh)) && (nh || void 0 === hh.line … [truncated]
+           return this.setNode(mm), this._removeFromParentsChildList(mm), this._parent[mm] = xm, this._children[xm][mm] = !0, this
+         }
+         parent(mm) {
+           if (this._isCompound) {
+             let xm = this._parent[mm];
+             if ("\0" !== xm) return xm
+           }
+         }
+         children() {
+           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
+           if (this._isCompound) {
+             let xm = this._children[mm];
+             if (xm) return Object.keys(xm)
+           } else {
+             if ("\0" === mm) return this.nodes();
+             if (this.hasNode(mm)) return []
+ ... (22 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L121-L124` → after: `L143-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L143-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L143-L218) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L121-L124)

```diff
-           if (void 0 !== Ch) return {
-             where: Ch.where,
-             line: null !== (mh = Ch.line) && void 0 !== mh ? mh : null,
-             text: Ch.strings.join(", ")
+           let Qm;
+           return Qm = this.isDirected() ? this.successors(mm) : this.neighbors(mm), 0 === (null != (xm = null == Qm ? void 0 : Qm.length) ? xm : 0)
+         }
+         filterNodes(mm) {
+           let xm = new this.constructor({
+             directed: this._isDirected,
+             multigraph: this._isMultigraph,
+             compound: this._isCompound
+           });
+           xm.setGraph(this.graph()), Object.entries(this._nodes).forEach((Qm => {
+             let [am, Xm] = Qm;
+             mm(am) && xm.setNode(am, Xm)
+           })), Object.values(this._edgeObjs).forEach((mm => {
+             xm.hasNode(mm.v) && xm.hasNode(mm.w) && xm.setEdge(mm, this.edge(mm))
+           }));
+           let Qm = {},
+ ... (60 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L127` → after: `L242-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L242-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L242-L257) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L127)

```diff
-         return null
+       };
+ 
+     function cm(mm, xm) {
+       mm[xm] ? mm[xm]++ : mm[xm] = 1
+     }
+ 
+     function Km(mm, xm) {
+       void 0 !== mm[xm] && !--mm[xm] && delete mm[xm]
+     }
+ 
+     function ym(mm, xm, Qm, am) {
+       let Xm = "" + xm,
+         Om = "" + Qm;
+       if (!mm && Xm > Om) {
+         let mm = Xm;
+         Xm = Om, Om = mm
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L129-L130` → after: `L259-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L259-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L259-L379) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L129-L130)

```diff
-       const Th = /^\s*api\.\w+\s*\(/,
-         Hh = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+       return Xm + "\x01" + Om + "\x01" + (void 0 === am ? "\0" : am)
+     }
+ 
+     function em(mm, xm) {
+       return ym(mm, xm.v, xm.w, xm.name)
+     }
+ 
+     function Fm(mm) {
+       let xm = {
+           options: {
+             directed: mm.isDirected(),
+             multigraph: mm.isMultigraph(),
+             compound: mm.isCompound()
+           },
+           nodes: bm(mm),
+           edges: Vm(mm)
+ ... (105 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L132-L152` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L381-L383) · [Before (L132-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L132-L152)

```diff
-       function th(hh, bh, Bh) {
-         if (null === hh || hh.length > xh.r) return null;
-         const Vh = hh.split("\n"),
-           kh = [],
-           Oh = [];
-         let vh = "";
-         for (const xh of Vh) {
-           const hh = fh(xh) && !Kh(vh) ? Wh(xh, bh, Bh) : null;
-           null !== hh && mh(xh, hh, Bh) ? kh.push({
-             line: xh.trim(),
-             done: hh
-           }) : Oh.push(xh), "" === xh.trim() || /^\s*\/\//.test(xh) || (vh = xh)
-         }
-         const Zh = Oh.join("\n").trim(),
-           Rh = Zh.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").repl … [truncated]
-           nh = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(Rh);
- ... (5 more removed lines; see GitHub link above)
+     function Jm(mm) {
+       let xm, Qm = {},
+         am = [];
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L155-L158` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L386-L387) · [Before (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L155-L158)

```diff
-         const bh = Th.exec(hh);
-         if (null === bh) return !1;
-         const Bh = Xh(hh, bh[0].length);
-         return null !== Bh && /^\s*;?\s*(?:\/\/.*)?$/.test(hh.slice(Bh + 1))
+         var Om, nm;
+         am in Qm || (Qm[am] = !0, xm.push(am), null == (Om = mm.successors(am)) || Om.forEach(Xm), null == (nm = mm.predecessors(am)) || nm.forEach(Xm))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L160-L171` → after: `L389-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L389-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L389-L423) · [Before (L160-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L160-L171)

```diff
- 
-       function Xh(hh, bh) {
-         let Bh = 0,
-           xh = null;
-         for (let Vh = bh; Vh < hh.length; Vh++) {
-           const bh = hh[Vh];
-           if (null !== xh) "\\" === bh ? Vh++ : bh === xh && (xh = null);
-           else if ('"' === bh || "'" === bh || "`" === bh) xh = bh;
-           else if ("([{".includes(bh)) Bh++;
-           else if (")]}".includes(bh)) {
-             if (0 === Bh) return Vh;
-             Bh--
+       return mm.nodes().forEach((function(mm) {
+         xm = [], Xm(mm), xm.length && am.push(xm)
+       })), am
+     }
+     var Am = class {
+         constructor() {
+           this._arr = [], this._keyIndices = {}
+         }
+         size() {
+           return this._arr.length
+         }
+         keys() {
+           return this._arr.map((mm => mm.key))
+         }
+         has(mm) {
+           return mm in this._keyIndices
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L174-L198` → after: `L427-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L427-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L427-L473) · [Before (L174-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L174-L198)

```diff
-         return null
-       }
- 
-       function Kh(hh) {
-         const bh = hh.replace(/\/\/.*$/, "").trim();
-         return Hh.test(bh) && !/[{;]$/.test(bh)
-       }
- 
-       function mh(hh, bh, Bh) {
-         var xh, Vh;
-         if (!Oh.has(null !== (xh = Fh(hh)) && void 0 !== xh ? xh : "") || null === bh.line) return !0;
-         const kh = nh(hh),
-           vh = Dh(null !== (Vh = null === Bh || void 0 === Bh ? void 0 : Bh.constants) && void 0 !== Vh ? Vh : []);
-         return null !== kh && wh(kh, bh.line, vh)
-       }
- 
- ... (9 more removed lines; see GitHub link above)
+         removeMin() {
+           if (0 === this.size()) throw new Error("Queue underflow");
+           this._swap(0, this._arr.length - 1);
+           let mm = this._arr.pop();
+           return delete this._keyIndices[mm.key], this._heapify(0), mm.key
+         }
+         decrease(mm, xm) {
+           let Qm = this._keyIndices[mm];
+           if (void 0 === Qm) throw new Error(`Key not found: ${mm}`);
+           let am = this._arr[Qm].priority;
+           if (xm > am) throw new Error(`New priority is greater than current priority. Key: ${mm} Old: ${am} New: ${xm}`);
+           this._arr[Qm].priority = xm, this._decrease(Qm)
+         }
+         _heapify(mm) {
+           let xm = this._arr,
+             Qm = 2 * mm,
+ ... (31 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L200-L205` → after: `L475-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L475-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L475-L485) · [Before (L200-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L200-L205)

```diff
-         for (let nh = 1; nh < Math.max(hh.length, Oh.length); nh++) {
-           var oh, Wh;
-           const bh = null !== (oh = hh[nh]) && void 0 !== oh ? oh : vh[nh],
-             xh = null !== (Wh = Oh[nh]) && void 0 !== Wh ? Wh : vh[nh];
-           if (void 0 === bh || void 0 === xh) return !1;
-           if ((!kh || null === Rh(bh, Bh)) && Zh(bh) !== Zh(xh)) return !1
+         for (mm.nodes().forEach((function(mm) {
+             let Qm = mm === xm ? 0 : Number.POSITIVE_INFINITY;
+             nm[mm] = {
+               distance: Qm,
+               predecessor: ""
+             }, gm.add(mm, Qm)
+           })); gm.size() > 0;) {
+           Xm = gm.removeMin();
+           let mm = nm[Xm];
+           if (!mm || mm.distance === Number.POSITIVE_INFINITY) break;
+           Om = mm, am(Xm).forEach(Ym)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L207-L252` → after: `L487-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L487-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L487-L504) · [Before (L207-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L207-L252)

```diff
-         return !0
-       }
-       const lh = {
-           giveItem: [void 0, void 0, "1"]
-         },
-         Ch = {
-           giveItem: 1,
-           applyEffect: 1
-         },
-         ih = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
-         Yh = /`([^`\n]+)`/g,
-         Qh = 1e3;
- 
-       function Lh(hh, bh) {
-         if (null === bh || void 0 === bh || hh.length > Qh || !hh.includes("api.")) return null;
-         const Bh = new Set([...hh.matchAll(Vh.d)].map((hh => {
- ... (30 more removed lines; see GitHub link above)
+         return nm
+       }(mm, String(xm), Qm || Zm, am || function(xm) {
+         var Qm;
+         return null != (Qm = mm.outEdges(xm)) ? Qm : []
+       })
+     }
+ 
+     function om(mm, xm, Qm) {
+       return mm.nodes().reduce((function(am, Xm) {
+         return am[Xm] = km(mm, Xm, xm, Qm), am
+       }), {})
+     }
+ 
+     function Sm(mm) {
+       let xm = 0,
+         Qm = [],
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L255-L278` → after: `L507-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L507-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L507-L530) · [Before (L255-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L255-L278)

```diff
-         var bh, Bh;
-         if (null === hh || void 0 === hh) return null;
-         const xh = (null !== (bh = hh.calls) && void 0 !== bh ? bh : []).flatMap((hh => {
-             let {
-               name: bh,
-               strings: Bh,
-               where: xh
-             } = hh;
-             return "onPlayerJoin" !== (0, Vh.h)(xh) || void 0 === Bh[0] ? [] : "giveItem" === bh ? [Bh[0]] : "applyEffect" === bh ? [`the ${Bh[0]} effect`] : []
-           })),
-           kh = (null !== (Bh = hh.messages) && void 0 !== Bh ? Bh : []).filter((hh => {
-             let {
-               where: bh
-             } = hh;
-             return "onPlayerJoin" === (0, Vh.h)(bh)
-           })).slice(0, dh).map((hh => {
- ... (8 more removed lines; see GitHub link above)
+         var gm;
+         let Ym = am[nm] = {
+           onStack: !0,
+           lowlink: xm,
+           index: xm++
+         };
+         if (Qm.push(nm), null == (gm = mm.successors(nm)) || gm.forEach((function(mm) {
+             if (mm in am) {
+               let xm = am[mm];
+               null != xm && xm.onStack && (Ym.lowlink = Math.min(Ym.lowlink, xm.index))
+             } else {
+               Om(mm);
+               let xm = am[mm];
+               xm && (Ym.lowlink = Math.min(Ym.lowlink, xm.lowlink))
+             }
+           })), Ym.lowlink === Ym.index) {
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L281` → after: `L537-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L537-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L537-L583) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L281)

```diff
-       function Sh(hh) {
+     function Tm(mm) {
+       return Sm(mm).filter((function(xm) {
+         var Qm;
+         let am = xm[0];
+         return !!am && (xm.length > 1 || 1 === xm.length && (null != (Qm = mm.outEdges(am, am)) ? Qm : []).length > 0)
+       }))
+     }
+     var rm = () => 1;
+ 
+     function dm(mm, xm, Qm) {
+       return function(mm, xm, Qm) {
+         let am = {},
+           Xm = mm.nodes();
+         return Xm.forEach((function(mm) {
+           let Om = {};
+           am[mm] = Om, Om[mm] = {
+ ... (31 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L283` → after: `L585-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L585-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L585-L590) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L283)

```diff
-         return hh.length <= 1 ? null !== (bh = hh[0]) && void 0 !== bh ? bh : "" : `${hh.slice(0,-1).join(", ")} and ${hh[hh.length-1]}`
+         return null != (Qm = mm.outEdges(xm)) ? Qm : []
+       })
+     }
+     var sm = class extends Error {
+       constructor(mm) {
+         super(mm), this.name = "CycleException"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L285` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L592) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L285)

```diff
-       const ah = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+     };
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L287-L288` → after: `L594-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L594-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L594-L611) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L287-L288)

```diff
-       function Nh(hh) {
-         return new Set(hh.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((hh => "" === hh || ah.has(hh) ? [] : /^(?:minutes?|mins?)$/.test(hh) ? ["min"] : /^(?:seconds?|secs?)$/.test(hh) ? ["sec"] : [hh.length > 3 && hh … [truncated]
+     function Gm(mm) {
+       let xm = {},
+         Qm = {},
+         am = [];
+       if (mm.sinks().forEach((function Xm(Om) {
+           var nm;
+           if (Om in Qm) throw new sm;
+           Om in xm || (Qm[Om] = !0, xm[Om] = !0, null == (nm = mm.predecessors(Om)) || nm.forEach(Xm), delete Qm[Om], am.push(Om))
+         })), Object.keys(xm).length !== mm.nodeCount()) throw new sm;
+       return am
+     }
+ 
+     function fm(mm) {
+       try {
+         Gm(mm)
+       } catch (xm) {
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L291-L296` → after: `L616-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L616-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L616-L653) · [Before (L291-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L291-L296)

```diff
-       function gh(hh, bh) {
-         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const xh = Nh(hh),
-           Vh = Nh(bh);
-         return xh.size >= 2 && xh.size >= Bh * Vh.size && [...xh].every((hh => Vh.has(hh)))
-       }
+     function hm(mm, xm, Qm, am, Xm) {
+       Array.isArray(xm) || (xm = [xm]);
+       let Om = xm => {
+           var Qm;
+           return null != (Qm = mm.isDirected() ? mm.successors(xm) : mm.neighbors(xm)) ? Qm : []
+         },
+         nm = {};
+       return xm.forEach((function(xm) {
+         if (!mm.hasNode(xm)) throw new Error("Graph does not have node: " + xm);
+         Xm = Um(mm, xm, "post" === Qm, nm, Om, am, Xm)
+       })), Xm
+     }
+ 
+     function Um(mm, xm, Qm, am, Xm, Om, nm) {
+       return xm in am || (am[xm] = !0, Qm || (nm = Om(nm, xm)), Xm(xm).forEach((function(xm) {
+         nm = Um(mm, xm, Qm, am, Xm, Om, nm)
+ ... (22 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L299-L300` → after: `L656-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L656-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L656-L661) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L299-L300)

```diff
-         var bh, Bh;
-         return void 0 === hh ? null : null !== (bh = null === (Bh = /\bapi\.(\w+)/.exec(hh)) || void 0 === Bh ? void 0 : Bh[1]) && void 0 !== bh ? bh : null
+         let Qm = mm.v === am ? mm.w : mm.v,
+           Xm = nm.priority(Qm);
+         if (void 0 !== Xm) {
+           let gm = xm(mm);
+           gm < Xm && (Om[Qm] = am, nm.decrease(Qm, gm))
+         }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L302-L320` → after: `L663-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L663-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L663-L674) · [Before (L302-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L302-L320)

```diff
-       const sh = .7,
-         qh = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
-         zh = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
- 
-       function ch(hh, bh, Bh, Oh, nh) {
-         var oh, Th;
-         if (null === hh || null === bh || null === nh || void 0 === nh || hh.length > xh.r) return null;
-         const Hh = (null !== (oh = nh.messages) && void 0 !== oh ? oh : []).filter((hh => !hh.text.includes("\u2026"))),
-           th = Dh(nh.constants),
-           fh = [];
-         for (const xh of hh.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-           const bh = xh[1],
-             Bh = Object.hasOwn(kh, bh) ? kh[bh] : void 0,
-             Vh = void 0 === Bh ? null : Zh(hh, xh.index + xh[0].length),
-             Oh = null === Vh || void 0 === Bh ? null : Rh(Vh[Bh], th);
-           null !== Oh && fh.push({
- ... (3 more removed lines; see GitHub link above)
+       if (0 === mm.nodeCount()) return Xm;
+       mm.nodes().forEach((function(mm) {
+         nm.add(mm, Number.POSITIVE_INFINITY), Xm.setNode(mm)
+       }));
+       let cm = mm.nodes()[0];
+       void 0 !== cm && nm.decrease(cm, 0);
+       let Km = !1;
+       for (; nm.size() > 0;) {
+         if (am = nm.removeMin(), am in Om) Xm.setEdge(am, Om[am]);
+         else {
+           if (Km) throw new Error("Input graph is not connected: " + mm);
+           Km = !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L322-L357` → after: `L676-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L676-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L676-L697) · [Before (L322-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L322-L357)

```diff
-         if (/\breplace\b/i.test(bh)) {
-           var Xh, Kh, mh;
-           const hh = null === (Xh = /`([^`\n]+)`/.exec(bh)) || void 0 === Xh || null === (Kh = Xh[1]) || void 0 === Kh ? void 0 : Kh.replace(/\s+/g, " ").trim(),
-             Bh = void 0 === hh ? void 0 : Hh.find((bh => void 0 !== bh.line && bh.line.replace(/\s+/g, " ").trim() === hh));
-           return void 0 !== Bh && 1 === fh.length && Fh(Bh.line) === fh[0].name && gh(fh[0].text, Bh.text, sh) && vh(fh[0].text) !== vh(Bh.text) ? {
-             kind: "sameWords",
-             where: Bh.where,
-             line: null !== (mh = Bh.line) && void 0 !== mh ? mh : null,
-             text: Bh.text
-           } : null
-         }
-         const wh = new Set(nh.callbacks.map((hh => {
-             let {
-               name: bh
-             } = hh;
-             return bh
- ... (20 more removed lines; see GitHub link above)
+         null == (Qm = mm.nodeEdges(am)) || Qm.forEach(gm)
+       }
+       return Xm
+     }
+ 
+     function Bm(mm, xm, Qm, am) {
+       return function(mm, xm, Qm, am) {
+         if (void 0 === Qm) return km(mm, xm, Qm, am);
+         let Xm = !1,
+           Om = mm.nodes();
+         for (let nm = 0; nm < Om.length; nm++) {
+           let gm = Om[nm];
+           if (void 0 === gm) continue;
+           let Ym = am(gm);
+           for (let mm = 0; mm < Ym.length; mm++) {
+             let xm = Ym[mm];
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L360-L361` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L701-L702) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L360-L361)

```diff
-         const Qh = ih.find((hh => void 0 !== hh.line && /\bapi\.sendMessage\b/.test(hh.line))),
-           Lh = qh.test(`${null!==Bh&&void 0!==Bh?Bh:""}\n${Oh}`);
+         return km(mm, xm, Qm, am)
+       }(mm, xm, Qm, null != am ? am : xm => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L363-L393` → after: `L704-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L704-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L704-L736) · [Before (L363-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L363-L393)

```diff
-         if ("onPlayerJoin" === Ch && void 0 !== Qh && Lh && fh.some((hh => {
-             let {
-               name: bh
-             } = hh;
-             return "sendMessage" === bh
-           }))) return {
-           kind: "secondMessage",
-           where: Qh.where,
-           line: null !== (ph = Qh.line) && void 0 !== ph ? ph : null,
-           text: Qh.text
-         };
-         const dh = (null !== (Th = nh.calls) && void 0 !== Th ? Th : []).filter((hh => "giveItem" === hh.name && (0, Vh.h)(hh.where) === Ch && void 0 !== hh.strings[0]));
-         return zh.test(null !== Bh && void 0 !== Bh ? Bh : "") && hh.split("\n").some((hh => /\bapi\.giveItem\s*\(/.test(hh) && null !== Wh(hh, bh, nh, !0))) && dh.length > 0 ? {
-           kind: "gives",
-           where: Ch,
-           items: [...new Set(dh.map((hh => hh.strings[0])))]
- ... (15 more removed lines; see GitHub link above)
+         return null != (Qm = mm.outEdges(xm)) ? Qm : []
+       })
+     }
+     var pm = Ym;
+ 
+     function lm(mm, xm, Qm, am) {
+       let Xm = am;
+       for (; mm.hasNode(Xm);) Xm = mx(am);
+       return Qm.dummy = xm, mm.setNode(Xm, Qm), Xm
+     }
+ 
+     function Mm(mm) {
+       let xm = new pm({
+         multigraph: mm.isMultigraph()
+       }).setGraph(mm.graph());
+       return mm.nodes().forEach((Qm => {
+ ... (17 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L395-L408` → after: `L738-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L738-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L738-L769) · [Before (L395-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L395-L408)

```diff
-     },
-     10112: (hh, bh, Bh) => {
-       Bh.d(bh, {
-         b: () => Vh,
-         d: () => xh,
-         h: () => kh,
-         l: () => Oh,
-         n: () => vh
-       });
-       const xh = /\b(?:on[A-Z]\w*|tick)\b/g,
-         Vh = /tick|loop|update/i;
- 
-       function kh(hh) {
-         return hh.split(" > ")[0].trim()
+     }
+ 
+     function Wm(mm) {
+       let xm = xx(Lm(mm) + 1).map((() => []));
+       return mm.nodes().forEach((Qm => {
+         let am = mm.node(Qm),
+           Xm = am.rank;
+         void 0 !== Xm && (xm[Xm] || (xm[Xm] = []), xm[Xm][am.order] = Qm)
+       })), xm
+     }
+ 
+     function jm(mm, xm, Qm, am) {
+       let Xm = {
+         width: 0,
+         height: 0
+       };
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L410-L412` → after: `L771-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L771-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L771-L787) · [Before (L410-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L410-L412)

```diff
- 
-       function Oh(hh) {
-         return hh.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((hh => hh.split(">").map((hh => hh.trim()))))
+       return mm(...xm)
+     }
+ 
+     function Lm(mm) {
+       let xm = mm.nodes().map((xm => {
+         let Qm = mm.node(xm).rank;
+         return void 0 === Qm ? Number.MIN_VALUE : Qm
+       }));
+       return zm(Math.max, xm)
+     }
+ 
+     function Cm(mm, xm) {
+       let Qm = Date.now();
+       try {
+         return xm()
+       } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L414-L415` → after: `L789-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L789-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L789-L913) · [Before (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L414-L415)

```diff
- 
-       function vh(hh) {
+     }
+ 
+     function Rm(mm, xm) {
+       return xm()
+     }
+     var Hm = 0;
+ 
+     function mx(mm) {
+       return mm + "" + ++Hm
+     }
+ 
+     function xx(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       null == xm && (xm = mm, mm = 0);
+       let am = mm => mm < xm;
+       Qm < 0 && (am = mm => xm < mm);
+ ... (109 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L417-L443` → after: `L915-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L915-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L915-L960) · [Before (L417-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L417-L443)

```diff
-         const Bh = hh.trim(),
-           xh = null === (bh = /^\((.*)\)$/.exec(Bh)) || void 0 === bh ? void 0 : bh[1];
-         if (void 0 === xh) return Bh;
-         let Vh = 0;
-         for (const kh of xh)
-           if (Vh += "(" === kh ? 1 : ")" === kh ? -1 : 0, Vh < 0) return Bh;
-         return xh.trim()
-       }
-     },
-     10104: (hh, bh, Bh) => {
-       Bh.d(bh, {
-         e: () => Qh,
-         h: () => Lh
-       });
-       var xh = Bh(10073),
-         Vh = Bh(8471);
- ... (11 more removed lines; see GitHub link above)
+         let Xm, Om = [],
+           nm = xm[xm.length - 1],
+           gm = xm[0];
+         for (; mm.nodeCount();) {
+           for (; Xm = gm.dequeue();) yx(mm, xm, Qm, Xm);
+           for (; Xm = nm.dequeue();) yx(mm, xm, Qm, Xm);
+           if (mm.nodeCount())
+             for (let nm = xm.length - 2; nm > 0; --nm)
+               if (Xm = null == (am = xm[nm]) ? void 0 : am.dequeue(), Xm) {
+                 Om = Om.concat(yx(mm, xm, Qm, Xm, !0) || []);
+                 break
+               }
+         }
+         return Om
+       }(Qm.graph, Qm.buckets, Qm.zeroIdx).flatMap((xm => mm.outEdges(xm.v, xm.w) || []))
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L445-L460` → after: `L962-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L962-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L962-L965) · [Before (L445-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L445-L460)

```diff
-       function Th(hh, bh, Bh) {
-         let xh = 0,
-           Vh = bh;
-         for (; Vh >= 0 && Vh < hh.length; Vh += Bh) {
-           const bh = hh[Vh],
-             kh = 1 === Bh ? ")]}" : "([{";
-           if ((1 === Bh ? "([{" : ")]}").includes(bh)) xh++;
-           else if (kh.includes(bh)) {
-             if (0 === xh) break;
-             xh--
-           } else if (0 === xh) {
-             const xh = 1 === Bh ? hh.slice(Vh, Vh + 2) : hh.slice(Vh - 1, Vh + 1),
-               kh = ">" === bh && "=" === hh[Vh - 1];
-             if ("&&" === xh || "||" === xh || "?:,;".includes(bh) || "=" === bh && "<=" !== xh && ">=" !== xh || kh) break;
-             if ("!" === bh && -1 === Bh && "=" !== hh[Vh + 1]) return null
-           }
+         function Om(xm) {
+           Object.hasOwn(Xm, xm) || (Xm[xm] = !0, am[xm] = !0, mm.outEdges(xm).forEach((mm => {
+             Object.hasOwn(am, mm.w) ? Qm.push(mm) : Om(mm.w)
+           })), delete am[xm])
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L479-L481` → after: `L968-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L968-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L968-L973) · [Before (L479-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L479-L481)

```diff
-       function Kh(hh) {
-         return hh.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
-       }
+         function nm(Om) {
+           var gm;
+           Object.hasOwn(Xm, Om) || (Xm[Om] = !0, am[Om] = !0, null == (gm = mm.outEdges(Om)) || gm.forEach((Xm => {
+             var gm, Ym;
+             Object.hasOwn(am, Xm.w) || (null == (gm = xm.node(Om)) ? void 0 : gm.rank) > (null == (Ym = xm.node(Xm.w)) ? void 0 : Ym.rank) && function(mm, xm, Qm) {
+               let am = new Set;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L483-L491` → after: `L975-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L975-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L975-L1190) · [Before (L483-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L483-L491)

```diff
-       function mh(hh) {
-         const bh = Kh(hh);
-         return /^(?:cost|price)$/.test(bh.at(-1)) ? {
-           bigger: "bigger = costs more",
-           smaller: "smaller = costs less"
-         } : /^(?:need|needed|required)$/.test(bh[0]) || /^(?:needed|required)$/.test(bh.at(-1)) ? {
-           bigger: "bigger = players need more",
-           smaller: "smaller = players need less"
-         } : null
+               function Xm(xm) {
+                 var Om;
+                 if (mm.sources().includes(xm)) return !0;
+                 am.add(xm);
+                 for (let nm of null != (Om = mm.inEdges(xm)) ? Om : [])
+                   if ((nm.v !== Qm.v || nm.w !== Qm.w) && !am.has(nm.v) && Xm(nm.v)) return !0;
+                 return !1
+               }
+               return Xm(xm)
+             }(mm, Xm.w, Xm) ? Qm.push(Xm) : nm(Xm.w)
+           })), delete am[Om])
+         }
+         let gm = Om;
+         return xm && "function" == typeof xm.node && (gm = nm), mm.sources().forEach(gm), mm.nodes().forEach(gm), Qm
+       }(mm, null != xm ? xm : null)).forEach((xm => {
+         let Qm = mm.edge(xm);
+ ... (200 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L493-L507` → after: `L1192-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1192-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1192-L1216) · [Before (L493-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L493-L507)

```diff
-       const wh = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
-       const lh = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
-         Ch = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;
- 
-       function ih(hh, bh, Bh) {
-         let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           Oh = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         if (bh.length > nh) return null;
-         if (xh) return {
-           hint: `a bigger ${hh} makes \`${bh}\` true later, so it lasts longer`,
-           ...Hh
-         };
-         const vh = `a bigger ${hh} makes \`${bh}\` true ${Bh?"more":"less"} often`,
+     };
+     var Nx = Vx;
+ 
+     function wx(mm) {
+       kx(mm)
+     }
+     var Ix = function(mm) {
+       let xm = function(mm) {
+           let xm = {},
+             Qm = 0;
+ 
+           function am(Xm) {
+             let Om = Qm;
+             mm.children(Xm).forEach(am), xm[Xm] = {
+               low: Om,
+               lim: Qm++
+ ... (9 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L509-L514` → after: `L1218-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1218-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1218-L1229) · [Before (L509-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L509-L514)

```diff
-             var Vh, kh;
-             if (null === bh || ! function(hh) {
-                 const bh = Kh(hh);
-                 return bh.includes("void") || bh.includes("height") || "y" === bh.at(-1) && bh.some((hh => Ch.test(hh)))
-               }(hh) || !lh.test(bh)) return null;
-             const [Oh, vh] = xh ? ["sooner", "later"] : ["later", "sooner"], Zh = null !== Bh && /^-?\d+(?:\.\d+)?$/.test(Bh.trim()) ? Number(Bh) : null, Rh = null !== (Vh = null === Bh || void 0 === Bh || null === (kh = Bh.trim().split(".")[1]) || void 0 === kh ? void 0 : kh.len … [truncated]
+             let Xm, Om = [],
+               nm = [],
+               gm = Math.min(xm[Qm].low, xm[am].low),
+               Ym = Math.max(xm[Qm].lim, xm[am].lim);
+             Xm = Qm;
+             do {
+               Xm = mm.parent(Xm), Om.push(Xm)
+             } while (Xm && (xm[Xm].low > gm || Ym > xm[Xm].lim));
+             let cm = Xm,
+               Km = am;
+             for (;
+               (Km = mm.parent(Km)) !== cm;) nm.push(Km);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L516-L518` → after: `L1231-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1231-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1231-L1232) · [Before (L516-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L516-L518)

```diff
-               bigger: `higher = players are caught ${Oh}`,
-               smaller: `lower = players are caught ${vh}`,
-               example: oh
+               path: Om.concat(nm.reverse()),
+               lca: cm
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L520-L529` → after: `L1234-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1234-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1234-L1244) · [Before (L520-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L520-L529)

```diff
-           }(hh, Vh, kh, Bh !== Oh);
-         var Rh;
-         return null === Zh ? Bh && null !== Vh && Xh.test(Vh) ? {
-           hint: vh,
-           ...fh
-         } : {
-           hint: vh,
-           ...null !== (Rh = mh(hh)) && void 0 !== Rh ? Rh : {
-             bigger: null,
-             smaller: null
+           }(mm, xm, Xm.v, Xm.w),
+           nm = Om.path,
+           gm = Om.lca,
+           Ym = 0,
+           cm = nm[Ym],
+           Km = !0;
+         for (; Qm !== Xm.w;) {
+           if (am = mm.node(Qm), Km) {
+             for (;
+               (cm = nm[Ym]) !== gm && mm.node(cm).maxRank < am.rank;) Ym++;
+             cm === gm && (Km = !1)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L531-L534` → after: `L1246-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1246-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1246-L1250) · [Before (L531-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L531-L534)

```diff
-         } : {
-           hint: `${vh}: ${Zh.bigger}${Zh.example}`,
-           bigger: Zh.bigger,
-           smaller: Zh.smaller
+           if (!Km) {
+             for (; Ym < nm.length - 1 && mm.node(nm[Ym + 1]).minRank <= am.rank;) Ym++;
+             cm = nm[Ym]
+           }
+           void 0 !== cm && mm.setParent(Qm, cm), Qm = mm.successors(Qm)[0]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L536` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1252-L1253) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L536)

```diff
-       }
+       }))
+     };
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L538-L570` → after: `L1255-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1255-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1255-L1258) · [Before (L538-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L538-L570)

```diff
-       function Yh(hh, bh) {
-         const Bh = (0, xh.h)(hh);
-         if (function(hh, bh) {
-             const Bh = new RegExp(`^\\s*${(0,xh.h)(hh)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
-             return [...bh.matchAll(/\bsetTimeout\s*\(/g)].some((hh => {
-               const xh = function(hh, bh) {
-                 let Bh = 0,
-                   xh = null,
-                   Vh = -1;
-                 for (let kh = bh; kh < hh.length; kh++) {
-                   const bh = hh[kh];
-                   if (null !== xh) "\\" === bh ? kh++ : bh === xh && (xh = null);
-                   else if ('"' === bh || "'" === bh || "`" === bh) xh = bh;
-                   else if ("([{".includes(bh)) Bh++;
-                   else if (")]}".includes(bh)) {
-                     if (0 === Bh) return -1 === Vh ? null : hh.slice(Vh + 1, kh);
- ... (17 more removed lines; see GitHub link above)
+     function Ex(mm) {
+       let xm = lm(mm, "root", {}, "_root"),
+         Qm = function(mm) {
+           let xm = {};
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L572` → after: `L1260-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1260-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1260-L1288) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L572)

```diff
-       function Qh(hh, bh) {
+           function Qm(am, Xm) {
+             let Om = mm.children(am);
+             Om && Om.length && Om.forEach((mm => Qm(mm, Xm + 1))), xm[am] = Xm
+           }
+           return mm.children(Xx).forEach((mm => Qm(mm, 1))), xm
+         }(mm),
+         am = Object.values(Qm),
+         Xm = zm(Math.max, am) - 1,
+         Om = 2 * Xm + 1;
+       mm.graph().nestingRoot = xm, mm.edges().forEach((xm => mm.edge(xm).minlen *= Om));
+       let nm = function(mm) {
+         return mm.edges().reduce(((xm, Qm) => xm + mm.edge(Qm).weight), 0)
+       }(mm) + 1;
+       mm.children(Xx).forEach((am => {
+         Bx(mm, xm, Om, nm, Xm, Qm, am)
+       })), mm.graph().nodeRankFactor = Om
+ ... (13 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L574-L593` → after: `L1290-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1290-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1290-L1448) · [Before (L574-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L574-L593)

```diff
-         return null !== (Bh = function(hh, bh, Bh) {
-           const kh = `${(0,xh.h)(hh)}(?![\\w$])`,
-             nh = hh => (0, Vh.i)(hh, new RegExp(kh), Vh.o).length > 0;
-           for (const xh of (0, Vh.i)(bh, new RegExp(kh, "g"), Vh.o)) {
-             const kh = bh.slice(0, xh.index),
-               Hh = bh.slice(xh.index + hh.length),
-               th = (0, Vh.i)(kh, Oh, (0, Vh.n)("<>=!"))[0];
-             if (void 0 !== th && Zh.test(Hh)) {
-               const xh = th[1],
-                 Vh = Th(bh, kh.length - th[0].length - 1, -1);
-               if (null !== Vh && !nh(Vh)) {
-                 const bh = xh.startsWith(">") && Wh(hh) && oh.test(Vh);
-                 return ih(hh, `${Vh} ${xh} ${hh}`, xh.startsWith("<"), bh, Vh, Bh, wh.test(Hh))
-               }
-             }
-             const fh = vh.exec(Hh);
- ... (4 more removed lines; see GitHub link above)
+         Bx(mm, xm, Qm, am, Xm, Om, gm);
+         let ym = mm.node(gm),
+           em = ym.borderTop ? ym.borderTop : gm,
+           Fm = ym.borderBottom ? ym.borderBottom : gm,
+           bm = ym.borderTop ? am : 2 * am,
+           Vm = em !== Fm ? 1 : Xm - (null != (Ym = Om[nm]) ? Ym : 0) + 1;
+         mm.setEdge(cm, em, {
+           weight: bm,
+           minlen: Vm,
+           nestingEdge: !0
+         }), mm.setEdge(Fm, Km, {
+           weight: bm,
+           minlen: Vm,
+           nestingEdge: !0
+         })
+       })), mm.parent(nm) || mm.setEdge(xm, cm, {
+ ... (143 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L645-L651` → after: `L1452-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1452-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1452-L1496) · [Before (L645-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L645-L651)

```diff
-         function Hh(hh) {
-           var bh, Bh, xh, Vh;
-           const kh = Zh(hh, 1 / 0);
-           if ("" === kh) return "empty";
-           const Oh = null !== (bh = null === (Bh = kh.match(oh)) || void 0 === Bh ? void 0 : Bh.length) && void 0 !== bh ? bh : 0,
-             vh = null !== (xh = null === (Vh = kh.match(Th)) || void 0 === Vh ? void 0 : Vh.length) && void 0 !== xh ? xh : 0;
-           return Oh > 0 && (Wh.test(kh) ? Oh >= vh : Oh >= 2 && Oh > vh) ? "updateNotes" : "description"
+           function am(xm) {
+             return Qm => {
+               Qm.in.push(xm), 0 === --Qm.indegree && mm.push(Qm)
+             }
+           }
+           for (; mm.length;) {
+             let Xm = mm.pop();
+             xm.push(Xm), Xm.in.reverse().forEach(Qm(Xm)), Xm.out.forEach(am(Xm))
+           }
+           return xm.filter((mm => !mm.merged)).map((mm => Qx(mm, ["vs", "i", "barycenter", "weight"])))
+         }(Object.values(Qm).filter((mm => !mm.indegree)))
+     }
+ 
+     function Hx(mm, xm, Qm, am, Xm) {
+       let Om = {},
+         nm = null,
+ ... (29 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L653-L655` → after: `L1498-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1498-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1498-L1562) · [Before (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L653-L655)

```diff
- 
-         function th(hh) {
-           return `game-text-${hh}`
+       }(gm, nm, !!Ym));
+       for (let [um, Pm] of Object.entries(Om)) {
+         let mm = Km.findIndex((mm => mm.vs[0] === um));
+         Km.splice(mm + 1, 0, Pm)
+       }
+       Vm = mQ(em, ym, Vm), Km.forEach((mm => {
+         Vm += mm.vs.length, em.push(mm.vs), Fm += mm.barycenter * mm.weight, bm += mm.weight, Vm = mQ(em, ym, Vm)
+       }));
+       let Dm = {
+         vs: em.flat(1)
+       };
+       return bm && (Dm.barycenter = Fm / bm, Dm.weight = bm), Dm
+     }
+ 
+     function mQ(mm, xm, Qm) {
+       let am;
+ ... (49 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L657-L661` → after: `L1564-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1564-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1564-L1595) · [Before (L657-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L657-L661)

```diff
- 
-         function fh() {
-           return Array.from({
-             length: 6
-           }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
+       }));
+       let om = Rx(km, Qm);
+       ! function(mm, xm) {
+         mm.forEach((mm => {
+           mm.vs = mm.vs.flatMap((mm => xm[mm] ? xm[mm].vs : mm))
+         }))
+       }(om, Zm);
+       let Sm = {},
+         Tm = !1;
+       for (let dm = 0; dm < om.length; dm++)
+         for (let xm = dm + 1; xm < om.length; xm++)
+           if (om[dm] && om[xm] && null != (Om = om[dm]) && Om.barycenter && null != (nm = om[xm]) && nm.barycenter && (null == (gm = om[dm]) ? void 0 : gm.barycenter) === om[xm].barycenter) {
+             let Qm = null != (cm = null == (Ym = om[dm]) ? void 0 : Ym.vs[0]) ? cm : "",
+               am = null != (ym = null == (Km = om[xm]) ? void 0 : Km.vs[0]) ? ym : "",
+               Xm = mm.node(Qm),
+               Om = mm.node(am);
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L663-L668` → after: `L1597-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1597-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1597-L1639) · [Before (L663-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L663-L668)

```diff
-         const Xh = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;
- 
-         function Kh(hh, bh) {
-           let Bh = bh;
-           for (let xh = ""; Bh !== xh;) xh = Bh, Bh = Bh.replace(Xh, "");
-           return `<${hh}>\n${Bh}\n</${hh}>`
+       }
+       return Object.defineProperty(rm, "result", {
+         value: rm,
+         enumerable: !1,
+         configurable: !0,
+         writable: !0
+       }), Object.defineProperty(rm, "usedBias", {
+         value: Tm,
+         enumerable: !1,
+         configurable: !0,
+         writable: !0
+       }), rm
+     }
+ 
+     function QQ(mm, xm, Qm, am) {
+       am || (am = mm.nodes());
+ ... (27 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L670-L681` → after: `L1641-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1641-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1641-L1661) · [Before (L670-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L670-L681)

```diff
-         const mh = {
-             sources: .08,
-             events: .38,
-             codeOnlyEvents: .08,
-             callbacks: .15,
-             playerText: .17,
-             constants: .1,
-             notes: .04
-           },
-           wh = .15,
-           lh = 100,
-           Ch = "Messages my game sends";
+       })), Om
+     }
+ 
+     function aQ(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       if ("function" == typeof xm.customOrder) return void xm.customOrder(mm, aQ);
+       let am = Lm(mm),
+         Xm = XQ(mm, xx(1, am + 1), "inEdges"),
+         Om = XQ(mm, xx(am - 1, -1, -1), "outEdges"),
+         nm = zx(mm, Qm);
+       if (nQ(mm, nm), xm.disableOptimalOrderHeuristic) return;
+       let gm, Ym = Number.POSITIVE_INFINITY,
+         cm = xm.constraints || [];
+       for (let Km = 0, ym = 0; ym < 4; ++Km, ++ym) {
+         OQ(Km % 2 ? Xm : Om, Km % 4 >= 2, cm, Qm), nm = Wm(mm);
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L683-L706` → after: `L1663-L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1663-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1663-L1695) · [Before (L683-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L683-L706)

```diff
-         function ih(hh) {
-           return hh.map((hh => {
-                 let {
-                   text: bh,
-                   where: Bh,
-                   line: xh
-                 } = hh;
-                 return void 0 === xh ? `- ${Bh}: ${JSON.stringify(nh(bh,lh))}` : `- ${Bh}, current line ${Vh=xh,Vh.includes("`")?`\`\` ${Vh} \`\``: `\`${Vh}\``
-               }
-               `;var Vh}))}const Yh=/[<>*/%+]|-\s*[\w(]|[!=]==?/,Qh=.2;function Lh(hh){return hh>=1e3?Math.round(hh/100)/10+"k":String(hh)}function ph(hh,bh){return hh.length>bh?`
-               $ {
-                 Rh(hh, bh - 2)
-               }
-               \u2026.
-               `:hh}function dh(hh,bh,Bh){const xh=[];let Vh=0;for(const[kh,Oh]of hh.entries()){const vh=hh.length-kh-1,Zh=vh>0?Bh(vh).length+1:0;if(Vh+Oh.length+1+Zh>bh){const Vh=hh.length-kh;return 0===xh.length&&Bh(Vh).length>bh?[]:[...xh,Bh(Vh)]}xh.push(Oh),Vh+=Oh.length+1}ret … [truncated]
-               $ {
- ... (8 more removed lines; see GitHub link above)
+     function XQ(mm, xm, Qm) {
+       let am = new Map,
+         Xm = (mm, xm) => {
+           am.has(mm) || am.set(mm, []), am.get(mm).push(xm)
+         };
+       for (let Om of mm.nodes()) {
+         let xm = mm.node(Om);
+         if ("number" == typeof xm.rank && Xm(xm.rank, Om), "number" == typeof xm.minRank && "number" == typeof xm.maxRank)
+           for (let mm = xm.minRank; mm <= xm.maxRank; mm++) mm !== xm.rank && Xm(mm, Om)
+       }
+       return xm.map((function(xm) {
+         return QQ(mm, xm, Qm, am.get(xm) || [])
+       }))
+     }
+ 
+     function OQ(mm, xm, Qm, am) {
+ ... (17 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L708-L712` → after: `L1697-L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1697-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1697-L1740) · [Before (L708-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L708-L712)

```diff
-               `:"";return`
-               $ {
-                 Zh
-               }($ {
-                   Bh
+             }))
+           }(mm, Om, gm.vs)
+       }))
+     }
+ 
+     function nQ(mm, xm) {
+       Object.values(xm).forEach((xm => xm.forEach(((xm, Qm) => mm.node(xm).order = Qm))))
+     }
+ 
+     function gQ(mm, xm, Qm) {
+       if (xm > Qm) {
+         let mm = xm;
+         xm = Qm, Qm = mm
+       }
+       let am = mm[xm];
+       am || (mm[xm] = am = {}), am[Qm] = !0
+ ... (28 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L714-L715` → after: `L1742-L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1742-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1742-L1747) · [Before (L714-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L714-L715)

```diff
-                 $ {
-                   kh || Oh ? "" : ", not in my code yet"
+                 if (nm && (cm += Qm ? nm : -nm), nm = void 0, cm += (gm.dummy ? xm : mm) / 2, cm += (Ym.dummy ? xm : mm) / 2, cm += Ym.width / 2, Object.hasOwn(Ym, "labelpos")) switch (Ym.labelpos.toLowerCase()) {
+                   case "l":
+                     nm = Ym.width / 2;
+                     break;
+                   case "r":
+                     nm = -Ym.width / 2
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L717-L748` → after: `L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1749) · [Before (L717-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L717-L748)

```diff
-                 $ {
-                   Rh
-                 })`})),Zh=Bh?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
-               Code goes in the callback
-               for what it does, naming its parameters as here: $ {
-                 vh.join(", ")
-               }.$ {
-                 Zh
-               }
-               Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id,  … [truncated]
-               t parse / ;
- 
-               function sh(hh) {
-                 return hh.omitted.some((hh => Fh.test(hh)))
-               }
-               const qh = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), zh = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, ch = /snapshot|balance|heartbeat|periodic|autosave/i;
- ... (16 more removed lines; see GitHub link above)
+                 return nm && (cm += Qm ? nm : -nm), cm
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L750-L789` → after: `L1751-L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1751-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1751-L1761) · [Before (L750-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L750-L789)

```diff
- 
-               function eh(hh, bh, Bh) {
-                 var Vh;
-                 let Oh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bh.length;
-                 const vh = hh => Math.floor(Bh * mh[hh]),
-                   Zh = [],
-                   Rh = hh.sources.map((hh => `${hh.name} (${Lh(hh.chars)} characters)`)),
-                   oh = `Code: ${Lh(hh.totalChars)} characters, ${hh.codeBlockCount} code block${1===hh.codeBlockCount?"":"s"}, ${hh.style}. Largest: ${Rh.join(", ")}.`;
-                 Zh.push(ph(oh, vh("sources")));
-                 const Wh = new Map;
-                 for (const xh of hh.events) {
-                   var Th;
-                   const hh = xh.isLiteralType ? xh.eventType : `(${xh.eventType})`;
-                   Wh.set(hh, [...null !== (Th = Wh.get(hh)) && void 0 !== Th ? Th : [], xh])
-                 }
-                 const Hh = new Map([...Wh].map((hh => {
- ... (24 more removed lines; see GitHub link above)
+             }(Om.nodesep, Om.edgesep, am);
+           return xm.forEach((xm => {
+             let am;
+             xm.forEach((xm => {
+               let Om = Qm[xm];
+               if (void 0 !== Om) {
+                 if (Xm.setNode(Om), void 0 !== am) {
+                   let gm = Qm[am];
+                   if (void 0 !== gm) {
+                     let Qm = Xm.edge(gm, Om);
+                     Xm.setEdge(gm, Om, Math.max(nm(mm, xm, am), Qm || 0))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L975-L978` → after: `L1771-L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1771-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1771-L1826) · [Before (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L975-L978)

```diff
-               function Zh(hh) {
-                 const bh = new Map;
-                 for (const {
-                     name: kh
+       function Ym(mm, xm) {
+         let Qm = nm.nodes().slice(),
+           am = {},
+           Xm = Qm.pop();
+         for (; Xm;) {
+           if (am[Xm]) mm(Xm);
+           else {
+             am[Xm] = !0, Qm.push(Xm);
+             for (let mm of xm(Xm)) Qm.push(mm)
+           }
+           Xm = Qm.pop()
+         }
+       }
+       return Ym((function(mm) {
+         let xm = nm.inEdges(mm);
+         Om[mm] = xm ? xm.reduce(((mm, xm) => {
+ ... (40 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L980-L1008` → after: `L1828-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1828-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1828-L1852) · [Before (L980-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L980-L1008)

```diff
-                   of hh) {
-                   var Bh, xh, Vh;
-                   const hh = null !== (Bh = null === (xh = vh(kh)) || void 0 === xh ? void 0 : xh.key) && void 0 !== Bh ? Bh : kh;
-                   bh.set(hh, (null !== (Vh = bh.get(hh)) && void 0 !== Vh ? Vh : 0) + 1)
-                 }
-                 return bh
-               }
- 
-               function Rh(hh, bh) {
-                 var Bh;
-                 const xh = null === (Bh = vh(hh)) || void 0 === Bh ? void 0 : Bh.key;
-                 return void 0 !== xh && 1 === bh.get(xh) ? xh : null
-               }
- 
-               function nh(hh) {
-                 const bh = hh.trim();
- ... (13 more removed lines; see GitHub link above)
+                 }(mm, xm),
+                 Km = cm ? mm.node(cm).order : nm;
+               (cm || xm === gm) && (am.slice(Om, Ym + 1).forEach((xm => {
+                 let am = mm.predecessors(xm);
+                 am && am.forEach((am => {
+                   let Om = mm.node(am),
+                     nm = Om.order;
+                   (nm < Xm || Km < nm) && (!Om.dummy || !mm.node(xm).dummy) && gQ(Qm, am, xm)
+                 }))
+               })), Om = Ym + 1, Xm = Km)
+             })), am
+           })), Qm
+         }(mm, am), function(mm, xm) {
+           let Qm = {};
+ 
+           function am(xm, am, Xm, Om, nm) {
+ ... (9 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1010-L1085` → after: `L1854-L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1854-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1854-L1866) · [Before (L1010-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L1010-L1085)

```diff
- 
-               function Wh(hh) {
-                 return null === hh || void 0 === hh ? null : new Map(hh.constants.flatMap((hh => {
-                   const bh = oh(hh);
-                   return null === bh ? [] : [
-                     [hh.name, bh]
-                   ]
-                 })))
-               }
- 
-               function Th(hh) {
-                 const bh = oh(hh);
-                 if (null === bh) return null;
-                 const Bh = vh(hh.name);
-                 return `current line \`${bh}\`${null===Bh?"":` inside \`${Bh.object}\``}`
-               }
- ... (60 more removed lines; see GitHub link above)
+             }))
+           }
+           return xm.length && xm.reduce((function(xm, Qm) {
+             let Xm = -1,
+               Om = -1,
+               nm = 0;
+             return Qm.forEach(((gm, Ym) => {
+               if ("border" === mm.node(gm).dummy) {
+                 let xm = mm.predecessors(gm);
+                 if (xm && xm.length) {
+                   let gm = xm[0];
+                   if (void 0 === gm) return;
+                   Om = mm.node(gm).order, am(Qm, nm, Ym, Xm, Om), nm = Ym, Xm = Om
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1088-L1188` → after: `L1869-L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1869-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1869-L1915) · [Before (L1088-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L1088-L1188)

```diff
- 
-               function ih(hh, bh) {
-                 return hh === bh || bh.startsWith(`${hh}.`)
-               }
-             }, 10073: (hh, bh, Bh) => {
-               Bh.d(bh, {
-                 A: () => mh,
-                 D: () => lh,
-                 H: () => Kh,
-                 L: () => oh,
-                 P: () => Rh,
-                 Q: () => Th,
-                 d: () => Hh,
-                 e: () => vh,
-                 h: () => Oh,
-                 i: () => th,
- ... (85 more removed lines; see GitHub link above)
+               am(Qm, nm, Qm.length, Om, xm.length)
+             })), Qm
+           })), Qm
+         }(mm, am)),
+         Om = {};
+       ["u", "d"].forEach((nm => {
+         Qm = "u" === nm ? am : Object.values(am).reverse(), ["l", "r"].forEach((am => {
+           "r" === am && (Qm = Qm.map((mm => Object.values(mm).reverse())));
+           let gm = function(mm, xm, Qm, am, Xm) {
+               let Om = {},
+                 nm = {},
+                 gm = {};
+               return xm.forEach((mm => {
+                 mm.forEach(((mm, xm) => {
+                   Om[mm] = mm, nm[mm] = mm, gm[mm] = xm
+                 }))
+ ... (31 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1191-L1193` → after: `L1961-L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1961-L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1961-L2600) · [Before (L1191-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/169.js#L1191-L1193)

```diff
-           };
-           Object.freeze(modules);
-           for (const hh in modules) Object.freeze(modules[hh]);
+             let nm = Object.values(mm).map((mm => {
+               let xm = mm[am];
+               return void 0 !== xm ? xm : 0
+             })).sort(((mm, xm) => mm - xm));
+             return ((null != (Xm = nm[1]) ? Xm : 0) + (null != (Om = nm[2]) ? Om : 0)) / 2
+           })) : {}
+         }(Om, mm.graph().align)
+     }
+ 
+     function KQ(mm, xm, Qm) {
+       var am;
+       if (!Qm) return !1;
+       let Xm = null == (am = xm.node(mm)) ? void 0 : am.edgeObj;
+       if (!Xm || xm.node(mm).edgeLabel.reversed) return !1;
+       let Om = Qm.indexOf(null == Xm ? void 0 : Xm.v),
+         nm = Qm.indexOf(null == Xm ? void 0 : Xm.w);
+ ... (624 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4-L189` → after: `L4-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/170.js#L4-L1193) · [Before (L4-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/170.js#L4-L189)

```diff
-   10093: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => xh
-     });
-     const xh = {
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
- ... (170 more removed lines; see GitHub link above)
+     10209: (mm, xm, Qm) => {
+       Qm.d(xm, {
+         d: () => Nm,
+         e: () => cm,
+         f: () => em,
+         g: () => Tm,
+         k: () => pm,
+         n: () => um,
+         r: () => ym,
+         u: () => Ym,
+         w: () => Vm,
+         y: () => Gm
+       });
+       var am = Qm(10163),
+         Xm = Qm(10216);
+       const Om = {
+ ... (1174 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/171.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/171.js#L4)

```diff
-   11026: (hh, bh, Bh) => {
+   10187: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/171.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/171.js#L6-L7)

```diff
-       e: () => vh,
-       i: () => Zh
+       b: () => am
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L146-L164` → after: `L9-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L9-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/171.js#L9-L47) · [Before (L146-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/171.js#L146-L164)

```diff
-         timeout: {
-           ok: "retry_ok:timeout",
-           failed: "retry_failed:timeout",
-           unreadable: "retry_skipped_flag_unreadable:timeout"
-         },
-         network: {
-           ok: "retry_ok:network",
-           failed: "retry_failed:network",
-           unreadable: "retry_skipped_flag_unreadable:network"
-         },
-         matchmake: {
-           ok: "retry_ok:matchmake",
-           failed: "retry_failed:matchmake",
-           unreadable: "retry_skipped_flag_unreadable:matchmake"
-         },
-         place_gone: {
- ... (3 more removed lines; see GitHub link above)
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+       musicVolumeLevel: .6,
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L167-L937` → after: `L50-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L50-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/171.js#L50-L155) · [Before (L167-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/171.js#L167-L937)

```diff
-       Mh = new Set([...sh.e, "seat_timeout"]);
- 
-     function Eh(hh, bh) {
-       if (!hh.isError() || bh.direct || bh.review) return null;
-       const {
-         code: Bh,
-         debugResult: xh
-       } = hh.asError(), {
-         Zh: kh,
-         gameRefused: Oh,
-         rematch: vh,
-         gameServerUnreachable: Zh,
-         joinFailure: Rh,
-         error: nh
-       } = xh;
-       return !0 === kh || !0 === Oh || !0 === vh ? null : Bh === Vh.j.REQUEST_TO_MATCHMAKING ? (0, Uh.e)(nh) && !bh.updateRejoin && !0 !== xh.serverWaitEnded ? "matchmake" : null : Bh !== Vh.j.CONNECT_TO_GAME_SERVER || void 0 === Rh ? null : "refused" === Rh.at ? Rh.code === Gh.e … [truncated]
- ... (755 more removed lines; see GitHub link above)
+       lobbyTeamColumns: null,
+       canCustomiseChar: !0,
+       defaultBlock: "Block of Gold",
+       cantChangeError: "You cannot modify this block",
+       cantBreakError: null,
+       cantBuildError: null,
+       touchscreenActionButton: null,
+       strictFluidBuckets: !0,
+       strictLavaBuckets: !1,
+       preserveProtectedFluidSources: !1,
+       fillBrokenBlocksWithWater: !1,
+       fluidFlow: !1,
+       canUseZoomKey: !0,
+       canAltAction: !0,
+       canSeeNametagsThroughWalls: !0,
+       showBasicMovementControls: !0,
+ ... (90 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L939-L1128` → after: `L157-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L157-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/171.js#L157-L184) · [Before (L939-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/171.js#L939-L1128)

```diff
-       Zh = "playSessionGameNameWithVariation",
-       Rh = "wasMatchmakePlayer";
- 
-     function nh() {
-       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g;
-       (0, kh.i)(hh, vh)
-     }
- 
-     function oh() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).setItem(Rh, !0)
-     }
- 
-     function Wh() {
-       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g;
-       return (0, kh.d)(hh, vh)
-     }
- ... (174 more removed lines; see GitHub link above)
+       spectatingPlayer: null,
+       lightingOverride: null,
+       skyLightColourOverride: null,
+       ambientLightColourOverride: null,
+       visionMinLightColour: null,
+       heldLightColourOverride: null,
+       heldLightRangeOverride: null,
+       heldLightConeAngleOverride: null,
+       dayNightSunOpacity: null,
+       dayNightMoonOpacity: null,
+       dayNightStarOpacity: null,
+       hideCoordinates: !1,
+       canRecordReplays: !0,
+       groundArrowPath: null,
+       _aura: 0,
+       _shield: 0,
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L4)

```diff
-   10149: (hh, bh, Bh) => {
+   11204: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L8` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L7) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L8)

```diff
-       g: () => kh
+       h: () => Ym
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L10-L14` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L9-L15) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L10-L14)

```diff
-     var xh = Bh(1093);
-     class Vh extends Error {
-       constructor(hh) {
-         super("The game server didn't answer in time"), this.leg = hh, this.name = "SeatRequestTimedOut"
-       }
+     var am = Qm(1770),
+       Xm = Qm(89);
+     const Om = "AW-16469618203",
+       nm = !(0, Xm.isMobileApp)() && !am.b;
+ 
+     function gm() {
+       nm && window.gtag("config", Om)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L16-L64` → after: `L17-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L17-L21) · [Before (L16-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L16-L64)

```diff
-     const kh = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
-       }
-       answer() {
-         this.answers++
-       }
-       add() {
-         this.count++;
-         for (const hh of this.waiting) hh()
-       }
-       remove() {
-         this.count--
- ... (33 more removed lines; see GitHub link above)
+ 
+     function Ym() {
+       nm && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${Om}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L67` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L24) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L67)

```diff
-   42270: (hh, bh, Bh) => {
+   42624: (mm, xm, Qm) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L69-L74` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L26-L28) · [Before (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L69-L74)

```diff
-       e: () => kh,
-       h: () => Zh,
-       l: () => vh,
-       p: () => Oh,
-       q: () => Rh,
-       r: () => nh
+       b: () => Om,
+       d: () => nm,
+       h: () => gm
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L76-L86` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L30-L31) · [Before (L76-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L76-L86)

```diff
-     var xh = Bh(889);
-     const Vh = 32 * Bh(41996).c,
-       kh = 6144,
-       Oh = 4608,
-       vh = 512,
-       Zh = function() {
-         const hh = Wh(xh.l.maxChunkHorizAddDistance + 1, xh.l.maxChunkVertAddDistance + 1);
-         let bh = hh;
-         for (; oh(bh) < hh;) bh++;
-         return bh
-       }();
+     let am = !1;
+     const Xm = [];
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L88-L89` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L33-L34) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L88-L89)

```diff
-     function Rh(hh) {
-       return Math.floor(Vh * hh / kh)
+     function Om() {
+       return am
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L93-L101` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L38-L41) · [Before (L93-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L93-L101)

```diff
-       const bh = oh(hh);
-       let Bh = xh.l.maxChunkHorizAddDistance,
-         Vh = xh.l.maxChunkVertAddDistance;
-       if (Wh(Bh + 1, Vh + 1) <= bh) return null;
-       for (; Wh(Bh + 1, Vh + 1) > bh && (Bh > 0 || Vh > 0);) Bh > Vh ? Bh-- : Vh--;
-       return {
-         horizontal: Bh,
-         vertical: Vh
-       }
+       if (am === mm) return !1;
+       am = mm;
+       for (const xm of Xm) xm();
+       return !0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L105` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L45) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L105)

```diff
-       return hh - Math.floor(hh / 6)
+       Xm.push(mm)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L108-L115` → after: `L56-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L56-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L56-L62) · [Before (L108-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L108-L115)

```diff
-     function Wh(hh, bh) {
-       const Bh = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && bh >= 2 && hh >= 2.5,
-         xh = Math.max(hh, bh);
-       let Vh = 0;
-       for (let kh = -xh; kh <= xh; kh++)
-         for (let Oh = -xh; Oh <= xh; Oh++)
-           for (let vh = -xh; vh <= xh; vh++) Th(hh, bh, kh, Bh && 1 === Math.abs(Oh) ? 0 : Oh, vh) && Vh++;
-       return Vh
+     function Om(mm) {
+       Xm++;
+       const xm = (0, am.e)(),
+         Qm = () => {
+           xm(), Xm--
+         };
+       return mm.then(Qm, Qm), mm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L118-L120` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L65-L66) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L118-L120)

```diff
-     function Th(hh, bh, Bh, xh, Vh) {
-       const kh = Bh * Bh + Vh * Vh;
-       return hh === bh ? kh + xh * xh <= hh * hh : hh > bh ? Math.abs(xh) <= bh && kh + xh * xh <= hh * hh : kh <= hh * hh && kh + xh * xh <= bh * bh
+     function nm() {
+       return Xm > 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L123` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L69) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L123)

```diff
-   42285: (hh, bh, Bh) => {
+   42577: (mm, xm, Qm) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L125-L129` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L71-L72) · [Before (L125-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L125-L129)

```diff
-       b: () => Lh,
-       g: () => Ch,
-       k: () => mh,
-       l: () => Yh,
-       r: () => Th
+       d: () => nm,
+       f: () => Om
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L131-L139` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L74) · [Before (L131-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L131-L139)

```diff
-     var xh = Bh(41996),
-       Vh = Bh(42270);
-     const kh = 64 * xh.b,
-       Oh = 40 * xh.c,
-       vh = 36 * xh.c,
-       Zh = 20 * xh.c,
-       Rh = 2 * xh.c,
-       nh = 5 * xh.c,
-       oh = 3 * xh.c;
+     const am = 2;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L142` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L77-L78) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L142)

```diff
-       return "footprint" !== hh && "gcPressure" !== hh
+       var xm;
+       return !0 !== (null === mm || void 0 === mm ? void 0 : mm.saveData) && !/2g$/.test(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.effectiveType) && void 0 !== xm ? xm : "")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L145-L146` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L81-L82) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L145-L146)

```diff
-     function Th(hh) {
-       return Wh(hh) ? "wasm memory was refused" : "gcPressure" === hh ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+     function Om() {
+       return Xm(navigator.connection)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L155-L156` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L86-L88) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L155-L156)

```diff
-       const bh = Xh + (0, Vh.q)(hh) + hh * Kh;
-       return Math.ceil((2 * fh + bh) / kh) * kh
+       return function(mm, xm, Qm) {
+         return void 0 !== mm && Xm(mm) && "cellular" !== mm.type && (Qm || void 0 !== xm && xm > 0 && xm <= am)
+       }(navigator.connection, navigator.hardwareConcurrency, mm)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L158` → after: `L90-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L90-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L90-L144) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L158)

```diff
-     mh(Vh.e), xh.c, xh.c, xh.c, xh.c, xh.c;
+   },
+   42569: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       loadCharacterCustomisationUI: () => Bx,
+       loadCharacterPreview: () => px,
+       loadGameAheadOfCode: () => Ex,
+       matchmakeAndPlay: () => Wx,
+       matchmakeForAhead: () => gx,
+       setUpGame: () => lx
+     });
+     var am = Qm(1497),
+       Xm = Qm(433),
+       Om = Qm(16),
+       nm = Qm(7876),
+       gm = Qm(42577),
+       Ym = Qm(978),
+ ... (39 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L160-L161` → after: `L146-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L146-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L146-L165) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L160-L161)

```diff
-         targetBytes: Oh,
-         leastBytes: Zh
+         timeout: {
+           ok: "retry_ok:timeout",
+           failed: "retry_failed:timeout",
+           unreadable: "retry_skipped_flag_unreadable:timeout"
+         },
+         network: {
+           ok: "retry_ok:network",
+           failed: "retry_failed:network",
+           unreadable: "retry_skipped_flag_unreadable:network"
+         },
+         matchmake: {
+           ok: "retry_ok:matchmake",
+           failed: "retry_failed:matchmake",
+           unreadable: "retry_skipped_flag_unreadable:matchmake"
+         },
+         place_gone: {
+ ... (4 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L163-L166` → after: `L167-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L167-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L167-L225) · [Before (L163-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L163-L166)

```diff
-       lh = {
-         targetBytes: vh,
-         leastBytes: Zh
-       };
+       Rm = new Set([...Im.b, "seat_timeout"]);
+ 
+     function Hm(mm, xm) {
+       if (!mm.isError() || xm.direct || xm.review) return null;
+       const {
+         code: Qm,
+         debugResult: am
+       } = mm.asError(), {
+         bQ: Om,
+         gameRefused: nm,
+         rematch: gm,
+         gameServerUnreachable: Ym,
+         joinFailure: cm,
+         error: Km
+       } = am;
+       return !0 === Om || !0 === nm || !0 === gm ? null : Qm === Xm.k.REQUEST_TO_MATCHMAKING ? (0, Lm.f)(Km) && !xm.updateRejoin && !0 !== am.serverWaitEnded ? "matchmake" : null : Qm !== Xm.k.CONNECT_TO_GAME_SERVER || void 0 === cm ? null : "refused" === cm.at ? cm.code === Wm.c … [truncated]
+ ... (43 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L169` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L228) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L169)

```diff
-       return hh >= Vh.e ? wh : lh
+       null !== mm && Im.c.afterAliasJoinLeft(performance.now() - mm)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L173-L174` → after: `L231-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L231-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L231-L235) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L173-L174)

```diff
-     function Yh(hh, bh, Bh) {
-       return hh + bh + ih > Bh
+     function ax() {
+       return am.b.errorWithCode("Left the game while it loaded", Xm.k.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         bQ: !0
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L176-L180` → after: `L237-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L237-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L237-L309) · [Before (L176-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L176-L180)

```diff
-     const Qh = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? hh => {
-         requestIdleCallback(hh)
-       } : null
+ 
+     function Xx(mm, xm, Qm, am, Xm) {
+       const Om = Ox(mm);
+       !(0, Jm.F)(Om) && (0, pm.g)() && Um.b.getLobbyKnownPlayers(Qm, xm, Om).then((mm => {
+         !0 !== (null === am || void 0 === am ? void 0 : am.aborted) && (0, pm.k)(mm.knownPlayers, Xm)
+       })).catch((mm => {
+         console.warn("Couldn't read the lobby's friends and network players", mm), !0 !== (null === am || void 0 === am ? void 0 : am.aborted) && (0, pm.k)([], Xm)
+       }))
+     }
+ 
+     function Ox(mm) {
+       return mm instanceof Am.f ? mm.getLobbyName() : mm
+     }
+     setTimeout((() => {
+       window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
+     }), 3e3);
+ ... (57 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L182-L195` → after: `L311-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L311-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L311-L361) · [Before (L182-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L182-L195)

```diff
-     class Lh {
-       constructor(hh, bh, Bh) {
-         let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qh;
-         this.memory = hh, this.readPeakStoredChunks = bh, this.onError = Bh, this.clock = xh, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
-       }
-       setShed(hh, bh, Bh) {
-         this.shedding = {
-           shed: hh,
-           report: bh,
-           readDistanceInUse: Bh
-         }
+     var vx = Qm(2724),
+       cx = Qm(2282),
+       Kx = Qm(6102);
+ 
+     function yx(mm) {
+       const xm = document.activeElement;
+       "click" === mm.type && 0 === mm.detail || (0, cx.u)(mm) || "inGame" !== Om.e.get("gameState") || xm instanceof HTMLElement && xm.matches("button, [role=button], [role=switch], [role=checkbox]") && !xm.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg … [truncated]
+         var mm;
+         if (document.activeElement !== xm) return;
+         const Qm = xm.closest(".GameBackgroundScreen");
+         if (null === Qm) return void xm.blur();
+         const am = null !== (mm = (0, Kx.i)(xm, "y", Qm)) && void 0 !== mm ? mm : Qm,
+           Xm = am.hasAttribute("tabindex");
+         Xm || (am.tabIndex = -1), am.style.outline = "none";
+         const Om = mm => {
+           " " === mm.key && mm.target === am && mm.preventDefault()
+ ... (35 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L197-L198` → after: `L363-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L363-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L363-L648) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L197-L198)

```diff
-       setShedUntilBallast() {
-         this.shedUntilBallast = !0
+     }
+ 
+     function dx() {
+       return new Promise((mm => {
+         (0, tx.u)(mm)
+       }))
+     }
+ 
+     function sx() {
+       (0, nm.b)() || (0, Sx.loadWasmPlayAhead)().catch((mm => {
+         console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", mm)
+       }))
+     }
+ 
+     function Gx(mm) {
+       (0, ox.e)(), Tx || (0, Zx.d)({
+ ... (270 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L200-L201` → after: `L650-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L650-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L650-L669) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L200-L201)

```diff
-       get shedCount() {
-         return this.sheds
+     }((async function(mm, xm) {
+       let {
+         place: Qm,
+         userContext: Om,
+         direct: nm,
+         matchedAt: gm,
+         rematch: Ym
+       } = mm;
+       const cm = nm ? 1 / 0 : gm;
+       let Km;
+       try {
+         Km = await (0, Sx.loadWasmPlay)()
+       } catch (ym) {
+         return console.error("The wasm client did not load:", ym), (0, hm.r)({
+           websocketUrl: null
+         }), am.b.errorWithCode(String(ym), Xm.k.CONNECT_TO_GAME_SERVER, {
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L203-L204` → after: `L671-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L671-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L671-L725) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L203-L204)

```diff
-       shedDistanceInUse() {
-         return this.distanceInUse
+       return Km.playWasmGame({
+         userContext: Om,
+         place: Qm,
+         matchedAt: cm,
+         rematch: Ym
+       }, xm)
+     }));
+ 
+     function Wx() {
+       return (0, Sx.loadWasmPlay)().catch((() => {})), ix(...arguments)
+     }
+   },
+   10254: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => bm,
+       c: () => Jm,
+ ... (39 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L206-L207` → after: `L727-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L727-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L727-L731) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L206-L207)

```diff
-       setFootprint(hh) {
-         this.footprint = hh
+     }
+     async function tm(mm) {
+       if (!mm.ok) {
+         const xm = await mm.text().catch((() => ""));
+         return 403 === mm.status && xm === am.e ? "ipv6Refused" : "other"
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L209-L214` → after: `L733-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L733-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L733-L738) · [Before (L209-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L209-L214)

```diff
-       setGcPressure(hh) {
-         this.gcPressure = {
-           highEpisode: hh,
-           shedEpisode: null,
-           nextAt: null
-         }
+       const xm = await mm.json().catch((() => null));
+       return "object" === typeof xm && null !== xm && Number.isFinite(xm.version) ? "ours" : "other"
+     }
+     const Jm = new class {
+       constructor(mm) {
+         this.deps = mm, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L216-L219` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L740-L741) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L216-L219)

```diff
-       setCeiling(hh) {
-         this.ceilingBytes = hh, this.call((() => {
-           this.memory.setCeiling(hh)
-         }), void 0)
+       hostFor(mm) {
+         return (0, am.p)(mm) && this.holdsAlias() ? (0, am.h)(mm) : mm
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L221-L223` → after: `L743-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L743-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L743-L747) · [Before (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L221-L223)

```diff
-       ceilingMayRefuse(hh, bh) {
-         var Bh;
-         return Yh(this.memory.memoryBytes(), hh, null !== (Bh = this.ceilingBytes) && void 0 !== Bh ? Bh : bh)
+       async afterJoinFailed(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         if (!this.deps.enabled) return null;
+         const Xm = um(mm);
+         return (0, am.n)(Xm) ? await this.afterAliasJoinFailed(Xm, xm, Qm) : void 0 !== xm.gameServerUnreachable && this.checksJoinsTo(Xm) && this.settle(await this.check(Xm)) ? "reroute" : null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L225` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L749) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L225)

```diff
-       reserveAtJoin(hh) {
+       afterAttemptFailed(mm, xm) {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L227-L228` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L751) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L227-L228)

```diff
-           targetBytes: bh,
-           leastBytes: Bh
+           joinFailure: Qm
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L230-L286` → after: `L753-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L753-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L753-L770) · [Before (L230-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L230-L286)

```diff
-         const xh = this.memory.memoryBytes(),
-           Vh = xh + Bh,
-           kh = Math.max(bh + (this.ballastOn() ? nh : 0), Vh),
-           Oh = this.call((() => this.memory.reserveUpFront(kh) ? "target" : kh > Vh && this.memory.reserveUpFront(Vh) ? "least" : "none"), "none");
-         if (this.stopped) return !1;
-         if ("target" !== Oh) {
-           const hh = "least" === Oh ? `took ${Vh} bytes instead` : "frames grow it in steps";
-           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${kh} bytes was refused at ${xh} bytes; ${hh}`)
-         }
-         return this.joinReserveTaken = Oh, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Oh && this.shedFor("joinReserve"), "none" !== Oh
-       }
-       afterFrame() {
-         if (this.stopped) return;
-         const hh = this.clock.now(),
-           bh = null !== this.stepsHeldUntil && hh >= this.stepsHeldUntil;
-         if (bh && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
- ... (41 more removed lines; see GitHub link above)
+         this.deps.enabled && void 0 !== Qm && "refused" !== Qm.at && (0, am.p)(um(mm)) && this.deps.report("game_server_route", `direct_join_failed:${Qm.at}`, Qm.code)
+       }
+       async afterEarlySilence(mm, xm) {
+         const Qm = um(mm),
+           Xm = this.stored();
+         if ((0, am.n)(Qm) && "cloudflare" === (null === Xm || void 0 === Xm ? void 0 : Xm.route) && Xm.until - this.deps.now() <= Fm && this.deps.storage.removeItem(Vm), !this.deps.enabled || !(0, am.p)(Qm)) return null;
+         const Om = (0, am.h)(Qm),
+           nm = this.probeHost(Om, 4e3);
+         if (await this.deps.silenceSwitchOff()) return null;
+         const {
+           answer: gm
+         } = await nm;
+         return "ours" !== gm ? "none" === gm ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", xm), Dm(mm, Om))
+       }
+       afterCarried(mm) {
+         this.deps.report("game_server_route", "early_silence_carried", mm), "cloudflare" !== this.heldRoute() && this.store({
+ ... (2 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L289-L291` → after: `L773-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L773-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L773-L774) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L289-L291)

```diff
-       workerGone(hh) {
-         const bh = this.workers.get(hh);
-         bh && (bh.gone = !0)
+       holdsAlias() {
+         return this.deps.enabled && "cloudflare" === this.heldRoute()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L293-L331` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L776-L777) · [Before (L293-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L293-L331)

```diff
-       details() {
-         var hh, bh;
-         const Bh = this.memory.memoryBytes(),
-           Vh = {
-             wasmMemoryNow: `${(0,xh.f)(Bh)} MiB`,
-             wasmMemoryMiB: String(Math.floor(Bh / xh.c))
-           };
-         null !== this.joinReserveTaken && (Vh.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (Vh.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
-         const kh = this.main;
-         if (kh) {
-           Vh.wasmMemoryMain = ph(kh);
-           const hh = Math.max(0, kh.peakLiveBytes - this.ballastPeakBytes),
-             bh = 0 === this.peakStoredChunks ? "-" : (hh / this.peakStoredChunks / xh.b).toFixed(1);
-           Vh.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${bh} KiB`
-         }
-         for (const [xh, {
- ... (23 more removed lines; see GitHub link above)
+       aliasFailurePending() {
+         return null !== this.aliasFailedAt
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L333-L340` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L779-L780) · [Before (L333-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L333-L340)

```diff
-       workersMemoryBytes() {
-         let hh = 0;
-         for (const {
-             stats: bh,
-             gone: Bh
-           }
-           of this.workers.values()) hh += Bh ? 0 : bh.memoryBytes;
-         return hh
+       hasAutoRetry() {
+         return this.autoRetriesLeft > 0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L342-L343` → after: `L782-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L782-L783) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L342-L343)

```diff
-       checkFootprint() {
-         null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
+       takeAutoRetry() {
+         return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L345-L351` → after: `L785-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L785-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L785-L787) · [Before (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L345-L351)

```diff
-       checkGcPressure(hh) {
-         const bh = this.gcPressure;
-         if (null === bh) return;
-         if (null !== bh.nextAt || "undefined" !== typeof document && document.hidden || (bh.nextAt = hh + 6e4), null === bh.nextAt || hh < bh.nextAt) return;
-         if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
-         const Bh = bh.highEpisode();
-         null !== Bh && Bh !== bh.shedEpisode && (bh.shedEpisode = Bh, bh.nextAt = hh + 3e4, this.shedFor("gcPressure"))
+       async waitToRetry(mm) {
+         const xm = 1e3 + 2e3 * this.deps.random();
+         return await this.deps.sleep(xm, mm).then((() => !0), (() => !1))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L353-L354` → after: `L789-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L789-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L789-L790) · [Before (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L353-L354)

```diff
-       step() {
-         this.reserveStep(Rh, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
+       afterAutoRetryJoined(mm) {
+         this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", mm)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L356-L357` → after: `L792-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L792-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L792-L798) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L356-L357)

```diff
-       reserveStep(hh, bh) {
-         return this.pendingSince = null, this.call((() => this.memory.reserveAhead(hh)), bh)
+       afterAutoRetryFailed(mm) {
+         if (!this.deps.enabled) return;
+         if (null === mm) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
+         const {
+           joinFailure: xm
+         } = mm;
+         void 0 === xm ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === xm.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", xm.code) : this.deps.report("game_server_route", `cf_retry_failed:${xm.at}`, xm.code)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L359-L360` → after: `L800-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L800-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L800-L803) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L359-L360)

```diff
-       ballastOn() {
-         return null !== this.shedding
+       afterMatchmade(mm) {
+         if (!this.deps.enabled || null === this.aliasFailedAt) return;
+         const xm = (0, am.n)(um(mm));
+         this.deps.report("game_server_route", xm ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L362-L366` → after: `L805-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L805-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L805-L810) · [Before (L362-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L362-L366)

```diff
-       takeBallast(hh) {
-         if (!this.ballastOn() || null === this.joinReserveTaken) return null;
-         this.ballastCheckAt = hh + 1e3;
-         const bh = this.call((() => this.memory.takeBallast()), 0);
-         return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, bh), bh
+       async checkStalledJoin(mm, xm, Qm) {
+         const am = um(mm);
+         if (!this.deps.enabled || !this.checksJoinsTo(am) || !await this.deps.seatLegs.whenSlow(xm)) return null;
+         const Xm = this.deps.seatLegs.answered,
+           Om = await this.check(am);
+         return Qm() ? this.settle(Om) ? "blocked" : "reported" : "blocked" !== Om.outcome || xm.aborted || this.deps.seatLegs.answered !== Xm ? null : (this.settle(Om), "blocked")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L368-L370` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L812-L813) · [Before (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L368-L370)

```diff
-       stepForBallast(hh) {
-         const bh = this.reserveStep(oh, !1);
-         this.stopped || (bh ? 0 !== this.takeBallast(hh) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
+       afterAliasJoinLeft(mm) {
+         this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", mm)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L372-L373` → after: `L815-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L815-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L815-L829) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L372-L373)

```diff
-       takePressure() {
-         return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
+       afterJoined(mm) {
+         if (!this.deps.enabled) return;
+         this.aliasFailedAt = null;
+         const xm = um(mm),
+           Qm = (0, am.n)(xm);
+         if (!Qm && !(0, am.p)(xm)) return;
+         Qm && this.deps.report("game_server_route", "cf_join", 0);
+         const Xm = Qm || this.deps.random() < .01,
+           Om = this.deps.sampledPage && !this.directRttTimed;
+         if (!Xm && !Om) return;
+         this.directRttTimed = !0;
+         const nm = Qm ? (0, am.k)(xm) : xm;
+         this.deps.delay(2e4).then((async () => {
+           await this.reportRtt(nm, "direct", "direct_failed"), Xm && await this.reportRtt((0, am.h)(nm), "cf", "cf_failed")
+         }))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L375-L376` → after: `L831-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L831-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L831-L840) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L375-L376)

```diff
-       stopSteps(hh) {
-         this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${hh}: frames grow on demand from here`)
+       async afterAliasJoinFailed(mm, xm, Qm) {
+         var am;
+         let {
+           gameServerUnreachable: Xm,
+           joinFailure: Om
+         } = xm;
+         return void 0 === Om ? null : "refused" === Om.at ? (this.deps.report("game_server_route", "cf_join_refused", Om.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${Om.at}`, Om.code), null !== Qm && this.deps.report("game_server_route", "cf_failed_sinc … [truncated]
+           route: "direct",
+           until: this.deps.now() + 36e5
+         }), null))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L378` → after: `L842-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L842-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L842-L860) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L378)

```diff
-       shedFor(hh) {
+       checksJoinsTo(mm) {
+         return (0, am.p)(mm) && "direct" !== this.heldRoute()
+       }
+       settle(mm) {
+         let {
+           outcome: xm,
+           cfMs: Qm
+         } = mm;
+         return this.deps.report("game_server_route", xm, Qm), "blocked" === xm && (this.store({
+           route: "cloudflare",
+           until: this.deps.now() + 1728e5
+         }), !0)
+       }
+       async check(mm) {
+         const xm = this.probeHost((0, am.h)(mm));
+         if ("none" !== (await this.probeHost(mm)).answer) return {
+ ... (3 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L380-L396` → after: `L862-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L862-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L862-L873) · [Before (L380-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L380-L396)

```diff
-           shedding: bh
-         } = this;
-         if (null === bh) return;
-         this.pendingSince = null;
-         const Bh = this.call((() => bh.shed(hh)), null);
-         if (this.stopped) return;
-         if (null === Bh) return void(Wh(hh) && this.stopSteps("nothing is left to shed"));
-         this.sheds++, this.shedCap = Bh, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
-         const xh = "gcPressure" === hh ? ++this.gcSheds : this.sheds - this.gcSheds;
-         bh.report(hh, xh, this.details())
-       }
-       call(hh, bh) {
-         if (this.stopped) return bh;
-         try {
-           return hh()
-         } catch (Bh) {
- ... (1 more removed lines; see GitHub link above)
+           answer: Qm,
+           ms: Xm
+         } = await xm;
+         return "ours" !== Qm && "ipv6Refused" !== Qm ? {
+           outcome: "cf_unreachable",
+           cfMs: 0
+         } : "none" !== (await this.probeHost(mm)).answer ? {
+           outcome: "direct_reachable",
+           cfMs: Xm
+         } : {
+           outcome: "ipv6Refused" === Qm ? "blocked_ipv6" : "blocked",
+           cfMs: Xm
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L402-L403` → after: `L1127-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1127-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/172.js#L1127-L1128) · [Before (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/172.js#L402-L403)

```diff
-       const bh = (hh, bh) => `${hh}/${(0,xh.f)(bh)}`;
-       return `memory ${(0,xh.f)(hh.memoryBytes)} live ${(0,xh.f)(hh.liveBytes)} peak ${(0,xh.f)(hh.peakLiveBytes)} unused ${(0,xh.f)(hh.unusedBytes)} ceiling ${(0,xh.f)(hh.ceilingBytes)} MiB; grows upFront ${bh(hh.grows.upFront,hh.grownBytes.upFront)} ahead ${bh(hh.grows.ahead,hh … [truncated]
+       var xm, Qm;
+       return null !== (xm = null === (Qm = (0, am.j)(mm)) || void 0 === Qm ? void 0 : Qm.defaultListedVariation) && void 0 !== xm ? xm : mm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L6)

```diff
-   43426: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       getShaderKitDownloads: () => nh
+   10258: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm,
+       h: () => Xm,
+       i: () => Om
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L20` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/173.js#L10-L13) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/173.js#L8-L20)

```diff
-     var xh = Bh(10157);
-     const Vh = "low high ultra".split(" ");
- 
-     function kh(hh, bh) {
-       var Bh, xh;
-       const Vh = null !== (Bh = null === (xh = /^\/\/ ?(.*)$/m.exec(bh)) || void 0 === xh ? void 0 : xh[1]) && void 0 !== Bh ? Bh : "";
-       return {
-         name: hh,
-         fileName: hh,
-         detail: /^[^.]*\.?/.exec(Vh)[0],
-         blob: () => new Blob([bh], {
-           type: "text/plain"
-         })
+     var am = Qm(1123);
+     class Xm extends Error {
+       constructor(mm) {
+         super("The game server didn't answer in time"), this.leg = mm, this.name = "SeatRequestTimedOut"
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L23-L26` → after: `L16-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L16-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/173.js#L16-L64) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/173.js#L23-L26)

```diff
- 
-     function Oh(hh) {
-       const bh = Vh.indexOf(hh.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === bh ? Vh.length : bh
+     const Om = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+       add() {
+         this.count++;
+         for (const mm of this.waiting) mm()
+       }
+       remove() {
+         this.count--
+ ... (33 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L29-L30` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/173.js#L88-L89) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/173.js#L29-L30)

```diff
-     function vh(hh, bh) {
-       return hh.name.localeCompare(bh.name)
+     function cm(mm) {
+       return Math.floor(Xm * mm / Om)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L34-L72` → after: `L93-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L93-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/173.js#L93-L97) · [Before (L34-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/173.js#L34-L72)

```diff
-       const bh = new Map,
-         Bh = [];
-       for (const [xh, Oh] of hh) {
-         var Vh;
-         const hh = xh.indexOf("/");
-         if (-1 === hh) {
-           xh.endsWith(".wgsl") && Bh.push(kh(xh, Oh));
-           continue
-         }
-         const vh = xh.slice(0, hh),
-           Zh = null !== (Vh = bh.get(vh)) && void 0 !== Vh ? Vh : new Map;
-         Zh.set(xh.slice(hh + 1), Oh), bh.set(vh, Zh)
-       }
-       const Zh = [...bh].map((hh => {
-           let [bh, Bh] = hh;
-           return function(hh, bh) {
- ... (23 more removed lines; see GitHub link above)
+       const xm = ym(mm);
+       let Qm = am.g.maxChunkHorizAddDistance,
+         Xm = am.g.maxChunkVertAddDistance;
+       if (em(Qm + 1, Xm + 1) <= xm) return null;
+       for (; em(Qm + 1, Xm + 1) > xm && (Qm > 0 || Xm > 0);) Qm > Xm ? Qm-- : Xm--;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L74-L76` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/173.js#L99-L100) · [Before (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/173.js#L74-L76)

```diff
-         packs: Zh.filter((hh => !Rh(hh))).sort(((hh, bh) => nh(bh) - nh(hh) || vh(hh, bh))),
-         presets: Zh.filter(Rh).sort(((hh, bh) => Oh(hh) - Oh(bh) || vh(hh, bh))),
-         apiFiles: Bh
+         horizontal: Qm,
+         vertical: Xm
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L81-L82` → after: `L104-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L104-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/173.js#L104-L120) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/173.js#L81-L82)

```diff
-     function nh() {
-       return Zh(new Map(Rh.keys().filter((hh => hh.startsWith("./"))).sort().map((hh => [hh.slice(2), Rh(hh)]))))
+     function ym(mm) {
+       return mm - Math.floor(mm / 6)
+     }
+ 
+     function em(mm, xm) {
+       const Qm = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && xm >= 2 && mm >= 2.5,
+         am = Math.max(mm, xm);
+       let Xm = 0;
+       for (let Om = -am; Om <= am; Om++)
+         for (let nm = -am; nm <= am; nm++)
+           for (let gm = -am; gm <= am; gm++) Fm(mm, xm, Om, Qm && 1 === Math.abs(nm) ? 0 : nm, gm) && Xm++;
+       return Xm
+     }
+ 
+     function Fm(mm, xm, Qm, am, Xm) {
+       const Om = Qm * Qm + Xm * Xm;
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L85` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/173.js#L123) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/173.js#L85)

```diff
-   10157: (hh, bh, Bh) => {
+   42221: (mm, xm, Qm) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L87` → after: `L125-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L125-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/173.js#L125-L129) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/173.js#L87)

```diff
-       d: () => kh
+       b: () => Tm,
+       e: () => Zm,
+       g: () => tm,
+       j: () => om,
+       l: () => Fm
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L89-L95` → after: `L131-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L131-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/173.js#L131-L139) · [Before (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/173.js#L89-L95)

```diff
-     const xh = Array.from({
-       length: 256
-     }, ((hh, bh) => {
-       let Bh = bh;
-       for (let xh = 0; xh < 8; xh++) Bh = 1 & Bh ? 3988292384 ^ Bh >>> 1 : Bh >>> 1;
-       return Bh >>> 0
-     }));
+     var am = Qm(41929),
+       Xm = Qm(42212);
+     const Om = 64 * am.d,
+       nm = 40 * am.h,
+       gm = 36 * am.h,
+       Ym = 20 * am.h,
+       cm = 2 * am.h,
+       Km = 5 * am.h,
+       ym = 3 * am.h;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L98-L100` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/173.js#L142) · [Before (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/173.js#L98-L100)

```diff
-       let bh = 4294967295;
-       for (const Bh of hh) bh = xh[255 & (bh ^ Bh)] ^ bh >>> 8;
-       return (4294967295 ^ bh) >>> 0
+       return "footprint" !== mm && "gcPressure" !== mm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L104-L129` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/173.js#L146) · [Before (L104-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/173.js#L104-L129)

```diff
-       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const Bh = new TextEncoder,
-         xh = {
-           time: (kh = bh).getHours() << 11 | kh.getMinutes() << 5 | Math.floor(kh.getSeconds() / 2),
-           date: Math.max(1980, kh.getFullYear()) - 1980 << 9 | kh.getMonth() + 1 << 5 | kh.getDate()
-         };
-       var kh;
-       const Oh = [],
-         vh = [];
-       let Zh = 0;
-       for (const Th of hh) {
-         const hh = Bh.encode(Th.name),
-           bh = Bh.encode(Th.text),
-           kh = Vh(bh),
-           Rh = new DataView(new ArrayBuffer(30));
-         Rh.setUint32(0, 67324752, !0), Rh.setUint16(4, 20, !0), Rh.setUint16(6, 2048, !0), Rh.setUint16(8, 0, !0), Rh.setUint16(10, xh.time, !0), Rh.setUint16(12, xh.date, !0), Rh.setUint32(14, kh, !0), Rh.setUint32(18, bh.length, !0), Rh.setUint32(22, bh.length, !0), Rh.setUint1 … [truncated]
- ... (10 more removed lines; see GitHub link above)
+       return em(mm) ? "wasm memory was refused" : "gcPressure" === mm ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L131-L181` → after: `L148-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L148-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/173.js#L148-L152) · [Before (L131-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/173.js#L131-L181)

```diff
-   },
-   43428: (hh, bh, Bh) => {
-     var xh = {
-       "./bloxd-api.wgsl": 8333,
-       "./clouds/clouds.wgsl": 43434,
-       "./clouds/pack.json": 43440,
-       "./clouds/pack.wgsl": 43445,
-       "./crack/pack.json": 43448,
-       "./crack/pack.wgsl": 43450,
-       "./default/pack.json": 43452,
-       "./default/pack.wgsl": 8340,
-       "./dissolve/pack.json": 43456,
-       "./dissolve/pack.wgsl": 43463,
-       "./invert/pack.json": 43469,
-       "./invert/pack.wgsl": 43475,
-       "./preset_high/clouds.wgsl": 43483,
- ... (35 more removed lines; see GitHub link above)
+     const bm = 2 * am.h,
+       Vm = 4 * am.h,
+       Dm = 35 * am.h + bm + Vm,
+       um = 6.5 * am.h,
+       Pm = 132.5 * am.d;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L184-L185` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/173.js#L155-L156) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/173.js#L184-L185)

```diff
-       var bh = kh(hh);
-       return Bh(bh)
+       const xm = um + (0, Xm.m)(mm) + mm * Pm;
+       return Math.ceil((2 * Dm + xm) / Om) * Om
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L189-L191` → after: `L169-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L169-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/173.js#L169-L397) · [Before (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/173.js#L189-L191)

```diff
-       if (!Bh.o(xh, hh)) {
-         var bh = new Error("Cannot find module '" + hh + "'");
-         throw bh.code = "MODULE_NOT_FOUND", bh
+       return mm >= Xm.e ? Jm : Am
+     }
+     const km = 2 * Om;
+ 
+     function om(mm, xm, Qm) {
+       return mm + xm + km > Qm
+     }
+     const Sm = {
+       now: () => performance.now(),
+       requestIdle: "function" === typeof requestIdleCallback ? mm => {
+         requestIdleCallback(mm)
+       } : null
+     };
+     class Tm {
+       constructor(mm, xm, Qm) {
+         let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Sm;
+ ... (213 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L195-L329` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/173.js#L400-L404) · [Before (L195-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/173.js#L195-L329)

```diff
-     Vh.keys = function() {
-       return Object.keys(xh)
-     }, Vh.resolve = kh, hh.exports = Vh, Vh.id = 43428
-   },
-   43434: hh => {
-     hh.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
-   },
-   43440: hh => {
-     hh.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
-   },
-   43445: hh => {
-     hh.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
-   },
-   43448: hh => {
-     hh.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
-   },
- ... (119 more removed lines; see GitHub link above)
+ 
+     function rm(mm) {
+       const xm = (mm, xm) => `${mm}/${(0,am.l)(xm)}`;
+       return `memory ${(0,am.l)(mm.memoryBytes)} live ${(0,am.l)(mm.liveBytes)} peak ${(0,am.l)(mm.peakLiveBytes)} unused ${(0,am.l)(mm.unusedBytes)} ceiling ${(0,am.l)(mm.ceilingBytes)} MiB; grows upFront ${xm(mm.grows.upFront,mm.grownBytes.upFront)} ahead ${xm(mm.grows.ahead,mm … [truncated]
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4-L13` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L4-L6) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L4-L13)

```diff
-   42804: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Zh,
-       f: () => th,
-       g: () => nh,
-       j: () => vh,
-       n: () => oh,
-       p: () => Hh,
-       t: () => Oh,
-       u: () => Th
+   43437: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       getShaderKitDownloads: () => Km
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L15-L30` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L8-L9) · [Before (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L15-L30)

```diff
-     var xh = Bh(7411);
-     let Vh = !1;
-     const kh = new Set;
- 
-     function Oh(hh) {
-       if (hh !== Vh) {
-         Vh = hh;
-         for (const hh of kh) hh()
-       }
-     }
- 
-     function vh(hh) {
-       return kh.add(hh), () => {
-         kh.delete(hh)
-       }
-     }
+     var am = Qm(10268);
+     const Xm = "low high ultra".split(" ");
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L32-L130` → after: `L11-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L11-L19) · [Before (L32-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L32-L130)

```diff
-     function Zh() {
-       return Vh
-     }
-     const Rh = new Set;
- 
-     function nh() {
-       for (const hh of Rh) hh()
-     }
- 
-     function oh(hh) {
-       return Rh.add(hh), () => {
-         Rh.delete(hh)
-       }
-     }
-     let Wh = null;
- 
- ... (83 more removed lines; see GitHub link above)
+     function Om(mm, xm) {
+       var Qm, am;
+       const Xm = null !== (Qm = null === (am = /^\/\/ ?(.*)$/m.exec(xm)) || void 0 === am ? void 0 : am[1]) && void 0 !== Qm ? Qm : "";
+       return {
+         name: mm,
+         fileName: mm,
+         detail: /^[^.]*\.?/.exec(Xm)[0],
+         blob: () => new Blob([xm], {
+           type: "text/plain"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L142` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L25-L26) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L142)

```diff
-       return hh < 15 ? "<15" : hh < 30 ? "15-30" : hh < 50 ? "30-50" : "50+"
+       const xm = Xm.indexOf(mm.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === xm ? Xm.length : xm
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L145-L146` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L29-L30) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L145-L146)

```diff
-     function kh(hh) {
-       return Math.round(10 * hh) / 10
+     function gm(mm, xm) {
+       return mm.name.localeCompare(xm.name)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L156-L164` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L34-L36) · [Before (L156-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L156-L164)

```diff
-       if ("error" === hh.type) {
-         const {
-           error: bh,
-           filename: Bh
-         } = hh;
-         return bh instanceof Error && (Bh.startsWith(window.location.origin) || Bh.startsWith("wasm://"))
-       }
-       const bh = hh.reason;
-       if (bh instanceof Error) {
+       const xm = new Map,
+         Qm = [];
+       for (const [am, nm] of mm) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L166-L246` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L38-L41) · [Before (L166-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L166-L246)

```diff
-         const hh = `${bh.name}: ${bh.message}`;
-         return !(0, xh.o)(null !== (Bh = bh.stack) && void 0 !== Bh ? Bh : "") && !(0, xh.i)(hh) && !(0, xh.l)(hh)
-       }
-       return "string" === typeof bh && !(0, xh.i)(bh)
-     }
-   },
-   43263: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Jh
-     });
-     var xh = Bh(19),
-       Vh = Bh(2678),
-       kh = Bh(42727),
-       Oh = Bh(23),
-       vh = Bh(2129),
-       Zh = Bh(43268),
- ... (65 more removed lines; see GitHub link above)
+         const mm = am.indexOf("/");
+         if (-1 === mm) {
+           am.endsWith(".wgsl") && Qm.push(Om(am, nm));
+           continue
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L248-L370` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L43-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L43-L67) · [Before (L248-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L248-L370)

```diff
-         return !1
-       }
-       listen(hh, bh) {
-         this.doc = bh, this.typingTarget = bh.activeElement, this.typing = this.source.isTyping(bh.activeElement), this.pointerLocked = null !== bh.pointerLockElement;
-         const Bh = {
-           capture: !0,
-           passive: !0
-         };
-         hh.addEventListener("keydown", (hh => {
-           this.updateTyping(Yh(hh)), hh.isComposing || this.typing || this.keyDown(hh.code, hh.altKey || hh.ctrlKey || hh.metaKey)
-         }), Bh), hh.addEventListener("keyup", (hh => {
-           this.typing || ("MetaLeft" === hh.code || "MetaRight" === hh.code ? this.releaseAll() : this.keyUp((0, Xh.f)(hh.code)))
-         }), Bh);
-         const xh = hh => {
-           if ("pointerdown" === hh.type ? this.pointersDown.set(hh.pointerId, this.source.now()) : "pointerup" === hh.type && this.pointersDown.delete(hh.pointerId), "mouse" === hh.pointerType && hh.isTrusted) {
-             const bh = ("pointerdown" === hh.type || 0 !== this.gameButtons) && this.source.isOnGame(Yh(hh));
- ... (107 more removed lines; see GitHub link above)
+         const gm = am.slice(0, mm),
+           Ym = null !== (Xm = xm.get(gm)) && void 0 !== Xm ? Xm : new Map;
+         Ym.set(am.slice(mm + 1), nm), xm.set(gm, Ym)
+       }
+       const Ym = [...xm].map((mm => {
+           let [xm, Qm] = mm;
+           return function(mm, xm) {
+             var Qm;
+             const Xm = xm.get("pack.json");
+             return {
+               name: Xm && null !== (Qm = JSON.parse(Xm).name) && void 0 !== Qm ? Qm : mm,
+               fileName: `${mm}.zip`,
+               detail: [...xm.keys()].join(", "),
+               blob: () => {
+                 const Qm = (0, am.c)([...xm].map((xm => {
+                   let [Qm, am] = xm;
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L372-L380` → after: `L69-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L69-L76) · [Before (L372-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L372-L380)

```diff
-           }
-           return {
-             bound: Bh,
-             actionBits: xh
-           }
-         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
-       }
-       updateTyping(hh) {
-         this.typingTarget = hh, this.setTyping(this.source.isTyping(hh))
+           }(xm, Qm)
+         })),
+         cm = mm => /^preset_/.test(mm.fileName),
+         Km = mm => Number(/^default\.zip$/.test(mm.fileName));
+       return {
+         packs: Ym.filter((mm => !cm(mm))).sort(((mm, xm) => Km(xm) - Km(mm) || gm(mm, xm))),
+         presets: Ym.filter(cm).sort(((mm, xm) => nm(mm) - nm(xm) || gm(mm, xm))),
+         apiFiles: Qm
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L412-L429` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L82) · [Before (L412-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L412-L429)

```diff
-       return null === dh && "0" !== String(th.e.getItem(Lh)) && (dh = new ih({
-         isInPlay: () => "inGame" === xh.d.get("gameState") && !(0, vh.t)() && !(0, kh.c)() && !(0, Th.e)(),
-         isTyping: Rh.f,
-         getBindings: () => ({
-           ...Hh.A,
-           customButtons: Ih(),
-           pageKeys: (0, Zh.h)()
-         }),
-         ignoredActions: ph,
-         onBindingsChanged: hh => {
-           Oh.i.subscribe("customBindingsChanged", hh), Vh.c.subscribe("customButtons", hh), Vh.c.subscribeReset(hh), (0, Zh.k)(hh)
-         },
-         onPlayStateChanged: hh => {
-           (0, Rh.j)(hh), (0, kh.g)(hh), (0, vh.D)(hh), Oh.i.subscribe("appManagerUpdated|gameState", hh)
-         },
-         isOnGame: hh => hh instanceof Element && (0, oh.n)(hh) && !(0, Wh.l)(hh),
- ... (2 more removed lines; see GitHub link above)
+       return Ym(new Map(cm.keys().filter((mm => mm.startsWith("./"))).sort().map((mm => [mm.slice(2), cm(mm)]))))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L432` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L85) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L432)

```diff
-   43268: (hh, bh, Bh) => {
+   10268: (mm, xm, Qm) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L434-L436` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L87) · [Before (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L434-L436)

```diff
-       d: () => Oh,
-       h: () => vh,
-       k: () => Zh
+       c: () => Om
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L438-L443` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L89-L95) · [Before (L438-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L438-L443)

```diff
-     const xh = new Map,
-       Vh = [];
- 
-     function kh() {
-       for (const hh of Vh) hh()
-     }
+     const am = Array.from({
+       length: 256
+     }, ((mm, xm) => {
+       let Qm = xm;
+       for (let am = 0; am < 8; am++) Qm = 1 & Qm ? 3988292384 ^ Qm >>> 1 : Qm >>> 1;
+       return Qm >>> 0
+     }));
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L446-L454` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L98-L100) · [Before (L446-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L446-L454)

```diff
-       var bh;
-       return xh.set(hh, (null !== (bh = xh.get(hh)) && void 0 !== bh ? bh : 0) + 1), kh(), () => {
-         const bh = xh.get(hh) - 1;
-         0 === bh ? xh.delete(hh) : xh.set(hh, bh), kh()
-       }
-     }
- 
-     function vh() {
-       return [...xh.keys()]
+       let xm = 4294967295;
+       for (const Qm of mm) xm = am[255 & (xm ^ Qm)] ^ xm >>> 8;
+       return (4294967295 ^ xm) >>> 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L458` → after: `L104-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L104-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L104-L129) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L458)

```diff
-       Vh.push(hh)
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
+       const Qm = new TextEncoder,
+         am = {
+           time: (Om = xm).getHours() << 11 | Om.getMinutes() << 5 | Math.floor(Om.getSeconds() / 2),
+           date: Math.max(1980, Om.getFullYear()) - 1980 << 9 | Om.getMonth() + 1 << 5 | Om.getDate()
+         };
+       var Om;
+       const nm = [],
+         gm = [];
+       let Ym = 0;
+       for (const Fm of mm) {
+         const mm = Qm.encode(Fm.name),
+           xm = Qm.encode(Fm.text),
+           Om = Xm(xm),
+           cm = new DataView(new ArrayBuffer(30));
+         cm.setUint32(0, 67324752, !0), cm.setUint16(4, 20, !0), cm.setUint16(6, 2048, !0), cm.setUint16(8, 0, !0), cm.setUint16(10, am.time, !0), cm.setUint16(12, am.date, !0), cm.setUint32(14, Om, !0), cm.setUint32(18, xm.length, !0), cm.setUint32(22, xm.length, !0), cm.setUint1 … [truncated]
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L461-L476` → after: `L132-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L132-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L132-L180) · [Before (L461-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L461-L476)

```diff
-   43273: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => th,
-       g: () => fh,
-       k: () => Xh,
-       o: () => nh,
-       p: () => Hh,
-       s: () => Wh,
-       v: () => Rh,
-       w: () => Th,
-       y: () => oh
-     });
-     var xh = Bh(41996);
-     const Vh = {
-       memoryBytes: () => 0,
-       busy: () => !1
+   43444: (mm, xm, Qm) => {
+     var am = {
+       "./bloxd-api.wgsl": 8479,
+       "./clouds/clouds.wgsl": 43448,
+       "./clouds/pack.json": 43456,
+       "./clouds/pack.wgsl": 43463,
+       "./crack/pack.json": 43465,
+       "./crack/pack.wgsl": 43474,
+       "./default/pack.json": 43481,
+       "./default/pack.wgsl": 8485,
+       "./dissolve/pack.json": 43488,
+       "./dissolve/pack.wgsl": 43495,
+       "./invert/pack.json": 43499,
+       "./invert/pack.wgsl": 43501,
+       "./preset_high/clouds.wgsl": 43507,
+       "./preset_high/common.wgsl": 43514,
+ ... (33 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L484-L488` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L184-L185) · [Before (L484-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L484-L488)

```diff
-       kh = hh
-     }
- 
-     function nh() {
-       return kh
+       var xm = Om(mm);
+       return Qm(xm)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L492-L516` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L189-L191) · [Before (L492-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L492-L516)

```diff
-       Oh = hh, Zh = null === hh ? Vh : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vh
-     }
- 
-     function Wh() {
-       return Oh
-     }
- 
-     function Th(hh) {
-       vh = hh
-     }
- 
-     function Hh() {
-       return vh
-     }
- 
-     function th() {
- ... (9 more removed lines; see GitHub link above)
+       if (!Qm.o(am, mm)) {
+         var xm = new Error("Cannot find module '" + mm + "'");
+         throw xm.code = "MODULE_NOT_FOUND", xm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L519-L523` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L195-L197) · [Before (L519-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L519-L523)

```diff
- 
-     function Xh() {
-       var hh, bh;
-       return fh(null !== (hh = null === (bh = Oh) || void 0 === bh ? void 0 : bh.recorder.current) && void 0 !== hh ? hh : null, Zh.busy(), Zh.memoryBytes())
-     }
+     Xm.keys = function() {
+       return Object.keys(am)
+     }, Xm.resolve = Om, mm.exports = Xm, Xm.id = 43444
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L525-L536` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L199-L200) · [Before (L525-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L525-L536)

```diff
-   41996: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => xh,
-       c: () => Vh,
-       f: () => kh
-     });
-     const xh = 1024,
-       Vh = 1024 * xh;
- 
-     function kh(hh) {
-       return (hh / Vh).toFixed(1)
-     }
+   43448: mm => {
+     mm.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L538-L558` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L202-L203) · [Before (L538-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L538-L558)

```diff
-   10172: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => xh,
-       h: () => kh,
-       i: () => Vh,
-       k: () => Oh,
-       n: () => Zh,
-       q: () => vh
-     });
-     const xh = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
-       Vh = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
-       kh = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
-       Oh = 3;
- 
-     function vh(hh) {
-       return void 0 === hh ? -1 : Vh.indexOf(hh)
- ... (5 more removed lines; see GitHub link above)
+   43456: mm => {
+     mm.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L560-L589` → after: `L205-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L205-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/174.js#L205-L329) · [Before (L560-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/174.js#L560-L589)

```diff
-   10179: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => xh,
-       f: () => kh,
-       j: () => vh,
-       n: () => Rh
-     });
-     const xh = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((hh => `Key${hh}`)), ...Array.from({
-         length: 10
-       }, ((hh, bh) => `Digit${bh}`)), ...Array.from({
-         length: 12
-       }, ((hh, bh) => `F${bh+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((hh, bh) => `Numpad${bh}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       Vh = new Map(xh.map(((hh, bh) => [hh, bh])));
- 
- ... (14 more removed lines; see GitHub link above)
+   43463: mm => {
+     mm.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
+   },
+   43465: mm => {
+     mm.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
+   },
+   43474: mm => {
+     mm.exports = "// Blocks randomly crack along edges in textures, mostly near the camera.\n\nconst MIN_DARKEN = 0.2;     // The least a block's cracks darken; 0 is none.\nconst MAX_DARKEN = 0.8;     // The most a block's cracks darken; 1 is black.\nconst MIN_THRESHOLD = 0.01; / … [truncated]
+   },
+   43481: mm => {
+     mm.exports = '{ "apiVersion": 5, "name": "Default", "author": "Bloxd" }\n'
+   },
+   43488: mm => {
+     mm.exports = '{ "apiVersion": 5, "name": "Dissolve", "author": "Bloxd" }\n'
+   },
+   43495: mm => {
+ ... (109 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L4-L6)

```diff
-   44304: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       default: () => Kb
+   42728: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Ym,
+       d: () => Vm,
+       g: () => Km,
+       i: () => gm,
+       m: () => ym,
+       n: () => bm,
+       p: () => nm,
+       t: () => Fm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L59` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L15-L17) · [Before (L8-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L8-L59)

```diff
-     Bh(8482), Bh(10190), Bh(10205);
-     var xh = Bh(52),
-       Vh = Bh(1467),
-       kh = Bh(8411),
-       Oh = Bh(1835),
-       vh = Bh(1937),
-       Zh = Bh(1974),
-       Rh = Bh(1924),
-       nh = Bh(2007),
-       oh = Bh(10226),
-       Wh = Bh(10229),
-       Th = Bh(7804),
-       Hh = Bh(10251),
-       th = Bh(1546),
-       fh = Bh(1806),
-       Xh = Bh(1388),
- ... (36 more removed lines; see GitHub link above)
+     var am = Qm(1557);
+     let Xm = !1;
+     const Om = new Set;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L62-L77` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L20-L23) · [Before (L62-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L62-L77)

```diff
-       let {
-         names: bh,
-         assets: Bh,
-         picked: xh,
-         onPick: Vh
-       } = hh;
-       const kh = (0, Yh.b)();
-       return (0, ph.jsx)("div", {
-         className: "CreatorProductIconGrid",
-         children: (kh ? bh : bh.slice(0, dh)).map((hh => (0, ph.jsx)(Ih, {
-           name: hh,
-           assets: Bh,
-           picked: hh === xh,
-           onPick: Vh
-         }, hh)))
-       })
+       if (mm !== Xm) {
+         Xm = mm;
+         for (const mm of Om) mm()
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L81-L128` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L27-L29) · [Before (L81-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L81-L128)

```diff
-       let {
-         picked: bh,
-         assets: Bh,
-         onPick: kh
-       } = hh;
-       const {
-         t: Oh
-       } = (0, Vh.D)(), [vh, Zh] = (0, xh.useState)((() => (0, lh.j)(bh) ? "symbols" : "items")), [Rh, nh] = (0, xh.useState)(""), oh = (0, Lh.j)(Rh), Wh = "" !== oh, {
-         shown: Th,
-         total: Hh
-       } = (0, xh.useMemo)((() => (0, Lh.c)(vh, oh)), [vh, oh]), th = (0, xh.useMemo)((() => [{
-         value: "items",
-         label: Oh("creatorMonetise:iconKind_items")
-       }, {
-         value: "symbols",
-         label: Oh("creatorMonetise:iconKind_symbols")
- ... (32 more removed lines; see GitHub link above)
+       return Om.add(mm), () => {
+         Om.delete(mm)
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L137-L166` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L32-L33) · [Before (L137-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L137-L166)

```diff
-     function zh(hh) {
-       let {
-         code: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, Vh.D)(), [kh, vh] = (0, qh.k)(), Zh = (0, xh.useRef)(null), Rh = Bh(kh ? "general:copied" : "general:copy");
-       return (0, ph.jsxs)("div", {
-         className: "CodeSnippet",
-         children: [(0, ph.jsx)("pre", {
-           ref: Zh,
-           className: "CodeSnippetText",
-           children: bh
-         }), (0, ph.jsx)("button", {
-           type: "button",
-           className: wh()("CodeSnippetCopy", {
- ... (14 more removed lines; see GitHub link above)
+     function Ym() {
+       return Xm
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L168-L180` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L35) · [Before (L168-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L168-L180)

```diff
-     var ch = Bh(10199);
-     const Dh = {
-       product: {
-         promptMethod: "api.promptProductPurchase",
-         callback: "onPlayerProductPurchased = (playerId, productId, promptId, isTest) => {",
-         idParam: "productId"
-       },
-       membership: {
-         promptMethod: "api.promptMembershipPurchase",
-         callback: "onPlayerMembershipChanged = (playerId, membershipId, isActive, isTest) => {",
-         idParam: "membershipId"
-       }
-     };
+     const cm = new Set;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L182-L189` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L37-L38) · [Before (L182-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L182-L189)

```diff
-     function jh(hh, bh, Bh) {
-       const xh = JSON.stringify(bh),
-         {
-           promptMethod: Vh,
-           callback: kh,
-           idParam: Oh
-         } = Dh[hh];
-       return [`// ${Bh.prompt}`, `// ${Vh}(playerId, ${xh})`, "", kh, `\tif (${Oh} === ${xh}) {`, `\t\t// ${Bh.grant}`, "\t}", "}"].join("\n")
+     function Km() {
+       for (const mm of cm) mm()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L193-L218` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L42-L44) · [Before (L193-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L193-L218)

```diff
-       let {
-         kind: bh,
-         sku: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, Vh.D)();
-       return (0, ph.jsxs)(ph.Fragment, {
-         children: [(0, ph.jsx)(zh, {
-           code: jh(bh, Bh, {
-             prompt: xh(`creatorMonetise:codePrompt_${bh}`),
-             grant: xh(`creatorMonetise:codeGrant_${bh}`)
-           })
-         }), (0, ph.jsxs)("a", {
-           className: "StudioMonetiseLink StudioMonetiseArrowLink",
-           href: ch.j,
- ... (10 more removed lines; see GitHub link above)
+       return cm.add(mm), () => {
+         cm.delete(mm)
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L220-L221` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L46) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L220-L221)

```diff
-     var Gh = Bh(10501),
-       yh = Bh(10464);
+     let em = null;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L224-L356` → after: `L49-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L49-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L49-L88) · [Before (L224-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L224-L356)

```diff
-       let {
-         kind: bh,
-         product: Bh,
-         statusAction: kh,
-         form: vh,
-         assets: Zh,
-         skuFollowsName: nh,
-         iconFollowsName: oh,
-         showCode: Wh,
-         problemOf: Th,
-         update: th,
-         showProblem: fh,
-         onSkuTyped: Xh,
-         onPickIcon: Kh
-       } = hh;
-       const {
- ... (117 more removed lines; see GitHub link above)
+       em = mm
+     }
+ 
+     function bm() {
+       null !== em ? em() : console.warn("Chat button tapped with no chat box mounted")
+     }
+ 
+     function Vm() {
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return Xm || (0, am.g)(mm)
+     }
+   },
+   13519: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm,
+       f: () => Om
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L360-L390` → after: `L92-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L92-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L92-L130) · [Before (L360-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L360-L390)

```diff
-       let {
-         kind: bh,
-         price: Bh,
-         locked: xh,
-         problem: kh,
-         onChange: Oh,
-         onBlur: vh
-       } = hh;
-       const {
-         t: Zh
-       } = (0, Vh.D)();
-       return (0, ph.jsx)(Nh.c, {
-         label: Zh(`creatorMonetise:priceLabel_${bh}`),
-         caption: Zh(xh ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${bh}`, ah.i),
-         problem: kh,
-         children: (0, ph.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+       Xm.push(mm)
+     }
+   },
+   43283: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+     });
+     class am {
+       constructor(mm) {
+         this.events = mm, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
+       }
+       addSample(mm, xm) {
+         if (null === mm) return this.recent.length = 0, void this.endEpisode(xm);
+         if (this.sampleSum += mm, this.sampleCount++, this.recent.push(mm), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, mm), this.episode.sum += mm, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const Qm = function(mm) {
+           let xm = 0;
+ ... (23 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L392` → after: `L132-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L132-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L132-L142) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L392)

```diff
-       })
+       }
+       getTags() {
+         return null === this.minWindowAvg ? null : {
+           fps_min_bucket: Xm(this.minWindowAvg),
+           fps_avg_bucket: Xm(this.sampleSum / this.sampleCount)
+         }
+       }
+     }
+ 
+     function Xm(mm) {
+       return mm < 15 ? "<15" : mm < 30 ? "15-30" : mm < 50 ? "30-50" : "50+"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L399-L414` → after: `L146-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L146-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L146-L218) · [Before (L399-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L399-L414)

```diff
-       let {
-         kind: bh,
-         game: Bh,
-         product: kh,
-         assets: Oh,
-         onSaved: vh,
-         close: Zh
-       } = hh;
-       const {
-         t: nh
-       } = (0, Vh.D)(), {
-         userContext: oh
-       } = (0, Xh.e)(), Wh = null === kh, [Th, Hh] = (0, xh.useState)((() => null === kh ? (0, ah.A)(bh) : (0, ah.e)(kh))), [th, mh] = (0, xh.useState)(new Set), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(!1), [Yh, Qh] = (0, xh.useState)(!1), [dh, Ih] = (0, xh.us … [truncated]
-       (0, xh.useEffect)((() => {
-         if (Wh) return (0, Kh.h)((() => {
-           (0, Lh.f)()
+       return Math.round(10 * mm) / 10
+     }
+   },
+   43254: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Xm
+     });
+     var am = Qm(1629);
+ 
+     function Xm(mm) {
+       if ("error" === mm.type) {
+         const {
+           error: xm,
+           filename: Qm
+         } = mm;
+         return xm instanceof Error && (Qm.startsWith(window.location.origin) || Qm.startsWith("wasm://"))
+ ... (57 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L416-L499` → after: `L220-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L220-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L220-L246) · [Before (L416-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L416-L499)

```diff
-       }), [Wh]);
-       const sh = (0, ah.j)(bh, Th, Wh ? Bh.products : null),
-         qh = Object.keys(sh).length > 0,
-         zh = (0, ah.v)(kh, Th),
-         ch = hh => {
-           Fh(null), Hh((bh => ({
-             ...bh,
-             ...hh
-           })))
-         },
-         Dh = hh => {
-           vh(hh), Zh()
-         },
-         jh = hh => {
-           Nh(!0), Fh(null), (0, Mh.H)(oh, {
-             schematicId: Bh.schematicId,
- ... (68 more removed lines; see GitHub link above)
+       }
+       onKey(mm) {
+         return Sm(this.keyListeners, mm)
+       }
+       onUnboundKey(mm) {
+         return this.onKey(((xm, Qm, am, Xm, Om, nm) => {
+           Qm && Xm && !am && mm(xm, nm)
+         }))
+       }
+       onActions(mm) {
+         return Sm(this.actionsListeners, mm)
+       }
+       onPointerLock(mm) {
+         return Sm(this.pointerLockListeners, mm)
+       }
+       getActionBits() {
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L501-L511` → after: `L248-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L248-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L248-L264) · [Before (L501-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L501-L511)

```diff
-       }) : (0, ph.jsxs)(fh.h, {
-         close: Zh,
-         className: "CreatorProductEditor",
-         title: Ch ? "creatorMonetise:iconTitle" : uh,
-         padStartsOn: "content",
-         confirm: Ch ? void 0 : {
-           text: "creatorMonetise:sendForReview",
-           disabled: zh || Jh,
-           loading: Jh,
-           onClick: () => {
-             qh ? mh(new Set(Object.keys(sh))) : jh((0, ah.k)(Th))
+         return !1
+       }
+       listen(mm, xm) {
+         this.doc = xm, this.typingTarget = xm.activeElement, this.typing = this.source.isTyping(xm.activeElement), this.pointerLocked = null !== xm.pointerLockElement;
+         const Qm = {
+           capture: !0,
+           passive: !0
+         };
+         mm.addEventListener("keydown", (mm => {
+           this.updateTyping(om(mm)), mm.isComposing || this.typing || this.keyDown(mm.code, mm.altKey || mm.ctrlKey || mm.metaKey)
+         }), Qm), mm.addEventListener("keyup", (mm => {
+           this.typing || ("MetaLeft" === mm.code || "MetaRight" === mm.code ? this.releaseAll() : this.keyUp((0, um.e)(mm.code)))
+         }), Qm);
+         const am = mm => {
+           if ("pointerdown" === mm.type ? this.pointersDown.set(mm.pointerId, this.source.now()) : "pointerup" === mm.type && this.pointersDown.delete(mm.pointerId), "mouse" === mm.pointerType && mm.isTrusted) {
+             const xm = ("pointerdown" === mm.type || 0 !== this.gameButtons) && this.source.isOnGame(om(mm));
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L513-L517` → after: `L266-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L266-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L266-L282) · [Before (L513-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L513-L517)

```diff
-         },
-         cancel: Ch ? {
-           text: "general:back",
-           onClick: () => {
-             ih(!1)
+         };
+         mm.addEventListener("pointerdown", am, Qm), mm.addEventListener("pointermove", am, Qm), mm.addEventListener("pointerup", am, Qm), mm.addEventListener("pointercancel", (mm => {
+           this.pointersDown.delete(mm.pointerId)
+         }), Qm), mm.addEventListener("focusin", (mm => {
+           this.updateTyping(om(mm))
+         }), Qm), mm.addEventListener("focusout", (mm => {
+           this.updateTyping(mm.relatedTarget)
+         }), Qm), mm.addEventListener("blur", (xm => {
+           xm.target === mm && this.releaseAll()
+         }), Qm), xm.addEventListener("visibilitychange", (() => {
+           xm.hidden && this.releaseAll()
+         })), xm.addEventListener("pointerlockchange", (() => {
+           const mm = null !== xm.pointerLockElement;
+           if (mm !== this.pointerLocked) {
+             this.pointerLocked = mm;
+             const xm = this.source.now();
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L519-L530` → after: `L284-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L284-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L284-L350) · [Before (L519-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L519-L530)

```diff
-         } : {
-           text: "general:cancel",
-           onClick: Zh
-         },
-         footer: rh,
-         children: [Ch && (0, ph.jsx)(Sh, {
-           picked: Th.icon,
-           assets: Oh,
-           onPick: hh => {
-             ch({
-               icon: hh
-             }), Qh(!0), ih(!1)
+         }))
+       }
+       keyDown(mm, xm) {
+         const Qm = (0, um.e)(mm);
+         if (0 === this.held[Qm]) {
+           const mm = this.source.now();
+           this.press(Qm, xm, mm) && this.updateActionBits(mm)
+         }
+       }
+       keyUp(mm) {
+         const xm = this.source.now();
+         this.release(mm, xm) && this.updateActionBits(xm)
+       }
+       setMouseButtons(mm, xm, Qm) {
+         const am = mm ^ this.mouseButtons;
+         if (0 === am) return;
+ ... (51 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L532-L554` → after: `L352-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L352-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L352-L375) · [Before (L532-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L532-L554)

```diff
-         }), !Ch && (0, ph.jsx)(Ph, {
-           kind: bh,
-           product: kh,
-           statusAction: Eh,
-           form: Th,
-           assets: Oh,
-           skuFollowsName: Wh && !wh,
-           iconFollowsName: Wh && !Yh,
-           showCode: void 0 === sh.sku,
-           problemOf: hh => {
-             if ((null === gh || void 0 === gh ? void 0 : gh.field) === hh) return nh(gh.key, ah.i);
-             const bh = th.has(hh) ? sh[hh] : void 0;
-             return void 0 === bh ? null : nh(bh, ah.i)
-           },
-           update: ch,
-           showProblem: hh => {
- ... (7 more removed lines; see GitHub link above)
+         }
+         if (xm !== this.actionBits) {
+           this.actionBits = xm, this.lastRecordMs = Math.max(this.lastRecordMs, mm);
+           for (const Qm of this.actionsListeners) Qm(xm, mm)
+         }
+       }
+       getKeyTable() {
+         return this.keyTable ??= function(mm, xm) {
+           const Qm = new Uint8Array(um.d.length),
+             am = new Uint16Array(um.d.length);
+           Qm[0] = 1;
+           for (const Xm of Jm) Qm[(0, um.e)(Xm)] = 1;
+           for (const [Xm, Om] of Object.entries(mm)) {
+             if (xm.has(Xm)) continue;
+             const mm = Am[Xm],
+               nm = void 0 === mm ? 0 : (0, um.g)(mm);
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L556-L557` → after: `L377-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L377-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L377-L389) · [Before (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L556-L557)

```diff
-         })]
-       })
+         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
+       }
+       updateTyping(mm) {
+         this.typingTarget = mm, this.setTyping(this.source.isTyping(mm))
+       }
+       setTyping(mm) {
+         mm && !this.typing ? (this.typing = !0, this.releaseAll()) : !mm && this.typing && this.playStateChanged(), this.typing = mm
+       }
+       emit(mm, xm, Qm, am, Xm, Om) {
+         const nm = um.d[mm];
+         this.lastRecordMs = Math.max(this.lastRecordMs, Om);
+         for (const gm of this.keyListeners) gm(nm, xm, Qm, am, Xm, Om)
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L564-L590` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L393-L394) · [Before (L564-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L564-L590)

```diff
-       let {
-         kS: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, Vh.D)(), xh = (0, uh.l)();
-       return (0, ph.jsxs)(th.c, {
-         level: 2,
-         surface: "card",
-         className: "CreatorProductEmpty",
-         children: [(0, ph.jsx)("ol", {
-           className: "CreatorProductEmptySteps",
-           children: bb.map(((hh, bh) => (0, ph.jsxs)("li", {
-             children: [(0, ph.jsx)("span", {
-               className: "CreatorProductEmptyStepNumber",
-               children: bh + 1
- ... (11 more removed lines; see GitHub link above)
+       var xm;
+       return null !== (xm = mm.composedPath()[0]) && void 0 !== xm ? xm : mm.target
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L593` → after: `L397-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L397-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L397-L406) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L593)

```diff
-     function xb(hh) {
+     function Sm(mm, xm) {
+       return mm.push(xm), () => {
+         const Qm = mm.indexOf(xm); - 1 !== Qm && mm.splice(Qm, 1)
+       }
+     }
+     const Tm = "replayInput",
+       rm = new Set([...bm.D, ...bm.j].filter((mm => "replayViewerOpen" !== mm && "toggleFreeCam" !== mm)));
+     let dm = null;
+ 
+     function sm() {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L595-L669` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L408) · [Before (L595-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L595-L669)

```diff
-       let {
-         kind: Bh,
-         game: kh,
-         countBySku: vh,
-         assets: Zh,
-         canEdit: nh,
-         isDeveloper: oh,
-         onProduct: Wh,
-         onDeleted: Th
-       } = hh;
-       const {
-         t: th
-       } = (0, Vh.D)(), fh = (0, uh.l)(), [Xh, Kh] = (0, xh.useState)(void 0), mh = (0, xh.useMemo)((() => (0, Ah.z)(kh.products.filter((hh => hh.kind === Bh)))), [kh.products, Bh]), wh = mh.filter((hh => "approved" === hh.status || "pendingReview" === hh.status)).length >= Hh.v[B … [truncated]
-         Kh(hh)
-       }), []), ih = (0, xh.useCallback)((() => {
-         Kh(null)
- ... (59 more removed lines; see GitHub link above)
+       return (null !== (mm = Xm.d.get("customButtons")) && void 0 !== mm ? mm : []).filter(Km.f).map((mm => mm.keycode))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L695-L707` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L411-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L411-L418) · [Before (L695-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L695-L707)

```diff
-     function Rb(hh) {
-       let {
-         label: bh,
-         icon: Bh,
-         value: xh,
-         lead: Vh
-       } = hh;
-       return (0, ph.jsxs)(th.c, {
-         level: 2,
-         surface: "card",
-         as: "li",
-         className: wh()("StudioMonetiseSalesStat", {
-           StudioMonetiseSalesStatLead: Vh
+     function Gm() {
+       return null === dm && "0" !== String(Vm.f.getItem(Tm)) && (dm = new km({
+         isInPlay: () => "inGame" === am.e.get("gameState") && !(0, gm.s)() && !(0, Om.b)() && !(0, Fm.e)(),
+         isTyping: cm.d,
+         getBindings: () => ({
+           ...bm.t,
+           customButtons: sm(),
+           pageKeys: (0, Ym.e)()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L709-L716` → after: `L420-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L420-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L420-L442) · [Before (L709-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L709-L716)

```diff
-         children: [(0, ph.jsxs)("span", {
-           className: "StudioMonetiseSalesStatLabel",
-           children: [Bh, bh]
-         }), (0, ph.jsx)("span", {
-           className: "StudioMonetiseSalesStatValue",
-           children: xh
-         })]
-       })
+         ignoredActions: rm,
+         onBindingsChanged: mm => {
+           nm.k.subscribe("customBindingsChanged", mm), Xm.d.subscribe("customButtons", mm), Xm.d.subscribeReset(mm), (0, Ym.f)(mm)
+         },
+         onPlayStateChanged: mm => {
+           (0, cm.i)(mm), (0, Om.h)(mm), (0, gm.E)(mm), nm.k.subscribe("appManagerUpdated|gameState", mm)
+         },
+         isOnGame: mm => mm instanceof Element && (0, ym.q)(mm) && !(0, em.g)(mm),
+         now: Dm.b
+       }), dm.listen(window, document)), dm
+     }
+   },
+   43266: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm,
+       e: () => gm,
+ ... (7 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L720-L781` → after: `L446-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L446-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L446-L450) · [Before (L720-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L720-L781)

```diff
-       let {
-         state: bh,
-         hasApproved: Bh,
-         earnings: xh
-       } = hh;
-       const {
-         t: kh
-       } = (0, Vh.D)(), vh = "loaded" === bh.status && (bh.data.superGems > 0 || bh.data.bySku.length > 0);
-       return Bh || vh || "error" === bh.status ? (0, ph.jsxs)("section", {
-         className: "StudioMonetiseSection StudioMonetiseSales",
-         children: [(0, ph.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, ph.jsx)(Oh.b, {
-             name: "coins"
-           }), kh("creatorMonetise:salesTitle")]
-         }), (0, ph.jsx)("ul", {
- ... (46 more removed lines; see GitHub link above)
+       var xm;
+       return am.set(mm, (null !== (xm = am.get(mm)) && void 0 !== xm ? xm : 0) + 1), Om(), () => {
+         const xm = am.get(mm) - 1;
+         0 === xm ? am.delete(mm) : am.set(mm, xm), Om()
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L785-L819` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L453-L454) · [Before (L785-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L785-L819)

```diff
-     function Wb(hh) {
-       let {
-         status: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, Vh.D)(), [kh, vh] = (0, xh.useState)(!1), Zh = (0, uh.l)(), Wh = (0, Th.v)(bh, !Zh).canAccept, Hh = (0, ph.jsxs)(ph.Fragment, {
-         children: [(0, ph.jsx)(Oh.b, {
-           name: Th.s.icon
-         }), Bh(Th.s.labelKey)]
-       });
-       return (0, ph.jsxs)("div", {
-         className: "StudioGameMonetiseEnable",
-         children: [(0, ph.jsx)("p", {
-           children: Bh(null !== bh.agreement ? "creatorMonetise:reacceptLine" : Th.s.lineKey)
-         }), Wh && (0, ph.jsx)(Rh.l, {
- ... (19 more removed lines; see GitHub link above)
+     function gm() {
+       return [...am.keys()]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L823-L899` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L458) · [Before (L823-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L823-L899)

```diff
-       let {
-         schematicId: bh,
-         gameName: Bh,
-         published: Zh,
-         earnings: Rh,
-         isOwner: nh,
-         isDeveloper: oh,
-         load: Wh
-       } = hh;
-       const {
-         t: Th
-       } = (0, Vh.D)(), {
-         state: Hh,
-         onProduct: th,
-         onDeleted: fh
-       } = Wh, Xh = (0, Mh.N)(bh), Kh = (0, xh.useMemo)((() => "loaded" === Xh.status ? new Map(Xh.data.bySku.map((hh => {
- ... (61 more removed lines; see GitHub link above)
+       Xm.push(mm)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L903-L915` → after: `L485-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L485-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L485-L489) · [Before (L903-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L903-L915)

```diff
-       let {
-         ownerDbId: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, Vh.D)();
-       return (0, ph.jsxs)(Zh.LinkPreserveSearch, {
-         className: "StudioMonetiseLink StudioMonetiseArrowLink",
-         to: (0, ch.c)(bh),
-         children: [Bh("creatorMonetise:creatorDashboard"), (0, ph.jsx)(Oh.b, {
-           name: "arrow-right"
-         })]
-       })
+       Om = mm
+     }
+ 
+     function Km() {
+       return Om
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L919-L922` → after: `L493-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L493-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L493-L497) · [Before (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L919-L922)

```diff
-       return (0, ph.jsx)(Tb, {
-         ...hh,
-         load: (0, Mh.J)(hh.schematicId)
-       })
+       nm = mm, Ym = null === mm ? Xm : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xm
+     }
+ 
+     function em() {
+       return nm
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L926-L962` → after: `L501-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L501-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L501-L510) · [Before (L926-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L926-L962)

```diff
-       let {
-         isDeveloper: bh,
-         viewed: Bh,
-         ...xh
-       } = hh;
-       const {
-         t: kh
-       } = (0, Vh.D)(), Oh = (0, Th.x)(null === Bh || void 0 === Bh ? void 0 : Bh.owner, {
-         refresh: !0
-       });
-       if ("loading" === Oh.kind) return (0, ph.jsx)("div", {
-         className: "StudioPageLoader",
-         children: (0, ph.jsx)(vh.c, {})
-       });
-       if ("error" === Oh.kind) return (0, ph.jsx)("div", {
-         className: "StudioPageMessage",
- ... (21 more removed lines; see GitHub link above)
+       gm = mm
+     }
+ 
+     function bm() {
+       return gm
+     }
+ 
+     function Vm() {
+       var mm, xm;
+       return !0 === (null === (mm = nm) || void 0 === mm || null === (xm = mm.currentViewer) || void 0 === xm ? void 0 : xm.inPlayback)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L966-L988` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L540) · [Before (L966-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L966-L988)

```diff
-       let {
-         onOwnerKnown: bh,
-         ...Bh
-       } = hh;
-       const {
-         t: kh
-       } = (0, Vh.D)(), Oh = (0, Mh.J)(Bh.schematicId), Zh = "loaded" === Oh.state.status ? Oh.state.data.ownerDbId : null;
-       return (0, xh.useEffect)((() => {
-         null !== Zh && (null === bh || void 0 === bh || bh(Zh))
-       }), [Zh, bh]), "loading" === Oh.state.status ? (0, ph.jsx)("div", {
-         className: "StudioPageLoader",
-         children: (0, ph.jsx)(vh.c, {})
-       }) : "error" === Oh.state.status ? (0, ph.jsx)("div", {
-         className: "StudioPageMessage",
-         children: kh("creatorMonetise:productsFailed")
-       }) : (0, ph.jsx)(fb, {
- ... (7 more removed lines; see GitHub link above)
+       return (mm / Xm).toFixed(1)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L992-L1012` → after: `L558-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L558-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L558-L562) · [Before (L992-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L992-L1012)

```diff
-       let {
-         isOwner: bh,
-         isDeveloper: Bh,
-         onOwnerKnown: xh,
-         ...Vh
-       } = hh;
-       const kh = (0, uh.l)();
-       return (0, ph.jsxs)("div", {
-         className: "StudioMonetise StudioGameMonetise",
-         children: [kh && (0, ph.jsx)(Xb, {
-           ...Vh,
-           onOwnerKnown: xh
-         }), !kh && bh && (0, ph.jsx)(fb, {
-           ...Vh,
-           isDeveloper: Bh
-         }), !kh && !bh && (0, ph.jsx)(tb, {
- ... (5 more removed lines; see GitHub link above)
+       return void 0 === mm ? -1 : Xm.indexOf(mm)
+     }
+ 
+     function Ym(mm, xm) {
+       return gm(xm) > gm(mm) ? xm : mm
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1015` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L565) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L1015)

```diff
-   10216: (hh, bh, Bh) => {
+   10308: (mm, xm, Qm) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1017` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L567-L568) · [Before (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L1017)

```diff
-       c: () => oh,
+       d: () => am,
+       e: () => Om,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1019` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L570) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L1019)

```diff
-       h: () => Rh
+       g: () => cm
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1021-L1026` → after: `L572-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L572-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L572-L585) · [Before (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L1021-L1026)

```diff
-     var xh = Bh(10209),
-       Vh = Bh(734),
-       kh = Bh(1467),
-       Oh = Bh(4803),
-       vh = Bh(1815),
-       Zh = Bh(1364);
+     const am = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((mm => `Key${mm}`)), ...Array.from({
+         length: 10
+       }, ((mm, xm) => `Digit${xm}`)), ...Array.from({
+         length: 12
+       }, ((mm, xm) => `F${xm+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((mm, xm) => `Numpad${xm}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       Xm = new Map(am.map(((mm, xm) => [mm, xm])));
+ 
+     function Om(mm) {
+       var xm;
+       return null !== (xm = Xm.get(mm)) && void 0 !== xm ? xm : 0
+     }
+     const nm = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1029-L1033` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L588) · [Before (L1029-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L1029-L1033)

```diff
-       const bh = (0, xh.b)(hh);
-       return 0 === bh ? (0, Vh.B)(Math.round(hh)) : hh.toLocaleString(void 0, {
-         minimumFractionDigits: bh,
-         maximumFractionDigits: bh
-       })
+       return /^Key[A-Z]$/.test(mm) ? "letter" : /^(Digit|Numpad)\d$/.test(mm) ? "digit" : nm.has(mm) ? "symbol" : null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1035-L1041` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L590) · [Before (L1035-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L1035-L1041)

```diff
-     const nh = [{
-       id: "superGems",
-       icon: (0, Zh.jsx)(Oh.n, {})
-     }, {
-       id: "memberCores",
-       icon: (0, Zh.jsx)(Oh.f, {})
-     }];
+     const Ym = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1044-L1078` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/175.js#L593) · [Before (L1044-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/175.js#L1044-L1078)

```diff
-       let {
-         earnings: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, kh.D)();
-       return null === bh ? (0, Zh.jsx)("td", {
-         children: "-"
-       }) : (0, Zh.jsxs)("td", {
-         className: "StudioLeaderboardEarnings",
-         children: [(0, Zh.jsx)("div", {
-           className: "StudioLeaderboardEarningsTotal",
-           children: Rh(bh.total)
-         }), (0, Zh.jsx)("div", {
-           className: "StudioLeaderboardEarningsParts",
-           children: nh.map((hh => {
- ... (19 more removed lines; see GitHub link above)
+       return 1 << Ym.indexOf(mm)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L4)

```diff
-   55619: (hh, bh, Bh) => {
+   44286: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L6)

```diff
-       onCreatorPurchaseGameMessage: () => eb
+       default: () => Px
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L8-L21` → after: `L8-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L25) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L21)

```diff
-     var xh = Bh(2639),
-       Vh = Bh(42746),
-       kh = Bh(1804),
-       Oh = Bh(1950),
-       vh = Bh(5548),
-       Zh = Bh(3920),
-       Rh = Bh(6132);
-     Bh(5341);
-     var nh = Bh(2748),
-       oh = Bh(1467),
-       Wh = Bh(5300),
-       Th = Bh(4803),
-       Hh = Bh(52),
-       th = Bh(1326),
+     Qm(8625), Qm(10323), Qm(10329);
+     var am = Qm(54),
+       Xm = Qm(1469),
+       Om = Qm(8555),
+       nm = Qm(1835),
+       gm = Qm(1949),
+       Ym = Qm(2007),
+       cm = Qm(1934),
+       Km = Qm(2033),
+       ym = Qm(10361),
+       em = Qm(10365),
+       Fm = Qm(7984),
+       bm = Qm(10392),
+       Vm = Qm(1523),
+       Dm = Qm(1807),
+       um = Qm(1394),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L23-L89` → after: `L27-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L27-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L27-L50) · [Before (L23-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L23-L89)

```diff
-       Xh = Bh(1924);
-     class Kh {
-       constructor(hh, bh) {
-         this.delayMs = hh, this.now = bh, this.readyAt = null, this.pressStartedAt = null
-       }
-       open() {
-         this.readyAt = this.now() + this.delayMs
-       }
-       isReady() {
-         return null !== this.readyAt && this.now() >= this.readyAt
-       }
-       pressStarted() {
-         this.pressStartedAt = this.now()
-       }
-       takeClick() {
-         const hh = this.pressStartedAt;
- ... (51 more removed lines; see GitHub link above)
+       Am = Qm(10417),
+       Zm = Qm(5911),
+       km = Qm(2307),
+       om = Qm(7848),
+       Sm = Qm(10645),
+       Tm = Qm(10408),
+       rm = Qm(1375);
+     const dm = 40,
+       sm = (0, am.memo)((function(mm) {
+         let {
+           name: xm,
+           assets: Qm,
+           picked: am,
+           onPick: Xm
+         } = mm;
+         const Om = (0, Am.h)(xm) ? (0, Tm.h)(xm) : xm;
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L91` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L52) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L91)

```diff
-             vh.takeClick() && null === document.pointerLockElement && (Vh && (0, Oh.reportAnalyticsClick)(Vh), xh())
+             Xm(xm)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L93-L111` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L54-L59) · [Before (L93-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L93-L111)

```diff
-           children: kh
-         }), (0, wh.jsx)("div", {
-           className: "CreatorPurchaseBuyBar",
-           style: {
-             animationDuration: `${lh}ms`
-           }
-         })]
-       })
-     }
-     var ih = Bh(5374),
-       Yh = Bh(5520),
-       Qh = Bh(5615),
-       Lh = Bh(5643),
-       ph = Bh(2989),
-       dh = Bh(10266),
-       Ih = Bh(1569),
- ... (3 more removed lines; see GitHub link above)
+           children: (0, rm.jsx)(Sm.e, {
+             name: xm,
+             assets: Qm
+           })
+         })
+       }));
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L115-L116` → after: `L63-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L63-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L63-L66) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L115-L116)

```diff
-         title: bh,
-         aside: Bh
+         names: xm,
+         assets: Qm,
+         picked: am,
+         onPick: Xm
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L118-L123` → after: `L68-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L68-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L68-L76) · [Before (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L118-L123)

```diff
-       return (0, wh.jsxs)(Ih.e, {
-         className: "CreatorPurchaseHeader",
-         children: [(0, wh.jsx)("span", {
-           className: "CreatorPurchaseTitle",
-           children: bh
-         }), Bh]
+       const Om = (0, om.e)();
+       return (0, rm.jsx)("div", {
+         className: "CreatorProductIconGrid",
+         children: (Om ? xm : xm.slice(0, dm)).map((mm => (0, rm.jsx)(sm, {
+           name: mm,
+           assets: Qm,
+           picked: mm === am,
+           onPick: Xm
+         }, mm)))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L129` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L82-L84) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L129)

```diff
-         kind: bh
+         picked: xm,
+         assets: Qm,
+         onPick: Om
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L133` → after: `L88-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L88-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L88-L97) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L133)

```diff
-       } = (0, oh.D)();
+       } = (0, Xm.A)(), [gm, Ym] = (0, am.useState)((() => (0, Am.h)(xm) ? "symbols" : "items")), [cm, Km] = (0, am.useState)(""), ym = (0, Tm.j)(cm), em = "" !== ym, {
+         shown: Fm,
+         total: bm
+       } = (0, am.useMemo)((() => (0, Tm.c)(gm, ym)), [gm, ym]), Vm = (0, am.useMemo)((() => [{
+         value: "items",
+         label: nm("creatorMonetise:iconKind_items")
+       }, {
+         value: "symbols",
+         label: nm("creatorMonetise:iconKind_symbols")
+       }]), [nm]);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L135-L139` → after: `L99-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L99-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L99-L126) · [Before (L135-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L135-L139)

```diff
-         className: "CreatorPurchaseTestNotice",
-         children: [(0, wh.jsx)("div", {
-           children: Bh("creatorPurchase:testFree")
-         }), "membership" === bh && (0, wh.jsx)("div", {
-           children: Bh("creatorPurchase:testMembershipEnds")
+         className: "CreatorProductIconPicker",
+         children: [(0, rm.jsx)(km.b, {
+           className: "CreatorProductIconSearch",
+           placeholderText: nm("creatorMonetise:iconSearch"),
+           ariaLabel: nm("creatorMonetise:iconSearch"),
+           onValueChange: Km,
+           enterKeyHint: "search",
+           passEscape: !0
+         }), !em && (0, rm.jsx)(Zm.d, {
+           className: "CreatorProductIconKind",
+           options: Vm,
+           value: gm,
+           onChange: Ym,
+           ariaLabel: nm("creatorMonetise:iconKindLabel")
+         }), 0 === bm && (0, rm.jsx)("div", {
+           className: "CreatorProductIconNote",
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L146-L147` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L139) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L146-L147)

```diff
-         icon: bh,
-         className: Bh
+         code: xm
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L150-L155` → after: `L145-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L145-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L145-L164) · [Before (L150-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L150-L155)

```diff
-         className: Bh,
-         children: [(0, dh.j)(bh) && (0, wh.jsx)(Jh.b, {
-           name: bh
-         }), !(0, dh.j)(bh) && (0, wh.jsx)(Sh.e, {
-           itemName: bh,
-           amount: 0
+         className: "CodeSnippet",
+         children: [(0, rm.jsx)("pre", {
+           ref: Ym,
+           className: "CodeSnippetText",
+           children: xm
+         }), (0, rm.jsx)("button", {
+           type: "button",
+           className: Jm()("CodeSnippetCopy", {
+             CodeSnippetCopied: Om
+           }),
+           title: cm,
+           "aria-label": cm,
+           onClick: () => {
+             (0, Im.i)(xm).then(gm, (mm => {
+               console.error("Failed to copy a code snippet", mm), document.getSelection().selectAllChildren(Ym.current)
+             }))
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L162-L163` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L194-L195) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L162-L163)

```diff
-         prompt: bh,
-         price: Bh
+         kind: xm,
+         sku: Qm
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L165-L168` → after: `L197-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L197-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L197-L200) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L165-L168)

```diff
-       return (0, wh.jsxs)("div", {
-         className: fh()("PremiumCurrencyPurchaseCard", {
-           CreatorPurchaseCardPriced: Boolean(Bh)
-         }),
+       const {
+         t: am
+       } = (0, Xm.A)();
+       return (0, rm.jsxs)(rm.Fragment, {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L170-L178` → after: `L202-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L202-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L202-L215) · [Before (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L170-L178)

```diff
-           icon: bh.icon,
-           className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
-         }), (0, wh.jsxs)("div", {
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, wh.jsx)("b", {
-             children: bh.name
-           }), "" !== bh.description && (0, wh.jsx)("span", {
-             className: "CreatorPurchaseDescription",
-             children: bh.description
+           code: Mm(xm, Qm, {
+             prompt: am(`creatorMonetise:codePrompt_${xm}`),
+             grant: am(`creatorMonetise:codeGrant_${xm}`)
+           })
+         }), (0, rm.jsxs)("a", {
+           className: "StudioMonetiseLink StudioMonetiseArrowLink",
+           href: pm.j,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           onClick: mm => {
+             (0, wm.d)(mm, `${Nm.c}${pm.j}`)
+           },
+           children: [am("creatorMonetise:codeExample"), (0, rm.jsx)(nm.d, {
+             name: "arrow-up-right-from-square"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L180` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L217) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L180)

```diff
-         }), Bh]
+         })]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L186-L187` → after: `L225-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L225-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L225-L237) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L186-L187)

```diff
-         hint: bh,
-         label: Bh
+         kind: xm,
+         product: Qm,
+         statusAction: Om,
+         form: gm,
+         assets: Ym,
+         skuFollowsName: Km,
+         iconFollowsName: ym,
+         showCode: em,
+         problemOf: Fm,
+         update: Vm,
+         showProblem: Dm,
+         onSkuTyped: um,
+         onPickIcon: Pm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L189-L196` → after: `L239-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L239-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L239-L354) · [Before (L189-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L189-L196)

```diff
-       return (0, wh.jsxs)(wh.Fragment, {
-         children: [(0, wh.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: bh
-         }), (0, wh.jsx)(Xh.l, {
-           loading: !0,
-           className: "CreatorPurchaseWait",
-           children: Bh
+       const {
+         t: tm
+       } = (0, Xm.A)(), Jm = (0, am.useRef)(null), Am = null === Qm, Zm = "membership" === xm && null != (null === Qm || void 0 === Qm ? void 0 : Qm.live), om = Fm("icon");
+       return (0, rm.jsxs)("div", {
+         className: "CreatorProductEditorForm",
+         children: [null !== Qm && (0, rm.jsx)(Wm.i, {
+           product: Qm,
+           action: Om
+         }), (0, rm.jsxs)("div", {
+           className: "CreatorProductEditorTop",
+           "data-pad-initial-area": !0,
+           children: [(0, rm.jsxs)(cm._, {
+             className: "CreatorProductEditorIcon",
+             ariaLabel: tm("creatorMonetise:iconChange"),
+             onClick: Pm,
+             children: [(0, rm.jsx)(Sm.e, {
+ ... (100 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L203-L204` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L361-L366) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L203-L204)

```diff
-         messageKey: bh,
-         onRetry: Bh
+         kind: xm,
+         price: Qm,
+         locked: am,
+         problem: Om,
+         onChange: nm,
+         onBlur: gm
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L207-L212` → after: `L372-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L372-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L372-L391) · [Before (L207-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L207-L212)

```diff
-         messageKey: bh,
-         retry: Bh,
-         unwrapped: !0,
-         noticeClassName: "CreatorPurchaseNotice",
-         buttonClassName: "CreatorPurchaseRetry",
-         padDefaultFocus: !0
+         label: Ym(`creatorMonetise:priceLabel_${xm}`),
+         caption: Ym(am ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${xm}`, hm.d),
+         problem: Om,
+         children: (0, rm.jsxs)("div", {
+           className: "CreatorProductEditorPrice",
+           children: [(0, rm.jsx)(jm.b, {
+             kind: xm
+           }), am && (0, rm.jsx)("div", {
+             className: "CreatorProductEditorPriceLocked",
+             children: Qm
+           }), !am && (0, rm.jsx)(km.b, {
+             className: "CreatorProductEditorInput",
+             defaultValue: Qm,
+             inputMode: "numeric",
+             maxLength: bm.y[xm].max.toLocaleString("en").length + 1,
+             ariaLabel: Ym(`creatorMonetise:priceLabel_${xm}`),
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L216-L219` → after: `L398-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L398-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L398-L556) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L216-L219)

```diff
-     function ch() {
-       return (0, wh.jsx)("div", {
-         className: "CreatorPurchaseBundlesLoading",
-         children: (0, wh.jsx)(ah.c, {})
+     function Hm(mm) {
+       let {
+         kind: xm,
+         game: Qm,
+         product: Om,
+         assets: nm,
+         onSaved: gm,
+         close: Ym
+       } = mm;
+       const {
+         t: Km
+       } = (0, Xm.A)(), {
+         userContext: ym
+       } = (0, um.d)(), em = null === Om, [Fm, bm] = (0, am.useState)((() => null === Om ? (0, hm.v)(xm) : (0, hm.c)(Om))), [Vm, tm] = (0, am.useState)(new Set), [Jm, Am] = (0, am.useState)(!1), [Zm, km] = (0, am.useState)(!1), [om, Sm] = (0, am.useState)(!1), [dm, sm] = (0, am.us … [truncated]
+       (0, am.useEffect)((() => {
+         if (em) return (0, Pm.d)((() => {
+ ... (143 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L225-L229` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L565) · [Before (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L225-L229)

```diff
-         ending: {
-           messageKey: bh,
-           tone: Bh
-         },
-         item: xh
+         hG: xm
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L233-L240` → after: `L569-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L569-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L569-L589) · [Before (L233-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L233-L240)

```diff
-       } = (0, oh.D)();
-       return (0, wh.jsx)("div", {
-         className: fh()("CreatorPurchaseNotice", {
-           CreatorPurchaseFailed: "failed" === Bh
-         }),
-         children: Vh(bh, {
-           item: xh
-         })
+       } = (0, Xm.A)(), am = (0, mx.p)();
+       return (0, rm.jsxs)(Vm.e, {
+         level: 2,
+         surface: "card",
+         className: "CreatorProductEmpty",
+         children: [(0, rm.jsx)("ol", {
+           className: "CreatorProductEmptySteps",
+           children: Qx.map(((mm, xm) => (0, rm.jsxs)("li", {
+             children: [(0, rm.jsx)("span", {
+               className: "CreatorProductEmptyStepNumber",
+               children: xm + 1
+             }), Qm(`creatorMonetise:${mm}`)]
+           }, mm)))
+         }), (0, rm.jsxs)(cm.l, {
+           className: "CreatorProductEmptyAdd",
+           disabled: am,
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L247-L251` → after: `L596-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L596-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L596-L603) · [Before (L247-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L247-L251)

```diff
-         shortBy: Bh,
-         source: xh,
-         onPaid: Vh,
-         onLogIn: kh,
-         onOpenStore: Oh
+         kind: Qm,
+         game: Om,
+         countBySku: gm,
+         assets: Ym,
+         canEdit: Km,
+         isDeveloper: ym,
+         onProduct: em,
+         onDeleted: Fm
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L255-L276` → after: `L607-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L607-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L607-L648) · [Before (L255-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L255-L276)

```diff
-       } = (0, oh.D)(), {
-         bundles: Zh,
-         loadFailed: Rh,
-         retry: nh,
-         purchaseUnderWay: Wh,
-         notice: th,
-         buyBundle: Xh
-       } = (0, ih.e)(Bh, kh, {
-         tagsShown: !1
-       }), [Kh, mh] = (0, Hh.useState)(null);
-       if (Rh) return (0, wh.jsx)(zh, {
-         messageKey: "homePage:premiumCurrencyBundlesUnavailable",
-         onRetry: nh
-       });
-       if (!Zh) return (0, wh.jsx)(ch, {});
-       const {
- ... (6 more removed lines; see GitHub link above)
+       } = (0, Xm.A)(), Dm = (0, mx.p)(), [um, Pm] = (0, am.useState)(void 0), tm = (0, am.useMemo)((() => (0, Cm.D)(Om.products.filter((mm => mm.kind === Qm)))), [Om.products, Qm]), Jm = tm.filter((mm => "approved" === mm.status || "pendingReview" === mm.status)).length >= bm.q[Q … [truncated]
+         Pm(mm)
+       }), []), km = (0, am.useCallback)((() => {
+         Pm(null)
+       }), []), om = (0, am.useCallback)((() => {
+         Pm(void 0)
+       }), []), Sm = void 0 === um || null === um ? null : null !== (xm = tm.find((mm => mm.sku === um))) && void 0 !== xm ? xm : null;
+       return (0, rm.jsxs)("section", {
+         className: "StudioMonetiseSection",
+         children: [(0, rm.jsxs)("div", {
+           className: "CreatorProductListHead",
+           children: [(0, rm.jsxs)("div", {
+             className: "CreatorProductListTitle",
+             children: [(0, rm.jsxs)("h2", {
+               className: "StudioMonetiseSectionTitle",
+               children: [(0, rm.jsx)(jm.b, {
+ ... (26 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L278-L301` → after: `L650-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L650-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L650-L658) · [Before (L278-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L278-L301)

```diff
-             const bh = hh === Ih;
-             return (0, wh.jsxs)("button", {
-               type: "button",
-               className: fh()("CreatorPurchaseBundle", {
-                 Selected: bh
-               }),
-               "aria-pressed": bh,
-               disabled: Wh,
-               onClick: () => {
-                 mh(hh.sku)
-               },
-               children: [(0, wh.jsxs)("span", {
-                 className: "CreatorPurchaseBundleGems",
-                 children: [(0, wh.jsx)(Th.j, {
-                   amount: hh.amount,
-                   className: "CreatorPurchaseBundleAmount"
- ... (8 more removed lines; see GitHub link above)
+             var xm;
+             return (0, rm.jsx)(xx.b, {
+               product: mm,
+               count: null === gm ? null : null !== (xm = gm.get(mm.sku)) && void 0 !== xm ? xm : 0,
+               assets: Ym,
+               isDeveloper: ym,
+               onEdit: Km ? Zm : void 0,
+               onProduct: em,
+               onDeleted: Fm
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L304-L328` → after: `L661-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L661-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L661-L667) · [Before (L304-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L304-L328)

```diff
-         }), dh && Jh > 0 && (0, wh.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: vh("creatorPurchase:leftOver", {
-             amount: Jh.toLocaleString()
-           })
-         }), !dh && (0, wh.jsx)(ph.b, {
-           className: "CreatorPurchaseMoreGems",
-           onClick: Oh,
-           children: vh("creatorPurchase:getMoreGems")
-         }), (0, wh.jsx)(Lh.e, {
-           notice: th,
-           className: "CreatorPurchaseNotice"
-         }), (0, wh.jsx)(Ch, {
-           loading: Wh,
-           analyticsClick: {
-             id: "creator_purchase.bundle_suggestion",
- ... (9 more removed lines; see GitHub link above)
+         }), void 0 !== um && (null === um || null !== Sm) && (0, rm.jsx)(Hm, {
+           kind: Qm,
+           game: Om,
+           product: Sm,
+           assets: Ym,
+           onSaved: em,
+           close: om
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L332-L333` → after: `L671-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L671-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L671-L693) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L332-L333)

```diff
-     var eh = Bh(3026),
-       Gh = Bh(39877);
+     var Ox = Qm(454),
+       nx = Qm(4998),
+       gx = Qm(10351);
+     const Yx = [{
+         id: "superGems",
+         icon: (0, rm.jsx)(nx.l, {}),
+         lead: !0
+       }, {
+         id: "members",
+         icon: (0, rm.jsx)(nm.d, {
+           name: "user-group"
+         })
+       }, {
+         id: "coresDelegated",
+         icon: (0, rm.jsx)(nx.g, {})
+       }],
+ ... (7 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L337-L345` → after: `L697-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L697-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L697-L700) · [Before (L337-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L337-L345)

```diff
-         prompt: bh,
-         buy: Bh,
-         store: xh,
-         data: Vh,
-         spendable: kh,
-         shortOutcome: Oh,
-         endings: vh,
-         gaveUp: Zh,
-         onShort: Rh
+         label: xm,
+         icon: Qm,
+         value: am,
+         lead: Xm
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L347-L349` → after: `L702-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L702-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L702-L707) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L347-L349)

```diff
-       const nh = (0, eh.b)(),
-         [oh, Wh] = (0, Hh.useState)({
-           kind: "choose"
+       return (0, rm.jsxs)(Vm.e, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: Jm()("StudioMonetiseSalesStat", {
+           StudioMonetiseSalesStatLead: Xm
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L351-L434` → after: `L709-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L709-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L709-L716) · [Before (L351-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L351-L434)

```diff
-         Th = (0, Hh.useCallback)((() => {
-           (async () => {
-             let hh;
-             Wh({
-               kind: "buying"
-             });
-             try {
-               hh = await Bh(bh.price)
-             } catch (Vh) {
-               console.error("Creator purchase: sending failed", bh.sku, Vh), hh = "failed"
-             }
-             if ("purchased" !== hh) {
-               if (nh.current) hh === Oh ? (await Rh(), nh.current && Wh({
-                 kind: "choose"
-               })) : Wh({
-                 kind: "ended",
- ... (68 more removed lines; see GitHub link above)
+         children: [(0, rm.jsxs)("span", {
+           className: "StudioMonetiseSalesStatLabel",
+           children: [Qm, xm]
+         }), (0, rm.jsx)("span", {
+           className: "StudioMonetiseSalesStatValue",
+           children: am
+         })]
+       })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L440-L443` → after: `L721-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L721-L723) · [Before (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L440-L443)

```diff
-         prompt: xh,
-         buy: Vh,
-         onLogIn: kh,
-         onOpenStore: Oh
+         state: xm,
+         hasApproved: Qm,
+         earnings: am
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L447-L494` → after: `L727-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L727-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L727-L772) · [Before (L447-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L447-L494)

```diff
-       } = (0, oh.D)(), Zh = (0, nh.usePurchasesAllowed)(), Rh = (0, Wh.usePremiumCurrencyWalletState)(), Hh = null !== (bh = null === (Bh = Rh.data) || void 0 === Bh ? void 0 : Bh.balance) && void 0 !== bh ? bh : null, th = Ph(Wh.premiumCurrencyWalletStore, {
-         skip: xh.isTest
-       }), {
-         step: fh,
-         purchase: Xh,
-         onPaid: Kh
-       } = yh({
-         prompt: xh,
-         buy: Vh,
-         store: Wh.premiumCurrencyWalletStore,
-         data: Rh.data,
-         spendable: hh => hh.balance,
-         shortOutcome: "notEnough",
-         endings: rh,
-         gaveUp: Uh,
-         onShort: Ah
- ... (32 more removed lines; see GitHub link above)
+       } = (0, Xm.A)(), gm = "loaded" === xm.status && (xm.data.superGems > 0 || xm.data.bySku.length > 0);
+       return Qm || gm || "error" === xm.status ? (0, rm.jsxs)("section", {
+         className: "StudioMonetiseSection StudioMonetiseSales",
+         children: [(0, rm.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, rm.jsx)(nm.d, {
+             name: "coins"
+           }), Om("creatorMonetise:salesTitle")]
+         }), (0, rm.jsx)("ul", {
+           className: "StudioMonetiseSalesStats",
+           children: Yx.map((mm => {
+             let {
+               id: Qm,
+               icon: am,
+               lead: Xm
+             } = mm;
+ ... (30 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L503-L517` → after: `L775-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L775-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L775-L778) · [Before (L503-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L503-L517)

```diff
-         }), Qh && (0, wh.jsx)(Ch, {
-           disabled: lh,
-           loading: lh,
-           analyticsClick: {
-             id: "creator_purchase.confirm",
-             value: xh.sku
-           },
-           onBuy: Xh,
-           children: (0, wh.jsxs)("span", {
-             className: "PremiumCurrencyPurchaseBuy",
-             children: [vh("general:buy"), (0, wh.jsx)("span", {
-               children: "\xb7"
-             }), (0, wh.jsx)(Th.j, {
-               amount: xh.price
-             })]
+         }), null === am && (0, rm.jsx)("p", {
+           className: "StudioMonetiseSalesNote",
+           children: Om("creatorMonetise:earningsPerPlayerNone", {
+             days: Ox.qb
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L528-L529` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L781) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L528-L529)

```diff
-       });
-       var ph
+       }) : null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L531-L547` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L783) · [Before (L531-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L531-L547)

```diff
-     var Eh = Bh(2770),
-       uh = Bh(10534),
-       hb = Bh(3286),
-       bb = Bh(6187),
-       Bb = Bh(10591),
-       xb = Bh(2773),
-       Vb = Bh(3224),
-       kb = Bh(10606),
-       Ob = Bh(133),
-       vb = Bh(5695),
-       Zb = Bh(5714),
-       Rb = Bh(10539),
-       nb = Bh(10550),
-       ob = Bh(10555),
-       Wb = Bh(4776),
-       Tb = Bh(5914),
- ... (1 more removed lines; see GitHub link above)
+     const yx = [];
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L551-L559` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L787) · [Before (L551-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L551-L559)

```diff
-         item: bh,
-         coresNeeded: Bh,
-         sku: xh,
-         upgrading: Vh,
-         heldPlan: kh,
-         noPlan: Oh,
-         tooFewSold: vh,
-         onPaid: Zh,
-         onLogIn: Rh
+         status: xm
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L563-L577` → after: `L791-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L791-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L791-L794) · [Before (L563-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L563-L577)

```diff
-       } = (0, oh.D)(), {
-         plans: Wh,
-         loadFailed: Th,
-         retry: Hh,
-         purchaseUnderWay: th,
-         subscribeHeld: fh,
-         notice: Xh,
-         subscribePlan: Kh,
-         changePlan: mh
-       } = (0, nb.c)(Rh, {
-         inPopup: !0
-       }), lh = (0, ob.f)(Rb.m, null !== kh), ih = null !== lh.subscription && lh.subscription.info.currentPeriodEnd <= Date.now();
-       if (Th) return (0, wh.jsx)(zh, {
-         messageKey: "memberCores:plansLoadFailed",
-         onRetry: Hh
+       } = (0, Xm.A)(), [Om, gm] = (0, am.useState)(!1), Ym = (0, mx.p)(), em = (0, Fm.q)(xm, !Ym).canAccept, bm = (0, rm.jsxs)(rm.Fragment, {
+         children: [(0, rm.jsx)(nm.d, {
+           name: Fm.o.icon
+         }), Qm(Fm.o.labelKey)]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L579-L604` → after: `L796-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L796-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L796-L802) · [Before (L579-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L579-L604)

```diff
-       if (null === Wh || lh.loading) return (0, wh.jsx)(ch, {});
-       if (null !== kh && ih) return kh;
-       const Yh = null === Vh ? (0, Rb.n)(Wh, Bh) : (0, Rb.n)((0, Rb.g)(Wh, Vh.from.levels), Vh.cores);
-       if (null === Yh) return 0 === Wh.length ? Oh : vh;
-       const Qh = (0, vb.f)(nh, Yh.pkg, "long"),
-         ph = 1 === Bh;
-       let dh = "creatorPurchase:planNeedsBigger";
-       return Yh.cores === Bh && (dh = ph ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, wh.jsxs)(wh.Fragment, {
-         children: [null === Vh && (0, wh.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: nh(dh, {
-             item: bh,
-             count: Bh,
-             cores: Yh.cores,
-             price: Qh,
-             lock: (0, Ob.X)(Eh.f)
- ... (10 more removed lines; see GitHub link above)
+       return (0, rm.jsxs)("div", {
+         className: "StudioGameMonetiseEnable",
+         children: [(0, rm.jsx)("p", {
+           children: Qm(null !== xm.agreement ? "creatorMonetise:reacceptLine" : Fm.o.lineKey)
+         }), em && (0, rm.jsx)(cm.l, {
+           onClick: () => {
+             gm(!0)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L606-L613` → after: `L804-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L804-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L804-L813) · [Before (L606-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L606-L613)

```diff
-           onBuy: () => {
-             !async function() {
-               const hh = function(hh) {
-                   return `creatorMembership:${hh}`
-                 }(xh),
-                 bh = await (null === Vh ? Kh(Yh, hh) : mh(Vh.from, Yh, hh));
-               "completed" === (null === bh || void 0 === bh ? void 0 : bh.kind) && Zh()
-             }()
+           children: bm
+         }), !em && !Ym && (0, rm.jsx)(cm.l, {
+           to: Km.z.monetise,
+           children: bm
+         }), Ym && (0, rm.jsx)(cm.l, {
+           disabled: !0,
+           children: bm
+         }), Om && (0, rm.jsx)(ym.b, {
+           close: () => {
+             gm(!1)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L615-L617` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L815-L817) · [Before (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L615-L617)

```diff
-           children: nh(null === Vh ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
-         }), (0, Hb.f)() && (0, wh.jsx)(Hb.e, {
-           pkg: Yh.pkg
+           mode: {
+             kind: "accept"
+           }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L625-L628` → after: `L824-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L824-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L824-L830) · [Before (L625-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L625-L628)

```diff
-         cores: xh,
-         appStorePlanChange: Vh,
-         tooFewSold: kh,
-         ...Oh
+         schematicId: xm,
+         gameName: Qm,
+         published: Ym,
+         earnings: cm,
+         isOwner: Km,
+         isDeveloper: ym,
+         load: em
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L630-L636` → after: `L832-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L832-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L832-L852) · [Before (L630-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L630-L636)

```diff
-       const vh = (0, ob.f)(Rb.m, !0),
-         Zh = (0, nb.i)(vh),
-         Rh = null !== (bh = null === (Bh = vh.subscription) || void 0 === Bh ? void 0 : Bh.storePage) && void 0 !== bh ? bh : null;
-       if (vh.loading) return (0, wh.jsx)(ch, {});
-       if (vh.loadFailed && !vh.loaded) return (0, wh.jsx)(zh, {
-         messageKey: "creatorPurchase:planLoadFailed",
-         onRetry: vh.reload
+       const {
+         t: Fm
+       } = (0, Xm.A)(), {
+         state: bm,
+         onProduct: Vm,
+         onDeleted: Dm
+       } = em, um = (0, Rm.L)(xm), Pm = (0, am.useMemo)((() => "loaded" === um.status ? new Map(um.data.bySku.map((mm => {
+         let {
+           sku: xm,
+           count: Qm
+         } = mm;
+         return [xm, Qm]
+       }))) : null), [um]), tm = (0, Om.d)(), Jm = "loaded" === bm.status ? bm.data.products : yx, Am = (0, am.useMemo)((() => ({
+         schematicId: xm,
+         name: Qm,
+         published: Ym,
+ ... (5 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L638-L654` → after: `L854-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L854-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L854-L898) · [Before (L638-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L638-L654)

```diff
-       if (null === Zh) {
-         const hh = Vh && (0, Hb.f)() && "appStore" === (null === Rh || void 0 === Rh ? void 0 : Rh.store) ? Rh.url : null;
-         return null === hh ? Oh.noPlan : (0, wh.jsx)(Xb, {
-           url: hh,
-           cores: xh,
-           sku: Oh.sku,
-           tooFewSold: kh
-         })
-       }
-       return (0, wh.jsx)(tb, {
-         ...Oh,
-         upgrading: {
-           from: Zh,
-           cores: xh
-         },
-         heldPlan: null,
- ... (1 more removed lines; see GitHub link above)
+       if ("error" === bm.status) return (0, rm.jsx)("div", {
+         className: "StudioPageMessage",
+         children: Fm("creatorMonetise:productsFailed")
+       });
+       const Zm = Jm.some((mm => "approved" === mm.status)),
+         km = ym && !Km && Jm.some((mm => (0, Cm.n)(mm)));
+       return (0, rm.jsxs)(rm.Fragment, {
+         children: [km && (0, rm.jsx)("div", {
+           className: "StudioMonetiseDevNote SmallTextLight",
+           children: Fm("creatorMonetise:devOnly")
+         }), Zm && !Ym && (0, rm.jsxs)("div", {
+           className: "StudioMonetiseNotice",
+           children: [(0, rm.jsx)(nm.d, {
+             name: "lock"
+           }), Fm("creatorMonetise:gameUnpublished")]
+         }), (0, rm.jsx)(Kx, {
+ ... (29 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L660-L663` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L904) · [Before (L660-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L660-L663)

```diff
-         url: bh,
-         cores: Bh,
-         sku: xh,
-         tooFewSold: Vh
+         ownerDbId: xm
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L667-L688` → after: `L908-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L908-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L908-L914) · [Before (L667-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L667-L688)

```diff
-       } = (0, oh.D)(), {
-         plans: Oh,
-         loadFailed: Zh,
-         retry: Rh
-       } = (0, nb.c)(vh.c, {
-         inPopup: !0
-       });
-       return Zh ? (0, wh.jsx)(zh, {
-         messageKey: "memberCores:plansLoadFailed",
-         onRetry: Rh
-       }) : null === Oh ? (0, wh.jsx)(ch, {}) : null === (0, Rb.n)(Oh, Bh) ? Vh : (0, wh.jsx)(Xh._, {
-         className: "CreatorPurchaseMemberCores",
-         analyticsClick: {
-           id: "creator_purchase.store_plan_page",
-           value: xh
-         },
- ... (6 more removed lines; see GitHub link above)
+       } = (0, Xm.A)();
+       return (0, rm.jsxs)(Ym.LinkPreserveSearch, {
+         className: "StudioMonetiseLink StudioMonetiseArrowLink",
+         to: (0, pm.c)(xm),
+         children: [Qm("creatorMonetise:creatorDashboard"), (0, rm.jsx)(nm.d, {
+           name: "arrow-right"
+         })]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L712-L725` → after: `L919-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L919-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L919-L921) · [Before (L712-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L712-L725)

```diff
-       let {
-         shortfall: bh,
-         plural: Bh
-       } = hh;
-       const {
-         t: xh,
-         selectedLanguage: Vh
-       } = (0, oh.D)(), kh = mb.freeFrom[Bh];
-       return (0, wh.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: xh(kh, {
-           memberships: (0, kb.d)(Vh.code, kh, bh.toEnd),
-           date: (0, Bb.b)(Vh.code, kh, bh.until)
-         })
+       return (0, rm.jsx)(Fx, {
+         ...mm,
+         load: (0, Rm.H)(mm.schematicId)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L731-L737` → after: `L927-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L927-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L927-L929) · [Before (L731-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L731-L737)

```diff
-         shortfall: bh,
-         price: Bh,
-         item: xh,
-         sku: Vh,
-         onOpenMemberCores: kh,
-         onPaid: Oh,
-         onLogIn: vh
+         isDeveloper: xm,
+         viewed: Qm,
+         ...am
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L741-L779` → after: `L933-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L933-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L933-L934) · [Before (L741-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L741-L779)

```diff
-       } = (0, oh.D)(), Rh = (0, nh.useMemberCorePlansSold)(), Wh = 1 === bh.shortBy ? "one" : "other", Th = mb["ownTooFew" === bh.kind ? "more" : "free"][Wh], Hh = (0, wh.jsx)("div", {
-         className: "CreatorPurchaseShort SmallTextBold",
-         children: Zh(Th, {
-           count: bh.shortBy
-         })
-       }), th = (0, wh.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: Zh("creatorPurchase:coresNotSoldHere")
-       }), fh = Rh && (0, Kb.g)(bh), Kh = hh => (0, wh.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: Zh("creatorPurchase:noPlanGivesCores", {
-           cores: String(hh)
-         })
-       }), mh = (0, wh.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: Zh("creatorPurchase:coresRanOutHint")
- ... (23 more removed lines; see GitHub link above)
+       } = (0, Xm.A)(), nm = (0, Fm.s)(null === Qm || void 0 === Qm ? void 0 : Qm.owner, {
+         refresh: !0
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L781-L809` → after: `L936-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L936-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L936-L960) · [Before (L781-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L781-L809)

```diff
-       return (0, Kb.o)(bh, Rh) ? (0, wh.jsx)(tb, {
-         item: xh,
-         coresNeeded: Bh,
-         sku: Vh,
-         upgrading: null,
-         heldPlan: (0, wh.jsxs)(wh.Fragment, {
-           children: [Hh, mh, Ch]
-         }),
-         noPlan: (0, wh.jsxs)(wh.Fragment, {
-           children: [Hh, th]
-         }),
-         tooFewSold: (0, wh.jsxs)(wh.Fragment, {
-           children: [Hh, Kh(Bh)]
-         }),
-         onPaid: Oh,
-         onLogIn: vh
- ... (13 more removed lines; see GitHub link above)
+       if ("loading" === nm.kind) return (0, rm.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, rm.jsx)(gm.c, {})
+       });
+       if ("error" === nm.kind) return (0, rm.jsx)("div", {
+         className: "StudioPageMessage",
+         children: Om("creatorMonetise:failedToLoad")
+       });
+       const {
+         tab: Ym
+       } = nm.status;
+       return (0, rm.jsxs)(rm.Fragment, {
+         children: ["monetiseManage" === Ym && void 0 === Qm && (0, rm.jsx)(Vx, {
+           ...am,
+           isOwner: !0,
+           isDeveloper: xm
+ ... (9 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L846-L847` → after: `L967-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L967-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L967-L968) · [Before (L846-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L846-L847)

```diff
-         price: bh,
-         item: Bh
+         onOwnerKnown: xm,
+         ...Qm
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L866-L881` → after: `L972-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L972-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L972-L980) · [Before (L866-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L866-L881)

```diff
-       } = (0, oh.D)(), {
-         prompt: Bh
-       } = hh;
-       return Bh.isHeld ? (0, wh.jsx)(db, {
-         prompt: Bh,
-         title: bh("creatorPurchase:titleMember", {
-           item: Bh.name
-         }),
-         children: (0, wh.jsx)(Xh.l, {
-           className: "CreatorPurchaseOk",
-           padDefaultFocus: !0,
-           onClick: hh.onClose,
-           children: bh("creatorPurchase:ok")
-         })
-       }) : Bh.isTest || Eh.j ? (0, wh.jsx)(Ib, {
-         ...hh
+       } = (0, Xm.A)(), nm = (0, Rm.H)(Qm.schematicId), Ym = "loaded" === nm.state.status ? nm.state.data.ownerDbId : null;
+       return (0, am.useEffect)((() => {
+         null !== Ym && (null === xm || void 0 === xm || xm(Ym))
+       }), [Ym, xm]), "loading" === nm.state.status ? (0, rm.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, rm.jsx)(gm.c, {})
+       }) : "error" === nm.state.status ? (0, rm.jsx)("div", {
+         className: "StudioPageMessage",
+         children: Om("creatorMonetise:productsFailed")
```
