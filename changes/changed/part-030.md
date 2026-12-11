# Changed — Bundle Modifications Report (Part 030 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `30 / 118` (**411** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 029](part-029.md) · [Part 031 →](part-031.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (2863 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 2416. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21261` → after: `L20600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20600) · [Before (L21261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21261)

```diff
-         (0, mr.y)(rr, "vec4", "K", (0, mr.j)(rr, "vec4", "0.0", "-1.0 / 3.0", "2.0 / 3.0", "-1.0"))
+         (0, Kx.w)(xx, "vec4", "K", (0, Kx.h)(xx, "vec4", "0.0", "-1.0 / 3.0", "2.0 / 3.0", "-1.0"))
```

#### 2417. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21264` → after: `L20603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20603) · [Before (L21264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21264)

```diff
-         (0, mr.y)(rr, "vec4", "p", `mix(${(0,mr.j)(rr,"vec4","c.bg","K.wz")}, ${(0,mr.j)(rr,"vec4","c.gb","K.xy")}, step(c.b, c.g))`)
+         (0, Kx.w)(xx, "vec4", "p", `mix(${(0,Kx.h)(xx,"vec4","c.bg","K.wz")}, ${(0,Kx.h)(xx,"vec4","c.gb","K.xy")}, step(c.b, c.g))`)
```

#### 2418. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21267` → after: `L20606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20606) · [Before (L21267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21267)

```diff
-         (0, mr.y)(rr, "vec4", "q", `mix(${(0,mr.j)(rr,"vec4","p.xyw","c.r")}, ${(0,mr.j)(rr,"vec4","c.r","p.yzx")}, step(p.x, c.r))`)
+         (0, Kx.w)(xx, "vec4", "q", `mix(${(0,Kx.h)(xx,"vec4","p.xyw","c.r")}, ${(0,Kx.h)(xx,"vec4","c.r","p.yzx")}, step(p.x, c.r))`)
```

#### 2419. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21270` → after: `L20609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20609) · [Before (L21270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21270)

```diff
-         (0, mr.y)(rr, "float", "d", "q.x - min(q.w, q.y)")
+         (0, Kx.w)(xx, "float", "d", "q.x - min(q.w, q.y)")
```

#### 2420. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21273` → after: `L20612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20612) · [Before (L21273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21273)

```diff
-         (0, mr.y)(rr, "float", "e", "1.0e-10")
+         (0, Kx.w)(xx, "float", "e", "1.0e-10")
```

#### 2421. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21276` → after: `L20615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20615) · [Before (L21276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21276)

```diff
-         (0, mr.j)(rr, "vec3", "abs(q.z + (q.w - q.y) / (6.0 * d + e))", "d / (q.x + e)", "q.x")
+         (0, Kx.h)(xx, "vec3", "abs(q.z + (q.w - q.y) / (6.0 * d + e))", "d / (q.x + e)", "q.x")
```

#### 2422. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21278` → after: `L20617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20617) · [Before (L21278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21278)

```diff
-       n\ t\ t`)}\n\n\t\t${(0,mr.u)(rr,"vec3",`${Wr}Hsv2rgb`,[{name:"c",type:"vec3"}],`\
+       n\ t\ t`)}\n\n\t\t${(0,Kx.r)(xx,"vec3",`${Ex}Hsv2rgb`,[{name:"c",type:"vec3"}],`\
```

#### 2423. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21280` → after: `L20619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20619) · [Before (L21280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21280)

```diff
-         (0, mr.y)(rr, "vec4", "K", (0, mr.j)(rr, "vec4", "1.0", "2.0 / 3.0", "1.0 / 3.0", "3.0"))
+         (0, Kx.w)(xx, "vec4", "K", (0, Kx.h)(xx, "vec4", "1.0", "2.0 / 3.0", "1.0 / 3.0", "3.0"))
```

#### 2424. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21283` → after: `L20622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20622) · [Before (L21283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21283)

```diff
-         (0, mr.y)(rr, "vec3", "p", "abs(fract(c.xxx + K.xyz) * 6.0 - K.www)")
+         (0, Kx.w)(xx, "vec3", "p", "abs(fract(c.xxx + K.xyz) * 6.0 - K.www)")
```

#### 2425. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21286` → after: `L20625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20625) · [Before (L21286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21286)

```diff
-         (0, mr.j)(rr, "vec3", "0.0")
+         (0, Kx.h)(xx, "vec3", "0.0")
```

#### 2426. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21288` → after: `L20627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20627) · [Before (L21288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21288)

```diff
-         (0, mr.j)(rr, "vec3", "1.0")
+         (0, Kx.h)(xx, "vec3", "1.0")
```

#### 2427. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21293` → after: `L20632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20632) · [Before (L21293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21293)

```diff
-   42631: (rr, Wr, or) => {
+   42813: (xx, Ex, Hx) => {
```

#### 2428. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21298-L21302` → after: `L20637-L20641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20637-L20641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20637-L20641) · [Before (L21298-L21302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21298-L21302)

```diff
-     var mr = or(42636),
-       xr = or(42556),
-       Vr = or(42641),
-       Zr = or(42562),
-       dr = or(42576);
+     var Kx = Hx(42816),
+       rx = Hx(42739),
+       vx = Hx(42824),
+       Bx = Hx(42745),
+       ox = Hx(42753);
```

#### 2429. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21338` → after: `L20677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20677) · [Before (L21338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21338)

```diff
-       return rr > 0 ? rr / mr.c : 1
+       return xx > 0 ? xx / Kx.d : 1
```

#### 2430. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21342-L21345` → after: `L20681-L20684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20681-L20684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20681-L20684) · [Before (L21342-L21345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21342-L21345)

```diff
-       const Wr = `floor(${(0,Zr.L)(rr,"animTick","uStripTick")} / ${(0,Zr.nb)(rr,"uStripTicksPerFrame")})`,
-         or = (0, Zr.nb)(rr, "uStripFrames"),
-         mr = `(${Wr} - ${or} * floor(${Wr} / ${or}))`;
-       return `clamp(${mr} - ${or} * step(${or}, ${mr}) + ${or} * step(${mr}, -0.5), 0.0, ${or} - 1.0)`
+       const Ex = `floor(${(0,Bx.I)(xx,"animTick","uStripTick")} / ${(0,Bx.tb)(xx,"uStripTicksPerFrame")})`,
+         Hx = (0, Bx.tb)(xx, "uStripFrames"),
+         Kx = `(${Ex} - ${Hx} * floor(${Ex} / ${Hx}))`;
+       return `clamp(${Kx} - ${Hx} * step(${Hx}, ${Kx}) + ${Hx} * step(${Kx}, -0.5), 0.0, ${Hx} - 1.0)`
```

#### 2431. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21349` → after: `L20688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20688) · [Before (L21349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21349)

```diff
-       return `clamp(${Wr}, ${(0,Zr.j)(rr,"vec2","0.0")}, ${(0,Zr.j)(rr,"vec2","1.0 - 1.0 / 2048.0")})`
+       return `clamp(${Ex}, ${(0,Bx.h)(xx,"vec2","0.0")}, ${(0,Bx.h)(xx,"vec2","1.0 - 1.0 / 2048.0")})`
```

#### 2432. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21353` → after: `L20692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20692) · [Before (L21353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21353)

```diff
-       return (0, Zr.j)(rr, "vec2", `${Wr}.x / ${(0,Zr.nb)(rr,"uStripColumns")}`, `(${Wr}.y + ${or}) / ${(0,Zr.nb)(rr,"uStripRows")}`)
+       return (0, Bx.h)(xx, "vec2", `${Ex}.x / ${(0,Bx.tb)(xx,"uStripColumns")}`, `(${Ex}.y + ${Hx}) / ${(0,Bx.tb)(xx,"uStripRows")}`)
```

#### 2433. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21360-L21361` → after: `L20699-L20700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20699-L20700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20699-L20700) · [Before (L21360-L21361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21360-L21361)

```diff
-         defines: () => (0, xr.c)("TEXTURE_STRIP"),
-         getUniforms: rr => (0, Vr.b)((0, Zr.S)(rr) ? gr : Rr, "fragment", rr),
+         defines: () => (0, rx.e)("TEXTURE_STRIP"),
+         getUniforms: xx => (0, vx.c)((0, Bx.P)(xx) ? cx : fx, "fragment", xx),
```

#### 2434. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21363` → after: `L20702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20702) · [Before (L21363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21363)

```diff
-           rr.updateFloat("uStripTick", (0, mr.e)(Wr) % (this.frames * this.ticksPerFrame)), rr.updateFloat("uStripFrames", this.frames), rr.updateFloat("uStripRows", this.rows), rr.updateFloat("uStripColumns", this.columns), rr.updateFloat("uStripTicksPerFrame", this.ticksPerFram … [truncated]
+           xx.updateFloat("uStripTick", (0, Kx.g)(Ex) % (this.frames * this.ticksPerFrame)), xx.updateFloat("uStripFrames", this.frames), xx.updateFloat("uStripRows", this.rows), xx.updateFloat("uStripColumns", this.columns), xx.updateFloat("uStripTicksPerFrame", this.ticksPerFram … [truncated]
```

#### 2435. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21370-L21372` → after: `L20709-L20711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20709-L20711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20709-L20711) · [Before (L21370-L21372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21370-L21372)

```diff
-           const or = (0, Zr.nb)(Wr, "uStripColumns"),
-             mr = Br(Wr, Er(Wr, (0, Zr.H)(Wr, "vMainUV1")), "stripFrame"),
-             xr = `(${or} - 1.0) * ${(0,Zr._)(Wr,"diffuseSampler",`stripUv + ${(0,Zr.j)(Wr,"vec2",`1.0 / ${or}`,"0.0")}`)}.r`;
+           const Hx = (0, Bx.tb)(Ex, "uStripColumns"),
+             Kx = Zx(Ex, Px(Ex, (0, Bx.F)(Ex, "vMainUV1")), "stripFrame"),
+             rx = `(${Hx} - 1.0) * ${(0,Bx.eb)(Ex,"diffuseSampler",`stripUv + ${(0,Bx.h)(Ex,"vec2",`1.0 / ${Hx}`,"0.0")}`)}.r`;
```

#### 2436. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21374-L21375` → after: `L20713-L20714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20713-L20714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20713-L20714) · [Before (L21374-L21375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21374-L21375)

```diff
-             [(0, Zr.B)(Wr)]: `\n                ${(0,Zr.y)(Wr,"float","stripFrame",Sr(Wr))}\n                ${(0,Zr.y)(Wr,"vec2","stripUv",mr)}\n                baseColor = ${(0,Zr._)(Wr,"diffuseSampler","stripUv")};\n                ${(0,Zr.y)(Wr,"float",Nr,xr)}\n            `,
-             CUSTOM_FRAGMENT_BEFORE_FOG: `\n                ${(0,Zr.cb)(Wr,"color",`mix(color.rgb, baseColor.rgb, ${Nr})`)}\n            `
+             [(0, Bx.y)(Ex)]: `\n                ${(0,Bx.w)(Ex,"float","stripFrame",hx(Ex))}\n                ${(0,Bx.w)(Ex,"vec2","stripUv",Kx)}\n                baseColor = ${(0,Bx.eb)(Ex,"diffuseSampler","stripUv")};\n                ${(0,Bx.w)(Ex,"float",jx,rx)}\n            ` … [truncated]
+             CUSTOM_FRAGMENT_BEFORE_FOG: `\n                ${(0,Bx.fb)(Ex,"color",`mix(color.rgb, baseColor.rgb, ${jx})`)}\n            `
```

#### 2437. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21378` → after: `L20717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20717) · [Before (L21378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21378)

```diff
-         vS() {
+         qh() {
```

#### 2438. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21380` → after: `L20719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20719) · [Before (L21380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21380)

```diff
-             Wr = (0, Zr.nb)(rr, "uStripColumns"),
+             Ex = (0, Bx.tb)(xx, "uStripColumns"),
```

#### 2439. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21382` → after: `L20721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20721) · [Before (L21382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21382)

```diff
-             mr = (0, Zr.H)(rr, "vMainUV1");
+             Kx = (0, Bx.F)(xx, "vMainUV1");
```

#### 2440. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21385-L21386` → after: `L20724-L20725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20724-L20725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20724-L20725) · [Before (L21385-L21386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21385-L21386)

```diff
-               cells: `vec2f(${Wr}, ${(0,Zr.nb)(rr,"uStripRows")})`,
-               layers: [`${or} * ${Wr}`],
+               cells: `vec2f(${Ex}, ${(0,Bx.tb)(xx,"uStripRows")})`,
+               layers: [`${Hx} * ${Ex}`],
```

#### 2441. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21388` → after: `L20727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20727) · [Before (L21388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21388)

```diff
-               levelUv: Br(rr, mr, `(${or})`)
+               levelUv: Zx(xx, Kx, `(${Hx})`)
```

#### 2442. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21394` → after: `L20733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20733) · [Before (L21394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21394)

```diff
-     (0, dr.o)(Ur)
+     (0, ox.m)(Yx)
```

#### 2443. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21396` → after: `L20735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20735) · [Before (L21396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21396)

```diff
-   42695: (rr, Wr, or) => {
+   42878: (xx, Ex, Hx) => {
```

#### 2444. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21399-L21401` → after: `L20738-L20740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20738-L20740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20738-L20740) · [Before (L21399-L21401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21399-L21401)

```diff
-       h: () => mr,
-       k: () => xr,
-       l: () => Zr
+       f: () => Kx,
+       g: () => rx,
+       h: () => Bx
```

#### 2445. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21417` → after: `L20756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20756) · [Before (L21417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21417)

```diff
-         this.matrices = new Float32Array(64), this.worldMatrix = this.matrices.subarray(0, 16), this.viewMatrix = this.matrices.subarray(16, 32), this.projectionMatrix = this.matrices.subarray(32, 48), this.viewProjectionMatrix = this.matrices.subarray(48, 64), this.eye = new Flo … [truncated]
+         this.matrices = new Float32Array(64), this.worldMatrix = this.matrices.subarray(0, 16), this.viewMatrix = this.matrices.subarray(16, 32), this.projectionMatrix = this.matrices.subarray(32, 48), this.viewProjectionMatrix = this.matrices.subarray(48, 64), this.eye = new Flo … [truncated]
```

#### 2446. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21421` → after: `L20760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20760) · [Before (L21421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21421)

```diff
-   42961: (rr, Wr, or) => {
+   43130: (xx, Ex, Hx) => {
```

#### 2447. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21423-L21425` → after: `L20762-L20764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20762-L20764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20762-L20764) · [Before (L21423-L21425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21423-L21425)

```diff
-       e: () => nr,
-       f: () => Er,
-       g: () => Sr
+       c: () => px,
+       g: () => Px,
+       i: () => hx
```

#### 2448. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21427` → after: `L20766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20766) · [Before (L21427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21427)

```diff
-     var mr = or(42720);
+     var Kx = Hx(42898);
```

#### 2449. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21432` → after: `L20771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20771) · [Before (L21432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21432)

```diff
-       const Rr = "position" === Wr ? mr.v : mr.x;
+       const fx = "position" === Ex ? Kx.t : Kx.u;
```

#### 2450. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21436` → after: `L20775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20775) · [Before (L21436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21436)

```diff
-           Zr = dr && "position" !== Wr && 0 !== xr && 1 !== xr ? 1 / xr : 1;
+           Bx = ox && "position" !== Ex && 0 !== rx && 1 !== rx ? 1 / rx : 1;
```

#### 2451. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21512` → after: `L20851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20851) · [Before (L21512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21512)

```diff
-             return null !== (Wr = Rr(or)[dr]) && void 0 !== Wr ? Wr : []
+             return null !== (Ex = fx(Hx)[ox]) && void 0 !== Ex ? Ex : []
```

#### 2452. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21548` → after: `L20887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20887) · [Before (L21548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21548)

```diff
-   42798: (rr, Wr, or) => {
+   42974: (xx, Ex, Hx) => {
```

#### 2453. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21627` → after: `L20966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20966) · [Before (L21627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21627)

```diff
-         const [Wr, or, mr, Zr] = null !== (Sr = null === Vr || void 0 === Vr ? void 0 : Vr[rr / 4]) && void 0 !== Sr ? Sr : [0, 0, 1, 1];
+         const [Ex, Hx, Kx, Bx] = null !== (hx = null === vx || void 0 === vx ? void 0 : vx[xx / 4]) && void 0 !== hx ? hx : [0, 0, 1, 1];
```

#### 2454. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21643` → after: `L20982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20982) · [Before (L21643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21643)

```diff
-   42711: (rr, Wr, or) => {
+   42892: (xx, Ex, Hx) => {
```

#### 2455. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21646-L21647` → after: `L20986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20986) · [Before (L21646-L21647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21646-L21647)

```diff
-       f: () => gr,
-       h: () => Rr,
+       g: () => fx,
```

#### 2456. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21649-L21650` → after: `L20988-L20989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20988-L20989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L20988-L20989) · [Before (L21649-L21650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21649-L21650)

```diff
-       m: () => Zr,
-       o: () => Vr
+       o: () => Bx,
+       s: () => vx
```

#### 2457. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21712` → after: `L21051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21051) · [Before (L21712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21712)

```diff
-       return (ArrayBuffer.isView(or) ? (or.byteOffset + mr) % 4 === 0 && xr % 4 === 0 : 12 === xr && mr % 4 === 0) ? Wr : null
+       return (ArrayBuffer.isView(Hx) ? (Hx.byteOffset + Kx) % 4 === 0 && rx % 4 === 0 : 12 === rx && Kx % 4 === 0) ? Ex : null
```

#### 2458. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21770` → after: `L21109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21109) · [Before (L21770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21770)

```diff
-   42731: (rr, Wr, or) => {
+   42915: (xx, Ex, Hx) => {
```

#### 2459. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21772-L21780` → after: `L21111-L21119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21111-L21119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21111-L21119) · [Before (L21772-L21780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21772-L21780)

```diff
-       d: () => dr,
-       f: () => Vr,
-       i: () => nr,
-       k: () => Er,
-       o: () => Br,
-       p: () => Ur,
-       s: () => Sr,
-       t: () => Nr,
-       u: () => Zr
+       c: () => ox,
+       e: () => vx,
+       g: () => px,
+       h: () => Px,
+       l: () => Zx,
+       m: () => Yx,
+       n: () => hx,
+       r: () => jx,
+       s: () => Bx
```

#### 2460. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21782` → after: `L21121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21121) · [Before (L21782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21782)

```diff
-     var mr = or(42596);
+     var Kx = Hx(42783);
```

#### 2461. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21866` → after: `L21205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21205) · [Before (L21866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21866)

```diff
-       rr.live && (rr.live = !1, xr--), rr.released = !0, (0, mr.z)(rr.gpu)
+       xx.live && (xx.live = !1, rx--), xx.released = !0, (0, Kx.B)(xx.gpu)
```

#### 2462. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21873` → after: `L21212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21212) · [Before (L21873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21873)

```diff
-   42594: (rr, Wr, or) => {
+   42779: (xx, Ex, Hx) => {
```

#### 2463. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21875-L21876` → after: `L21214-L21215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21214-L21215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21214-L21215) · [Before (L21875-L21876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21875-L21876)

```diff
-       b: () => Vr,
-       c: () => Zr
+       e: () => vx,
+       g: () => Bx
```

#### 2464. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21887` → after: `L21226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21226) · [Before (L21887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21887)

```diff
-       return null !== (Wr = rr && xr.get(rr)) && void 0 !== Wr ? Wr : mr
+       return null !== (Ex = xx && rx.get(xx)) && void 0 !== Ex ? Ex : Kx
```

#### 2465. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21890` → after: `L21229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21229) · [Before (L21890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21890)

```diff
-   42591: (rr, Wr, or) => {
+   42773: (xx, Ex, Hx) => {
```

#### 2466. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21892` → after: `L21231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21231) · [Before (L21892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21892)

```diff
-       e: () => Lr,
+       b: () => ax,
```

#### 2467. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21899` → after: `L21236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21236) · [Before (L21899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21899)

```diff
-       s: () => wr,
+       t: () => Ax,
```

#### 2468. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21901-L21909` → after: `L21238-L21248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21238-L21248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21238-L21248) · [Before (L21901-L21909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21901-L21909)

```diff
-       w: () => kr,
-       x: () => Nr,
-       y: () => Ur,
-       B: () => Dr,
-       C: () => Or,
-       F: () => Br,
-       J: () => Er,
-       M: () => zr,
-       O: () => ar
+       z: () => Dx,
+       D: () => hx,
+       G: () => Xx,
+       I: () => jx,
+       K: () => Yx,
+       L: () => dx,
+       N: () => Fx,
+       P: () => Zx,
+       S: () => Px,
+       T: () => Sx,
+       U: () => bx
```

#### 2469. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21932-L21933` → after: `L21271-L21272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21271-L21272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21271-L21272) · [Before (L21932-L21933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21932-L21933)

```diff
-     var xr = or(42594),
-       Vr = or(42596);
+     var rx = Hx(42779),
+       vx = Hx(42783);
```

#### 2470. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21985` → after: `L21324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21324) · [Before (L21985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21985)

```diff
-       mr !== or && (or && (0, Vr.G)(or), rr[Wr] = or, mr && (0, Vr.A)(mr), rr.version++)
+       Kx !== Hx && (Hx && (0, vx.H)(Hx), xx[Ex] = Hx, Kx && (0, vx.C)(Kx), xx.version++)
```

#### 2471. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21993` → after: `L21332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21332) · [Before (L21993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21993)

```diff
-       return void 0 === Wr ? (0, xr.c)() : Wr
+       return void 0 === Ex ? (0, rx.g)() : Ex
```

#### 2472. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21999` → after: `L21338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21338) · [Before (L21999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L21999)

```diff
-         Zr = (0, xr.c)(Wr);
+         Bx = (0, rx.g)(Ex);
```

#### 2473. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22001` → after: `L21340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21340) · [Before (L22001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22001)

```diff
-       const dr = null !== (or = null === Zr || void 0 === Zr ? void 0 : Zr.create(Vr, Wr)) && void 0 !== or ? or : mr.defines();
+       const ox = null !== (Hx = null === Bx || void 0 === Bx ? void 0 : Bx.create(vx, Ex)) && void 0 !== Hx ? Hx : Kx.defines();
```

#### 2474. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22015` → after: `L21354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21354) · [Before (L22015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22015)

```diff
-         for (const rr of [Wr.diffuseTexture, Wr.opacityTexture, Wr.emissiveTexture, Wr.reflectionTexture]) rr && ((0, Vr.G)(rr), xr.push(rr));
+         for (const xx of [Ex.diffuseTexture, Ex.opacityTexture, Ex.emissiveTexture, Ex.reflectionTexture]) xx && ((0, vx.H)(xx), rx.push(xx));
```

#### 2475. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22021` → after: `L21360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21360) · [Before (L22021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22021)

```diff
-           if ("diffuseTexture" === xr || "opacityTexture" === xr || "emissiveTexture" === xr || "reflectionTexture" === xr) pr(rr, xr, null !== (Zr = Vr) && void 0 !== Zr ? Zr : null);
+           if ("diffuseTexture" === rx || "opacityTexture" === rx || "emissiveTexture" === rx || "reflectionTexture" === rx) Gx(xx, rx, null !== (Bx = vx) && void 0 !== Bx ? Bx : null);
```

#### 2476. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22026` → after: `L21365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21365) · [Before (L22026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22026)

```diff
-         for (const rr of xr)(0, Vr.A)(rr)
+         for (const xx of rx)(0, vx.C)(xx)
```

#### 2477. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22069` → after: `L21408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21408) · [Before (L22069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22069)

```diff
-       --rr.refs > 0 || (gr--, (0, Vr.z)(rr.gpu), pr(rr, "diffuseTexture", null), pr(rr, "opacityTexture", null), pr(rr, "emissiveTexture", null), pr(rr, "reflectionTexture", null), rr.mirror && (nr.delete(rr.mirror), rr.mirror = null))
+       --xx.refs > 0 || (cx--, (0, vx.B)(xx.gpu), Gx(xx, "diffuseTexture", null), Gx(xx, "opacityTexture", null), Gx(xx, "emissiveTexture", null), Gx(xx, "reflectionTexture", null), xx.mirror && (px.delete(xx.mirror), xx.mirror = null))
```

#### 2478. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22076` → after: `L21415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21415) · [Before (L22076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22076)

```diff
-   42596: (rr, Wr, or) => {
+   42783: (xx, Ex, Hx) => {
```

#### 2479. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22078` → after: `L21417-L21418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21417-L21418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21417-L21418) · [Before (L22078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22078)

```diff
-       A: () => lr,
+       B: () => Qx,
+       C: () => Rx,
```

#### 2480. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22080-L22082` → after: `L21420-L21421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21420-L21421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21420-L21421) · [Before (L22080-L22082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22080-L22082)

```diff
-       G: () => Lr,
-       J: () => Kr,
-       K: () => ar,
+       H: () => ax,
+       L: () => ux,
```

#### 2481. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22085-L22086` → after: `L21425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21425) · [Before (L22085-L22086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22085-L22086)

```diff
-       c: () => Vr,
-       f: () => xr,
+       e: () => vx,
```

#### 2482. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22090-L22091` → after: `L21430-L21431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21430-L21431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21430-L21431) · [Before (L22090-L22091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22090-L22091)

```diff
-       m: () => dr,
-       q: () => Zr,
+       o: () => ox,
+       s: () => Bx,
```

#### 2483. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22093-L22095` → after: `L21433-L21434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21433-L21434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21433-L21434) · [Before (L22093-L22095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22093-L22095)

```diff
-       w: () => Fr,
-       x: () => Ar,
-       z: () => Cr
+       v: () => Ax,
+       y: () => nx
```

#### 2484. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22097` → after: `L21436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21436) · [Before (L22097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22097)

```diff
-     var mr = or(42594);
+     var Kx = Hx(42779);
```

#### 2485. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22145-L22146` → after: `L21484-L21485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21484-L21485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21484-L21485) · [Before (L22145-L22146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22145-L22146)

```diff
-         wrapU: null !== (or = Br.wrapU) && void 0 !== or ? or : Rr,
-         wrapV: null !== (xr = Br.wrapV) && void 0 !== xr ? xr : Rr,
+         wrapU: null !== (Hx = Zx.wrapU) && void 0 !== Hx ? Hx : fx,
+         wrapV: null !== (rx = Zx.wrapV) && void 0 !== rx ? rx : fx,
```

#### 2486. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22150` → after: `L21489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21489) · [Before (L22150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22150)

```diff
-       return Ur.hasAlpha = null !== (Vr = Br.hasAlpha) && void 0 !== Vr && Vr, null === (Zr = (0, mr.c)(rr)) || void 0 === Zr || Zr.texture(Ur, rr, Wr), Ur
+       return Yx.hasAlpha = null !== (vx = Zx.hasAlpha) && void 0 !== vx && vx, null === (Bx = (0, Kx.g)(xx)) || void 0 === Bx || Bx.texture(Yx, xx, Ex), Yx
```

#### 2487. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22175` → after: `L21514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21514) · [Before (L22175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22175)

```diff
-       return Wr instanceof Error ? Wr : new Error(rr || "Failed to load texture")
+       return Ex instanceof Error ? Ex : new Error(xx || "Failed to load texture")
```

#### 2488. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22190` → after: `L21529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21529) · [Before (L22190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22190)

```diff
-       return null !== (Wr = null === (or = pr) || void 0 === or ? void 0 : or.loaded(rr)) && void 0 !== Wr ? Wr : null
+       return null !== (Ex = null === (Hx = Gx) || void 0 === Hx ? void 0 : Hx.loaded(xx)) && void 0 !== Ex ? Ex : null
```

#### 2489. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22222` → after: `L21561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21561) · [Before (L22222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22222)

```diff
-   42720: (rr, Wr, or) => {
+   42898: (xx, Ex, Hx) => {
```

#### 2490. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22385-L22387` → after: `L21724-L21726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21724-L21726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21724-L21726) · [Before (L22385-L22387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22385-L22387)

```diff
-       c: () => Vr,
-       g: () => xr,
-       h: () => Rr,
+       d: () => vx,
+       e: () => rx,
+       i: () => fx,
```

#### 2491. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22390-L22391` → after: `L21730-L21731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21730-L21731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21730-L21731) · [Before (L22390-L22391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22390-L22391)

```diff
-       o: () => Zr,
-       r: () => Er,
+       m: () => Px,
+       p: () => hx,
```

#### 2492. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22393-L22394` → after: `L21733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21733) · [Before (L22393-L22394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22393-L22394)

```diff
-       v: () => gr,
-       x: () => Xr
+       u: () => Tx
```

#### 2493. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22397` → after: `L21736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21736) · [Before (L22397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22397)

```diff
-   42704: (rr, Wr, or) => {
+   42883: (xx, Ex, Hx) => {
```

#### 2494. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22399-L22401` → after: `L21738-L21740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21738-L21740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21738-L21740) · [Before (L22399-L22401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22399-L22401)

```diff
-       e: () => Zr,
-       g: () => dr,
-       j: () => Rr
+       b: () => Bx,
+       f: () => ox,
+       i: () => fx
```

#### 2495. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22403-L22405` → after: `L21742-L21744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21742-L21744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21742-L21744) · [Before (L22403-L22405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22403-L22405)

```diff
-     var mr = or(42711),
-       xr = or(42720),
-       Vr = or(42722);
+     var Kx = Hx(42892),
+       rx = Hx(42898),
+       vx = Hx(42906);
```

#### 2496. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22415` → after: `L21754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21754) · [Before (L22415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22415)

```diff
-         this.owner = rr, this.geometry = Wr, this.zS = or, this.materials = mr, this.gpu = []
+         this.owner = xx, this.geometry = Ex, this.Ph = Hx, this.materials = Kx, this.gpu = []
```

#### 2497. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22426` → after: `L21765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21765) · [Before (L22426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22426)

```diff
-         this.flags.length < Zr && (this.layer = (0, Vr.l)(this.layer, Zr), this.flags = (0, Vr.l)(this.flags, Zr), this.version = (0, Vr.l)(this.version, Zr), this.radius = (0, Vr.l)(this.radius, Zr), this.visibility = (0, Vr.l)(this.visibility, Zr), this.sphere = (0, Vr.l)(this. … [truncated]
+         this.flags.length < Bx && (this.layer = (0, vx.k)(this.layer, Bx), this.flags = (0, vx.k)(this.flags, Bx), this.version = (0, vx.k)(this.version, Bx), this.radius = (0, vx.k)(this.radius, Bx), this.visibility = (0, vx.k)(this.visibility, Bx), this.sphere = (0, vx.k)(this. … [truncated]
```

#### 2498. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22447` → after: `L21786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21786) · [Before (L22447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22447)

```diff
-         this.looseIndex.length < this.nodes.capacity && (this.loose = (0, Vr.l)(this.loose, this.nodes.capacity), this.looseIndex = (0, Vr.l)(this.looseIndex, this.nodes.capacity));
+         this.looseIndex.length < this.nodes.capacity && (this.loose = (0, vx.k)(this.loose, this.nodes.capacity), this.looseIndex = (0, vx.k)(this.looseIndex, this.nodes.capacity));
```

#### 2499. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22463` → after: `L21802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21802) · [Before (L22463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22463)

```diff
-           un: or,
+           mp: Hx,
```

#### 2500. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22465` → after: `L21804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21804) · [Before (L22465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22465)

```diff
-           WS: xr
+           xh: rx
```

#### 2501. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22467` → after: `L21806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21806) · [Before (L22467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22467)

```diff
-         if (0 === (this.nodes.flags[rr] & Vr.h.mesh) || 0 === mr[rr] || or[Rr] * or[Rr + 1] * or[Rr + 2] === 0 || 0 === (dr & Zr.isVisible) || !(this.visibility[rr] > 0)) return !1;
+         if (0 === (this.nodes.flags[xx] & vx.e.mesh) || 0 === Kx[xx] || Hx[fx] * Hx[fx + 1] * Hx[fx + 2] === 0 || 0 === (ox & Bx.isVisible) || !(this.visibility[xx] > 0)) return !1;
```

#### 2502. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22489` → after: `L21828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21828) · [Before (L22489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22489)

```diff
-           un: dr,
+           mp: ox,
```

#### 2503. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22494` → after: `L21833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21833) · [Before (L22494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22494)

```diff
-           if (0 === (gr[Zr] & Vr.h.mesh) || (or[Zr] & Xr) !== Xr || 0 === Rr[Zr] || Number.isNaN(mr[Zr])) continue;
+           if (0 === (cx[Bx] & vx.e.mesh) || (Hx[Bx] & Tx) !== Tx || 0 === fx[Bx] || Number.isNaN(Kx[Bx])) continue;
```

#### 2504. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22513` → after: `L21852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21852) · [Before (L22513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22513)

```diff
-         const Wr = Vr.h.mesh | Vr.h.enabled;
+         const Ex = vx.e.mesh | vx.e.enabled;
```

#### 2505. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22523` → after: `L21862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21862) · [Before (L22523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22523)

```diff
-         if (this.nodes.worldNow(rr, Vr, Rr), (0, xr.h)(Rr, 0, gr), (0, xr.v)(Wr, 0, gr, Xr, 0), (0, xr.x)(Wr, 3, gr, Xr, 3), Xr[6] = Wr[6], (0, mr.o)(Xr), !(0, mr.m)(Xr, this.sphere, 4 * rr) || !(0, mr.k)(Xr, this.box, 6 * rr)) return -1;
+         if (this.nodes.worldNow(xx, vx, fx), (0, rx.i)(fx, 0, cx), (0, rx.t)(Ex, 0, cx, Tx, 0), (0, rx.u)(Ex, 3, cx, Tx, 3), Tx[6] = Ex[6], (0, Kx.s)(Tx), !(0, Kx.o)(Tx, this.sphere, 4 * xx) || !(0, Kx.k)(Tx, this.box, 6 * xx)) return -1;
```

#### 2506. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22527` → after: `L21866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21866) · [Before (L22527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22527)

```diff
-           const rr = (0, mr.f)(Zr.model, Zr.position, Xr, or, Zr.zS[2 * xr], Zr.zS[2 * xr + 1]); - 1 !== rr && (-1 === Sr || rr < Sr) && (Sr = rr)
+           const xx = (0, Kx.d)(Bx.model, Bx.position, Tx, Hx, Bx.Ph[2 * rx], Bx.Ph[2 * rx + 1]); - 1 !== xx && (-1 === hx || xx < hx) && (hx = xx)
```

#### 2507. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22530` → after: `L21869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21869) · [Before (L22530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22530)

```diff
-         (0, xr.v)(Xr, 0, Rr, nr, 0), nr[3] = Xr[3] * Sr, nr[4] = Xr[4] * Sr, nr[5] = Xr[5] * Sr, (0, xr.x)(nr, 3, Rr, dr, 0), dr[0] += nr[0], dr[1] += nr[1], dr[2] += nr[2];
+         (0, rx.t)(Tx, 0, fx, px, 0), px[3] = Tx[3] * hx, px[4] = Tx[4] * hx, px[5] = Tx[5] * hx, (0, rx.u)(px, 3, fx, ox, 0), ox[0] += px[0], ox[1] += px[1], ox[2] += px[2];
```

#### 2508. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22540` → after: `L21879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21879) · [Before (L22540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22540)

```diff
-         const mr = or ? this.flags[rr] | Wr : this.flags[rr] & ~Wr;
+         const Kx = Hx ? this.flags[xx] | Ex : this.flags[xx] & ~Ex;
```

#### 2509. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22546` → after: `L21885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21885) · [Before (L22546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22546)

```diff
-         for (let or = 0; or < rr.length; or++) 0 !== (rr[or] & Vr.h.mesh) && Wr++;
+         for (let Hx = 0; Hx < xx.length; Hx++) 0 !== (xx[Hx] & vx.e.mesh) && Ex++;
```

#### 2510. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22551` → after: `L21890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21890) · [Before (L22551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22551)

```diff
-   42722: (rr, Wr, or) => {
+   42906: (xx, Ex, Hx) => {
```

#### 2511. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22553-L22556` → after: `L21892-L21895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21892-L21895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21892-L21895) · [Before (L22553-L22556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22553-L22556)

```diff
-       d: () => xr,
-       h: () => Vr,
-       i: () => dr,
-       l: () => Rr
+       b: () => rx,
+       e: () => vx,
+       g: () => ox,
+       k: () => fx
```

#### 2512. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22558` → after: `L21897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21897) · [Before (L22558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22558)

```diff
-     var mr = or(42720);
+     var Kx = Hx(42898);
```

#### 2513. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22576` → after: `L21915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21915) · [Before (L22576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22576)

```diff
-         this.capacity = 0, this.liveCount = 0, this.parent = new Int32Array(0), this.position = new Float64Array(0), this.rotation = new Float64Array(0), this.un = new Float64Array(0), this.WS = new Float32Array(0), this.flags = new Uint8Array(0), this.billboard = new Uint8Array( … [truncated]
+         this.capacity = 0, this.liveCount = 0, this.parent = new Int32Array(0), this.position = new Float64Array(0), this.rotation = new Float64Array(0), this.mp = new Float64Array(0), this.xh = new Float32Array(0), this.flags = new Uint8Array(0), this.billboard = new Uint8Array( … [truncated]
```

#### 2514. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22580` → after: `L21919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21919) · [Before (L22580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22580)

```diff
-         return this.freeCount > 0 ? rr = this.free[--this.freeCount] : (this.rows === this.capacity && this.grow(Math.max(16, 2 * this.capacity)), rr = this.rows++), this.parent[rr] = Wr, this.position.fill(0, 3 * rr, 3 * rr + 3), this.rotation.set(Zr, 4 * rr), this.un.fill(1, 3  … [truncated]
+         return this.freeCount > 0 ? xx = this.free[--this.freeCount] : (this.rows === this.capacity && this.grow(Math.max(16, 2 * this.capacity)), xx = this.rows++), this.parent[xx] = Ex, this.position.fill(0, 3 * xx, 3 * xx + 3), this.rotation.set(Bx, 4 * xx), this.mp.fill(1, 3  … [truncated]
```

#### 2515. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22583` → after: `L21922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21922) · [Before (L22583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22583)

```diff
-         0 !== (this.flags[rr] & Vr.live) && (this.flags[rr] = 0, this.sources[rr] = null, this.enabled[rr] = 0, this.wE[this.disposedCount + this.pendingCount++] = rr, this.orderStale = !0, this.liveCount--)
+         0 !== (this.flags[xx] & vx.live) && (this.flags[xx] = 0, this.sources[xx] = null, this.enabled[xx] = 0, this.hP[this.disposedCount + this.pendingCount++] = xx, this.orderStale = !0, this.liveCount--)
```

#### 2516. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22586` → after: `L21925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21925) · [Before (L22586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22586)

```diff
-         this.parent[rr] = Wr, this.YG[rr] = 1, this.orderStale = !0
+         this.parent[xx] = Ex, this.QV[xx] = 1, this.orderStale = !0
```

#### 2517. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22590` → after: `L21929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21929) · [Before (L22590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22590)

```diff
-         this.position[xr] = Wr, this.position[xr + 1] = or, this.position[xr + 2] = mr, this.YG[rr] = 1
+         this.position[rx] = Ex, this.position[rx + 1] = Hx, this.position[rx + 2] = Kx, this.QV[xx] = 1
```

#### 2518. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22594` → after: `L21933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21933) · [Before (L22594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22594)

```diff
-         this.rotation[Vr] = Wr, this.rotation[Vr + 1] = or, this.rotation[Vr + 2] = mr, this.rotation[Vr + 3] = xr, this.YG[rr] = 1
+         this.rotation[vx] = Ex, this.rotation[vx + 1] = Hx, this.rotation[vx + 2] = Kx, this.rotation[vx + 3] = rx, this.QV[xx] = 1
```

#### 2519. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22598` → after: `L21937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21937) · [Before (L22598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22598)

```diff
-         Vr[0] = or, Vr[1] = Wr, Vr[2] = xr, (0, mr.l)(Vr, 0, this.rotation, 4 * rr), this.YG[rr] = 1
+         vx[0] = Hx, vx[1] = Ex, vx[2] = rx, (0, Kx.k)(vx, 0, this.rotation, 4 * xx), this.QV[xx] = 1
```

#### 2520. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22602` → after: `L21941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21941) · [Before (L22602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22602)

```diff
-         this.un[xr] = Wr, this.un[xr + 1] = or, this.un[xr + 2] = mr, this.YG[rr] = 1
+         this.mp[rx] = Ex, this.mp[rx + 1] = Hx, this.mp[rx + 2] = Kx, this.QV[xx] = 1
```

#### 2521. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22608` → after: `L21947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21947) · [Before (L22608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22608)

```diff
-         this.billboard[rr] = Wr, this.YG[rr] = 1
+         this.billboard[xx] = Ex, this.QV[xx] = 1
```

#### 2522. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22611` → after: `L21950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21950) · [Before (L22611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22611)

```diff
-         this.setFlag(rr, Vr.infiniteDistance, Wr), this.YG[rr] = 1
+         this.setFlag(xx, vx.infiniteDistance, Ex), this.QV[xx] = 1
```

#### 2523. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22617` → after: `L21956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21956) · [Before (L22617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22617)

```diff
-         this.sources[rr] = Wr, this.setFlag(rr, Vr.copied, null !== Wr), this.YG[rr] = 1
+         this.sources[xx] = Ex, this.setFlag(xx, vx.copied, null !== Ex), this.QV[xx] = 1
```

#### 2524. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22622-L22623` → after: `L21961-L21962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21961-L21962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21961-L21962) · [Before (L22622-L22623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22622-L22623)

```diff
-         for (let xr = 0; xr < this.disposedCount; xr++) this.free[this.freeCount++] = this.wE[xr];
-         this.wE.copyWithin(0, this.disposedCount, this.disposedCount + this.pendingCount), this.disposedCount = this.pendingCount, this.pendingCount = 0, this.orderStale && this.sortParentsFirst(), this.cameraBillboards(Wr);
+         for (let rx = 0; rx < this.disposedCount; rx++) this.free[this.freeCount++] = this.hP[rx];
+         this.hP.copyWithin(0, this.disposedCount, this.disposedCount + this.pendingCount), this.disposedCount = this.pendingCount, this.pendingCount = 0, this.orderStale && this.sortParentsFirst(), this.cameraBillboards(Ex);
```

#### 2525. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22629` → after: `L21968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21968) · [Before (L22629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22629)

```diff
-           YG: Rr,
+           QV: fx,
```

#### 2526. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22642` → after: `L21981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21981) · [Before (L22642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22642)

```diff
-           0 === Rr[rr] && !zr && (Er < 0 || Xr[rr] === gr[Er]) || (Rr[rr] = 0, Er >= 0 && (Xr[rr] = gr[Er]), Ur ? this.out.set(this.sources[rr]) : this.computeWorld(rr, Er, Nr, Wr, this.WS, 16 * Er), this.storeWorld(rr) && gr[rr]++)
+           0 === fx[xx] && !Sx && (Px < 0 || Tx[xx] === cx[Px]) || (fx[xx] = 0, Px >= 0 && (Tx[xx] = cx[Px]), Yx ? this.out.set(this.sources[xx]) : this.computeWorld(xx, Px, jx, Ex, this.xh, 16 * Px), this.storeWorld(xx) && cx[xx]++)
```

#### 2527. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22646` → after: `L21985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21985) · [Before (L22646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22646)

```diff
-         this.flags[rr] = or ? this.flags[rr] | Wr : this.flags[rr] & ~Wr
+         this.flags[xx] = Hx ? this.flags[xx] | Ex : this.flags[xx] & ~Ex
```

#### 2528. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22649` → after: `L21988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21988) · [Before (L22649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22649)

```diff
-         this.capacity = rr, this.parent = Rr(this.parent, rr), this.position = Rr(this.position, 3 * rr), this.rotation = Rr(this.rotation, 4 * rr), this.un = Rr(this.un, 3 * rr), this.WS = Rr(this.WS, 16 * rr), this.worldBits = new Uint32Array(this.WS.buffer), this.flags = Rr(th … [truncated]
+         this.capacity = xx, this.parent = fx(this.parent, xx), this.position = fx(this.position, 3 * xx), this.rotation = fx(this.rotation, 4 * xx), this.mp = fx(this.mp, 3 * xx), this.xh = fx(this.xh, 16 * xx), this.worldBits = new Uint32Array(this.xh.buffer), this.flags = fx(th … [truncated]
```

#### 2529. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22655` → after: `L21994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L21994) · [Before (L22655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22655)

```diff
-           YG: or,
+           QV: Hx,
```

#### 2530. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22680` → after: `L22019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22019) · [Before (L22680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22680)

```diff
-         Wr.set(rr.viewMatrix), Wr[12] = 0, Wr[13] = 0, Wr[14] = 0, (0, mr.h)(Wr, 0, or), (0, mr.r)(or, this.scale, this.facing, xr), Vr[0] = 0, (0, mr.g)(xr, Vr, 1), Vr[2] = 0, (0, mr.l)(Vr, 0, xr, 0), (0, mr.o)(xr, this.billboardY)
+         Ex.set(xx.viewMatrix), Ex[12] = 0, Ex[13] = 0, Ex[14] = 0, (0, Kx.i)(Ex, 0, Hx), (0, Kx.m)(Hx, this.scale, this.facing, rx), vx[0] = 0, (0, Kx.e)(rx, vx, 1), vx[2] = 0, (0, Kx.k)(vx, 0, rx, 0), (0, Kx.l)(rx, this.billboardY)
```

#### 2531. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22686` → after: `L22025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22025) · [Before (L22686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22686)

```diff
-           YG: Zr,
+           QV: Bx,
```

#### 2532. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22693` → after: `L22032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22032) · [Before (L22693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22693)

```diff
-           const Wr = this.WS,
+           const Ex = this.xh,
```

#### 2533. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22700` → after: `L22039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22039) · [Before (L22700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22700)

```diff
-             0 !== (xr[rr] & Vr.copied) ? this.out.set(this.sources[rr]) : this.computeWorld(rr, Zr, this.billboard[rr], Wr, Xr === gr ? this.WS : or, Xr === gr ? 16 * Zr : 0), or.set(this.out)
+             0 !== (rx[xx] & vx.copied) ? this.out.set(this.sources[xx]) : this.computeWorld(xx, Bx, this.billboard[xx], Ex, Tx === cx ? this.xh : Hx, Tx === cx ? 16 * Bx : 0), Hx.set(this.out)
```

#### 2534. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22713` → after: `L22052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22052) · [Before (L22713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22713)

```diff
-         }(0, mr.c)(this.un, nr, this.rotation, 4 * rr, Sr, Er, Wr < 0 ? gr : Xr), Wr >= 0 && (or === xr.none ? (0, mr.j)(Xr, dr, Rr, gr) : ((0, mr.t)(dr, Rr, this.scale, this.inverse, this.parentPart), (0, mr.j)(Xr, this.parentPart, 0, gr))), or === xr.all ? this.turn(this.billbo … [truncated]
+         }(0, Kx.d)(this.mp, px, this.rotation, 4 * xx, hx, Px, Ex < 0 ? cx : Tx), Ex >= 0 && (Hx === rx.none ? (0, Kx.j)(Tx, ox, fx, cx) : ((0, Kx.p)(ox, fx, this.scale, this.inverse, this.parentPart), (0, Kx.j)(Tx, this.parentPart, 0, cx))), Hx === rx.all ? this.turn(this.billbo … [truncated]
```

#### 2535. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22724` → after: `L22063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22063) · [Before (L22724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22724)

```diff
-         (0, mr.h)(this.out, 0, Wr);
+         (0, Kx.i)(this.out, 0, Ex);
```

#### 2536. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22738` → after: `L22077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22077) · [Before (L22738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22738)

```diff
-         nr[0] = -Math.atan2(Rr, Math.sqrt(dr * dr + gr * gr)), nr[1] = -Math.atan2(gr, dr) + Math.PI / 2, (0, mr.l)(nr, 0, this.quaternion, 0), (0, mr.o)(this.quaternion, this.facing), this.turn(this.facing)
+         px[0] = -Math.atan2(fx, Math.sqrt(ox * ox + cx * cx)), px[1] = -Math.atan2(cx, ox) + Math.PI / 2, (0, Kx.k)(px, 0, this.quaternion, 0), (0, Kx.l)(this.quaternion, this.facing), this.turn(this.facing)
```

#### 2537. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22746` → after: `L22085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22085) · [Before (L22746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22746)

```diff
-           if (Wr[mr + xr] !== or[xr]) return this.WS.set(this.out, mr), !0;
+           if (Ex[Kx + rx] !== Hx[rx]) return this.xh.set(this.out, Kx), !0;
```

#### 2538. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22756` → after: `L22095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22095) · [Before (L22756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22756)

```diff
-   43334: (rr, Wr, or) => {
+   43528: (xx, Ex, Hx) => {
```

#### 2539. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22759` → after: `L22098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22098) · [Before (L22759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22759)

```diff
-       e: () => Br,
+       f: () => Zx,
```

#### 2540. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22763` → after: `L22102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22102) · [Before (L22763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22763)

```diff
-       n: () => Zr
+       p: () => Bx
```

#### 2541. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22765-L22767` → after: `L22104-L22106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22104-L22106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22104-L22106) · [Before (L22765-L22767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22765-L22767)

```diff
-     var mr = or(2280),
-       xr = or(5546),
-       Vr = or(2950);
+     var Kx = Hx(2391),
+       rx = Hx(5653),
+       vx = Hx(3058);
```

#### 2542. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22770` → after: `L22109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22109) · [Before (L22770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22770)

```diff
-       Rr = (0, mr.n)(20),
+       fx = (0, Kx.l)(20),
```

#### 2543. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22776-L22780` → after: `L22115-L22119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22115-L22119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22115-L22119) · [Before (L22776-L22780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22776-L22780)

```diff
-       Xr = (0, mr.n)(40),
-       nr = (0, mr.n)(0),
-       Sr = (0, mr.n)(20),
-       Er = (0, mr.n)(35),
-       Br = (0, mr.n)(40),
+       Tx = (0, Kx.l)(40),
+       px = (0, Kx.l)(0),
+       hx = (0, Kx.l)(20),
+       Px = (0, Kx.l)(35),
+       Zx = (0, Kx.l)(40),
```

#### 2544. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22784` → after: `L22123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22123) · [Before (L22784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22784)

```diff
-         textureOffsets: Vr.c,
+         textureOffsets: vx.d,
```

#### 2545. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22983` → after: `L22322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22322) · [Before (L22983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22983)

```diff
-               softTolerance: (0, mr.n)(60),
+               softTolerance: (0, Kx.l)(60),
```

#### 2546. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L22999` → after: `L22338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22338) · [Before (L22999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L22999)

```diff
-               softTolerance: (0, mr.n)(60),
+               softTolerance: (0, Kx.l)(60),
```

#### 2547. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23014` → after: `L22353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22353) · [Before (L23014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23014)

```diff
-               softTolerance: (0, mr.n)(60),
+               softTolerance: (0, Kx.l)(60),
```

#### 2548. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23244` → after: `L22583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22583) · [Before (L23244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23244)

```diff
-               softTolerance: (0, mr.n)(60),
+               softTolerance: (0, Kx.l)(60),
```

#### 2549. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23319` → after: `L22658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22658) · [Before (L23319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23319)

```diff
-             softTolerance: (0, mr.n)(60),
+             softTolerance: (0, Kx.l)(60),
```

#### 2550. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23324` → after: `L22663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22663) · [Before (L23324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23324)

```diff
-             softTolerance: (0, mr.n)(60),
+             softTolerance: (0, Kx.l)(60),
```

#### 2551. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23460` → after: `L22799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22799) · [Before (L23460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23460)

```diff
-   43342: (rr, Wr, or) => {
+   43533: (xx, Ex, Hx) => {
```

#### 2552. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23462` → after: `L22801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22801) · [Before (L23462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23462)

```diff
-       d: () => Br
+       b: () => Zx
```

#### 2553. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23464-L23465` → after: `L22803-L22804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22803-L22804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22803-L22804) · [Before (L23464-L23465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23464-L23465)

```diff
-     var mr = or(860),
-       xr = or(43127);
+     var Kx = Hx(873),
+       rx = Hx(43304);
```

#### 2554. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23479-L23480` → after: `L22818-L22819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22818-L22819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22818-L22819) · [Before (L23479-L23480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23479-L23480)

```diff
-         nn: .5,
-         Exr: !1
+         IT: .5,
+         bKx: !1
```

#### 2555. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23493-L23494` → after: `L22832-L22833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22832-L22833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22832-L22833) · [Before (L23493-L23494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23493-L23494)

```diff
-         nn: .5,
-         Exr: !1
+         IT: .5,
+         bKx: !1
```

#### 2556. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23498-L23499` → after: `L22837-L22838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22837-L22838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22837-L22838) · [Before (L23498-L23499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23498-L23499)

```diff
-           width: mr.c.lE,
-           height: mr.c.QE
+           width: Kx.f.BP,
+           height: Kx.f.oP
```

#### 2557. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23502-L23503` → after: `L22841-L22842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22841-L22842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22841-L22842) · [Before (L23502-L23503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23502-L23503)

```diff
-           width: mr.c.lE + .4,
-           height: mr.c.QE + .6
+           width: Kx.f.BP + .4,
+           height: Kx.f.oP + .6
```

#### 2558. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23505-L23508` → after: `L22844-L22847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22844-L22847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22844-L22847) · [Before (L23505-L23508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23505-L23508)

```diff
-         eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
-         rideHeight: mr.c.QE - .3,
-         nn: .5,
-         Exr: !1
+         eyeHeight: Kx.f.oP * Kx.f.playerEyeToHeightRatio,
+         rideHeight: Kx.f.oP - .3,
+         IT: .5,
+         bKx: !1
```

#### 2559. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23521-L23522` → after: `L22860-L22861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22860-L22861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22860-L22861) · [Before (L23521-L23522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23521-L23522)

```diff
-         nn: .5,
-         Exr: !1
+         IT: .5,
+         bKx: !1
```

#### 2560. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23535-L23536` → after: `L22874-L22875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22874-L22875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22874-L22875) · [Before (L23535-L23536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23535-L23536)

```diff
-         nn: .5,
-         Exr: !1
+         IT: .5,
+         bKx: !1
```

#### 2561. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23549-L23550` → after: `L22888-L22889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22888-L22889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22888-L22889) · [Before (L23549-L23550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23549-L23550)

```diff
-         nn: .5,
-         Exr: !1
+         IT: .5,
+         bKx: !1
```

#### 2562. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23563-L23564` → after: `L22902-L22903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22902-L22903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22902-L22903) · [Before (L23563-L23564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23563-L23564)

```diff
-         nn: .5,
-         Exr: !1
+         IT: .5,
+         bKx: !1
```

#### 2563. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23570-L23571` → after: `L22909-L22910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22909-L22910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22909-L22910) · [Before (L23570-L23571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23570-L23571)

```diff
-             width: mr.c.lE,
-             height: mr.c.QE
+             width: Kx.f.BP,
+             height: Kx.f.oP
```

#### 2564. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23574-L23575` → after: `L22913-L22914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22913-L22914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22913-L22914) · [Before (L23574-L23575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23574-L23575)

```diff
-             width: mr.c.lE + .4,
-             height: mr.c.QE + .6
+             width: Kx.f.BP + .4,
+             height: Kx.f.oP + .6
```

#### 2565. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23577-L23580` → after: `L22916-L22919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22916-L22919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22916-L22919) · [Before (L23577-L23580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23577-L23580)

```diff
-           eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
-           rideHeight: mr.c.QE - .1,
-           nn: xr.e.nn,
-           Exr: !0
+           eyeHeight: Kx.f.oP * Kx.f.playerEyeToHeightRatio,
+           rideHeight: Kx.f.oP - .1,
+           IT: rx.d.IT,
+           bKx: !0
```

#### 2566. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23596-L23597` → after: `L22935-L22936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22935-L22936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22935-L22936) · [Before (L23596-L23597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23596-L23597)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2567. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23610-L23611` → after: `L22949-L22950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22949-L22950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22949-L22950) · [Before (L23610-L23611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23610-L23611)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2568. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23624-L23625` → after: `L22963-L22964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22963-L22964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22963-L22964) · [Before (L23624-L23625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23624-L23625)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2569. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23638-L23639` → after: `L22977-L22978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22977-L22978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22977-L22978) · [Before (L23638-L23639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23638-L23639)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2570. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23653-L23654` → after: `L22992-L22993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22992-L22993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L22992-L22993) · [Before (L23653-L23654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23653-L23654)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2571. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23667-L23668` → after: `L23006-L23007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23006-L23007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23006-L23007) · [Before (L23667-L23668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23667-L23668)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2572. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23684-L23685` → after: `L23023-L23024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23023-L23024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23023-L23024) · [Before (L23684-L23685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23684-L23685)

```diff
-             width: mr.c.lE,
-             height: mr.c.QE
+             width: Kx.f.BP,
+             height: Kx.f.oP
```

#### 2573. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23688` → after: `L23027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23027) · [Before (L23688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23688)

```diff
-             width: mr.c.lE + .4,
+             width: Kx.f.BP + .4,
```

#### 2574. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23693-L23694` → after: `L23032-L23033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23032-L23033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23032-L23033) · [Before (L23693-L23694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23693-L23694)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2575. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23709-L23710` → after: `L23048-L23049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23048-L23049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23048-L23049) · [Before (L23709-L23710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23709-L23710)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2576. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23724-L23725` → after: `L23063-L23064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23063-L23064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23063-L23064) · [Before (L23724-L23725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23724-L23725)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2577. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23739-L23740` → after: `L23078-L23079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23078-L23079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23078-L23079) · [Before (L23739-L23740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23739-L23740)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2578. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23760-L23761` → after: `L23099-L23100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23099-L23100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23099-L23100) · [Before (L23760-L23761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23760-L23761)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2579. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23775-L23776` → after: `L23114-L23115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23114-L23115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23114-L23115) · [Before (L23775-L23776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23775-L23776)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2580. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23789-L23790` → after: `L23128-L23129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23128-L23129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23128-L23129) · [Before (L23789-L23790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23789-L23790)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2581. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23794-L23795` → after: `L23133-L23134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23133-L23134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23133-L23134) · [Before (L23794-L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23794-L23795)

```diff
-             width: mr.c.lE,
-             height: mr.c.QE
+             width: Kx.f.BP,
+             height: Kx.f.oP
```

#### 2582. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23798-L23799` → after: `L23137-L23138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23137-L23138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23137-L23138) · [Before (L23798-L23799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23798-L23799)

```diff
-             width: mr.c.lE + .4,
-             height: mr.c.QE + .6
+             width: Kx.f.BP + .4,
+             height: Kx.f.oP + .6
```

#### 2583. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23801-L23804` → after: `L23140-L23143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23140-L23143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23140-L23143) · [Before (L23801-L23804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23801-L23804)

```diff
-           eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
-           rideHeight: mr.c.QE - .1,
-           nn: .5,
-           Exr: !1
+           eyeHeight: Kx.f.oP * Kx.f.playerEyeToHeightRatio,
+           rideHeight: Kx.f.oP - .1,
+           IT: .5,
+           bKx: !1
```

#### 2584. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23817-L23818` → after: `L23156-L23157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23156-L23157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23156-L23157) · [Before (L23817-L23818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23817-L23818)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2585. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23822-L23823` → after: `L23161-L23162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23161-L23162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23161-L23162) · [Before (L23822-L23823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23822-L23823)

```diff
-             width: mr.c.lE,
-             height: mr.c.QE
+             width: Kx.f.BP,
+             height: Kx.f.oP
```

#### 2586. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23826-L23827` → after: `L23165-L23166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23165-L23166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23165-L23166) · [Before (L23826-L23827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23826-L23827)

```diff
-             width: mr.c.lE + .4,
-             height: mr.c.QE + .6
+             width: Kx.f.BP + .4,
+             height: Kx.f.oP + .6
```

#### 2587. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23829-L23832` → after: `L23168-L23171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23168-L23171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23168-L23171) · [Before (L23829-L23832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23829-L23832)

```diff
-           eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
-           rideHeight: mr.c.QE - .1,
-           nn: .5,
-           Exr: !1
+           eyeHeight: Kx.f.oP * Kx.f.playerEyeToHeightRatio,
+           rideHeight: Kx.f.oP - .1,
+           IT: .5,
+           bKx: !1
```

#### 2588. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23845-L23846` → after: `L23184-L23185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23184-L23185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23184-L23185) · [Before (L23845-L23846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23845-L23846)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2589. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23859-L23860` → after: `L23198-L23199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23198-L23199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23198-L23199) · [Before (L23859-L23860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23859-L23860)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2590. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23873-L23874` → after: `L23212-L23213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23212-L23213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23212-L23213) · [Before (L23873-L23874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23873-L23874)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2591. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23887-L23888` → after: `L23226-L23227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23226-L23227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23226-L23227) · [Before (L23887-L23888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23887-L23888)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2592. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23901-L23902` → after: `L23240-L23241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23240-L23241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23240-L23241) · [Before (L23901-L23902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23901-L23902)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2593. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23915-L23916` → after: `L23254-L23255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23254-L23255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23254-L23255) · [Before (L23915-L23916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23915-L23916)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2594. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23929-L23930` → after: `L23268-L23269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23268-L23269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23268-L23269) · [Before (L23929-L23930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23929-L23930)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2595. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23943-L23944` → after: `L23282-L23283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23282-L23283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23282-L23283) · [Before (L23943-L23944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23943-L23944)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2596. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23966-L23967` → after: `L23305-L23306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23305-L23306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23305-L23306) · [Before (L23966-L23967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23966-L23967)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2597. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23980-L23981` → after: `L23319-L23320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23319-L23320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23319-L23320) · [Before (L23980-L23981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23980-L23981)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2598. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L23994-L23995` → after: `L23333-L23334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23333-L23334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23333-L23334) · [Before (L23994-L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L23994-L23995)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2599. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L24008-L24009` → after: `L23347-L23348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23347-L23348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23347-L23348) · [Before (L24008-L24009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L24008-L24009)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2600. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L24022-L24023` → after: `L23361-L23362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23361-L23362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23361-L23362) · [Before (L24022-L24023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L24022-L24023)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2601. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L24037-L24038` → after: `L23376-L23377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23376-L23377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23376-L23377) · [Before (L24037-L24038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L24037-L24038)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2602. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L24060-L24061` → after: `L23399-L23400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23399-L23400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23399-L23400) · [Before (L24060-L24061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L24060-L24061)

```diff
-           nn: .5,
-           Exr: !1
+           IT: .5,
+           bKx: !1
```

#### 2603. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L24069` → after: `L23408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23408) · [Before (L24069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L24069)

```diff
-   43349: (rr, Wr, or) => {
+   43541: (xx, Ex, Hx) => {
```

#### 2604. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L24071` → after: `L23410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23410) · [Before (L24071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L24071)

```diff
-       c: () => xr
+       d: () => rx
```

#### 2605. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L24095` → after: `L23434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23434) · [Before (L24095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L24095)

```diff
-       return null !== (Wr = Zr[rr]) && void 0 !== Wr ? Wr : null
+       return null !== (Ex = Bx[xx]) && void 0 !== Ex ? Ex : null
```

#### 2606. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L24167` → after: `L23506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23506) · [Before (L24167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L24167)

```diff
-   43326: (rr, Wr, or) => {
+   43520: (xx, Ex, Hx) => {
```

#### 2607. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L24169` → after: `L23508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R23508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L23508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L23508) · [Before (L24169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L24169)

```diff
-       d: () => xr
+       b: () => rx
```

#### 2608. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L24955` → after: `L24294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24294) · [Before (L24955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L24955)

```diff
-   42944: (rr, Wr, or) => {
+   43118: (xx, Ex, Hx) => {
```

#### 2609. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L24957` → after: `L24296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24296) · [Before (L24957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L24957)

```diff
-       b: () => mr
+       c: () => Kx
```

#### 2610. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L24961` → after: `L24300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24300) · [Before (L24961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L24961)

```diff
-   41124: (rr, Wr, or) => {
+   41290: (xx, Ex, Hx) => {
```

#### 2611. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L24963` → after: `L24302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24302) · [Before (L24963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L24963)

```diff
-       c: () => mr
+       b: () => Kx
```

#### 2612. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25125` → after: `L24464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24464) · [Before (L25125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25125)

```diff
-   43071: (rr, Wr, or) => {
+   43242: (xx, Ex, Hx) => {
```

#### 2613. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25127-L25128` → after: `L24466-L24467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24466-L24467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24466-L24467) · [Before (L25127-L25128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25127-L25128)

```diff
-       b: () => xr,
-       e: () => Vr
+       e: () => rx,
+       f: () => vx
```

#### 2614. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25130` → after: `L24469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24469) · [Before (L25130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25130)

```diff
-     var mr = or(11845);
+     var Kx = Hx(12047);
```

#### 2615. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25143` → after: `L24482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24482) · [Before (L25143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25143)

```diff
-         xr = mr.g[rr].soundType,
+         rx = Kx.h[xx].soundType,
```

#### 2616. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25147-L25148` → after: `L24486-L24487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24486-L24487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24486-L24487) · [Before (L25147-L25148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25147-L25148)

```diff
-         const xr = mr.g[rr].harvestType;
-         return void 0 === xr ? (console.error("no harvest type for block", mr.g[rr], mr.g[rr].name, Wr), "stone") : or[xr]
+         const rx = Kx.h[xx].harvestType;
+         return void 0 === rx ? (console.error("no harvest type for block", Kx.h[xx], Kx.h[xx].name, Ex), "stone") : Hx[rx]
```

#### 2617. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25159` → after: `L24498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24498) · [Before (L25159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25159)

```diff
-   42820: (rr, Wr, or) => {
+   42999: (xx, Ex, Hx) => {
```

#### 2618. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25164-L25165` → after: `L24503-L24504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24503-L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24503-L24504) · [Before (L25164-L25165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25164-L25165)

```diff
-       l: () => Zr,
-       o: () => Vr
+       i: () => Bx,
+       j: () => vx
```

#### 2619. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25175` → after: `L24514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24514) · [Before (L25175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25175)

```diff
-   42843: (rr, Wr, or) => {
+   43018: (xx, Ex, Hx) => {
```

#### 2620. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25178-L25179` → after: `L24517-L24518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24517-L24518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24517-L24518) · [Before (L25178-L25179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25178-L25179)

```diff
-       f: () => Or,
-       h: () => wr
+       c: () => Fx,
+       d: () => Dx
```

#### 2621. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25181` → after: `L24520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24520) · [Before (L25181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25181)

```diff
-     var mr = or(42833);
+     var Kx = Hx(43010);
```

#### 2622. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25231-L25232` → after: `L24570-L24571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24570-L24571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24570-L24571) · [Before (L25231-L25232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25231-L25232)

```diff
-       if (rr.loop === mr.j.Loop || null !== rr.animTimeUpdate) return 1 / 0;
-       if (rr.loop === mr.j.Hold && rr.lengthSeconds > 0) return rr.startDelaySeconds + rr.lengthSeconds;
+       if (xx.loop === Kx.e.Loop || null !== xx.animTimeUpdate) return 1 / 0;
+       if (xx.loop === Kx.e.Hold && xx.lengthSeconds > 0) return xx.startDelaySeconds + xx.lengthSeconds;
```

#### 2623. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25234` → after: `L24573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24573) · [Before (L25234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25234)

```diff
-       return or ? 1 / 0 : rr.startDelaySeconds + Wr + 2 * mr.l
+       return Hx ? 1 / 0 : xx.startDelaySeconds + Ex + 2 * Kx.i
```

#### 2624. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25256` → after: `L24595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24595) · [Before (L25256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25256)

```diff
-       return "number" === typeof rr ? rr : rr.constant
+       return "number" === typeof xx ? xx : xx.constant
```

#### 2625. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25258-L25260` → after: `L24597-L24599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24597-L24599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24597-L24599) · [Before (L25258-L25260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25258-L25260)

```diff
-     var Er = or(42852),
-       Br = or(42828),
-       Nr = or(42835);
+     var Px = Hx(43021),
+       Zx = Hx(43002),
+       jx = Hx(43016);
```

#### 2626. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25266-L25268` → after: `L24605-L24607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24605-L24607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24605-L24607) · [Before (L25266-L25268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25266-L25268)

```diff
-         ["rotation", mr.f.Rotation],
-         ["position", mr.f.Position],
-         ["scale", mr.f.Scale]
+         ["rotation", Kx.c.Rotation],
+         ["position", Kx.c.Position],
+         ["scale", Kx.c.Scale]
```

#### 2627. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25274` → after: `L24613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24613) · [Before (L25274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25274)

```diff
-       if (rr.length > zr) return Fr(Wr, `file is ${rr.length} characters, over the 524288 limit`);
+       if (xx.length > Sx) return Ax(Ex, `file is ${xx.length} characters, over the 524288 limit`);
```

#### 2628. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25279` → after: `L24618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24618) · [Before (L25279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25279)

```diff
-         return Fr(Wr, `invalid JSON: ${xr.message}`)
+         return Ax(Ex, `invalid JSON: ${rx.message}`)
```

#### 2629. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25284` → after: `L24623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24623) · [Before (L25284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25284)

```diff
-         return Fr(Wr, `could not be loaded: ${xr.message}`)
+         return Ax(Ex, `could not be loaded: ${rx.message}`)
```

#### 2630. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25303` → after: `L24642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24642) · [Before (L25303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25303)

```diff
-         if (!(0, Br.n)(rr)) return Fr(this.source, "the file is not a JSON object");
+         if (!(0, Zx.l)(xx)) return Ax(this.source, "the file is not a JSON object");
```

#### 2631. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25305` → after: `L24644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24644) · [Before (L25305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25305)

```diff
-         if ("string" !== typeof Wr || !Ur.includes(Wr)) return Fr(this.source, `unsupported format_version ${JSON.stringify(Wr)}; expected one of ${Ur.join(", ")}`);
+         if ("string" !== typeof Ex || !Yx.includes(Ex)) return Ax(this.source, `unsupported format_version ${JSON.stringify(Ex)}; expected one of ${Yx.join(", ")}`);
```

#### 2632. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25307` → after: `L24646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24646) · [Before (L25307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25307)

```diff
-         if (!(0, Br.n)(or)) return Fr(this.source, 'missing "animations" object');
+         if (!(0, Zx.l)(Hx)) return Ax(this.source, 'missing "animations" object');
```

#### 2633. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25309` → after: `L24648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24648) · [Before (L25309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25309)

```diff
-         if (xr.length > 128) return Fr(this.source, `${xr.length} animations, over the 128 limit`);
+         if (rx.length > 128) return Ax(this.source, `${rx.length} animations, over the 128 limit`);
```

#### 2634. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25314-L25315` → after: `L24653-L24654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24653-L24654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24653-L24654) · [Before (L25314-L25315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25314-L25315)

```diff
-           if (!(Zr instanceof Br.e)) throw Zr;
-           this.Cn(mr.b.Error, `${dr}: ${Zr.message}`)
+           if (!(Bx instanceof Zx.c)) throw Bx;
+           this.Dp(Kx.b.Error, `${ox}: ${Bx.message}`)
```

#### 2635. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25328-L25329` → after: `L24667-L24668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24667-L24668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24667-L24668) · [Before (L25328-L25329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25328-L25329)

```diff
-         if (0 === rr.length || rr.length > pr) throw new Br.e("animation names must be 1-128 characters");
-         if (!(0, Br.n)(Wr)) throw new Br.e("is not an object");
+         if (0 === xx.length || xx.length > Gx) throw new Zx.c("animation names must be 1-128 characters");
+         if (!(0, Zx.l)(Ex)) throw new Zx.c("is not an object");
```

#### 2636. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25333-L25335` → after: `L24672-L24674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24672-L24674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24672-L24674) · [Before (L25333-L25335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25333-L25335)

```diff
-         dr.length > 0 && this.Cn(mr.b.Warning, `${rr}: ${dr.join(", ")} not supported and ignored`), Rr.length > 0 && this.Cn(mr.b.Warning, `${rr}: unknown keys ignored: ${Rr.slice(0,5).join(", ")}${Rr.length>5?", ...":""}`);
-         const gr = null !== (or = Wr.bones) && void 0 !== or ? or : {};
-         if (!(0, Br.n)(gr)) throw new Br.e('"bones" is not an object');
+         ox.length > 0 && this.Dp(Kx.b.Warning, `${xx}: ${ox.join(", ")} not supported and ignored`), fx.length > 0 && this.Dp(Kx.b.Warning, `${xx}: unknown keys ignored: ${fx.slice(0,5).join(", ")}${fx.length>5?", ...":""}`);
+         const cx = null !== (Hx = Ex.bones) && void 0 !== Hx ? Hx : {};
+         if (!(0, Zx.l)(cx)) throw new Zx.c('"bones" is not an object');
```

#### 2637. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25337` → after: `L24676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24676) · [Before (L25337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25337)

```diff
-         if (Xr.length > 128) throw new Br.e(`${Xr.length} bones, over the 128 limit`);
+         if (Tx.length > 128) throw new Zx.c(`${Tx.length} bones, over the 128 limit`);
```

#### 2638. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25343-L25344` → after: `L24682-L24683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24682-L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24682-L24683) · [Before (L25343-L25344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25343-L25344)

```diff
-           if (0 === mr.length || mr.length > pr) throw new Br.e("bone names must be 1-128 characters");
-           if (Sr.has(rr)) throw new Br.e(`bone "${mr}" appears twice (bone names are case-insensitive)`);
+           if (0 === Kx.length || Kx.length > Gx) throw new Zx.c("bone names must be 1-128 characters");
+           if (hx.has(xx)) throw new Zx.c(`bone "${Kx}" appears twice (bone names are case-insensitive)`);
```

#### 2639. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25355` → after: `L24694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24694) · [Before (L25355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25355)

```diff
-           if ("number" !== typeof Ur || !Number.isFinite(Ur) || Ur < 0 || Ur > Br.i) throw new Br.e(`animation_length must be a number from 0 to ${Br.i}`);
+           if ("number" !== typeof Yx || !Number.isFinite(Yx) || Yx < 0 || Yx > Zx.g) throw new Zx.c(`animation_length must be a number from 0 to ${Zx.g}`);
```

#### 2640. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25359` → after: `L24698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24698) · [Before (L25359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25359)

```diff
-         if ("boolean" !== typeof Dr) throw new Br.e("override_previous_animation must be true or false");
+         if ("boolean" !== typeof dx) throw new Zx.c("override_previous_animation must be true or false");
```

#### 2641. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25375-L25376` → after: `L24714-L24715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24714-L24715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24714-L24715) · [Before (L25375-L25376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25375-L25376)

```diff
-           Fr = (0, Er.o)(Qr);
-         if (Fr > Er.g) throw new Br.e(`costs ${Fr} to play each frame, over the ${Er.g} limit: animate fewer bones or simplify its Molang`);
+           Ax = (0, Px.j)(tx);
+         if (Ax > Px.f) throw new Zx.c(`costs ${Ax} to play each frame, over the ${Px.f} limit: animate fewer bones or simplify its Molang`);
```

#### 2642. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25380` → after: `L24719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24719) · [Before (L25380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25380)

```diff
-         if (!(0, Br.n)(Wr)) throw new Br.e(`bone "${rr}" is not an object`);
+         if (!(0, Zx.l)(Ex)) throw new Zx.c(`bone "${xx}" is not an object`);
```

#### 2643. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25382-L25384` → after: `L24721-L24723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24721-L24723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24721-L24723) · [Before (L25382-L25384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25382-L25384)

```diff
-           [mr.f.Rotation]: null,
-           [mr.f.Position]: null,
-           [mr.f.Scale]: null
+           [Kx.c.Rotation]: null,
+           [Kx.c.Position]: null,
+           [Kx.c.Scale]: null
```

#### 2644. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25388-L25389` → after: `L24727-L24728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24727-L24728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24727-L24728) · [Before (L25388-L25389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25388-L25389)

```diff
-           if (void 0 === xr) throw new Br.e(`bone "${rr}": "${mr}" is not supported (only rotation, position and scale)`);
-           or[xr] = this.compileChannel(Wr[mr], xr, `${rr}.${mr}`)
+           if (void 0 === rx) throw new Zx.c(`bone "${xx}": "${Kx}" is not supported (only rotation, position and scale)`);
+           Hx[rx] = this.compileChannel(Ex[Kx], rx, `${xx}.${Kx}`)
```

#### 2645. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25393-L25395` → after: `L24732-L24734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24732-L24734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24732-L24734) · [Before (L25393-L25395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25393-L25395)

```diff
-           rotation: or[mr.f.Rotation],
-           position: or[mr.f.Position],
-           scale: or[mr.f.Scale]
+           rotation: Hx[Kx.c.Rotation],
+           position: Hx[Kx.c.Position],
+           scale: Hx[Kx.c.Scale]
```

#### 2646. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25402` → after: `L24741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24741) · [Before (L25402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25402)

```diff
-           dataPoints: (0, Br.o)(rr, Wr, or),
+           dataPoints: (0, Zx.n)(xx, Ex, Hx),
```

#### 2647. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25406` → after: `L24745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24745) · [Before (L25406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25406)

```diff
-         else if ((0, Br.n)(rr) && rr.post) xr.push({
+         else if ((0, Zx.l)(xx) && xx.post) rx.push({
```

#### 2648. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25408-L25409` → after: `L24747-L24748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24747-L24748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24747-L24748) · [Before (L25408-L25409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25408-L25409)

```diff
-           dataPoints: (0, Br.o)(rr, Wr, or),
-           catmullRom: (0, Br.w)(rr, or),
+           dataPoints: (0, Zx.n)(xx, Ex, Hx),
+           catmullRom: (0, Zx.q)(xx, Hx),
```

#### 2649. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25413` → after: `L24752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24752) · [Before (L25413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25413)

```diff
-           if (!(0, Br.n)(rr)) throw new Br.e(`${or} must be a value, an array or a map of keyframes`);
+           if (!(0, Zx.l)(xx)) throw new Zx.c(`${Hx} must be a value, an array or a map of keyframes`);
```

#### 2650. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25416` → after: `L24755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24755) · [Before (L25416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25416)

```diff
-             if (mr.length > 2048) throw new Br.e(`${or} has ${mr.length} keyframes, over the 2048 limit`);
+             if (Kx.length > 2048) throw new Zx.c(`${Hx} has ${Kx.length} keyframes, over the 2048 limit`);
```

#### 2651. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25419` → after: `L24758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24758) · [Before (L25419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25419)

```diff
-                 Zr = `${or}@${Vr}`;
+                 Bx = `${Hx}@${vx}`;
```

#### 2652. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25421-L25423` → after: `L24760-L24762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24760-L24762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24760-L24762) · [Before (L25421-L25423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25421-L25423)

```diff
-                 time: (0, Br.s)(Vr, or),
-                 dataPoints: (0, Br.o)(mr, Wr, Zr),
-                 catmullRom: !!(0, Br.n)(mr) && (0, Br.w)(mr, Zr),
+                 time: (0, Zx.o)(vx, Hx),
+                 dataPoints: (0, Zx.n)(Kx, Ex, Bx),
+                 catmullRom: !!(0, Zx.l)(Kx) && (0, Zx.q)(Kx, Bx),
```

#### 2653. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25429-L25430` → after: `L24768-L24769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24768-L24769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24768-L24769) · [Before (L25429-L25430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25429-L25430)

```diff
-         if (0 === xr.length) throw new Br.e(`${or} has no keyframes`);
-         if (this.keyframeCount += xr.length, this.keyframeCount > 2e4) throw new Br.e("the file has over 20000 keyframes");
+         if (0 === rx.length) throw new Zx.c(`${Hx} has no keyframes`);
+         if (this.keyframeCount += rx.length, this.keyframeCount > 2e4) throw new Zx.c("the file has over 20000 keyframes");
```

#### 2654. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25433-L25434` → after: `L24772-L24773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24772-L24773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24772-L24773) · [Before (L25433-L25434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25433-L25434)

```diff
-           if (xr[Vr].time - xr[Vr - 1].time < mr.l) throw new Br.e(`${or} has two keyframes at ${xr[Vr].time}s`);
-         return (0, Br.l)(xr), {
+           if (rx[vx].time - rx[vx - 1].time < Kx.i) throw new Zx.c(`${Hx} has two keyframes at ${rx[vx].time}s`);
+         return (0, Zx.k)(rx), {
```

#### 2655. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25460` → after: `L24799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24799) · [Before (L25460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25460)

```diff
-         return null !== (or = mr.constant) && void 0 !== or ? or : mr
+         return null !== (Hx = Kx.constant) && void 0 !== Hx ? Hx : Kx
```

#### 2656. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25463-L25467` → after: `L24802-L24806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24802-L24806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24802-L24806) · [Before (L25463-L25467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25463-L25467)

```diff
-         if ("number" === typeof rr) return (0, Nr.h)(Cr(rr, Wr));
-         if ("string" !== typeof rr) throw new Br.e(`${Wr}: expected a number or a Molang string`);
-         if (this.molangChars += rr.length, this.molangChars > 65536) throw new Br.e("the file has over 65536 characters of Molang");
-         if (!this.variables.reserve(rr)) throw new Br.e(`${Wr}: the pack reads too many different variables`);
-         const or = (0, Nr.g)(rr, {
+         if ("number" === typeof xx) return (0, jx.k)(Qx(xx, Ex));
+         if ("string" !== typeof xx) throw new Zx.c(`${Ex}: expected a number or a Molang string`);
+         if (this.molangChars += xx.length, this.molangChars > 65536) throw new Zx.c("the file has over 65536 characters of Molang");
+         if (!this.variables.reserve(xx)) throw new Zx.c(`${Ex}: the pack reads too many different variables`);
+         const Hx = (0, jx.j)(xx, {
```

#### 2657. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25470-L25471` → after: `L24809-L24810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24809-L24810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24809-L24810) · [Before (L25470-L25471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25470-L25471)

```diff
-         if (!or.ok) throw new Br.e(`${Wr}: ${or.error}`);
-         return null === or.value.constant ? or.value : (0, Nr.h)(Cr(or.value.constant, Wr))
+         if (!Hx.ok) throw new Zx.c(`${Ex}: ${Hx.error}`);
+         return null === Hx.value.constant ? Hx.value : (0, jx.k)(Qx(Hx.value.constant, Ex))
```

#### 2658. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25476` → after: `L24815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24815) · [Before (L25476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25476)

```diff
-         if (null === or || or < 0 || or > Br.i) throw new Br.e(`${Wr} must be a constant number of seconds from 0 to ${Br.i}`);
+         if (null === Hx || Hx < 0 || Hx > Zx.g) throw new Zx.c(`${Ex} must be a constant number of seconds from 0 to ${Zx.g}`);
```

#### 2659. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25489` → after: `L24828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24828) · [Before (L25489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25489)

```diff
-       if (!Number.isFinite(rr) || Math.abs(rr) > Dr) throw new Br.e(`${Wr}: ${rr} is not a finite number within \xb11000000`);
+       if (!Number.isFinite(xx) || Math.abs(xx) > dx) throw new Zx.c(`${Ex}: ${xx} is not a finite number within \xb11000000`);
```

#### 2660. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25494-L25497` → after: `L24833-L24836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24833-L24836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24833-L24836) · [Before (L25494-L25497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25494-L25497)

```diff
-       if (void 0 === rr || !1 === rr) return mr.j.Once;
-       if (!0 === rr) return mr.j.Loop;
-       if ("hold_on_last_frame" === rr) return mr.j.Hold;
-       throw new Br.e(`loop ${JSON.stringify(rr)} is not supported (true, false or "hold_on_last_frame")`)
+       if (void 0 === xx || !1 === xx) return Kx.e.Once;
+       if (!0 === xx) return Kx.e.Loop;
+       if ("hold_on_last_frame" === xx) return Kx.e.Hold;
+       throw new Zx.c(`loop ${JSON.stringify(xx)} is not supported (true, false or "hold_on_last_frame")`)
```

#### 2661. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25513` → after: `L24852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24852) · [Before (L25513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25513)

```diff
-                 message: `${xr.id} is already defined by another file; the first definition is kept`
+                 message: `${rx.id} is already defined by another file; the first definition is kept`
```

#### 2662. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25525` → after: `L24864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24864) · [Before (L25525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25525)

```diff
-         return null !== (Wr = null !== (or = this.byId.get(rr)) && void 0 !== or ? or : this.byShortName.get(rr)) && void 0 !== Wr ? Wr : null
+         return null !== (Ex = null !== (Hx = this.byId.get(xx)) && void 0 !== Hx ? Hx : this.byShortName.get(xx)) && void 0 !== Ex ? Ex : null
```

#### 2663. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25548` → after: `L24887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24887) · [Before (L25548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25548)

```diff
-   42871: (rr, Wr, or) => {
+   43041: (xx, Ex, Hx) => {
```

#### 2664. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25552` → after: `L24891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24891) · [Before (L25552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25552)

```diff
-       i: () => Zr
+       f: () => Bx
```

#### 2665. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25554` → after: `L24893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24893) · [Before (L25554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25554)

```diff
-     var mr = or(42833);
+     var Kx = Hx(43010);
```

#### 2666. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25563` → after: `L24902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24902) · [Before (L25563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25563)

```diff
-         case mr.j.Once:
+         case Kx.e.Once:
```

#### 2667. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25565` → after: `L24904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24904) · [Before (L25565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25565)

```diff
-         case mr.j.Hold:
+         case Kx.e.Hold:
```

#### 2668. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25567` → after: `L24906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24906) · [Before (L25567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25567)

```diff
-         case mr.j.Loop: {
+         case Kx.e.Loop: {
```

#### 2669. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25590` → after: `L24929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24929) · [Before (L25590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25590)

```diff
-       if (null !== Sr && Math.abs(Sr.time - Wr) < mr.l ? Br = Sr : null !== Er && Math.abs(Er.time - Wr) < mr.l ? Br = Er : null === Sr || !Sr.step && null !== Er ? null !== Er && null === Sr && (Br = Er) : Br = Sr, null !== Br) return void gr(Br, Wr, xr, Vr);
+       if (null !== hx && Math.abs(hx.time - Ex) < Kx.i ? Zx = hx : null !== Px && Math.abs(Px.time - Ex) < Kx.i ? Zx = Px : null === hx || !hx.step && null !== Px ? null !== Px && null === hx && (Zx = Px) : Zx = hx, null !== Zx) return void cx(Zx, Ex, rx, vx);
```

#### 2670. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25614` → after: `L24953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24953) · [Before (L25614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25614)

```diff
-           Zr = rr[0 === xr ? xr : xr - 1],
+           Bx = xx[0 === rx ? rx : rx - 1],
```

#### 2671. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25628` → after: `L24967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24967) · [Before (L25628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25628)

```diff
-       }(rr.time > Wr || Math.abs(rr.time - Wr) < mr.l ? rr.pre : rr.post, or, xr)
+       }(xx.time > Ex || Math.abs(xx.time - Ex) < Kx.i ? xx.pre : xx.post, Hx, rx)
```

#### 2672. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25632` → after: `L24971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24971) · [Before (L25632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25632)

```diff
-       return "number" === typeof rr ? rr : rr.evaluate(Wr)
+       return "number" === typeof xx ? xx : xx.evaluate(Ex)
```

#### 2673. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25635` → after: `L24974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24974) · [Before (L25635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25635)

```diff
-   42833: (rr, Wr, or) => {
+   43010: (xx, Ex, Hx) => {
```

#### 2674. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25638-L25640` → after: `L24977-L24979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24977-L24979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24977-L24979) · [Before (L25638-L25640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25638-L25640)

```diff
-       f: () => xr,
-       j: () => Vr,
-       l: () => mr
+       c: () => rx,
+       e: () => vx,
+       i: () => Kx
```

#### 2675. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25653` → after: `L24992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24992) · [Before (L25653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25653)

```diff
-   42852: (rr, Wr, or) => {
+   43021: (xx, Ex, Hx) => {
```

#### 2676. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25655-L25658` → after: `L24994-L24997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R24994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L24994-L24997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L24994-L24997) · [Before (L25655-L25658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25655-L25658)

```diff
-       d: () => xr,
-       g: () => mr,
-       k: () => Nr,
-       o: () => nr
+       e: () => rx,
+       f: () => Kx,
+       i: () => jx,
+       j: () => px
```

#### 2677. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25673` → after: `L25012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25012) · [Before (L25673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25673)

```diff
-         Wr = Br(rr.blendWeight) + (null !== (or = null === (mr = rr.animTimeUpdate) || void 0 === mr ? void 0 : mr.cost) && void 0 !== or ? or : 0);
+         Ex = Zx(xx.blendWeight) + (null !== (Hx = null === (Kx = xx.animTimeUpdate) || void 0 === Kx ? void 0 : Kx.cost) && void 0 !== Hx ? Hx : 0);
```

#### 2678. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25687` → after: `L25026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25026) · [Before (L25687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25687)

```diff
-       return or && mr > 1 ? Zr + xr + (mr >= 3 ? Rr : mr) * Wr : Vr + xr + Math.min(dr, mr) * Wr
+       return Hx && Kx > 1 ? Bx + rx + (Kx >= 3 ? fx : Kx) * Ex : vx + rx + Math.min(ox, Kx) * Ex
```

#### 2679. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25718` → after: `L25057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25057) · [Before (L25718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25718)

```diff
-   42855: (rr, Wr, or) => {
+   43025: (xx, Ex, Hx) => {
```

#### 2680. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25722-L25724` → after: `L25062-L25063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25062-L25063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25062-L25063) · [Before (L25722-L25724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25722-L25724)

```diff
-       j: () => xr,
-       l: () => gr,
-       m: () => Rr
+       h: () => cx,
+       i: () => fx
```

#### 2681. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25726` → after: `L25065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25065) · [Before (L25726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25726)

```diff
-     var mr = or(42835);
+     var Kx = Hx(43016);
```

#### 2682. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25748` → after: `L25087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25087) · [Before (L25748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25748)

```diff
-       Rr[mr.c.LifeTime] = or, Rr[mr.c.DeltaTime] = Vr, Rr[mr.c.GroundSpeed] = Wr[xr.GroundSpeed], Rr[mr.c.ModifiedMoveSpeed] = Wr[xr.GroundSpeed], Rr[mr.c.ModifiedDistanceMoved] = Zr, Rr[mr.c.VerticalSpeed] = Wr[xr.VerticalSpeed], Rr[mr.c.IsOnGround] = Wr[xr.OnGround], Rr[mr.c.Is … [truncated]
+       fx[Kx.f.LifeTime] = Hx, fx[Kx.f.DeltaTime] = vx, fx[Kx.f.GroundSpeed] = Ex[rx.GroundSpeed], fx[Kx.f.ModifiedMoveSpeed] = Ex[rx.GroundSpeed], fx[Kx.f.ModifiedDistanceMoved] = Bx, fx[Kx.f.VerticalSpeed] = Ex[rx.VerticalSpeed], fx[Kx.f.IsOnGround] = Ex[rx.OnGround], fx[Kx.f.Is … [truncated]
```

#### 2683. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25757` → after: `L25096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25096) · [Before (L25757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25757)

```diff
-   42493: (rr, Wr, or) => {
+   42659: (xx, Ex, Hx) => {
```

#### 2684. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25760-L25764` → after: `L25099-L25103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25099-L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25099-L25103) · [Before (L25760-L25764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25760-L25764)

```diff
-       e: () => gr,
-       f: () => Xr,
-       h: () => Zr,
-       l: () => Vr,
-       o: () => nr
+       g: () => cx,
+       j: () => Tx,
+       m: () => Bx,
+       q: () => vx,
+       u: () => px
```

#### 2685. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25818` → after: `L25157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25157) · [Before (L25818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25818)

```diff
-   42815: (rr, Wr, or) => {
+   42994: (xx, Ex, Hx) => {
```

#### 2686. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25820` → after: `L25159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25159) · [Before (L25820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25820)

```diff
-       e: () => cr,
+       d: () => gx,
```

#### 2687. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25822-L25823` → after: `L25161-L25162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25161-L25162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25161-L25162) · [Before (L25822-L25823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25822-L25823)

```diff
-       k: () => ur,
-       l: () => Jr
+       h: () => Lx,
+       i: () => Jx
```

#### 2688. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25825-L25829` → after: `L25164-L25168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25164-L25168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25164-L25168) · [Before (L25825-L25829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25825-L25829)

```diff
-     var mr = or(697),
-       xr = or(691),
-       Vr = or(41114),
-       Zr = or(42820),
-       dr = or(42828);
+     var Kx = Hx(732),
+       rx = Hx(730),
+       vx = Hx(41278),
+       Bx = Hx(42999),
+       ox = Hx(43002);
```

#### 2689. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25846` → after: `L25185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25185) · [Before (L25846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25846)

```diff
-       throw new Rr(`${Wr} must be "add" or "override"`)
+       throw new fx(`${Ex} must be "add" or "override"`)
```

#### 2690. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25851` → after: `L25190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25190) · [Before (L25851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25851)

```diff
-       if (!Array.isArray(rr) || 0 === rr.length || rr.length > 128) throw new Rr(`${Wr} must list 1-128 bone names`);
+       if (!Array.isArray(xx) || 0 === xx.length || xx.length > 128) throw new fx(`${Ex} must list 1-128 bone names`);
```

#### 2691. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25853` → after: `L25192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25192) · [Before (L25853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25853)

```diff
-         if ("string" !== typeof or || 0 === or.length || or.length > 128) throw new Rr(`${Wr} must list bone names`);
+         if ("string" !== typeof Hx || 0 === Hx.length || Hx.length > 128) throw new fx(`${Ex} must list bone names`);
```

#### 2692. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25859` → after: `L25198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25198) · [Before (L25859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25859)

```diff
-       if ("number" !== typeof rr || !Number.isFinite(rr) || rr < or || rr > mr) throw new Rr(`${xr} must be a number from ${or} to ${mr}`);
+       if ("number" !== typeof xx || !Number.isFinite(xx) || xx < Hx || xx > Kx) throw new fx(`${rx} must be a number from ${Hx} to ${Kx}`);
```

#### 2693. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25864` → after: `L25203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25203) · [Before (L25864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25864)

```diff
-       if (!(0, dr.n)(rr)) throw new Rr(`${Wr} must be an object`);
+       if (!(0, ox.l)(xx)) throw new fx(`${Ex} must be an object`);
```

#### 2694. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25870` → after: `L25209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25209) · [Before (L25870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25870)

```diff
-         if (!Wr.includes(mr)) throw new Rr(`${or}: unknown key "${mr}"`)
+         if (!Ex.includes(Kx)) throw new fx(`${Hx}: unknown key "${Kx}"`)
```

#### 2695. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25872-L25875` → after: `L25211-L25214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25211-L25214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25211-L25214) · [Before (L25872-L25875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25872-L25875)

```diff
-     var Ur = or(42843),
-       zr = or(42852),
-       Dr = or(42833),
-       pr = or(42855);
+     var Yx = Hx(43018),
+       Sx = Hx(43021),
+       dx = Hx(43010),
+       Gx = Hx(43025);
```

#### 2696. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25890` → after: `L25229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25229) · [Before (L25890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25890)

```diff
-       if (rr.length > Kr) return mr(`file is ${rr.length} characters, over the ${Kr} limit`);
+       if (xx.length > ux) return Kx(`file is ${xx.length} characters, over the ${ux} limit`);
```

#### 2697. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25895` → after: `L25234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25234) · [Before (L25895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25895)

```diff
-         return mr(`invalid JSON: ${Vr.message}`)
+         return Kx(`invalid JSON: ${vx.message}`)
```

#### 2698. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25912` → after: `L25251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25251) · [Before (L25912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25912)

```diff
-         return (0, dr.n)(Wr) && "string" === typeof Wr.target ? Wr.target : null
+         return (0, ox.l)(Ex) && "string" === typeof Ex.target ? Ex.target : null
```

#### 2699. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25920` → after: `L25259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25259) · [Before (L25920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25920)

```diff
-         for (const [or, mr] of pr.g) this.inputIndexByName.set(or, mr)
+         for (const [Hx, Kx] of Gx.f) this.inputIndexByName.set(Hx, Kx)
```

#### 2700. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25924` → after: `L25263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25263) · [Before (L25924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25924)

```diff
-         if (Nr(Wr, ["format_version", "target", "inputs", "variables", "layers", "actions"], "the file"), Wr.format_version !== Zr.d) throw new Rr(`format_version must be "${Zr.d}"`);
+         if (jx(Ex, ["format_version", "target", "inputs", "variables", "layers", "actions"], "the file"), Ex.format_version !== Bx.b) throw new fx(`format_version must be "${Bx.b}"`);
```

#### 2701. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25936-L25937` → after: `L25275-L25276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25275-L25276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25275-L25276) · [Before (L25936-L25937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25936-L25937)

```diff
-             const or = this.compileLayer(rr, `layers[${Wr}]`);
-             if (gr.has(or.name)) throw new Rr(`two layers are named "${or.name}"`);
+             const Hx = this.compileLayer(xx, `layers[${Ex}]`);
+             if (cx.has(Hx.name)) throw new fx(`two layers are named "${Hx.name}"`);
```

#### 2702. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25950-L25951` → after: `L25289-L25290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25289-L25290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25289-L25290) · [Before (L25950-L25951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25950-L25951)

```diff
-           Sr = (0, zr.k)(nr);
-         if (Sr > zr.d) throw new Rr(`its layers cost ${Sr} to play each frame, over the ${zr.d} limit: use fewer layers or lighter clips`);
+           hx = (0, Sx.i)(px);
+         if (hx > Sx.e) throw new fx(`its layers cost ${hx} to play each frame, over the ${Sx.e} limit: use fewer layers or lighter clips`);
```

#### 2703. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25959-L25960` → after: `L25298-L25299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25298-L25299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25298-L25299) · [Before (L25959-L25960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25959-L25960)

```diff
-           const mr = `inputs.${rr}`;
-           if (!Qr.test(rr) || this.inputIndexByName.has(rr)) throw new Rr(`${mr}: input names must be identifiers distinct from the engine inputs`);
+           const Kx = `inputs.${xx}`;
+           if (!tx.test(xx) || this.inputIndexByName.has(xx)) throw new fx(`${Kx}: input names must be identifiers distinct from the engine inputs`);
```

#### 2704. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25963` → after: `L25302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25302) · [Before (L25963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25963)

```diff
-           const Vr = Er(xr.rise, 0, 0, 1e3, `${mr}.rise`),
+           const vx = Px(rx.rise, 0, 0, 1e3, `${Kx}.rise`),
```

#### 2705. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25966-L25971` → after: `L25305-L25310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25305-L25310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25305-L25310) · [Before (L25966-L25971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25966-L25971)

```diff
-               from: this.engineInput(xr.from, `${mr}.from`),
-               gate: void 0 === xr.gate ? -1 : this.engineInput(xr.gate, `${mr}.gate`),
-               scale: Er(xr.scale, 1, -1e6, Lr, `${mr}.scale`),
-               offset: Er(xr.offset, 0, -1e6, Lr, `${mr}.offset`),
-               min: Er(xr.min, -1e6, -1e6, Lr, `${mr}.min`),
-               max: Er(xr.max, Lr, -1e6, Lr, `${mr}.max`),
+               from: this.engineInput(rx.from, `${Kx}.from`),
+               gate: void 0 === rx.gate ? -1 : this.engineInput(rx.gate, `${Kx}.gate`),
+               scale: Px(rx.scale, 1, -1e6, ax, `${Kx}.scale`),
+               offset: Px(rx.offset, 0, -1e6, ax, `${Kx}.offset`),
+               min: Px(rx.min, -1e6, -1e6, ax, `${Kx}.min`),
+               max: Px(rx.max, ax, -1e6, ax, `${Kx}.max`),
```

#### 2706. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25973` → after: `L25312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25312) · [Before (L25973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25973)

```diff
-               fall: Er(xr.fall, Vr, 0, 1e3, `${mr}.fall`)
+               fall: Px(rx.fall, vx, 0, 1e3, `${Kx}.fall`)
```

#### 2707. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25975-L25976` → after: `L25314-L25315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25314-L25315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25314-L25315) · [Before (L25975-L25976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25975-L25976)

```diff
-           if (Zr.min > Zr.max) throw new Rr(`${mr}: min is above max`);
-           return this.inputIndexByName.set(rr, pr.j.Count + or), Zr
+           if (Bx.min > Bx.max) throw new fx(`${Kx}: min is above max`);
+           return this.inputIndexByName.set(xx, Gx.g.Count + Hx), Bx
```

#### 2708. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25987` → after: `L25326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25326) · [Before (L25987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25987)

```diff
-           if (!Qr.test(Zr)) throw new Rr(`variables.${Zr}: variable names must be identifiers`);
+           if (!tx.test(Bx)) throw new fx(`variables.${Bx}: variable names must be identifiers`);
```

#### 2709. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25989` → after: `L25328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25328) · [Before (L25989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25989)

```diff
-           if (Vr.has(rr)) throw new Rr(`variables.${Zr}: another variable has this name in a different case`);
+           if (vx.has(xx)) throw new fx(`variables.${Bx}: another variable has this name in a different case`);
```

#### 2710. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L25995` → after: `L25334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25334) · [Before (L25995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L25995)

```diff
-               value: Er(or, 0, -1e6, Lr, `variables.${Zr}`)
+               value: Px(Hx, 0, -1e6, ax, `variables.${Bx}`)
```

#### 2711. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26000` → after: `L25339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25339) · [Before (L26000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26000)

```diff
-           if (void 0 === dr) throw new Rr(`variables.${Zr} must be a number or name an engine input or one of the binding's inputs`);
+           if (void 0 === ox) throw new fx(`variables.${Bx} must be a number or name an engine input or one of the binding's inputs`);
```

#### 2712. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26015-L26016` → after: `L25354-L25355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25354-L25355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25354-L25355) · [Before (L26015-L26016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26015-L26016)

```diff
-         if ("string" !== typeof mr || !Qr.test(mr)) throw new Rr(`${Wr}.name must be an identifier`);
-         Wr = `layer "${mr}"`;
+         if ("string" !== typeof Kx || !tx.test(Kx)) throw new fx(`${Ex}.name must be an identifier`);
+         Ex = `layer "${Kx}"`;
```

#### 2713. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26021-L26022` → after: `L25360-L25361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25360-L25361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25360-L25361) · [Before (L26021-L26022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26021-L26022)

```diff
-           if (lr.some((rr => void 0 !== or[rr]))) throw new Rr(`${Wr}: use either "states" or a single "clip"/"blend", not both`);
-           this.compileStates(Br(or.states, `${Wr}.states`), Wr, xr), Vr = null !== (dr = xr.get(Zr.f)) && void 0 !== dr ? dr : null, xr.delete(Zr.f)
+           if (Rx.some((xx => void 0 !== Hx[xx]))) throw new fx(`${Ex}: use either "states" or a single "clip"/"blend", not both`);
+           this.compileStates(Zx(Hx.states, `${Ex}.states`), Ex, rx), vx = null !== (ox = rx.get(Bx.d)) && void 0 !== ox ? ox : null, rx.delete(Bx.d)
```

#### 2714. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26029-L26032` → after: `L25368-L25371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25368-L25371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25368-L25371) · [Before (L26029-L26032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26029-L26032)

```diff
-           mode: nr(or.mode, `${Wr}.mode`),
-           bones: Sr(or.bones, `${Wr}.bones`),
-           weight: void 0 === or.weight ? gr(1) : this.valueSource(or.weight, `${Wr}.weight`),
-           transitionSeconds: Er(or.transition, .2, 0, 10, `${Wr}.transition`),
+           mode: px(Hx.mode, `${Ex}.mode`),
+           bones: hx(Hx.bones, `${Ex}.bones`),
+           weight: void 0 === Hx.weight ? cx(1) : this.valueSource(Hx.weight, `${Ex}.weight`),
+           transitionSeconds: Px(Hx.transition, .2, 0, 10, `${Ex}.transition`),
```

#### 2715. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26039` → after: `L25378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25378) · [Before (L26039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26039)

```diff
-         if (0 === mr.length || mr.length > 64) throw new Rr(`${Wr}.states must list 1-64 states`);
+         if (0 === Kx.length || Kx.length > 64) throw new fx(`${Ex}.states must list 1-64 states`);
```

#### 2716. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26041` → after: `L25380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25380) · [Before (L26041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26041)

```diff
-           if (dr !== Zr.f && !this.options.stateNames.has(dr)) throw new Rr(`${Wr}: "${dr}" is not a state of this target`);
+           if (ox !== Bx.d && !this.options.stateNames.has(ox)) throw new fx(`${Ex}: "${ox}" is not a state of this target`);
```

#### 2717. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26048-L26049` → after: `L25387-L25388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25387-L25388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25387-L25388) · [Before (L26048-L26049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26048-L26049)

```diff
-               if (!Object.prototype.hasOwnProperty.call(rr, dr)) throw new Rr(`${Wr}: "${mr}" shares "${dr}", which the layer does not define`);
-               if (xr.has(mr)) throw new Rr(`${Wr}: "${mr}" shares itself through a cycle`);
+               if (!Object.prototype.hasOwnProperty.call(xx, ox)) throw new fx(`${Ex}: "${Kx}" shares "${ox}", which the layer does not define`);
+               if (rx.has(Kx)) throw new fx(`${Ex}: "${Kx}" shares itself through a cycle`);
```

#### 2718. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26054` → after: `L25393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25393) · [Before (L26054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26054)

```diff
-             const gr = this.compileState(dr, mr, `${Wr} state "${mr}"`);
+             const cx = this.compileState(ox, Kx, `${Ex} state "${Kx}"`);
```

#### 2719. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26062-L26063` → after: `L25401-L25402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25401-L25402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25401-L25402) · [Before (L26062-L26063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26062-L26063)

```diff
-         const xr = void 0 === mr.rate ? gr(1) : this.valueSource(mr.rate, `${or}.rate`);
-         if (xr.input < 0 && xr.constant < 0) throw new Rr(`${or}.rate must not be negative`);
+         const rx = void 0 === Kx.rate ? cx(1) : this.valueSource(Kx.rate, `${Hx}.rate`);
+         if (rx.input < 0 && rx.constant < 0) throw new fx(`${Hx}.rate must not be negative`);
```

#### 2720. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26068` → after: `L25407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25407) · [Before (L26068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26068)

```diff
-             if (mr > 32 || Math.abs(or - 1 / mr) > 5e-4) throw new Rr(`${Wr} must divide a cycle evenly into at most 32 parts (1, 0.5, 0.333, 0.25, ...)`);
+             if (Kx > 32 || Math.abs(Hx - 1 / Kx) > 5e-4) throw new fx(`${Ex} must divide a cycle evenly into at most 32 parts (1, 0.5, 0.333, 0.25, ...)`);
```

#### 2721. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26070` → after: `L25409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25409) · [Before (L26070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26070)

```diff
-           }(mr.rest, `${or}.rest`),
+           }(Kx.rest, `${Hx}.rest`),
```

#### 2722. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26072` → after: `L25411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25411) · [Before (L26072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26072)

```diff
-             if (Vr > 0 && !rr.some((rr => rr.strideBlocks > 0))) throw new Rr(`${or}.rest needs a clip with a stride, as only a gait comes to rest`);
+             if (vx > 0 && !xx.some((xx => xx.strideBlocks > 0))) throw new fx(`${Hx}.rest needs a clip with a stride, as only a gait comes to rest`);
```

#### 2723. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26076` → after: `L25415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25415) · [Before (L26076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26076)

```diff
-           if (void 0 !== mr.blend) throw new Rr(`${or}: use either "clip" or "blend"`);
+           if (void 0 !== Kx.blend) throw new fx(`${Hx}: use either "clip" or "blend"`);
```

#### 2724. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26080` → after: `L25419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25419) · [Before (L26080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26080)

```diff
-               clip: this.clip(mr.clip, `${or}.clip`),
+               clip: this.clip(Kx.clip, `${Hx}.clip`),
```

#### 2725. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26082` → after: `L25421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25421) · [Before (L26082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26082)

```diff
-               strideBlocks: Xr(mr.stride, `${or}.stride`)
+               strideBlocks: Tx(Kx.stride, `${Hx}.stride`)
```

#### 2726. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26089-L26092` → after: `L25428-L25431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25428-L25431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25428-L25431) · [Before (L26089-L26092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26089-L26092)

```diff
-         if (void 0 !== mr.stride) throw new Rr(`${or}: give each blend clip its own stride`);
-         if (void 0 === mr.blend) throw new Rr(`${or}: needs a "clip" or a "blend"`);
-         const dr = Br(mr.blend, `${or}.blend`);
-         Nr(dr, ["input", "clips"], `${or}.blend`);
+         if (void 0 !== Kx.stride) throw new fx(`${Hx}: give each blend clip its own stride`);
+         if (void 0 === Kx.blend) throw new fx(`${Hx}: needs a "clip" or a "blend"`);
+         const ox = Zx(Kx.blend, `${Hx}.blend`);
+         jx(ox, ["input", "clips"], `${Hx}.blend`);
```

#### 2727. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26094-L26095` → after: `L25433-L25434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25433-L25434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25433-L25434) · [Before (L26094-L26095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26094-L26095)

```diff
-         if (!Array.isArray(nr) || 0 === nr.length || nr.length > 16) throw new Rr(`${or}.blend.clips must list 1-16 clips`);
-         const Sr = nr.map(((rr, Wr) => this.compileBlendChild(rr, `${or}.blend.clips[${Wr}]`)));
+         if (!Array.isArray(px) || 0 === px.length || px.length > 16) throw new fx(`${Hx}.blend.clips must list 1-16 clips`);
+         const hx = px.map(((xx, Ex) => this.compileBlendChild(xx, `${Hx}.blend.clips[${Ex}]`)));
```

#### 2728. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26097` → after: `L25436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25436) · [Before (L26097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26097)

```diff
-           if (Sr[gr].at <= Sr[gr - 1].at) throw new Rr(`${or}.blend.clips must be in increasing "at" order`);
+           if (hx[cx].at <= hx[cx - 1].at) throw new fx(`${Hx}.blend.clips must be in increasing "at" order`);
```

#### 2729. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26101` → after: `L25440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25440) · [Before (L26101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26101)

```diff
-           blendInput: this.input(dr.input, `${or}.blend.input`),
+           blendInput: this.input(ox.input, `${Hx}.blend.input`),
```

#### 2730. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26112-L26113` → after: `L25451-L25452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25451-L25452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25451-L25452) · [Before (L26112-L26113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26112-L26113)

```diff
-         if (Array.isArray(rr) && (rr.length < 2 || rr.length > 3)) throw new Rr(`${Wr} must be [clip, at] or [clip, at, stride]`);
-         if (Nr(or, ["clip", "at", "stride"], Wr), "number" !== typeof or.at) throw new Rr(`${Wr}.at must be a number`);
+         if (Array.isArray(xx) && (xx.length < 2 || xx.length > 3)) throw new fx(`${Ex} must be [clip, at] or [clip, at, stride]`);
+         if (jx(Hx, ["clip", "at", "stride"], Ex), "number" !== typeof Hx.at) throw new fx(`${Ex}.at must be a number`);
```

#### 2731. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26115-L26117` → after: `L25454-L25456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25454-L25456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25454-L25456) · [Before (L26115-L26117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26115-L26117)

```diff
-           clip: this.clip(or.clip, `${Wr}.clip`),
-           at: Er(or.at, 0, -1e6, Lr, `${Wr}.at`),
-           strideBlocks: Xr(or.stride, `${Wr}.stride`)
+           clip: this.clip(Hx.clip, `${Ex}.clip`),
+           at: Px(Hx.at, 0, -1e6, ax, `${Ex}.at`),
+           strideBlocks: Tx(Hx.stride, `${Ex}.stride`)
```

#### 2732. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26126-L26127` → after: `L25465-L25466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25465-L25466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25465-L25466) · [Before (L26126-L26127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26126-L26127)

```diff
-           const rr = `actions.${xr}`;
-           if (!Qr.test(xr)) throw new Rr(`${rr}: action names must be identifiers`);
+           const xx = `actions.${rx}`;
+           if (!tx.test(rx)) throw new fx(`${xx}: action names must be identifiers`);
```

#### 2733. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26130-L26131` → after: `L25469-L25470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25469-L25470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25469-L25470) · [Before (L26130-L26131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26130-L26131)

```diff
-           const Vr = this.clip(or.clip, `${rr}.clip`);
-           if (Zr.l.has(xr) && Vr.clip.loop !== Dr.j.Once) throw new Rr(`${rr}: the game plays this action, so its clip must end (not loop or hold on its last frame)`);
+           const vx = this.clip(Hx.clip, `${xx}.clip`);
+           if (Bx.i.has(rx) && vx.clip.loop !== dx.e.Once) throw new fx(`${xx}: the game plays this action, so its clip must end (not loop or hold on its last frame)`);
```

#### 2734. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26135-L26138` → after: `L25474-L25477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25474-L25477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25474-L25477) · [Before (L26135-L26138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26135-L26138)

```diff
-             mode: void 0 === or.mode ? Zr.h.Override : nr(or.mode, `${rr}.mode`),
-             bones: Sr(or.bones, `${rr}.bones`),
-             fadeInSeconds: Er(or.fadeIn, .1, 0, 10, `${rr}.fadeIn`),
-             fadeOutSeconds: Er(or.fadeOut, .1, 0, 10, `${rr}.fadeOut`)
+             mode: void 0 === Hx.mode ? Bx.h.Override : px(Hx.mode, `${xx}.mode`),
+             bones: hx(Hx.bones, `${xx}.bones`),
+             fadeInSeconds: Px(Hx.fadeIn, .1, 0, 10, `${xx}.fadeIn`),
+             fadeOutSeconds: Px(Hx.fadeOut, .1, 0, 10, `${xx}.fadeOut`)
```

#### 2735. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26144-L26147` → after: `L25483-L25486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25483-L25486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25483-L25486) · [Before (L26144-L26147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26144-L26147)

```diff
-         if ("string" !== typeof rr || 0 === rr.length) throw new Rr(`${Wr} must name a clip`);
-         const or = (0, Ur.h)(this.options.pools, rr);
-         if ("ambiguous" === or) throw new Rr(`${Wr}: several clips are called "${rr}"; use the full animation name`);
-         if ("noClip" === or) throw new Rr(`${Wr}: no clip named "${rr}"`);
+         if ("string" !== typeof xx || 0 === xx.length) throw new fx(`${Ex} must name a clip`);
+         const Hx = (0, Yx.d)(this.options.pools, xx);
+         if ("ambiguous" === Hx) throw new fx(`${Ex}: several clips are called "${xx}"; use the full animation name`);
+         if ("noClip" === Hx) throw new fx(`${Ex}: no clip named "${xx}"`);
```

#### 2736. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26151-L26152` → after: `L25490-L25491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25490-L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25490-L25491) · [Before (L26151-L26152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26151-L26152)

```diff
-         const or = "string" === typeof rr ? pr.g.get(rr) : void 0;
-         if (void 0 === or) throw new Rr(`${Wr} must be one of ${[...pr.g.keys()].join(", ")}`);
+         const Hx = "string" === typeof xx ? Gx.f.get(xx) : void 0;
+         if (void 0 === Hx) throw new fx(`${Ex} must be one of ${[...Gx.f.keys()].join(", ")}`);
```

#### 2737. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26157` → after: `L25496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25496) · [Before (L26157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26157)

```diff
-         if (void 0 === or) throw new Rr(`${Wr} must name an engine input or one of the binding's inputs`);
+         if (void 0 === Hx) throw new fx(`${Ex} must name an engine input or one of the binding's inputs`);
```

#### 2738. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26171` → after: `L25510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25510) · [Before (L26171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26171)

```diff
-     var fr = or(42860);
+     var wx = Hx(43032);
```

#### 2739. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26177` → after: `L25516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25516) · [Before (L26177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26177)

```diff
-       br = new Set([...mr.l, ...xr.k, "crouching"]),
+       Vx = new Set([...Kx.l, ...rx.n, "crouching"]),
```

#### 2740. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26180` → after: `L25519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25519) · [Before (L26180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26180)

```diff
-       er = new Set([...mr.m.filter((rr => !cr.has(rr))), ...tr]),
+       yx = new Set([...Kx.n.filter((xx => !gx.has(xx))), ...lx]),
```

#### 2741. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26186` → after: `L25525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25525) · [Before (L26186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26186)

```diff
-       }(rr) ? Gr : br
+       }(xx) ? Ix : Vx
```

#### 2742. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26192` → after: `L25531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25531) · [Before (L26192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26192)

```diff
-         mr = or ? Ir : er,
+         Kx = Hx ? Ux : yx,
```

#### 2743. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26204` → after: `L25543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25543) · [Before (L26204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26204)

```diff
-       if (!or && (Zr.length > wr || dr > Or)) return Vr("animations", `${Zr.length} files and ${dr} characters, over the ${wr} file or ${Or} character limit`), {
+       if (!Hx && (Bx.length > Dx || ox > Fx)) return vx("animations", `${Bx.length} files and ${ox} characters, over the ${Dx} file or ${Fx} character limit`), {
```

#### 2744. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26224` → after: `L25563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25563) · [Before (L26224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26224)

```diff
-           void 0 !== rr && (Xr.has(rr) ? Vr(Nr, `${rr} already has a clip file, ${Xr.get(rr).name}`) : Xr.set(rr, {
+           void 0 !== xx && (Tx.has(xx) ? vx(jx, `${xx} already has a clip file, ${Tx.get(xx).name}`) : Tx.set(xx, {
```

#### 2745. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26230` → after: `L25569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25569) · [Before (L26230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26230)

```diff
-           null === rr ? Vr(Nr, 'has no target: set "target" to the mob or vehicle it animates') : cr.has(rr) && !or ? Vr(Nr, `packs can't animate ${rr}`) : mr.has(rr) ? gr.has(rr) ? Vr(Nr, `${rr} already has a binding, in ${gr.get(rr).name}`) : gr.set(rr, {
+           null === xx ? vx(jx, 'has no target: set "target" to the mob or vehicle it animates') : gx.has(xx) && !Hx ? vx(jx, `packs can't animate ${xx}`) : Kx.has(xx) ? cx.has(xx) ? vx(jx, `${xx} already has a binding, in ${cx.get(xx).name}`) : cx.set(xx, {
```

#### 2746. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26233` → after: `L25572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25572) · [Before (L26233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26233)

```diff
-           }) : Vr(Nr, `${rr} isn't a mob or vehicle packs can animate`)
+           }) : vx(jx, `${xx} isn't a mob or vehicle packs can animate`)
```

#### 2747. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26287` → after: `L25626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25626) · [Before (L26287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26287)

```diff
-         diagnostics: [Tr(xr.file, `${or} has no built-in animation to play these clips: add a binding for it`)]
+         diagnostics: [Ox(rx.file, `${Hx} has no built-in animation to play these clips: add a binding for it`)]
```

#### 2748. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26289` → after: `L25628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25628) · [Before (L26289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26289)

```diff
-       const dr = Fr(Zr.text, `${xr.file} in the built-in ${or} animation`, {
+       const ox = Ax(Bx.text, `${rx.file} in the built-in ${Hx} animation`, {
```

#### 2749. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26294` → after: `L25633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25633) · [Before (L26294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26294)

```diff
-       const Rr = [...(0, fr.e)(dr.binding)];
+       const fx = [...(0, wx.f)(ox.binding)];
```

#### 2750. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26305` → after: `L25644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25644) · [Before (L26305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26305)

```diff
-           return (0, Ur.f)(Wr.id)
+           return (0, Yx.c)(Ex.id)
```

#### 2751. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26309` → after: `L25648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25648) · [Before (L26309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26309)

```diff
-           diagnostics: [...dr.diagnostics, Tr(xr.file, `none of its clips replaces one the ${or} plays (${[...rr].join(", ")}): they play only by name`)]
+           diagnostics: [...ox.diagnostics, Ox(rx.file, `none of its clips replaces one the ${Hx} plays (${[...xx].join(", ")}): they play only by name`)]
```

#### 2752. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26323` → after: `L25662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25662) · [Before (L26323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26323)

```diff
-   42860: (rr, Wr, or) => {
+   43032: (xx, Ex, Hx) => {
```

#### 2753. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26325-L26327` → after: `L25664-L25666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25664-L25666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25664-L25666) · [Before (L26325-L26327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26325-L26327)

```diff
-       d: () => xr,
-       e: () => Zr,
-       h: () => Vr
+       c: () => rx,
+       f: () => Bx,
+       i: () => vx
```

#### 2754. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26329` → after: `L25668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25668) · [Before (L26329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26329)

```diff
-     var mr = or(42833);
+     var Kx = Hx(43010);
```

#### 2755. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26334` → after: `L25673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25673) · [Before (L26334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26334)

```diff
-           return this.mask(rr.bones, `layer "${rr.name}"`)
+           return this.mask(xx.bones, `layer "${xx.name}"`)
```

#### 2756. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26337` → after: `L25676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25676) · [Before (L26337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26337)

```diff
-         for (const mr of rr.actions.values()) this.boneIndices(mr.clip.clip), or.set(mr.name, this.mask(mr.bones, `action "${mr.name}"`));
+         for (const Kx of xx.actions.values()) this.boneIndices(Kx.clip.clip), Hx.set(Kx.name, this.mask(Kx.bones, `action "${Kx.name}"`));
```

#### 2757. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26352` → after: `L25691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25691) · [Before (L26352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26352)

```diff
-           this.animatesRig ||= rr.bones.some((rr => this.rig.namesBone(rr.name))), or.length > 0 && this.warn(`${rr.id} animates bones ${this.rig.id} does not have: ${or.map((rr=>rr.name)).join(", ")}`), this.boneIndicesByClip.set(rr, Wr)
+           this.animatesRig ||= xx.bones.some((xx => this.rig.namesBone(xx.name))), Hx.length > 0 && this.warn(`${xx.id} animates bones ${this.rig.id} does not have: ${Hx.map((xx=>xx.name)).join(", ")}`), this.boneIndicesByClip.set(xx, Ex)
```

#### 2758. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26361` → after: `L25700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25700) · [Before (L26361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26361)

```diff
-           rr < 0 ? (this.missing.add(mr), this.warn(`${Wr} masks bone ${mr}, which ${this.rig.id} does not have`)) : or[rr] = 1
+           xx < 0 ? (this.missing.add(Kx), this.warn(`${Ex} masks bone ${Kx}, which ${this.rig.id} does not have`)) : Hx[xx] = 1
```

#### 2759. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26400` → after: `L25739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25739) · [Before (L26400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26400)

```diff
-         for (const rr of null !== (Wr = null === or || void 0 === or ? void 0 : or.children) && void 0 !== Wr ? Wr : []) {
+         for (const xx of null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.children) && void 0 !== Ex ? Ex : []) {
```

#### 2760. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26406` → after: `L25745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25745) · [Before (L26406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26406)

```diff
-   42864: (rr, Wr, or) => {
+   43035: (xx, Ex, Hx) => {
```

#### 2761. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26408` → after: `L25747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25747) · [Before (L26408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26408)

```diff
-       c: () => dr
+       e: () => ox
```

#### 2762. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26410-L26413` → after: `L25749-L25752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25749-L25752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25749-L25752) · [Before (L26410-L26413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26410-L26413)

```diff
-     var mr = or(42871),
-       xr = or(42833),
-       Vr = or(42493),
-       Zr = or(42835);
+     var Kx = Hx(43041),
+       rx = Hx(43010),
+       vx = Hx(42659),
+       Bx = Hx(43016);
```

#### 2763. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26421` → after: `L25760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25760) · [Before (L26421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26421)

```diff
-           null !== Wr ? (mr.push(Vr), xr.push(Wr)) : console.warn(`${rr.id} animates ${Vr.name}, which the model has no node for`)
+           null !== Ex ? (Kx.push(vx), rx.push(Ex)) : console.warn(`${xx.id} animates ${vx.name}, which the model has no node for`)
```

#### 2764. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26429` → after: `L25768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25768) · [Before (L26429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26429)

```diff
-           (0, Vr.e)(rr.x, rr.y, rr.z, rr.w, dr), this.restEuler.set(dr, 3 * Zr)
+           (0, vx.g)(xx.x, xx.y, xx.z, xx.w, ox), this.restEuler.set(ox, 3 * Bx)
```

#### 2765. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26432` → after: `L25771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25771) · [Before (L26432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26432)

```diff
-           queries: new Float64Array(Zr.c.Count),
+           queries: new Float64Array(Bx.f.Count),
```

#### 2766. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26462-L26463` → after: `L25801-L25802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25801-L25802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25801-L25802) · [Before (L26462-L26463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26462-L26463)

```diff
-         dr.queries[Zr.c.AnimTime] = Nr, dr.queries[Zr.c.LifeTime] = rr;
-         const Ur = or.loop === xr.j.Loop,
+         ox.queries[Bx.f.AnimTime] = jx, ox.queries[Bx.f.LifeTime] = xx;
+         const Yx = Hx.loop === rx.e.Loop,
```

#### 2767. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26471` → after: `L25810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25810) · [Before (L26471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26471)

```diff
-           if (null !== rr && (zr ? Rr.fill(0) : (0, mr.i)(rr, Nr, Ur, dr, Rr), (0, Vr.h)(Xr[Dr] + Wr * Rr[0], Xr[Dr + 1] + Wr * Rr[1], Xr[Dr + 2] + Wr * Rr[2], this.trigs[xr], gr), nr.set(gr, 4 * xr)), null !== or) {
+           if (null !== xx && (Sx ? fx.fill(0) : (0, Kx.f)(xx, jx, Yx, ox, fx), (0, vx.m)(Tx[dx] + Ex * fx[0], Tx[dx + 1] + Ex * fx[1], Tx[dx + 2] + Ex * fx[2], this.trigs[rx], cx), px.set(cx, 4 * rx)), null !== Hx) {
```

#### 2768. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26475` → after: `L25814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25814) · [Before (L26475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26475)

```diff
-             zr ? Rr.fill(0) : (0, mr.i)(or, Nr, Ur, dr, Rr);
+             Sx ? fx.fill(0) : (0, Kx.f)(Hx, jx, Yx, ox, fx);
```

#### 2769. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26483` → after: `L25822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25822) · [Before (L26483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26483)

```diff
-             zr ? Rr.fill(1) : (0, mr.i)(Zr, Nr, Ur, dr, Rr), Er[Dr] = rr.x * (1 + Wr * (Rr[0] - 1)), Er[Dr + 1] = rr.y * (1 + Wr * (Rr[1] - 1)), Er[Dr + 2] = rr.z * (1 + Wr * (Rr[2] - 1))
+             Sx ? fx.fill(1) : (0, Kx.f)(Bx, jx, Yx, ox, fx), Px[dx] = xx.x * (1 + Ex * (fx[0] - 1)), Px[dx + 1] = xx.y * (1 + Ex * (fx[1] - 1)), Px[dx + 2] = xx.z * (1 + Ex * (fx[2] - 1))
```

#### 2770. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26489` → after: `L25828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25828) · [Before (L26489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26489)

```diff
-   42828: (rr, Wr, or) => {
+   43002: (xx, Ex, Hx) => {
```

#### 2771. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26491-L26492` → after: `L25830-L25832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25830-L25832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25830-L25832) · [Before (L26491-L26492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26491-L26492)

```diff
-       e: () => Er,
-       i: () => Br,
+       c: () => Px,
+       g: () => Zx,
+       k: () => ax,
```

#### 2772. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26496-L26497` → after: `L25836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25836) · [Before (L26496-L26497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26496-L26497)

```diff
-       s: () => Ur,
-       w: () => zr
+       q: () => Sx
```

#### 2773. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26499-L26500` → after: `L25838-L25839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25838-L25839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25838-L25839) · [Before (L26499-L26500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26499-L26500)

```diff
-     var mr = or(42833),
-       xr = or(42835);
+     var Kx = Hx(43010),
+       rx = Hx(43016);
```

#### 2774. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26506` → after: `L25845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25845) · [Before (L26506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26506)

```diff
-       return "" === rr || "0" === rr || rr.length > xr.b ? rr : Vr.test(rr) ? (-parseFloat(rr)).toString() : function(rr, Wr) {
+       return "" === xx || "0" === xx || xx.length > rx.e ? xx : vx.test(xx) ? (-parseFloat(xx)).toString() : function(xx, Ex) {
```

#### 2775. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26527` → after: `L25866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25866) · [Before (L26527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26527)

```diff
-         if (-1 === mr) return rr.includes("=") ? `${rr};${Wr("")}` : Wr(rr);
+         if (-1 === Kx) return xx.includes("=") ? `${xx};${Ex("")}` : Ex(xx);
```

#### 2776. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26530` → after: `L25869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25869) · [Before (L26530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26530)

```diff
-         return Vr.includes("=") ? `${rr};${Wr("")}` : `${xr};${Wr(Vr)}`
+         return vx.includes("=") ? `${xx};${Ex("")}` : `${rx};${Ex(vx)}`
```

#### 2777. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26584` → after: `L25923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25923) · [Before (L26584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26584)

```diff
-       if (!(or >= 0 && or <= Br)) throw new Er(`${Wr}: keyframe time "${rr}" must be a number of seconds from 0 to ${Br}`);
+       if (!(Hx >= 0 && Hx <= Zx)) throw new Px(`${Ex}: keyframe time "${xx}" must be a number of seconds from 0 to ${Zx}`);
```

#### 2778. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26592` → after: `L25931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25931) · [Before (L26592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26592)

```diff
-       throw new Er(`${Wr}: lerp_mode ${JSON.stringify(or)} is not supported (linear or catmullrom)`)
+       throw new Px(`${Ex}: lerp_mode ${JSON.stringify(Hx)} is not supported (linear or catmullrom)`)
```

#### 2779. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26602` → after: `L25941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25941) · [Before (L26602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26602)

```diff
-         if (xr && !Zr && Vr.push(pr(xr, Wr, or)), 0 === Vr.length) throw new Er(`${or}: a keyframe needs "post" and optionally "pre"`);
+         if (rx && !Bx && vx.push(Gx(rx, Ex, Hx)), 0 === vx.length) throw new Px(`${Hx}: a keyframe needs "post" and optionally "pre"`);
```

#### 2780. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26612` → after: `L25951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25951) · [Before (L26612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26612)

```diff
-           case mr.f.Position:
+           case Kx.c.Position:
```

#### 2781. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26614` → after: `L25953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25953) · [Before (L26614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26614)

```diff
-           case mr.f.Rotation:
+           case Kx.c.Rotation:
```

#### 2782. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26616` → after: `L25955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25955) · [Before (L26616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26616)

```diff
-           case mr.f.Scale:
+           case Kx.c.Scale:
```

#### 2783. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26621` → after: `L25960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25960) · [Before (L26621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26621)

```diff
-           if ("number" !== typeof or && "string" !== typeof or) throw new Er(`${Wr}: vector elements must be numbers or Molang strings`);
+           if ("number" !== typeof Hx && "string" !== typeof Hx) throw new Px(`${Ex}: vector elements must be numbers or Molang strings`);
```

#### 2784. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26626` → after: `L25965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25965) · [Before (L26626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26626)

```diff
-         if (3 !== rr.length) throw new Er(`${Wr}: vectors must have 1 or 3 elements`);
+         if (3 !== xx.length) throw new Px(`${Ex}: vectors must have 1 or 3 elements`);
```

#### 2785. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26629` → after: `L25968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25968) · [Before (L26629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26629)

```diff
-       throw new Er(`${or}: values must be numbers, Molang strings or [x, y, z]`)
+       throw new Px(`${Hx}: values must be numbers, Molang strings or [x, y, z]`)
```

#### 2786. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26633` → after: `L25972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25972) · [Before (L26633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26633)

```diff
-       return "number" === typeof rr ? 0 === rr ? 0 : -rr : Rr(rr)
+       return "number" === typeof xx ? 0 === xx ? 0 : -xx : fx(xx)
```

#### 2787. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26654` → after: `L25993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25993) · [Before (L26654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26654)

```diff
-   42813: (rr, Wr, or) => {
+   42985: (xx, Ex, Hx) => {
```

#### 2788. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26656` → after: `L25995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L25995) · [Before (L26656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26656)

```diff
-       d: () => Zo
+       b: () => BH
```

#### 2789. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26762` → after: `L26101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26101) · [Before (L26762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26762)

```diff
-     var mo = or(42815);
+     var KH = Hx(42994);
```

#### 2790. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26872` → after: `L26211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26211) · [Before (L26872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26872)

```diff
-       return Vo ??= (0, mo.l)(xo, "builtIn"), Vo
+       return vH ??= (0, KH.i)(rH, "builtIn"), vH
```

#### 2791. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26875` → after: `L26214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26214) · [Before (L26875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26875)

```diff
-   42835: (rr, Wr, or) => {
+   43016: (xx, Ex, Hx) => {
```

#### 2792. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26950-L26953` → after: `L26289-L26292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26289-L26292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26289-L26292) · [Before (L26950-L26953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26950-L26953)

```diff
-       b: () => tr,
-       c: () => Gr,
-       g: () => Hr,
-       h: () => vr
+       e: () => lx,
+       f: () => Ix,
+       j: () => mx,
+       k: () => kx
```

#### 2793. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26955` → after: `L26294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26294) · [Before (L26955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26955)

```diff
-     var xr = or(42493);
+     var rx = Hx(42659);
```

#### 2794. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26982` → after: `L26321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26321) · [Before (L26982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26982)

```diff
-         in_out_quad: rr => rr < .5 ? 2 * rr * rr : (4 - 2 * rr) * rr - 1,
+         in_out_quad: xx => xx < .5 ? 2 * xx * xx : (4 - 2 * xx) * xx - 1,
```

#### 2795. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26985` → after: `L26324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26324) · [Before (L26985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26985)

```diff
-         in_out_cubic: rr => rr < .5 ? 4 * rr * rr * rr : (rr - 1) * (2 * rr - 2) * (2 * rr - 2) + 1,
+         in_out_cubic: xx => xx < .5 ? 4 * xx * xx * xx : (xx - 1) * (2 * xx - 2) * (2 * xx - 2) + 1,
```

#### 2796. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26988` → after: `L26327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26327) · [Before (L26988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26988)

```diff
-         in_out_quart: rr => rr < .5 ? 8 * rr * rr * rr * rr : 1 - 8 * (rr - 1) * (rr - 1) * (rr - 1) * (rr - 1),
+         in_out_quart: xx => xx < .5 ? 8 * xx * xx * xx * xx : 1 - 8 * (xx - 1) * (xx - 1) * (xx - 1) * (xx - 1),
```

#### 2797. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26991` → after: `L26330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26330) · [Before (L26991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26991)

```diff
-         in_out_quint: rr => rr < .5 ? 16 * rr * rr * rr * rr * rr : 1 + 16 * (rr - 1) * (rr - 1) * (rr - 1) * (rr - 1) * (rr - 1),
+         in_out_quint: xx => xx < .5 ? 16 * xx * xx * xx * xx * xx : 1 + 16 * (xx - 1) * (xx - 1) * (xx - 1) * (xx - 1) * (xx - 1),
```

#### 2798. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26994` → after: `L26333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26333) · [Before (L26994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L26994)

```diff
-         in_out_expo: rr => 0 === rr || 1 === rr ? rr : 2 * rr < 1 ? .5 * 2 ** (10 * (2 * rr - 1)) : .5 * (2 - 2 ** (-10 * (2 * rr - 1))),
+         in_out_expo: xx => 0 === xx || 1 === xx ? xx : 2 * xx < 1 ? .5 * 2 ** (10 * (2 * xx - 1)) : .5 * (2 - 2 ** (-10 * (2 * xx - 1))),
```

#### 2799. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27011-L27012` → after: `L26350-L26351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26350-L26351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26350-L26351) · [Before (L27011-L27012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27011-L27012)

```diff
-         in_elastic: rr => 0 === rr || 1 === rr ? rr : -(2 ** (10 * (rr - 1))) * Rr(rr - 1, .7),
-         out_elastic: rr => 0 === rr || 1 === rr ? rr : 2 ** (2 * rr * -10) * Rr(2 * rr, .7) + 1,
+         in_elastic: xx => 0 === xx || 1 === xx ? xx : -(2 ** (10 * (xx - 1))) * fx(xx - 1, .7),
+         out_elastic: xx => 0 === xx || 1 === xx ? xx : 2 ** (2 * xx * -10) * fx(2 * xx, .7) + 1,
```

#### 2800. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27054-L27055` → after: `L26393-L26394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26393-L26394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26393-L26394) · [Before (L27054-L27055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27054-L27055)

```diff
-           const mr = rr > or ? or : rr;
-           return mr < Wr ? Wr : mr
+           const Kx = xx > Hx ? Hx : xx;
+           return Kx < Ex ? Ex : Kx
```

#### 2801. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27084` → after: `L26423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26423) · [Before (L27084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27084)

```diff
-           return [`ease_${Wr}`, Wr.includes("elastic") || Wr.includes("bounce") ? Nr(mr, 2) : mr]
+           return [`ease_${Ex}`, Ex.includes("elastic") || Ex.includes("bounce") ? jx(Kx, 2) : Kx]
```

#### 2802. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27179` → after: `L26518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26518) · [Before (L27179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27179)

```diff
-             if (mr < rr.length && fr.test(rr[mr])) throw new kr(`malformed number '${rr.slice(or,mr+1)}'`, or);
+             if (Kx < xx.length && wx.test(xx[Kx])) throw new Xx(`malformed number '${xx.slice(Hx,Kx+1)}'`, Hx);
```

#### 2803. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27197` → after: `L26536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26536) · [Before (L27197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27197)

```diff
-           if (void 0 === Zr) throw new kr(`unexpected character '${mr}'`, or);
+           if (void 0 === Bx) throw new Xx(`unexpected character '${Kx}'`, Hx);
```

#### 2804. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27212` → after: `L26551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26551) · [Before (L27212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27212)

```diff
-       br = rr => rr.kind === Or.End ? "end of expression" : `'${rr.text}'`;
+       Vx = xx => xx.kind === Fx.End ? "end of expression" : `'${xx.text}'`;
```

#### 2805. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27262` → after: `L26601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26601) · [Before (L27262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27262)

```diff
-         if (this.depth--, null !== rr.constant) return Dr(rr.constant) ? Wr : or;
+         if (this.depth--, null !== xx.constant) return dx(xx.constant) ? Ex : Hx;
```

#### 2806. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27277` → after: `L26616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26616) · [Before (L27277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27277)

```diff
-             dr = null !== (or = mr(xr.text, Wr, Zr)) && void 0 !== or ? or : Lr(xr.text, Wr.evaluate, Zr.evaluate);
+             ox = null !== (Hx = Kx(rx.text, Ex, Bx)) && void 0 !== Hx ? Hx : ax(rx.text, Ex.evaluate, Bx.evaluate);
```

#### 2807. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27298` → after: `L26637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26637) · [Before (L27298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27298)

```diff
-         throw new kr(`expected an expression but found ${br(rr)}`, rr.offset)
+         throw new Xx(`expected an expression but found ${Vx(xx)}`, xx.offset)
```

#### 2808. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27306` → after: `L26645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26645) · [Before (L27306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27306)

```diff
-         if (-1 === mr) throw new kr(`unknown identifier '${rr.text}'`, rr.offset);
+         if (-1 === Kx) throw new Xx(`unknown identifier '${xx.text}'`, xx.offset);
```

#### 2809. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27313` → after: `L26652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26652) · [Before (L27313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27313)

```diff
-             if (void 0 === Wr) throw new kr(`unknown query '${rr.text}'`, rr.offset);
+             if (void 0 === Ex) throw new Xx(`unknown query '${xx.text}'`, xx.offset);
```

#### 2810. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27323` → after: `L26662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26662) · [Before (L27323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27323)

```diff
-             if (void 0 === Wr) throw new kr(`unknown variable '${rr.text}'`, rr.offset);
+             if (void 0 === Ex) throw new Xx(`unknown variable '${xx.text}'`, xx.offset);
```

#### 2811. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27333` → after: `L26672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26672) · [Before (L27333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27333)

```diff
-         throw new kr(null !== (Wr = ar.get(xr)) && void 0 !== Wr ? Wr : `unknown identifier '${rr.text}'`, rr.offset)
+         throw new Xx(null !== (Ex = bx.get(rx)) && void 0 !== Ex ? Ex : `unknown identifier '${xx.text}'`, xx.offset)
```

#### 2812. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27337` → after: `L26676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26676) · [Before (L27337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27337)

```diff
-         if (rr.startsWith("random") || rr.startsWith("die_roll")) throw new kr(`'${Wr.text}' is non-deterministic and not supported`, Wr.offset);
+         if (xx.startsWith("random") || xx.startsWith("die_roll")) throw new Xx(`'${Ex.text}' is non-deterministic and not supported`, Ex.offset);
```

#### 2813. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27339` → after: `L26678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26678) · [Before (L27339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27339)

```diff
-         if (void 0 === or) throw new kr(`unknown function '${Wr.text}'`, Wr.offset);
+         if (void 0 === Hx) throw new Xx(`unknown function '${Ex.text}'`, Ex.offset);
```

#### 2814. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27348` → after: `L26687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26687) · [Before (L27348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27348)

```diff
-         if (mr.length !== or.arity) throw new kr(`'${Wr.text}' takes ${or.arity} argument(s) but was given ${mr.length}`, Wr.offset);
+         if (Kx.length !== Hx.arity) throw new Xx(`'${Ex.text}' takes ${Hx.arity} argument(s) but was given ${Kx.length}`, Ex.offset);
```

#### 2815. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27353` → after: `L26692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26692) · [Before (L27353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27353)

```diff
-           for (let gr = 1; gr < (null !== (Rr = or.cost) && void 0 !== Rr ? Rr : 1); gr++) {
+           for (let cx = 1; cx < (null !== (fx = Hx.cost) && void 0 !== fx ? fx : 1); cx++) {
```

#### 2816. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27390` → after: `L26729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26729) · [Before (L27390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27390)

```diff
-           throw new kr(`expected '${rr}' but found ${br(Wr)}`, Wr.offset)
+           throw new Xx(`expected '${xx}' but found ${Vx(Ex)}`, Ex.offset)
```

#### 2817. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27395` → after: `L26734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26734) · [Before (L27395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27395)

```diff
-         if (rr.kind !== Or.End) throw new kr(`unexpected ${br(rr)}`, rr.offset)
+         if (xx.kind !== Fx.End) throw new Xx(`unexpected ${Vx(xx)}`, xx.offset)
```

#### 2818. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27398` → after: `L26737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26737) · [Before (L27398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27398)

```diff
-     const Jr = rr => Number.isFinite(rr) ? rr : 0;
+     const Jx = xx => Number.isFinite(xx) ? xx : 0;
```

#### 2819. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27410` → after: `L26749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26749) · [Before (L27410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27410)

```diff
-         if (rr.length > tr) throw new kr(`expression is longer than ${tr} characters`, tr);
+         if (xx.length > lx) throw new Xx(`expression is longer than ${lx} characters`, lx);
```

#### 2820. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27424` → after: `L26763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26763) · [Before (L27424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27424)

```diff
-           error: `${or.message} at offset ${or.offset}`
+           error: `${Hx.message} at offset ${Hx.offset}`
```

#### 2821. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27430` → after: `L26769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26769) · [Before (L27430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27430)

```diff
-   42992: (rr, Wr, or) => {
+   43151: (xx, Ex, Hx) => {
```

#### 2822. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27432-L27433` → after: `L26771-L26773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26771-L26773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26771-L26773) · [Before (L27432-L27433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27432-L27433)

```diff
-       d: () => Ur,
-       g: () => Zr,
+       b: () => Yx,
+       e: () => Bx,
+       f: () => px,
```

#### 2823. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27435-L27438` → after: `L26775-L26777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26775-L26777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26775-L26777) · [Before (L27435-L27438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27435-L27438)

```diff
-       m: () => Rr,
-       p: () => Sr,
-       s: () => Nr,
-       u: () => Br
+       j: () => hx,
+       k: () => jx,
+       l: () => Zx
```

#### 2824. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27440-L27442` → after: `L26779-L26781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26779-L26781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26779-L26781) · [Before (L27440-L27442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27440-L27442)

```diff
-     var mr = or(860),
-       xr = or(11845),
-       Vr = or(42997);
+     var Kx = Hx(873),
+       rx = Hx(12047),
+       vx = Hx(43160);
```

#### 2825. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27445` → after: `L26784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26784) · [Before (L27445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27445)

```diff
-       return null !== Wr && void 0 !== Wr ? Wr : rr ? 0 : mr.c.ezBridgeGrowMs
+       return null !== Ex && void 0 !== Ex ? Ex : xx ? 0 : Kx.f.ezBridgeGrowMs
```

#### 2826. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27470-L27471` → after: `L26809-L26810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R26809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L26809-L26810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L26809-L26810) · [Before (L27470-L27471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L27470-L27471)

```diff
-       const Wr = xr.g[rr];
-       return !!Wr && (!(rr in Vr.e) && (Wr.model ? "Slab" === Wr.model : !Wr.twoDBlockItem))
+       const Ex = rx.h[xx];
+       return !!Ex && (!(xx in vx.h) && (Ex.model ? "Slab" === Ex.model : !Ex.twoDBlockItem))
```
