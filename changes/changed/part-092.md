# Changed — Bundle Modifications Report (Part 092 / 134)

- **Updated at**: `2026-12-26T05:07 JST`
- **Part**: `92 / 134` (**397** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 091](part-091.md) · [Part 093 →](part-093.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (4rici8.5a649d89 → bh5xp.f7492d1c · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (166 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40)

#### 161. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1493-L1494` → after: `L1493-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1493-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1493-L1494) · [Before (L1493-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1493-L1494)

```diff
-         if (this.readHealth = Ri, this.readShield = Wi, this.readMaxHealth = mi, null === Ri || void 0 === Ri || !mi) return this.lastHealthPool = null, this.maxHealth = null, this.pu = 1, this.dead = !1, void this.drawLow();
-         const li = Ri + (null !== Wi && void 0 !== Wi ? Wi : 0);
+         if (this.readHealth = St, this.readShield = Nt, this.readMaxHealth = gt, null === St || void 0 === St || !gt) return this.lastHealthPool = null, this.maxHealth = null, this.kB = 1, this.dead = !1, void this.drawLow();
+         const Lt = St + (null !== Nt && void 0 !== Nt ? Nt : 0);
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1506` → after: `L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1506) · [Before (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1506)

```diff
-         this.dead = Ri <= 0, this.dead && this.clearHits(), this.lastHealthPool = li, this.maxHealth = mi, this.pu = Ri > 0 ? Ri / mi : 1, this.drawLow()
+         this.dead = St <= 0, this.dead && this.clearHits(), this.lastHealthPool = Lt, this.maxHealth = gt, this.kB = St > 0 ? St / gt : 1, this.drawLow()
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1526-L1529` → after: `L1526-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1526-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1526-L1529) · [Before (L1526-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1526-L1529)

```diff
-         const ii = Si((li - this.pu) / .25),
-           ui = Si((Gi - this.pu) / .15000000000000002),
-           Ui = this.pu < li;
-         this.lowLayer.classList.toggle("Active", Ui), this.lowLayer.classList.toggle("Critical", this.pu < Gi), this.lowLayer.style.opacity = String(Ui ? .55 + .3 * ii + .15 * ui : 0)
+         const tt = xt((Lt - this.kB) / .25),
+           rt = xt((Yt - this.kB) / .15000000000000002),
+           Bt = this.kB < Lt;
+         this.lowLayer.classList.toggle("Active", Bt), this.lowLayer.classList.toggle("Critical", this.kB < Yt), this.lowLayer.style.opacity = String(Bt ? .55 + .3 * tt + .15 * rt : 0)
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1581` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1581) · [Before (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1581)

```diff
-         (null === ii.drawnAngle || Math.abs(ui - ii.drawnAngle) > .005) && (ii.drawnAngle = ui, ii.element.style.rotate = `${ui}rad`)
+         (null === tt.drawnAngle || Math.abs(rt - tt.drawnAngle) > .005) && (tt.drawnAngle = rt, tt.element.style.rotate = `${rt}rad`)
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1586) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1586)

```diff
-         let Wi = this.flashes.find((ui => null === ui.angle || null === ii ? ui.angle === ii : vi(ui.angle, ii) < .5));
+         let Nt = this.flashes.find((rt => null === rt.angle || null === tt ? rt.angle === tt : dt(rt.angle, tt) < .5));
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1636` → after: `L1636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1636) · [Before (L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1636)

```diff
-         Wi.glow.classList.toggle("Everywhere", null === ii), Zi.setProperty("--glowX", `${Gi}px`), Zi.setProperty("--glowY", `${Ii}px`), Zi.setProperty("--glowRx", `${Si}px`), Zi.setProperty("--glowRy", `${Di}px`), Wi.element.style.transformOrigin = `${Gi}px ${Ii}px`, null === (R … [truncated]
+         Nt.glow.classList.toggle("Everywhere", null === tt), Mt.setProperty("--glowX", `${Yt}px`), Mt.setProperty("--glowY", `${Dt}px`), Mt.setProperty("--glowRx", `${xt}px`), Mt.setProperty("--glowRy", `${Ut}px`), Nt.element.style.transformOrigin = `${Yt}px ${Dt}px`, null === (S … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-5c6793528ff932ad815182c8147cd3f4fb9ac1d11848997b2c28cdf5db120774)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-5c6793528ff932ad815182c8147cd3f4fb9ac1d11848997b2c28cdf5db120774R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-5c6793528ff932ad815182c8147cd3f4fb9ac1d11848997b2c28cdf5db120774) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js#L4)

```diff
-   65976: (ii, ui, Ui) => {
+   65831: (tt, rt, Bt) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (729 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4-L38` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4) · [Before (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4-L38)

```diff
-   65985: (ii, ui, Ui) => {
-     var ei = {
-       "./combat_1.png": 65988,
-       "./dungeon_crumbling_crypt.png": 65991,
-       "./dungeon_frozen_hollow.png": 65995,
-       "./dungeon_wildwood_grove.png": 66e3,
-       "./dungeons.png": 66004,
-       "./farming_1.png": 66011,
-       "./fishing_1.png": 66017,
-       "./hub.png": 66020,
-       "./island.png": 66022,
-       "./mining_1.png": 66028,
-       "./mining_1_bridge.png": 66036,
-       "./mining_1_gallery.png": 66042,
-       "./mining_1_hollow.png": 66048,
-       "./mining_1_village.png": 66056
- ... (19 more removed lines; see GitHub link above)
+   8131: (tt, rt, Bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L40` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L40)

```diff
-       c: () => Qi,
+       b: () => Wt,
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L43` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L43)

```diff
-     var ei = Ui(1320),
+     var kt = Bt(1313),
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L45-L51` → after: `L11-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11-L17) · [Before (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L45-L51)

```diff
-       Wi = Ui(80),
-       mi = Ui(1470),
-       li = Ui(8168),
-       Gi = Ui(2579),
-       Ii = Ui(4538),
-       vi = Ui(8176),
-       Si = Ui(1366);
+       Nt = Bt(69),
+       gt = Bt(1452),
+       Lt = Bt(8136),
+       Yt = Bt(2532),
+       Dt = Bt(4414),
+       dt = Bt(8145),
+       xt = Bt(1338);
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L69` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L35) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L69)

```diff
-           "--word-delay": `${ui.delayMs}ms`
+           "--word-delay": `${rt.delayMs}ms`
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L71-L72` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L37-L38) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L71-L72)

```diff
-         children: (0, Si.jsx)(li.c, {
-           text: "icon" === ui.kind ? `[[${ui.icon}]]` : ui.text
+         children: (0, xt.jsx)(Lt.d, {
+           text: "icon" === rt.kind ? `[[${rt.icon}]]` : rt.text
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L83` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L49) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L83)

```diff
-       } = (0, mi.H)(), ei = (0, Wi.useMemo)((() => (0, vi.b)((0, vi.c)(ui).plan.pieces)), [ui, Ui.code]);
+       } = (0, gt.B)(), kt = (0, Nt.useMemo)((() => (0, dt.c)((0, dt.g)(rt).plan.pieces)), [rt, Bt.code]);
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L88` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L54) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L88)

```diff
-         children: [ui.speakerName && (0, Si.jsx)(Gi.b, {
+         children: [rt.speakerName && (0, xt.jsx)(Yt.c, {
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L103` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L69) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L103)

```diff
-       const ii = (0, Ii.o)("dialogue");
+       const tt = (0, Dt.n)("dialogue");
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L116` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L82) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L116)

```diff
-   8168: (ii, ui, Ui) => {
+   8136: (tt, rt, Bt) => {
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L118` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L84) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L118)

```diff
-       c: () => li
+       d: () => Lt
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L120-L123` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L86-L89) · [Before (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L120-L123)

```diff
-     var ei = Ui(80),
-       Ri = Ui(476),
-       Wi = Ui(2778),
-       mi = Ui(1366);
+     var kt = Bt(69),
+       St = Bt(471),
+       Nt = Bt(2755),
+       gt = Bt(1338);
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L131-L132` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L97-L98) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L131-L132)

```diff
-       return (0, Ri.Qc)(ui).forEach(((ii, ui) => {
-         if ("string" === typeof ii || !(0, Wi.e)(ii.icon)) return void(li += "string" === typeof ii ? ii : ii.icon);
+       return (0, St.Lc)(rt).forEach(((tt, rt) => {
+         if ("string" === typeof tt || !(0, Nt.g)(tt.icon)) return void(Lt += "string" === typeof tt ? tt : tt.icon);
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L141` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L107) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L141)

```diff
-               children: (0, mi.jsx)(Wi.c, {
+               children: (0, gt.jsx)(Nt.e, {
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L153` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L119) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L153)

```diff
-   65684: (ii, ui, Ui) => {
+   65553: (tt, rt, Bt) => {
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L155` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L121) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L155)

```diff
-       c: () => ei
+       e: () => kt
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L159-L160` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L125-L126) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L159-L160)

```diff
-         this.dS = ii, this.beforeOpen = ui, this.afterClose = Ui, this.open = !1, this.JD = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
-           this.isEnabled() && !this.JD && (this.open = !0, this.beforeOpen(this), this.emit())
+         this.Fx = tt, this.beforeOpen = rt, this.afterClose = Bt, this.open = !1, this.nM = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
+           this.isEnabled() && !this.nM && (this.open = !0, this.beforeOpen(this), this.emit())
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L178` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L144) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L178)

```diff
-         this.open = !1, this.emit(), this.JD = !0
+         this.open = !1, this.emit(), this.nM = !0
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L184` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L150) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L184)

```diff
-         this.JD || (this.snapshot = this.buildSnapshot(), this.dS(this.snapshot))
+         this.nM || (this.snapshot = this.buildSnapshot(), this.Fx(this.snapshot))
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L188` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L154) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L188)

```diff
-   65307: (ii, ui, Ui) => {
+   65192: (tt, rt, Bt) => {
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L193-L195` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L159-L161) · [Before (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L193-L195)

```diff
-     var ei = Ui(451),
-       Ri = Ui(3983),
-       Wi = Ui(54316);
+     var kt = Bt(463),
+       St = Bt(3846),
+       Nt = Bt(54169);
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L198` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L164) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L198)

```diff
-       if (ii.metaInfo === ei.e || "Iron Guardian" === ii.type || "Gold Guardian" === ii.type) return !0;
+       if (tt.metaInfo === kt.b || "Iron Guardian" === tt.type || "Gold Guardian" === tt.type) return !0;
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L204` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L170) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L204)

```diff
-         const ei = (0, Ri.f)(ii);
+         const kt = (0, St.c)(tt);
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L208` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L174) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L208)

```diff
-     }(0, Wi.e)("skyblock", ((ii, ui) => {
+     }(0, Nt.g)("skyblock", ((tt, rt) => {
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L234` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L200) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L234)

```diff
-   65980: (ii, ui, Ui) => {
+   65840: (tt, rt, Bt) => {
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L238` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L204) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L238)

```diff
-     var ei = Ui(45332);
+     var kt = Bt(45343);
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L240` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L206) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L240)

```diff
-     var Wi = Ui(65967);
+     var Nt = Bt(65818);
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L245` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L211) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L245)

```diff
-         Gi = ui => mi ? (0, Wi.c)(ui[0] - ii.mapOrigin[0], ui[2] - ii.mapOrigin[2], mi.bounds) : [50, 50],
+         Yt = rt => gt ? (0, Nt.b)(rt[0] - tt.mapOrigin[0], rt[2] - tt.mapOrigin[2], gt.bounds) : [50, 50],
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L250-L251` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L216-L217) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L250-L251)

```diff
-             name: Ui(ii.visited && ii.nameKey ? null !== (ui = ii.mapLabelKey) && void 0 !== ui ? ui : ii.nameKey : "skyblockGame:mapUnknown"),
-             icon: ii.visited && null !== (ei = ii.icon) && void 0 !== ei ? ei : "unknown",
+             name: Bt(tt.visited && tt.nameKey ? null !== (rt = tt.mapLabelKey) && void 0 !== rt ? rt : tt.nameKey : "skyblockGame:mapUnknown"),
+             icon: tt.visited && null !== (kt = tt.icon) && void 0 !== kt ? kt : "unknown",
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L264` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L230) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L264)

```diff
-             icon: ui.visited && null !== (ei = ui.icon) && void 0 !== ei ? ei : "unknown",
+             icon: rt.visited && null !== (kt = rt.icon) && void 0 !== kt ? kt : "unknown",
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L277` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L243) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L277)

```diff
-             name: Ui(null !== (ui = ii.nameKey) && void 0 !== ui ? ui : "skyblockGame:mapUnknown"),
+             name: Bt(null !== (rt = tt.nameKey) && void 0 !== rt ? rt : "skyblockGame:mapUnknown"),
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L287` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L253) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L287)

```diff
-         Pi = ei ? Ii : vi,
+         nt = kt ? Dt : dt,
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L294` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L260) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L294)

```diff
-         portals: ei ? Si : [],
+         portals: kt ? xt : [],
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L300` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L266) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L300)

```diff
-         canTravel: [...Pi, ...ei ? Si : []].some((ii => ii.visited && !ii.current)),
+         canTravel: [...nt, ...kt ? xt : []].some((tt => tt.visited && !tt.current)),
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L331` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L297) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L331)

```diff
-           id: `${Ui.id}-${ei}`,
+           id: `${Bt.id}-${kt}`,
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L338-L339` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L304-L305) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L338-L339)

```diff
-     var Gi = Ui(65684);
-     class Ii extends Gi.c {}
+     var Yt = Bt(65553);
+     class Dt extends Yt.e {}
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L359` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L325) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L359)

```diff
-           if (!this.map || this.pending || this.JD) return;
+           if (!this.map || this.pending || this.nM) return;
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L370` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L336) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L370)

```diff
-                   expiresAt: this.now() + ei.d
+                   expiresAt: this.now() + kt.e
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L390` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L356) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L390)

```diff
-         if (!this.JD)
+         if (!this.nM)
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L400` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L366) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L400)

```diff
-                 this.pending = null, this.feedbackKey = null !== (Wi = ii.errorKey) && void 0 !== Wi ? Wi : "", null === ii.errorKey && this.close()
+                 this.pending = null, this.feedbackKey = null !== (Nt = tt.errorKey) && void 0 !== Nt ? Nt : "", null === tt.errorKey && this.close()
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L427` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L393) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L427)

```diff
-     var Pi = Ui(171);
+     var nt = Bt(155);
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L456` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L422) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L456)

```diff
-             id: `landmark:${ii.id}`,
+             id: `landmark:${tt.id}`,
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L458-L459` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L424-L425) · [Before (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L458-L459)

```diff
-             icon: null !== (ui = ii.icon) && void 0 !== ui ? ui : "unknown",
-             nameKey: null !== (Ui = ii.nameKey) && void 0 !== Ui ? Ui : "skyblockGame:compassUnknown",
+             icon: null !== (rt = tt.icon) && void 0 !== rt ? rt : "unknown",
+             nameKey: null !== (Bt = tt.nameKey) && void 0 !== Bt ? Bt : "skyblockGame:compassUnknown",
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L470` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L436) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L470)

```diff
-         if ("enemy" !== this.kind || this.alive(ii.ke)) return this.position(ii.ke)
+         if ("enemy" !== this.kind || this.alive(tt.Fk)) return this.position(tt.Fk)
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L479-L480` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L445-L446) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L479-L480)

```diff
-             id: `${this.kind}:${ei.compassEntityId}`,
-             ke: ei.compassEntityId,
+             id: `${this.kind}:${kt.compassEntityId}`,
+             Fk: kt.compassEntityId,
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L482` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L448) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L482)

```diff
-             icon: null !== (ui = ei.icon) && void 0 !== ui ? ui : ei.npcSkin ? `npc_${ei.npcSkin}` : this.kind,
+             icon: null !== (rt = kt.icon) && void 0 !== rt ? rt : kt.npcSkin ? `npc_${kt.npcSkin}` : this.kind,
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L485` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L451) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L485)

```diff
-             nameKey: null !== (Ui = ei.nameKey) && void 0 !== Ui ? Ui : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
+             nameKey: null !== (Bt = kt.nameKey) && void 0 !== Bt ? Bt : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L503` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L469) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L503)

```diff
-             nameKey: null !== (ui = ii.nameKey) && void 0 !== ui ? ui : "skyblockGame:compassUnvisitedZone",
+             nameKey: null !== (rt = tt.nameKey) && void 0 !== rt ? rt : "skyblockGame:compassUnvisitedZone",
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L533` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L499) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L533)

```diff
-         offset: Pi.c.computeShortestRotation(Ui, (0, Pi.zb)([Ri, 0, Wi])),
+         offset: nt.c.computeShortestRotation(Bt, (0, nt.ob)([St, 0, Nt])),
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L590` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L556) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L590)

```diff
-           const Ui = Wi.bY ? Wi.bY(Ri) : Ri.position;
+           const Bt = Nt.wZ ? Nt.wZ(St) : St.position;
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L602-L603` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L568-L569) · [Before (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L602-L603)

```diff
-     var Ti = Ui(4575),
-       qi = Ui(80);
+     var ht = Bt(4461),
+       Ot = Bt(69);
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L663-L665` → after: `L629-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L629-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L629-L631) · [Before (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L663-L665)

```diff
-         Ii = ii => ii < 10 ? `0${ii}` : String(ii),
-         vi = ui ? `.${ei}` : "";
-       return Gi > 0 ? `${Gi}:${Ii(li)}:${Ii(Wi)}${vi}` : `${li}:${Ii(Wi)}${vi}`
+         Dt = tt => tt < 10 ? `0${tt}` : String(tt),
+         dt = rt ? `.${kt}` : "";
+       return Yt > 0 ? `${Yt}:${Dt(Lt)}:${Dt(Nt)}${dt}` : `${Lt}:${Dt(Nt)}${dt}`
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L736-L741` → after: `L702-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L702-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L702-L707) · [Before (L736-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L736-L741)

```diff
-     var Ai = Ui(780);
-     var Mi = Ui(13656);
-     var bi = Ui(65253),
-       Ji = Ui(4573),
-       wi = Ui(31),
-       Bi = Ui(13405);
+     var lt = Bt(799);
+     var ot = Bt(13545);
+     var et = Bt(65144),
+       Ht = Bt(4453),
+       vt = Bt(19),
+       It = Bt(13329);
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L829` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L795) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L829)

```diff
-     const Du = new Set(Pi.pb);
+     const nr = new Set(nt.eb);
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L971` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L937) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L971)

```diff
-       return `rgb(${Ou[ii].join(", ")})`
+       return `rgb(${Xr[tt].join(", ")})`
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L977` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L943) · [Before (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L977)

```diff
-       for (const [Ri, Wi] of Object.entries(Ui)) ei[Ri] = "string" === typeof Wi ? Wi : ii(Wi.translationKey);
+       for (const [St, Nt] of Object.entries(Bt)) kt[St] = "string" === typeof Nt ? Nt : tt(Nt.translationKey);
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1025` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L991) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1025)

```diff
-           kind: null === this.followUp ? li : "step",
+           kind: null === this.followUp ? Lt : "step",
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1033` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L999) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1033)

```diff
-           iconItem: null !== (Wi = null === Si || void 0 === Si ? void 0 : Si.step.questIconItem) && void 0 !== Wi ? Wi : null,
+           iconItem: null !== (Nt = null === xt || void 0 === xt ? void 0 : xt.step.questIconItem) && void 0 !== Nt ? Nt : null,
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1051` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1017) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1051)

```diff
-           title: ui(`skyblockGame:${ei}`),
+           title: rt(`skyblockGame:${kt}`),
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1055` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1021) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1055)

```diff
-           description: mi.percent === li.percent ? null : ui(`${li.translationKey}Change`, {
+           description: gt.percent === Lt.percent ? null : rt(`${Lt.translationKey}Change`, {
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1129` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1095) · [Before (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1129)

```diff
-         null === ii || this.held ? this.advance() : (this.followUp = ii, this.token++, this.shownAt = this.now(), this.expiresAt = null !== ui && void 0 !== ui ? ui : this.shownAt + this.durationMs())
+         null === tt || this.held ? this.advance() : (this.followUp = tt, this.token++, this.shownAt = this.now(), this.expiresAt = null !== rt && void 0 !== rt ? rt : this.shownAt + this.durationMs())
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1141` → after: `L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1107) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1141)

```diff
-           Wi = null !== (ui = null === Ri || void 0 === Ri ? void 0 : Ri.subquests.find((ii => "ready" === ii.status))) && void 0 !== ui ? ui : null === Ri || void 0 === Ri ? void 0 : Ri.subquests.find((ii => "active" === ii.status));
+           Nt = null !== (rt = null === St || void 0 === St ? void 0 : St.subquests.find((tt => "ready" === tt.status))) && void 0 !== rt ? rt : null === St || void 0 === St ? void 0 : St.subquests.find((tt => "active" === tt.status));
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1154` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1120) · [Before (L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1154)

```diff
-         this.current = this.held ? null : null !== (ii = this.pending.shift()) && void 0 !== ii ? ii : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.quest … [truncated]
+         this.current = this.held ? null : null !== (tt = this.pending.shift()) && void 0 !== tt ? tt : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.quest … [truncated]
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1165-L1168` → after: `L1131-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1131-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1131-L1134) · [Before (L1165-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1165-L1168)

```diff
-     var ru = Ui(65732),
-       ku = Ui(65781),
-       ju = Ui(65490),
-       nu = Ui(3999);
+     var Pr = Bt(65587),
+       cr = Bt(65639),
+       br = Bt(65373),
+       mr = Bt(3863);
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1178` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1144) · [Before (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1178)

```diff
-       const ui = new nu.k(ii);
+       const rt = new mr.g(tt);
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1217` → after: `L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1183) · [Before (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1217)

```diff
-         Wi.push(`${(50+Ii*li).toFixed(2)} ${(50+Ii*Gi).toFixed(2)}`)
+         Nt.push(`${(50+Dt*Lt).toFixed(2)} ${(50+Dt*Yt).toFixed(2)}`)
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1219` → after: `L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1185) · [Before (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1219)

```diff
-       return `M${Wi.join("L")}Z`
+       return `M${Nt.join("L")}Z`
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1221-L1222` → after: `L1187-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1187-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1187-L1188) · [Before (L1221-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1221-L1222)

```diff
-     var fu = Ui(4800);
-     const Nu = `${Ui(6929).s}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
+     var ar = Bt(4688);
+     const sr = `${Bt(6755).t}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1244` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1210) · [Before (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1244)

```diff
-         }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.JD = !1, this.mountCompass = ii => {
+         }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.nM = !1, this.mountCompass = tt => {
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1246` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1212) · [Before (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1246)

```diff
-           if (null === (ui = this.stopLayout) || void 0 === ui || ui.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !ii || this.JD) return;
+           if (null === (rt = this.stopLayout) || void 0 === rt || rt.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !tt || this.nM) return;
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1257` → after: `L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1223) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1257)

```diff
-           const ei = (0, ju.d)(Nu, [ii], this.layout);
+           const kt = (0, br.b)(sr, [tt], this.layout);
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1262` → after: `L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1228) · [Before (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1262)

```diff
-           this.terrain = this.JD ? null : ii, this.render(this.frame)
+           this.terrain = this.nM ? null : tt, this.render(this.frame)
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1268` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1234) · [Before (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1268)

```diff
-           this.player = this.JD ? null : ii, this.render(this.frame)
+           this.player = this.nM ? null : tt, this.render(this.frame)
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1271` → after: `L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1237) · [Before (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1271)

```diff
-           if (null === (ui = this.stopWaypoint) || void 0 === ui || ui.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !ii || this.JD) return;
+           if (null === (rt = this.stopWaypoint) || void 0 === rt || rt.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !tt || this.nM) return;
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1310` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1276) · [Before (L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1310)

```diff
-           if (null === (ui = this.stopWaypointOrigin) || void 0 === ui || ui.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = ii && !this.JD ? Number(ii.dataset.notificationToken) : null, ii && !this.JD && !(0, fu.e)()) {
+           if (null === (rt = this.stopWaypointOrigin) || void 0 === rt || rt.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = tt && !this.nM ? Number(tt.dataset.notificationToken) : null, tt && !this.nM && !(0, ar.d)()) {
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1339` → after: `L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1305) · [Before (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1339)

```diff
-               return (null !== (ui = ii.querySelector(".MiddleTextTop")) && void 0 !== ui ? ui : ii).getBoundingClientRect()
+               return (null !== (rt = tt.querySelector(".MiddleTextTop")) && void 0 !== rt ? rt : tt).getBoundingClientRect()
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1352` → after: `L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1318) · [Before (L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1352)

```diff
-                 Ii = `${vi}px`, Gi = ii;
+                 Dt = `${dt}px`, Yt = tt;
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1369` → after: `L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1335) · [Before (L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1369)

```diff
-           ii.style.top = `${Gi}px`, this.compassSize.trackHalfWidth !== Si && this.render(this.frame)
+           tt.style.top = `${Yt}px`, this.compassSize.trackHalfWidth !== xt && this.render(this.frame)
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1373` → after: `L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1339) · [Before (L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1373)

```diff
-         this.searchAreas[ii] = this.JD ? null : ui, this.render(this.frame)
+         this.searchAreas[tt] = this.nM ? null : rt, this.render(this.frame)
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1376` → after: `L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1342) · [Before (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1376)

```diff
-         if (this.JD) return;
+         if (this.nM) return;
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1388` → after: `L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1354) · [Before (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1388)

```diff
-             mi || (mi = document.createElement("span"), mi.className = "SkyblockCompassMarker", this.markers.set(ei.id, mi), this.compass.track.appendChild(mi)), mi.dataset.icon !== ei.icon && (mi.dataset.icon = ei.icon, mi.replaceChildren((0, ku.b)(ei.icon))), mi.style.color = n … [truncated]
+             gt || (gt = document.createElement("span"), gt.className = "SkyblockCompassMarker", this.markers.set(kt.id, gt), this.compass.track.appendChild(gt)), gt.dataset.icon !== kt.icon && (gt.dataset.icon = kt.icon, gt.replaceChildren((0, cr.b)(kt.icon))), gt.style.color = n … [truncated]
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1404-L1405` → after: `L1370-L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1370-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1370-L1371) · [Before (L1404-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1404-L1405)

```diff
-             Ui.style.left = `${ui.left}%`, Ui.style.top = `${ui.top}%`, Ui.style.width = `${ui.width}%`, Ui.style.height = `${ui.height}%`
-           } if (this.player && (Ku(this.player, !(null !== ii && void 0 !== ii && ii.player) || ii.player.hidden), null !== ii && void 0 !== ii && ii.player && (this.player.style.left = `${ii.player.left}%`, this.player.style.top = `${ii.player.top}%`, this.player.style.setProper … [truncated]
+             Bt.style.left = `${rt.left}%`, Bt.style.top = `${rt.top}%`, Bt.style.width = `${rt.width}%`, Bt.style.height = `${rt.height}%`
+           } if (this.player && (Vr(this.player, !(null !== tt && void 0 !== tt && tt.player) || tt.player.hidden), null !== tt && void 0 !== tt && tt.player && (this.player.style.left = `${tt.player.left}%`, this.player.style.top = `${tt.player.top}%`, this.player.style.setProper … [truncated]
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1437` → after: `L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1403) · [Before (L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1437)

```diff
-               Si = (0, ru.c)(Gi, ui, this.viewport),
+               xt = (0, Pr.e)(Yt, rt, this.viewport),
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1439-L1441` → after: `L1405-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1405-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1405-L1407) · [Before (L1439-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1439-L1441)

```diff
-               Di = Ii < 1 ? vi.x + (Si.x - vi.x) * Pi : Si.x,
-               Zi = Ii < 1 ? vi.y + (Si.y - vi.y) * Pi : Si.y;
-             Ui.style.translate = `${Di}vw ${Zi}vh`, ei.style.clipPath = `inset(${ui.top}px ${ui.x}px ${ui.bottom}px)`, Ku(Ri, Ii < 1 || !ii.waypoint.text), Ri.style.opacity = String(1 - ii.waypoint.nearness), ii.waypoint.text && (Ri.style.translate = `${ii.waypoint.text.x}vw ${ii … [truncated]
+               Ut = Dt < 1 ? dt.x + (xt.x - dt.x) * nt : xt.x,
+               Mt = Dt < 1 ? dt.y + (xt.y - dt.y) * nt : xt.y;
+             Bt.style.translate = `${Ut}vw ${Mt}vh`, kt.style.clipPath = `inset(${rt.top}px ${rt.x}px ${rt.bottom}px)`, Vr(St, Dt < 1 || !tt.waypoint.text), St.style.opacity = String(1 - tt.waypoint.nearness), tt.waypoint.text && (St.style.translate = `${tt.waypoint.text.x}vw ${tt … [truncated]
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1450` → after: `L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1416) · [Before (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1450)

```diff
-         }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.JD = !0
+         }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.nM = !0
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1459` → after: `L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1425) · [Before (L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1459)

```diff
-     var Fu = Ui(65962);
+     var Jr = Bt(65813);
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1466` → after: `L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1432) · [Before (L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1466)

```diff
-         this.map = ii, this.quests = ui, this.compass = Ui, this.display = new yu, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.JD = !1, this.snapshot = null, this.texts = new Map, this.translate = ei
+         this.map = tt, this.quests = rt, this.compass = Bt, this.display = new Cr, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.nM = !1, this.snapshot = null, this.texts = new Map, this.translate = kt
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1472` → after: `L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1438) · [Before (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1472)

```diff
-         const Ui = void 0 === ui ? ii : `${ii} ${ui}`;
+         const Bt = void 0 === rt ? tt : `${tt} ${rt}`;
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1482` → after: `L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1448) · [Before (L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1482)

```diff
-         if (this.JD) return;
+         if (this.nM) return;
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1523` → after: `L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1489) · [Before (L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1523)

```diff
-             return null !== (ui = ii.displayName) && void 0 !== ui ? ui : this.translateCached(ii.nameKey)
+             return null !== (rt = tt.displayName) && void 0 !== rt ? rt : this.translateCached(tt.nameKey)
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1534` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1500) · [Before (L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1534)

```diff
-               cardinals: Fu.c.map((ii => {
+               cardinals: Jr.e.map((tt => {
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1542` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1508) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1542)

```diff
-                   left: null !== ei && void 0 !== ei ? ei : 0,
+                   left: null !== kt && void 0 !== kt ? kt : 0,
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1546` → after: `L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1512) · [Before (L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1546)

```diff
-               label: Ii ? `${vi(Ii)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",Oi(Ii.distance,this.locale))}` : ""
+               label: Dt ? `${dt(Dt)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",Qt(Dt.distance,this.locale))}` : ""
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1559` → after: `L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1525) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1559)

```diff
-             } = (0, Wi.f)(ui, Ui, Ri, ei.background.bounds);
+             } = (0, Nt.c)(rt, Bt, St, kt.background.bounds);
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1564` → after: `L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1530) · [Before (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1564)

```diff
-           const [Gi, Ii] = (0, Wi.c)(ui, Ui, ei.background.bounds);
+           const [Yt, Dt] = (0, Nt.b)(rt, Bt, kt.background.bounds);
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1578` → after: `L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1544) · [Before (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1578)

```diff
-           } = ei.background, [ui, Ui] = (0, Wi.c)(Di.position[0] - ei.mapOrigin[0], Di.position[2] - ei.mapOrigin[2], ii);
+           } = kt.background, [rt, Bt] = (0, Nt.b)(Ut.position[0] - kt.mapOrigin[0], Ut.position[2] - kt.mapOrigin[2], tt);
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1611` → after: `L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1577) · [Before (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1611)

```diff
-         this.JD = !0, this.snapshot = null, this.display.dispose()
+         this.nM = !0, this.snapshot = null, this.display.dispose()
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1638-L1639` → after: `L1604-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1604-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1604-L1605) · [Before (L1638-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1638-L1639)

```diff
-           label: this.translate(`skyblockGame:${ii}`),
-           description: this.translate(`skyblockGame:${ii}Description`)
+           label: this.translate(`skyblockGame:${tt}`),
+           description: this.translate(`skyblockGame:${tt}Description`)
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1659` → after: `L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1625) · [Before (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1659)

```diff
-         }), ui("skyblockGame:noYoungCropXp")] : Object.entries("mining" === ii ? zu : du).map((ii => {
+         }), rt("skyblockGame:noYoungCropXp")] : Object.entries("mining" === tt ? Wr : Kr).map((tt => {
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1677` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1643) · [Before (L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1677)

```diff
-         if (!this.JD) {
+         if (!this.nM) {
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1703` → after: `L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1669) · [Before (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1703)

```diff
-         if (!this.progress || this.JD || Ui) return;
+         if (!this.progress || this.nM || Bt) return;
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1706` → after: `L1672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1672) · [Before (L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1706)

```diff
-           return "Air" === ui || ui === `Barkless ${ii}` ? Object.hasOwn(Xu, Ui) ? {
+           return "Air" === rt || rt === `Barkless ${tt}` ? Object.hasOwn(Mr, Bt) ? {
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1739` → after: `L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1705) · [Before (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1739)

```diff
-         if (this.JD) return;
+         if (this.nM) return;
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1756` → after: `L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1722) · [Before (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1756)

```diff
-           levelUpToken: null !== Ri && void 0 !== Ri ? Ri : mi
+           levelUpToken: null !== St && void 0 !== St ? St : gt
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1802` → after: `L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1768) · [Before (L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1802)

```diff
-           detail: null !== (ii = ei.find((ii => ii.selected))) && void 0 !== ii ? ii : null,
+           detail: null !== (tt = kt.find((tt => tt.selected))) && void 0 !== tt ? tt : null,
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1809` → after: `L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1775) · [Before (L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1809)

```diff
-             levelUpToken: null !== (ui = null === (Ui = this.recent) || void 0 === Ui ? void 0 : Ui.levelUpToken) && void 0 !== ui ? ui : null,
+             levelUpToken: null !== (rt = null === (Bt = this.recent) || void 0 === Bt ? void 0 : Bt.levelUpToken) && void 0 !== rt ? rt : null,
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1843` → after: `L1809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1809) · [Before (L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1843)

```diff
-           this.selected = null !== (ii = null === (ui = this.authoritative) || void 0 === ui ? void 0 : ui.trackedQuestId) && void 0 !== ii ? ii : null, this.show()
+           this.selected = null !== (tt = null === (rt = this.authoritative) || void 0 === rt ? void 0 : rt.trackedQuestId) && void 0 !== tt ? tt : null, this.show()
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1850` → after: `L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1816) · [Before (L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1850)

```diff
-           !this.JD && null !== ii && void 0 !== ii && ii.canTrack && (this.trackReplyDeadline = this.now() + ei.d, this.requestTracking(ii.id), this.emit())
+           !this.nM && null !== tt && void 0 !== tt && tt.canTrack && (this.trackReplyDeadline = this.now() + kt.e, this.requestTracking(tt.id), this.emit())
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1859` → after: `L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1825) · [Before (L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1859)

```diff
-         return null !== (ii = null === (ui = this.authoritative) || void 0 === ui ? void 0 : ui.trackedQuestId) && void 0 !== ii ? ii : null
+         return null !== (tt = null === (rt = this.authoritative) || void 0 === rt ? void 0 : rt.trackedQuestId) && void 0 !== tt ? tt : null
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1862` → after: `L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1828) · [Before (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1862)

```diff
-         !this.JD && this.notifications.enqueue(ii) && this.emitNotification()
+         !this.nM && this.notifications.enqueue(tt) && this.emitNotification()
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1869-L1870` → after: `L1835-L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1835-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1835-L1836) · [Before (L1869-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1869-L1870)

```diff
-         if (this.JD) return;
-         this.notifications.xS() && this.emitNotification();
+         if (this.nM) return;
+         this.notifications.kn() && this.emitNotification();
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1881` → after: `L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1847) · [Before (L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1881)

```diff
-         if (!this.JD)
+         if (!this.nM)
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1893-L1895` → after: `L1859-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1859-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1859-L1861) · [Before (L1893-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1893-L1895)

```diff
-             params: null !== (ui = ii.npcNoteParams) && void 0 !== ui ? ui : {},
-             nameKeys: null !== (Ui = ii.npcNoteNameKeys) && void 0 !== Ui ? Ui : {},
-             iconItem: null !== (ei = ii.npcNoteIconItem) && void 0 !== ei ? ei : null
+             params: null !== (rt = tt.npcNoteParams) && void 0 !== rt ? rt : {},
+             nameKeys: null !== (Bt = tt.npcNoteNameKeys) && void 0 !== Bt ? Bt : {},
+             iconItem: null !== (kt = tt.npcNoteIconItem) && void 0 !== kt ? kt : null
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1904` → after: `L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1870) · [Before (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1904)

```diff
-           this.authoritative = ii.snapshot, this.notifications.xS() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
+           this.authoritative = tt.snapshot, this.notifications.kn() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1913` → after: `L1879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1879) · [Before (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1913)

```diff
-         this.JD || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
+         this.nM || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1917` → after: `L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1883) · [Before (L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1917)

```diff
-         return null !== (ii = this.translateWithIcons) && void 0 !== ii ? ii : this.translate
+         return null !== (tt = this.translateWithIcons) && void 0 !== tt ? tt : this.translate
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1948-L1949` → after: `L1914-L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1914-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1914-L1915) · [Before (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1948-L1949)

```diff
-           finished: new Set([...null !== (Ui = null === Gi || void 0 === Gi ? void 0 : Gi.finished) && void 0 !== Ui ? Ui : [], ...mi]),
-           unlocked: new Set([...null !== (ei = null === Gi || void 0 === Gi ? void 0 : Gi.unlocked) && void 0 !== ei ? ei : [], ...li])
+           finished: new Set([...null !== (Bt = null === Yt || void 0 === Yt ? void 0 : Yt.finished) && void 0 !== Bt ? Bt : [], ...gt]),
+           unlocked: new Set([...null !== (kt = null === Yt || void 0 === Yt ? void 0 : Yt.unlocked) && void 0 !== kt ? kt : [], ...Lt])
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1959` → after: `L1925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1925) · [Before (L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1959)

```diff
-             const vi = null !== (Ui = ui.handInNpcName) && void 0 !== Ui ? Ui : ii.giverName,
+             const dt = null !== (Bt = rt.handInNpcName) && void 0 !== Bt ? Bt : tt.giverName,
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1981` → after: `L1947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1947) · [Before (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1981)

```diff
-               iconItem: Di && null !== (ei = ui.questIconItem) && void 0 !== ei ? ei : null,
+               iconItem: Ut && null !== (kt = rt.questIconItem) && void 0 !== kt ? kt : null,
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2002` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1968) · [Before (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2002)

```diff
-           focusStep: null !== (ei = li.find((ii => null !== ii.barPercent))) && void 0 !== ei ? ei : null,
+           focusStep: null !== (kt = Lt.find((tt => null !== tt.barPercent))) && void 0 !== kt ? kt : null,
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2011` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1977) · [Before (L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2011)

```diff
-         const vi = [...null !== (ii = null === (ui = this.authoritative) || void 0 === ui ? void 0 : ui.active) && void 0 !== ii ? ii : [], ...null !== (Ui = null === (ei = this.authoritative) || void 0 === ei ? void 0 : ei.completed) && void 0 !== Ui ? Ui : []];
+         const dt = [...null !== (tt = null === (rt = this.authoritative) || void 0 === rt ? void 0 : rt.active) && void 0 !== tt ? tt : [], ...null !== (Bt = null === (kt = this.authoritative) || void 0 === kt ? void 0 : kt.completed) && void 0 !== Bt ? Bt : []];
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2013-L2014` → after: `L1979-L1980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1979-L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1979-L1980) · [Before (L2013-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2013-L2014)

```diff
-         vi.some((ii => ii.id === this.selected)) || (this.selected = null !== (Si = null !== (Pi = null === (Di = this.authoritative) || void 0 === Di ? void 0 : Di.trackedQuestId) && void 0 !== Pi ? Pi : null === (Zi = vi[0]) || void 0 === Zi ? void 0 : Zi.id) && void 0 !== Si ? … [truncated]
-         const Xi = null !== (Ri = null === (Wi = this.authoritative) || void 0 === Wi ? void 0 : Wi.active.map((ii => this.entry(ii, !1)))) && void 0 !== Ri ? Ri : [];
+         dt.some((tt => tt.id === this.selected)) || (this.selected = null !== (xt = null !== (nt = null === (Ut = this.authoritative) || void 0 === Ut ? void 0 : Ut.trackedQuestId) && void 0 !== nt ? nt : null === (Mt = dt[0]) || void 0 === Mt ? void 0 : Mt.id) && void 0 !== xt ? … [truncated]
+         const it = null !== (St = null === (Nt = this.authoritative) || void 0 === Nt ? void 0 : Nt.active.map((tt => this.entry(tt, !1)))) && void 0 !== St ? St : [];
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2016` → after: `L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1982) · [Before (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2016)

```diff
-         const Qi = null !== (mi = null === (li = this.authoritative) || void 0 === li ? void 0 : li.completed.map((ii => this.entry(ii, !0)))) && void 0 !== mi ? mi : [];
+         const Wt = null !== (gt = null === (Lt = this.authoritative) || void 0 === Lt ? void 0 : Lt.completed.map((tt => this.entry(tt, !0)))) && void 0 !== gt ? gt : [];
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2023-L2024` → after: `L1989-L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1989-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1989-L1990) · [Before (L2023-L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2023-L2024)

```diff
-           detail: null !== (Gi = [...Xi, ...Qi].find((ii => ii.selected))) && void 0 !== Gi ? Gi : null,
-           tracked: null !== (Ii = Xi.find((ii => ii.tracked))) && void 0 !== Ii ? Ii : null,
+           detail: null !== (Yt = [...it, ...Wt].find((tt => tt.selected))) && void 0 !== Yt ? Yt : null,
+           tracked: null !== (Dt = it.find((tt => tt.tracked))) && void 0 !== Dt ? Dt : null,
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2034` → after: `L2000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2000) · [Before (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2034)

```diff
-       return null !== (ui = null === ii || void 0 === ii ? void 0 : ii.active.find((ui => ui.id === ii.trackedQuestId))) && void 0 !== ui ? ui : null
+       return null !== (rt = null === tt || void 0 === tt ? void 0 : tt.active.find((rt => rt.id === tt.trackedQuestId))) && void 0 !== rt ? rt : null
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2065` → after: `L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2031) · [Before (L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2065)

```diff
-         if (!this.JD) return "open" === ii.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== ii.kind ? "snapshot" === ii.kind && (this.authoritative = ii.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (ui = null === (Ui = this.p … [truncated]
+         if (!this.nM) return "open" === tt.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== tt.kind ? "snapshot" === tt.kind && (this.authoritative = tt.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (rt = null === (Bt = this.p … [truncated]
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2076` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2042) · [Before (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2076)

```diff
-         void 0 !== Ui ? this.open && this.pickerDungeonId === ii || (this.pickerDungeonId = ii, this.pageIndex = Math.max(0, Ui.difficulties.findLastIndex((ii => null !== ii.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknow … [truncated]
+         void 0 !== Bt ? this.open && this.pickerDungeonId === tt || (this.pickerDungeonId = tt, this.pageIndex = Math.max(0, Bt.difficulties.findLastIndex((tt => null !== tt.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknow … [truncated]
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2080` → after: `L2046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2046) · [Before (L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2080)

```diff
-         const ei = null !== (ui = null === (Ui = this.pickerEntry()) || void 0 === Ui ? void 0 : Ui.difficulties.length) && void 0 !== ui ? ui : 0;
+         const kt = null !== (rt = null === (Bt = this.pickerEntry()) || void 0 === Bt ? void 0 : Bt.difficulties.length) && void 0 !== rt ? rt : 0;
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2085` → after: `L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2051) · [Before (L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2085)

```diff
-         return null !== (ii = null === (ui = this.authoritative) || void 0 === ui ? void 0 : ui.dungeons.find((ii => ii.id === this.pickerDungeonId))) && void 0 !== ii ? ii : null
+         return null !== (tt = null === (rt = this.authoritative) || void 0 === rt ? void 0 : rt.dungeons.find((tt => tt.id === this.pickerDungeonId))) && void 0 !== tt ? tt : null
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2111` → after: `L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2077) · [Before (L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2111)

```diff
-           beatenSummary: `${Ui} / ${ui.length}`,
+           beatenSummary: `${Bt} / ${rt.length}`,
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2126-L2129` → after: `L2092-L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2092-L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2092-L2095) · [Before (L2126-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2126-L2129)

```diff
-             bossMobType: null !== (ei = null === li || void 0 === li ? void 0 : li.bossMobType) && void 0 !== ei ? ei : null,
-             bossMobVariation: null !== (Ri = null === li || void 0 === li ? void 0 : li.bossMobVariation) && void 0 !== Ri ? Ri : null,
-             lockedHint: null !== (Wi = null === Gi || void 0 === Gi ? void 0 : Gi.text) && void 0 !== Wi ? Wi : null,
-             lockedHintHighlight: null !== (mi = null === Gi || void 0 === Gi ? void 0 : Gi.highlight) && void 0 !== mi ? mi : null,
+             bossMobType: null !== (kt = null === Lt || void 0 === Lt ? void 0 : Lt.bossMobType) && void 0 !== kt ? kt : null,
+             bossMobVariation: null !== (St = null === Lt || void 0 === Lt ? void 0 : Lt.bossMobVariation) && void 0 !== St ? St : null,
+             lockedHint: null !== (Nt = null === Yt || void 0 === Yt ? void 0 : Yt.text) && void 0 !== Nt ? Nt : null,
+             lockedHintHighlight: null !== (gt = null === Yt || void 0 === Yt ? void 0 : Yt.highlight) && void 0 !== gt ? gt : null,
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2153-L2154` → after: `L2119-L2120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2119-L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2119-L2120) · [Before (L2153-L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2153-L2154)

```diff
-         const Wi = null !== (Ui = null === (ei = this.authoritative) || void 0 === ei ? void 0 : ei.dungeons) && void 0 !== Ui ? Ui : [],
-           mi = ui > 0 ? ii : null !== (Ri = Wi[Wi.indexOf(ii) - 1]) && void 0 !== Ri ? Ri : null,
+         const Nt = null !== (Bt = null === (kt = this.authoritative) || void 0 === kt ? void 0 : kt.dungeons) && void 0 !== Bt ? Bt : [],
+           gt = rt > 0 ? tt : null !== (St = Nt[Nt.indexOf(tt) - 1]) && void 0 !== St ? St : null,
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2208` → after: `L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2174) · [Before (L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2208)

```diff
-         const ei = null !== (ii = null === (ui = this.authoritative) || void 0 === ui ? void 0 : ui.dungeons) && void 0 !== ii ? ii : [];
+         const kt = null !== (tt = null === (rt = this.authoritative) || void 0 === rt ? void 0 : rt.dungeons) && void 0 !== tt ? tt : [];
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2210` → after: `L2176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2176) · [Before (L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2210)

```diff
-         ei.some((ii => ii.id === this.selected)) || (this.selected = null !== (Ri = null === (Wi = ei[0]) || void 0 === Wi ? void 0 : Wi.id) && void 0 !== Ri ? Ri : null);
+         kt.some((tt => tt.id === this.selected)) || (this.selected = null !== (St = null === (Nt = kt[0]) || void 0 === Nt ? void 0 : Nt.id) && void 0 !== St ? St : null);
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2216` → after: `L2182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2182) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2216)

```diff
-           detail: null !== (Ui = mi.find((ii => ii.selected))) && void 0 !== Ui ? Ui : null,
+           detail: null !== (Bt = gt.find((tt => tt.selected))) && void 0 !== Bt ? Bt : null,
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2397` → after: `L2363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2363) · [Before (L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2397)

```diff
-       for (const [ii, ui] of Object.entries(null !== (XU = Kl.blocks) && void 0 !== XU ? XU : {})) {
+       for (const [tt, rt] of Object.entries(null !== (MB = VL.blocks) && void 0 !== MB ? MB : {})) {
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2404` → after: `L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2370) · [Before (L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2404)

```diff
-       for (const ii of null !== (QU = Kl.drops) && void 0 !== QU ? QU : []) {
+       for (const tt of null !== (iB = VL.drops) && void 0 !== iB ? iB : []) {
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2442` → after: `L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2408) · [Before (L2442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2442)

```diff
-         if (!this.JD)
+         if (!this.nM)
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2472` → after: `L2438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2438) · [Before (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2472)

```diff
-           detail: null !== (ii = ui.find((ii => ii.selected))) && void 0 !== ii ? ii : null,
+           detail: null !== (tt = rt.find((tt => tt.selected))) && void 0 !== tt ? tt : null,
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2484` → after: `L2450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2450) · [Before (L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2484)

```diff
-           label: this.translate(`skyblockGame:${ii}`),
+           label: this.translate(`skyblockGame:${tt}`),
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2495` → after: `L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2461) · [Before (L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2495)

```diff
-         const ei = null !== (ui = this.counts.get(ii.id)) && void 0 !== ui ? ui : 0,
+         const kt = null !== (rt = this.counts.get(tt.id)) && void 0 !== rt ? rt : 0,
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2497` → after: `L2463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2463) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2497)

```diff
-           Wi = null !== (Ui = ii.tiers[Ri]) && void 0 !== Ui ? Ui : null,
+           Nt = null !== (Bt = tt.tiers[St]) && void 0 !== Bt ? Bt : null,
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2521` → after: `L2487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2487) · [Before (L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2521)

```diff
-           skill: this.translate(`skyblockGame:${ii.category}`)
+           skill: this.translate(`skyblockGame:${tt.category}`)
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2531` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2497) · [Before (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2531)

```diff
-         return zU(ii, null !== (ui = this.counts.get(ii.id)) && void 0 !== ui ? ui : 0)
+         return WB(tt, null !== (rt = this.counts.get(tt.id)) && void 0 !== rt ? rt : 0)
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2545` → after: `L2511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2511) · [Before (L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2545)

```diff
-         this.dS = ii, this.storage = ui, this.now = Ui, this.view = null, this.token = 0, this.hideTimer = null
+         this.Fx = tt, this.storage = rt, this.now = Bt, this.view = null, this.token = 0, this.hideTimer = null
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2567` → after: `L2533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2533) · [Before (L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2567)

```diff
-         "arrival" === (null === (ui = this.view) || void 0 === ui ? void 0 : ui.phase) && this.view.token === ii && (this.clearTimer(), this.view = null, this.dS(null))
+         "arrival" === (null === (rt = this.view) || void 0 === rt ? void 0 : rt.phase) && this.view.token === tt && (this.clearTimer(), this.view = null, this.Fx(null))
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2579-L2580` → after: `L2545-L2546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2545-L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2545-L2546) · [Before (L2579-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2579-L2580)

```diff
-         }, this.dS(this.view), this.hideTimer = setTimeout((() => {
-           this.hideTimer = null, this.view = null, this.dS(null), null === Wi || void 0 === Wi || Wi()
+         }, this.Fx(this.view), this.hideTimer = setTimeout((() => {
+           this.hideTimer = null, this.view = null, this.Fx(null), null === Nt || void 0 === Nt || Nt()
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2596` → after: `L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2562) · [Before (L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2596)

```diff
-         this.dS = ii, this.isBusy = ui, this.holdQuestPopups = Ui, this.onHeldCoinsChanged = ei, this.onCoinLanded = Ri, this.onStarted = Wi, this.onFinished = mi, this.onItemLanded = li, this.now = Gi, this.held = [], this.queue = [], this.playing = null, this.token = 0
+         this.Fx = tt, this.isBusy = rt, this.holdQuestPopups = Bt, this.onHeldCoinsChanged = kt, this.onCoinLanded = St, this.onStarted = Nt, this.onFinished = gt, this.onItemLanded = Lt, this.now = Yt, this.held = [], this.queue = [], this.playing = null, this.token = 0
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2600` → after: `L2566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2566) · [Before (L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2600)

```diff
-         return null !== (ii = null === (ui = this.playing) || void 0 === ui ? void 0 : ui.view) && void 0 !== ii ? ii : null
+         return null !== (tt = null === (rt = this.playing) || void 0 === rt ? void 0 : rt.view) && void 0 !== tt ? tt : null
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2606` → after: `L2572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2572) · [Before (L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2606)

```diff
-         return Ui - (null !== (ii = null === (ui = this.playing) || void 0 === ui ? void 0 : ui.released) && void 0 !== ii ? ii : 0)
+         return Bt - (null !== (tt = null === (rt = this.playing) || void 0 === rt ? void 0 : rt.released) && void 0 !== tt ? tt : 0)
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2609` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2575) · [Before (L2609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2609)

```diff
-         "dailyRewardClaimed" !== ii.kind ? (this.queue.push(ii), this.xS()) : this.held.push({
+         "dailyRewardClaimed" !== tt.kind ? (this.queue.push(tt), this.kn()) : this.held.push({
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2633` → after: `L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2599) · [Before (L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2633)

```diff
-         null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.dS(null)
+         null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Fx(null)
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2653` → after: `L2619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2619) · [Before (L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2653)

```diff
-         }, this.holdQuestPopups(!0), this.dS(Ui), this.onStarted(Ui)
+         }, this.holdQuestPopups(!0), this.Fx(Bt), this.onStarted(Bt)
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2656` → after: `L2622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2622) · [Before (L2656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2656)

```diff
-         this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.dS(null), this.onHeldCoinsChanged(), this.onFinished()
+         this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Fx(null), this.onHeldCoinsChanged(), this.onFinished()
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2677` → after: `L2643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2643) · [Before (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2677)

```diff
-         this.dS = ii, this.isBusy = ui, this.onStarted = Ui, this.now = ei, this.waiting = [], this.playing = null, this.token = 0, this.itemName = ii => ii
+         this.Fx = tt, this.isBusy = rt, this.onStarted = Bt, this.now = kt, this.waiting = [], this.playing = null, this.token = 0, this.itemName = tt => tt
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2681` → after: `L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2647) · [Before (L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2681)

```diff
-         return null !== (ii = null === (ui = this.playing) || void 0 === ui ? void 0 : ui.view) && void 0 !== ii ? ii : null
+         return null !== (tt = null === (rt = this.playing) || void 0 === rt ? void 0 : rt.view) && void 0 !== tt ? tt : null
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2687` → after: `L2653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2653) · [Before (L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2687)

```diff
-         this.waiting.push(...ii.mailLetters), this.xS()
+         this.waiting.push(...tt.mailLetters), this.kn()
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2691` → after: `L2657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2657) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2691)

```diff
-         null !== this.playing && ii - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.dS(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(ii)
+         null !== this.playing && tt - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Fx(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(tt)
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2694` → after: `L2660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2660) · [Before (L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2694)

```diff
-         this.playing = null, this.waiting = [], this.dS(null)
+         this.playing = null, this.waiting = [], this.Fx(null)
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2708` → after: `L2674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2674) · [Before (L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2708)

```diff
-         }, this.dS(Ui), this.onStarted(Ui)
+         }, this.Fx(Bt), this.onStarted(Bt)
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2718` → after: `L2684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2684) · [Before (L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2718)

```diff
-               label: null !== (ui = ii.mailItemLabel) && void 0 !== ui ? ui : this.itemName(ii.mailItemName)
+               label: null !== (rt = tt.mailItemLabel) && void 0 !== rt ? rt : this.itemName(tt.mailItemName)
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2731` → after: `L2697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2697) · [Before (L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2731)

```diff
-       const ui = [`M ${ii[0].x} ${ii[0].y}`];
+       const rt = [`M ${tt[0].x} ${tt[0].y}`];
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2734` → after: `L2700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2700) · [Before (L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2734)

```diff
-         ui.push(`Q ${ii[ei].x} ${ii[ei].y} ${(ii[ei].x+Ui.x)/2} ${(ii[ei].y+Ui.y)/2}`)
+         rt.push(`Q ${tt[kt].x} ${tt[kt].y} ${(tt[kt].x+Bt.x)/2} ${(tt[kt].y+Bt.y)/2}`)
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2737` → after: `L2703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2703) · [Before (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2737)

```diff
-       return ui.push(`L ${Ui.x} ${Ui.y}`), ui.join(" ")
+       return rt.push(`L ${Bt.x} ${Bt.y}`), rt.join(" ")
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2741` → after: `L2707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2707) · [Before (L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2741)

```diff
-       return ii < ui ? `${ii}|${ui}` : `${ui}|${ii}`
+       return tt < rt ? `${tt}|${rt}` : `${rt}|${tt}`
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2770` → after: `L2736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2736) · [Before (L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2770)

```diff
-         if (!this.JD)
+         if (!this.nM)
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2783` → after: `L2749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2749) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2783)

```diff
-             Ui.e(168).then((() => Ui(9761))).then((Ui => {
+             Bt.e(168).then((() => Bt(9755))).then((Bt => {
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2787` → after: `L2753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2753) · [Before (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2787)

```diff
-               this.JD || ui !== this.graphCount || (this.layout = function(ii, ui, Ui) {
+               this.nM || rt !== this.graphCount || (this.layout = function(tt, rt, Bt) {
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2811-L2812` → after: `L2777-L2778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2777-L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2777-L2778) · [Before (L2811-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2811-L2812)

```diff
-                   width: Math.ceil(null !== (ei = Ii.width) && void 0 !== ei ? ei : 0),
-                   height: Math.ceil(null !== (Ri = Ii.height) && void 0 !== Ri ? Ri : 0),
+                   width: Math.ceil(null !== (kt = Dt.width) && void 0 !== kt ? kt : 0),
+                   height: Math.ceil(null !== (St = Dt.height) && void 0 !== St ? St : 0),
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2818-L2819` → after: `L2784-L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2784-L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2784-L2785) · [Before (L2818-L2819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2818-L2819)

```diff
-                       left: (null !== (ui = ei.x) && void 0 !== ui ? ui : 0) - 95,
-                       top: (null !== (Ui = ei.y) && void 0 !== Ui ? Ui : 0) - 26
+                       left: (null !== (rt = kt.x) && void 0 !== rt ? rt : 0) - 95,
+                       top: (null !== (Bt = kt.y) && void 0 !== Bt ? Bt : 0) - 26
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2825` → after: `L2791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2791) · [Before (L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2825)

```diff
-                       ei = null !== (ui = Wi.edge(Ui.graphFromId, Ui.graphToId).points) && void 0 !== ui ? ui : [];
+                       kt = null !== (rt = Nt.edge(Bt.graphFromId, Bt.graphToId).points) && void 0 !== rt ? rt : [];
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2828-L2829` → after: `L2794-L2795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2794-L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2794-L2795) · [Before (L2828-L2829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2828-L2829)

```diff
-                       key: `${ii.graphFromId}|${ii.graphToId}|${ii.graphEdgeKind}`,
-                       path: fU(Ui.graphFromId === ii.graphFromId ? ei : [...ei].reverse())
+                       key: `${tt.graphFromId}|${tt.graphToId}|${tt.graphEdgeKind}`,
+                       path: aB(Bt.graphFromId === tt.graphFromId ? kt : [...kt].reverse())
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2858` → after: `L2824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2824) · [Before (L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2858)

```diff
-         return null !== (ii = null === this.hoveredId || null === (ui = this.layout) || void 0 === ui ? void 0 : ui.plans.get(this.hoveredId)) && void 0 !== ii ? ii : new Set
+         return null !== (tt = null === this.hoveredId || null === (rt = this.layout) || void 0 === rt ? void 0 : rt.plans.get(this.hoveredId)) && void 0 !== tt ? tt : new Set
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2886` → after: `L2852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2852) · [Before (L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2886)

```diff
-               detail: null === Ui.graphGiverName ? Ui.graphZoneId : `${Ui.graphGiverName} \xb7 ${Ui.graphZoneId}`,
+               detail: null === Bt.graphGiverName ? Bt.graphZoneId : `${Bt.graphGiverName} \xb7 ${Bt.graphZoneId}`,
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2911` → after: `L2877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2877) · [Before (L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2911)

```diff
-     var KU = Ui(10152);
+     var VB = Bt(10137);
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2940-L2941` → after: `L2906-L2907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2906-L2907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2906-L2907) · [Before (L2940-L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2940-L2941)

```diff
-             "--from-x": `calc(var(--sword-size) * ${(Math.cos(Ui)*ei).toFixed(3)})`,
-             "--from-y": `calc(var(--sword-size) * ${(Math.sin(Ui)*ei).toFixed(3)})`,
+             "--from-x": `calc(var(--sword-size) * ${(Math.cos(Bt)*kt).toFixed(3)})`,
+             "--from-y": `calc(var(--sword-size) * ${(Math.sin(Bt)*kt).toFixed(3)})`,
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2944-L2945` → after: `L2910-L2911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2910-L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2910-L2911) · [Before (L2944-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2944-L2945)

```diff
-             "--duration": `${(1.8+7*ui%5*.35).toFixed(2)}s`,
-             "--delay": `${(-.83*ui%3).toFixed(2)}s`
+             "--duration": `${(1.8+7*rt%5*.35).toFixed(2)}s`,
+             "--delay": `${(-.83*rt%3).toFixed(2)}s`
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2963-L2966` → after: `L2929-L2932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2929-L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2929-L2932) · [Before (L2963-L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2963-L2966)

```diff
-           "--distance": `${Ri.toFixed(2)}rem`,
-           "--length": `${Wi.toFixed(2)}rem`,
-           "--width": `${mi}rem`,
-           "--duration": `${Math.round(li)}ms`,
+           "--distance": `${St.toFixed(2)}rem`,
+           "--length": `${Nt.toFixed(2)}rem`,
+           "--width": `${gt}rem`,
+           "--duration": `${Math.round(Lt)}ms`,
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3018` → after: `L2984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2984) · [Before (L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3018)

```diff
-           li.push(`${(Gi/mi*100).toFixed(3)}% { opacity: ${Di.toFixed(3)}; transform: translate(${Zi.toFixed(3)}rem, ${Xi.toFixed(3)}rem) rotate(${Qi.toFixed(2)}deg) scale(${Si.toFixed(3)}); filter: brightness(${Pi.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier … [truncated]
+           Lt.push(`${(Yt/gt*100).toFixed(3)}% { opacity: ${Ut.toFixed(3)}; transform: translate(${Mt.toFixed(3)}rem, ${it.toFixed(3)}rem) rotate(${Wt.toFixed(2)}deg) scale(${xt.toFixed(3)}); filter: brightness(${nt.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier … [truncated]
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3020` → after: `L2986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2986) · [Before (L3020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3020)

```diff
-         return `@keyframes SkyblockForgeSwordBurst { ${li.join(" ")} }`
+         return `@keyframes SkyblockForgeSwordBurst { ${Lt.join(" ")} }`
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3037` → after: `L3003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3003) · [Before (L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3037)

```diff
-           null !== this.forging || (null !== (Ui = this.owned[(0, KU.o)(ui, ii)]) && void 0 !== Ui ? Ui : 0) <= 0 || (this.selected[ii] = this.selected[ii] === ui ? null : ui, this.status = null, null === (ei = this.onPartSelected) || void 0 === ei || ei.call(this), this.emit())
+           null !== this.forging || (null !== (Bt = this.owned[(0, VB.p)(rt, tt)]) && void 0 !== Bt ? Bt : 0) <= 0 || (this.selected[tt] = this.selected[tt] === rt ? null : rt, this.status = null, null === (kt = this.onPartSelected) || void 0 === kt || kt.call(this), this.emit())
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3042` → after: `L3008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3008) · [Before (L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3042)

```diff
-           const Wi = (0, KU.n)(Ri);
+           const Nt = (0, VB.l)(St);
```

#### 183. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3045` → after: `L3011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3011) · [Before (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3045)

```diff
-             li = null !== (ui = null === (Ui = this.onForgeStarted) || void 0 === Ui ? void 0 : Ui.call(this, mi.tier, mi.named, ii)) && void 0 !== ui ? ui : () => {};
+             Lt = null !== (rt = null === (Bt = this.onForgeStarted) || void 0 === Bt ? void 0 : Bt.call(this, gt.tier, gt.named, tt)) && void 0 !== rt ? rt : () => {};
```

#### 184. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3063` → after: `L3029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3029) · [Before (L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3063)

```diff
-           }), ei.d), this.emit(), this.requestForge(Ri)
+           }), kt.e), this.emit(), this.requestForge(St)
```

#### 185. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3077` → after: `L3043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3043) · [Before (L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3077)

```diff
-           const Ui = (0, KU.n)(ii.forgeForgedSwordId);
+           const Bt = (0, VB.l)(tt.forgeForgedSwordId);
```

#### 186. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3082` → after: `L3048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3048) · [Before (L3082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3082)

```diff
-               sword: null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.displayName) && void 0 !== ui ? ui : ""
+               sword: null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.displayName) && void 0 !== rt ? rt : ""
```

#### 187. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3109` → after: `L3075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3075) · [Before (L3109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3109)

```diff
-           sameSword: null !== Ui && (null === (ui = (0, KU.n)(Ui)) || void 0 === ui ? void 0 : ui.displayName) === ii.preview.name,
+           sameSword: null !== Bt && (null === (rt = (0, VB.l)(Bt)) || void 0 === rt ? void 0 : rt.displayName) === tt.preview.name,
```

#### 188. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3130-L3131` → after: `L3096-L3097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3096-L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3096-L3097) · [Before (L3130-L3131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3130-L3131)

```diff
-           Ri = null === ei ? null : (0, KU.n)(ei),
-           Wi = null !== (ii = null === (ui = this.forging) || void 0 === ui ? void 0 : ui.preview) && void 0 !== ii ? ii : null === Ri ? null : this.preview(Ri);
+           St = null === kt ? null : (0, VB.l)(kt),
+           Nt = null !== (tt = null === (rt = this.forging) || void 0 === rt ? void 0 : rt.preview) && void 0 !== tt ? tt : null === St ? null : this.preview(St);
```

#### 189. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3135` → after: `L3101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3101) · [Before (L3135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3135)

```diff
-           slots: KU.k.map((ii => ({
+           slots: VB.h.map((tt => ({
```

#### 190. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3142` → after: `L3108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3108) · [Before (L3142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3142)

```diff
-           unformedSword: KU.i[null !== (Ui = this.selected.Blade) && void 0 !== Ui ? Ui : "Iron"].baseSword,
+           unformedSword: VB.g[null !== (Bt = this.selected.Blade) && void 0 !== Bt ? Bt : "Iron"].baseSword,
```

#### 191. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3175` → after: `L3141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3141) · [Before (L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3175)

```diff
-         for (const ei of KU.e) {
+         for (const kt of VB.f) {
```

#### 192. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3177-L3178` → after: `L3143-L3144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3143-L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3143-L3144) · [Before (L3177-L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3177-L3178)

```diff
-           const Ri = (0, KU.o)(ei, ii),
-             Wi = null !== (Ui = this.owned[Ri]) && void 0 !== Ui ? Ui : 0;
+           const St = (0, VB.p)(kt, tt),
+             Nt = null !== (Bt = this.owned[St]) && void 0 !== Bt ? Bt : 0;
```

#### 193. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3188` → after: `L3154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3154) · [Before (L3188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3188)

```diff
-           const Ui = KU.e[0];
+           const Bt = VB.f[0];
```

#### 194. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3191` → after: `L3157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3157) · [Before (L3191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3191)

```diff
-             itemName: (0, KU.o)(Ui, ii),
+             itemName: (0, VB.p)(Bt, tt),
```

#### 195. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3202` → after: `L3168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3168) · [Before (L3202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3202)

```diff
-           value: `\xd7${ii.powerMultiplier.toFixed(2)}`,
+           value: `\xd7${tt.powerMultiplier.toFixed(2)}`,
```

#### 196. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3206` → after: `L3172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3172) · [Before (L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3206)

```diff
-           value: `\xd7${ii.damageMultiplier.toFixed(2)}`,
+           value: `\xd7${tt.damageMultiplier.toFixed(2)}`,
```

#### 197. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3210` → after: `L3176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3176) · [Before (L3210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3210)

```diff
-           value: `\xd7${(1/ii.cooldownMultiplier).toFixed(2)}`,
+           value: `\xd7${(1/tt.cooldownMultiplier).toFixed(2)}`,
```

#### 198. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3214` → after: `L3180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3180) · [Before (L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3214)

```diff
-           value: `\xd7${ii.knockbackMultiplier.toFixed(2)}`,
+           value: `\xd7${tt.knockbackMultiplier.toFixed(2)}`,
```

#### 199. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3219` → after: `L3185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3185) · [Before (L3219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3219)

```diff
-           value: `+${ii.reachBonus.toFixed(1)}`,
+           value: `+${tt.reachBonus.toFixed(1)}`,
```

#### 200. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3223` → after: `L3189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3189) · [Before (L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3223)

```diff
-           value: `${Math.round(100*ii.damageReduction)}%`,
+           value: `${Math.round(100*tt.damageReduction)}%`,
```

#### 201. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3240` → after: `L3206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3206) · [Before (L3240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3240)

```diff
-         for (const Ui of KU.k) {
+         for (const Bt of VB.h) {
```

#### 202. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3243` → after: `L3209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3209) · [Before (L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3243)

```diff
-           if (null !== ei && (null !== (ui = this.owned[(0, KU.o)(ei, Ui)]) && void 0 !== ui ? ui : 0) > 0) continue;
+           if (null !== kt && (null !== (rt = this.owned[(0, VB.p)(kt, Bt)]) && void 0 !== rt ? rt : 0) > 0) continue;
```

#### 203. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3248` → after: `L3214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3214) · [Before (L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3248)

```diff
-           const Ri = [...KU.e].reverse().find((ii => {
+           const St = [...VB.f].reverse().find((tt => {
```

#### 204. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3250` → after: `L3216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3216) · [Before (L3250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3250)

```diff
-             return (null !== (ui = this.owned[(0, KU.o)(ii, Ui)]) && void 0 !== ui ? ui : 0) > 0
+             return (null !== (rt = this.owned[(0, VB.p)(tt, Bt)]) && void 0 !== rt ? rt : 0) > 0
```

#### 205. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3252` → after: `L3218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3218) · [Before (L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3252)

```diff
-           this.selected[Ui] = null !== Ri && void 0 !== Ri ? Ri : null
+           this.selected[Bt] = null !== St && void 0 !== St ? St : null
```

#### 206. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3270` → after: `L3236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3236) · [Before (L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3270)

```diff
-           }), ei.d), this.emit(), this.requestBuy(this.day, ii))
+           }), kt.e), this.emit(), this.requestBuy(this.day, tt))
```

#### 207. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3283` → after: `L3249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3249) · [Before (L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3283)

```diff
-               amount: String(null !== (ui = null === ei || void 0 === ei ? void 0 : ei.smugglerDealAmount) && void 0 !== ui ? ui : 0)
+               amount: String(null !== (rt = null === kt || void 0 === kt ? void 0 : kt.smugglerDealAmount) && void 0 !== rt ? rt : 0)
```

#### 208. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3423` → after: `L3389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3389) · [Before (L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3423)

```diff
-           }), ei.d), this.emit(), this.requestAim(ii))
+           }), kt.e), this.emit(), this.requestAim(tt))
```

#### 209. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3432` → after: `L3398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3398) · [Before (L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3432)

```diff
-         return this.islands = ii.keepersChairIslands, this.favoured = ii.keepersChairFavoured, this.passage = null !== (ui = ii.keepersChairPassage) && void 0 !== ui ? ui : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Ui = ii.keepersChairAtChair) || void  … [truncated]
+         return this.islands = tt.keepersChairIslands, this.favoured = tt.keepersChairFavoured, this.passage = null !== (rt = tt.keepersChairPassage) && void 0 !== rt ? rt : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Bt = tt.keepersChairAtChair) || void  … [truncated]
```

#### 210. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3466` → after: `L3432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3432) · [Before (L3466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3466)

```diff
-         return void 0 === ui ? ii : this.translate(ui.keepersChairIslandNameKey)
+         return void 0 === rt ? tt : this.translate(rt.keepersChairIslandNameKey)
```

#### 211. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3531` → after: `L3497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3497) · [Before (L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3531)

```diff
-           }), ei.d), this.emit(), this.requestOpen()))
+           }), kt.e), this.emit(), this.requestOpen()))
```

#### 212. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3565` → after: `L3531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3531) · [Before (L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3565)

```diff
-         return null !== (ii = null !== (ui = null === (Ui = this.pages.filter((ii => ii.reachLogIslandAwake)).at(-1)) || void 0 === Ui ? void 0 : Ui.reachLogIslandId) && void 0 !== ui ? ui : null === (ei = this.pages[0]) || void 0 === ei ? void 0 : ei.reachLogIslandId) && void 0  … [truncated]
+         return null !== (tt = null !== (rt = null === (Bt = this.pages.filter((tt => tt.reachLogIslandAwake)).at(-1)) || void 0 === Bt ? void 0 : Bt.reachLogIslandId) && void 0 !== rt ? rt : null === (kt = this.pages[0]) || void 0 === kt ? void 0 : kt.reachLogIslandId) && void 0  … [truncated]
```

#### 213. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3621` → after: `L3587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3587) · [Before (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3621)

```diff
-             returner: this.buildReturner(null !== (ui = ii.reachLogPageReturner) && void 0 !== ui ? ui : null)
+             returner: this.buildReturner(null !== (rt = tt.reachLogPageReturner) && void 0 !== rt ? rt : null)
```

#### 214. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3645` → after: `L3611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3611) · [Before (L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3645)

```diff
-         this.dS = ii, this.translate = ui, this.requestCommand = Ui, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGaine … [truncated]
+         this.Fx = tt, this.translate = rt, this.requestCommand = Bt, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGaine … [truncated]
```

#### 215. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3652` → after: `L3618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3618) · [Before (L3652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3652)

```diff
-           this.send("socket", null !== ii && void 0 !== ii ? ii : fi)
+           this.send("socket", null !== tt && void 0 !== tt ? tt : st)
```

#### 216. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3654` → after: `L3620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3620) · [Before (L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3654)

```diff
-           this.send("tint", null !== ii && void 0 !== ii ? ii : fi)
+           this.send("tint", null !== tt && void 0 !== tt ? tt : st)
```

#### 217. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3667` → after: `L3633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3633) · [Before (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3667)

```diff
-             count: (null !== (ei = null === (Ri = this.sparkle) || void 0 === Ri ? void 0 : Ri.count) && void 0 !== ei ? ei : 0) + 1
+             count: (null !== (kt = null === (St = this.sparkle) || void 0 === St ? void 0 : St.count) && void 0 !== kt ? kt : 0) + 1
```

#### 218. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3676` → after: `L3642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3642) · [Before (L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3676)

```diff
-         this.translate = ii, this.locale = null !== ui && void 0 !== ui ? ui : this.locale, this.emit()
+         this.translate = tt, this.locale = null !== rt && void 0 !== rt ? rt : this.locale, this.emit()
```

#### 219. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3682` → after: `L3648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3648) · [Before (L3682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3682)

```diff
-         this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.JD = !0
+         this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.nM = !0
```

#### 220. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3694` → after: `L3660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3660) · [Before (L3694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3694)

```diff
-           }), ei.d);
+           }), kt.e);
```

#### 221. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3711` → after: `L3677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3677) · [Before (L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3711)

```diff
-         this.JD || (this.snapshot = this.buildSnapshot(), this.dS(this.snapshot))
+         this.nM || (this.snapshot = this.buildSnapshot(), this.Fx(this.snapshot))
```

#### 222. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3748` → after: `L3714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3714) · [Before (L3748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3748)

```diff
-             } [ii]) && void 0 !== Ui ? Ui : 0
+             } [tt]) && void 0 !== Bt ? Bt : 0
```

#### 223. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3778-L3779` → after: `L3744-L3745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3744-L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3744-L3745) · [Before (L3778-L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3778-L3779)

```diff
-           name: this.translate(`skyblockGame:lampLightCharm${ei}`),
-           effect: this.translate(`skyblockGame:lampLightCharm${ei}Effect`),
+           name: this.translate(`skyblockGame:lampLightCharm${kt}`),
+           effect: this.translate(`skyblockGame:lampLightCharm${kt}Effect`),
```

#### 224. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3793` → after: `L3759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3759) · [Before (L3793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3793)

```diff
-           mi = null !== (ii = null === Ri || void 0 === Ri ? void 0 : Ri.lampLightBalance) && void 0 !== ii ? ii : 0,
+           gt = null !== (tt = null === St || void 0 === St ? void 0 : St.lampLightBalance) && void 0 !== tt ? tt : 0,
```

#### 225. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3796` → after: `L3762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3762) · [Before (L3796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3796)

```diff
-           Ii = "ready" !== (null === Ri || void 0 === Ri ? void 0 : Ri.lampLightStatus) || li ? null !== (ui = this.refusalKey) && void 0 !== ui ? ui : Gi : "skyblockGame:lampLightTooFar";
+           Dt = "ready" !== (null === St || void 0 === St ? void 0 : St.lampLightStatus) || Lt ? null !== (rt = this.refusalKey) && void 0 !== rt ? rt : Yt : "skyblockGame:lampLightTooFar";
```

#### 226. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3799` → after: `L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3765) · [Before (L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3799)

```diff
-           status: null !== (Ui = null === Ri || void 0 === Ri ? void 0 : Ri.lampLightStatus) && void 0 !== Ui ? Ui : "loading",
+           status: null !== (Bt = null === St || void 0 === St ? void 0 : St.lampLightStatus) && void 0 !== Bt ? Bt : "loading",
```

#### 227. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3824` → after: `L3790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3790) · [Before (L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3824)

```diff
-                 name: this.translate(`skyblockGame:lampLightTint${ui.charAt(0).toUpperCase()}${ui.slice(1)}`),
+                 name: this.translate(`skyblockGame:lampLightTint${rt.charAt(0).toUpperCase()}${rt.slice(1)}`),
```

#### 228. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3831` → after: `L3797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3797) · [Before (L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3831)

```diff
-                 colour: `rgb(${Ui}, ${ei}, ${Ri})`
+                 colour: `rgb(${Bt}, ${kt}, ${St})`
```

#### 229. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3845` → after: `L3811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3811) · [Before (L3845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3845)

```diff
-         this.dS = ii, this.now = ui, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = xi.map((() => 0)), this.wornAt = xi.map((() => -1 / 0))
+         this.Fx = tt, this.now = rt, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = qt.map((() => 0)), this.wornAt = qt.map((() => -1 / 0))
```

#### 230. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3853` → after: `L3819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3819) · [Before (L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3853)

```diff
-         if (!ei.includes(!0)) return this.snapshot = null, void this.dS(null);
+         if (!kt.includes(!0)) return this.snapshot = null, void this.Fx(null);
```

#### 231. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3859-L3860` → after: `L3825-L3826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3825-L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3825-L3826) · [Before (L3859-L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3859-L3860)

```diff
-         let Gi = null !== (ui = null === Wi || void 0 === Wi ? void 0 : Wi.pulse) && void 0 !== ui ? ui : null,
-           Ii = null !== (Ui = null === Wi || void 0 === Wi ? void 0 : Wi.flare) && void 0 !== Ui ? Ui : null;
+         let Yt = null !== (rt = null === Nt || void 0 === Nt ? void 0 : Nt.pulse) && void 0 !== rt ? rt : null,
+           Dt = null !== (Bt = null === Nt || void 0 === Nt ? void 0 : Nt.flare) && void 0 !== Bt ? Bt : null;
```

#### 232. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3874` → after: `L3840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3840) · [Before (L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3874)

```diff
-           pulse: this.isPlaying(this.pulseAt, Ri) ? Gi : null,
+           pulse: this.isPlaying(this.pulseAt, St) ? Yt : null,
```

#### 233. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3876` → after: `L3842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3842) · [Before (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3876)

```diff
-           flare: this.isPlaying(this.flareAt, Ri) ? Ii : null,
+           flare: this.isPlaying(this.flareAt, St) ? Dt : null,
```

#### 234. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3880` → after: `L3846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3846) · [Before (L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3880)

```diff
-         }, this.dS(this.snapshot)
+         }, this.Fx(this.snapshot)
```

#### 235. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3883` → after: `L3849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3849) · [Before (L3883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3883)

```diff
-         this.snapshot = null, this.dS(null)
+         this.snapshot = null, this.Fx(null)
```

#### 236. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3892` → after: `L3858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3858) · [Before (L3892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3892)

```diff
-         this.dS = ii, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = ii => {
+         this.Fx = tt, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = tt => {
```

#### 237. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3900` → after: `L3866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3866) · [Before (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3900)

```diff
-         this.bloom = ii.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.dS(null))
+         this.bloom = tt.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Fx(null))
```

#### 238. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3918-L3920` → after: `L3884-L3886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3884-L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3884-L3886) · [Before (L3918-L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3918-L3920)

```diff
-         (null === mi || Ii.colour !== mi.colour || Ii.inRange !== mi.inRange || !Gi && Ii.distance !== mi.distance) && (this.snapshot = Ii, this.dS(Ii));
-         const vi = Pi.c.computeShortestRotation(ui, (0, Pi.zb)([ei, 0, Ri]));
-         null === this.arrow || Math.abs(vi - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${vi}rad)`, this.arrowTurn = vi)
+         (null === gt || Dt.colour !== gt.colour || Dt.inRange !== gt.inRange || !Yt && Dt.distance !== gt.distance) && (this.snapshot = Dt, this.Fx(Dt));
+         const dt = nt.c.computeShortestRotation(rt, (0, nt.ob)([kt, 0, St]));
+         null === this.arrow || Math.abs(dt - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${dt}rad)`, this.arrowTurn = dt)
```

#### 239. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3923` → after: `L3889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3889) · [Before (L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3923)

```diff
-         this.bloom = null, this.arrow = null, this.snapshot = null, this.dS(null)
+         this.bloom = null, this.arrow = null, this.snapshot = null, this.Fx(null)
```

#### 240. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3930` → after: `L3896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3896) · [Before (L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3930)

```diff
-         this.dS = ii, this.now = ui, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
+         this.Fx = tt, this.now = rt, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
```

#### 241. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3955` → after: `L3921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3921) · [Before (L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3955)

```diff
-         }, this.dS(this.snapshot)
+         }, this.Fx(this.snapshot)
```

#### 242. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3958` → after: `L3924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3924) · [Before (L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3958)

```diff
-         this.snapshot = null, this.dS(null)
+         this.snapshot = null, this.Fx(null)
```

#### 243. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3967` → after: `L3933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3933) · [Before (L3967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3967)

```diff
-         this.dS = ii, this.snapshot = null, this.token = 0, this.timers = []
+         this.Fx = tt, this.snapshot = null, this.token = 0, this.timers = []
```

#### 244. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3989` → after: `L3955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3955) · [Before (L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3989)

```diff
-         const Ri = Math.max(null !== Ui && void 0 !== Ui ? Ui : ui, ui),
+         const St = Math.max(null !== Bt && void 0 !== Bt ? Bt : rt, rt),
```

#### 245. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4016` → after: `L3982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3982) · [Before (L4016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4016)

```diff
-         this.snapshot = ii, this.dS(ii)
+         this.snapshot = tt, this.Fx(tt)
```

#### 246. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4068` → after: `L4034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4034) · [Before (L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4068)

```diff
-         }, this.wD = ii => {
+         }, this.iM = tt => {
```

#### 247. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4078` → after: `L4044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4044) · [Before (L4078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4078)

```diff
-               Ri = ei.tideChartLit & ~(null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.tideChartLit) && void 0 !== Ui ? Ui : 0);
+               St = kt.tideChartLit & ~(null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.tideChartLit) && void 0 !== Bt ? Bt : 0);
```

#### 248. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4091` → after: `L4057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4057) · [Before (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4091)

```diff
-           Ri = null !== (Ui = null === ei || void 0 === ei ? void 0 : ei.tideChartIsland) && void 0 !== Ui ? Ui : null,
+           St = null !== (Bt = null === kt || void 0 === kt ? void 0 : kt.tideChartIsland) && void 0 !== Bt ? Bt : null,
```

#### 249. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4141` → after: `L4107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4107) · [Before (L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4141)

```diff
-         return null !== (Ui = ii.tideCharts.find((ii => ii.tideChartIsland === ui))) && void 0 !== Ui ? Ui : null
+         return null !== (Bt = tt.tideCharts.find((tt => tt.tideChartIsland === rt))) && void 0 !== Bt ? Bt : null
```

#### 250. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4164` → after: `L4130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4130) · [Before (L4164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4164)

```diff
-           Pi = [`${Gi}: ${Ii}.`];
+           nt = [`${Yt}: ${Dt}.`];
```

#### 251. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4188` → after: `L4154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4154) · [Before (L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4188)

```diff
-           castToken: null !== (Ui = null === (ei = this.cast) || void 0 === ei ? void 0 : ei.token) && void 0 !== Ui ? Ui : 0
+           castToken: null !== (Bt = null === (kt = this.cast) || void 0 === kt ? void 0 : kt.token) && void 0 !== Bt ? Bt : 0
```

#### 252. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4204` → after: `L4170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4170) · [Before (L4204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4204)

```diff
-           Wi = null !== (ii = null !== (ui = null !== (Ui = this.findChart(ei, this.open ? this.picked : null)) && void 0 !== Ui ? Ui : Ri) && void 0 !== ui ? ui : this.findChart(ei, this.lastIsland)) && void 0 !== ii ? ii : ei.tideCharts[0],
+           Nt = null !== (tt = null !== (rt = null !== (Bt = this.findChart(kt, this.open ? this.picked : null)) && void 0 !== Bt ? Bt : St) && void 0 !== rt ? rt : this.findChart(kt, this.lastIsland)) && void 0 !== tt ? tt : kt.tideCharts[0],
```

#### 253. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4210` → after: `L4176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4176) · [Before (L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4210)

```diff
-           card: Wi === Ri ? mi : this.describe(Wi),
+           card: Nt === St ? gt : this.describe(Nt),
```

#### 254. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4331` → after: `L4297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4297) · [Before (L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4331)

```diff
-           mi = null !== (ii = null !== (ui = null === (Ui = Wi.find((ii => ii.id === this.selected))) || void 0 === Ui ? void 0 : Ui.id) && void 0 !== ui ? ui : null === (ei = Wi[0]) || void 0 === ei ? void 0 : ei.id) && void 0 !== ii ? ii : "";
+           gt = null !== (tt = null !== (rt = null === (Bt = Nt.find((tt => tt.id === this.selected))) || void 0 === Bt ? void 0 : Bt.id) && void 0 !== rt ? rt : null === (kt = Nt[0]) || void 0 === kt ? void 0 : kt.id) && void 0 !== tt ? tt : "";
```

#### 255. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4346` → after: `L4312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4312) · [Before (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4346)

```diff
-         this.dS = ii, this.snapshot = null
+         this.Fx = tt, this.snapshot = null
```

#### 256. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4359` → after: `L4325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4325) · [Before (L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4359)

```diff
-             const ii = null !== (Wi = Ri.get(mi)) && void 0 !== Wi ? Wi : [];
+             const tt = null !== (Nt = St.get(gt)) && void 0 !== Nt ? Nt : [];
```

#### 257. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4385` → after: `L4351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4351) · [Before (L4385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4385)

```diff
-         }(ii), this.dS(this.snapshot)
+         }(tt), this.Fx(this.snapshot)
```

#### 258. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4449` → after: `L4415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4415) · [Before (L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4449)

```diff
-         const Ri = null !== Ui.npcId && ei.includes(Ui.npcId) ? Ui.npcId : null !== (ii = ei[0]) && void 0 !== ii ? ii : null;
+         const St = null !== Bt.npcId && kt.includes(Bt.npcId) ? Bt.npcId : null !== (tt = kt[0]) && void 0 !== tt ? tt : null;
```

#### 259. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4456` → after: `L4422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4422) · [Before (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4456)

```diff
-               styling: null !== (ui = null === (Ui = this.speakers.get(ii)) || void 0 === Ui ? void 0 : Ui.dialogueSpeakerStyling) && void 0 !== ui ? ui : ii,
+               styling: null !== (rt = null === (Bt = this.speakers.get(tt)) || void 0 === Bt ? void 0 : Bt.dialogueSpeakerStyling) && void 0 !== rt ? rt : tt,
```

#### 260. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4490` → after: `L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4456) · [Before (L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4490)

```diff
-           return [ui, "string" === typeof Ui ? Ui : this.translate(Ui.translationKey)]
+           return [rt, "string" === typeof Bt ? Bt : this.translate(Bt.translationKey)]
```

#### 261. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4494-L4496` → after: `L4460-L4462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4460-L4462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4460-L4462) · [Before (L4494-L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4494-L4496)

```diff
-     var Je = Ui(424),
-       we = Ui(1545),
-       Be = Ui(121);
+     var Hk = Bt(455),
+       vk = Bt(1525),
+       Ik = Bt(112);
```

#### 262. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4500` → after: `L4466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4466) · [Before (L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4500)

```diff
-       const ui = Je.m[ii];
+       const rt = Hk.i[tt];
```

#### 263. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4533` → after: `L4499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4499) · [Before (L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4533)

```diff
-         const ui = null !== (ii = this.signatures) && void 0 !== ii ? ii : [],
+         const rt = null !== (tt = this.signatures) && void 0 !== tt ? tt : [],
```

#### 264. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4538-L4539` → after: `L4504-L4505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4504-L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4504-L4505) · [Before (L4538-L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4538-L4539)

```diff
-             key: `${ii.autographSignedAtMs}|${ii.autographSignerName}`,
-             name: (0, we.e)(ii.autographSignerName, !Be.featureFlags.canSeeRealPlayerNames),
+             key: `${tt.autographSignedAtMs}|${tt.autographSignerName}`,
+             name: (0, vk.c)(tt.autographSignerName, !Ik.featureFlags.canSeeRealPlayerNames),
```

#### 265. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4657` → after: `L4623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4623) · [Before (L4657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4657)

```diff
-         }), uu), this.mailbox = new VU(Xi, (() => fi() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), oi), this.quests.translateWithIcons = null !== Ui && void 0 !== Ui ? Ui : null, this.skills.onLevelUp = ii => {
+         }), tr), this.mailbox = new yB(it, (() => st() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), Jt), this.quests.translateWithIcons = null !== Bt && void 0 !== Bt ? Bt : null, this.skills.onLevelUp = tt => {
```

#### 266. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4664` → after: `L4630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4630) · [Before (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4664)

```diff
-         return null === ii || ui <= 0 || !("hudPurseCoins" in ii) ? ii : {
+         return null === tt || rt <= 0 || !("hudPurseCoins" in tt) ? tt : {
```

#### 267. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4681` → after: `L4647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4647) · [Before (L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4681)

```diff
-         this.quests.translateWithIcons = null !== Ui && void 0 !== Ui ? Ui : null, this.navigation.setTranslator(ii, ui), this.lampLight.setTranslator(ii, ui), this.mailbox.setItemName(ei);
+         this.quests.translateWithIcons = null !== Bt && void 0 !== Bt ? Bt : null, this.navigation.setTranslator(tt, rt), this.lampLight.setTranslator(tt, rt), this.mailbox.setItemName(kt);
```

#### 268. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4689` → after: `L4655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4655) · [Before (L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4689)

```diff
-     var RR = Ui(1320),
+     var SS = Bt(1313),
```

#### 269. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4691-L4699` → after: `L4657-L4665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4657-L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4657-L4665) · [Before (L4691-L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4691-L4699)

```diff
-       mR = Ui(22),
-       lR = Ui(42352),
-       GR = Ui(6713),
-       IR = Ui(2778),
-       vR = Ui(2579),
-       SR = Ui(10232),
-       PR = Ui(1470),
-       DR = Ui(1928),
-       ZR = Ui(1366);
+       gS = Bt(13),
+       LS = Bt(42447),
+       YS = Bt(6548),
+       DS = Bt(2755),
+       dS = Bt(2532),
+       xS = Bt(10212),
+       nS = Bt(1452),
+       US = Bt(1895),
+       MS = Bt(1338);
```

#### 270. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4707` → after: `L4673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4673) · [Before (L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4707)

```diff
-       const Ri = (0, DR.i)(iR, ui.getHudSnapshot()),
+       const St = (0, US.g)(tS, rt.getHudSnapshot()),
```

#### 271. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4709` → after: `L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4675) · [Before (L4709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4709)

```diff
-       (0, DR.h)(Au, (ii => {
+       (0, US.e)(zr, (tt => {
```

#### 272. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4713` → after: `L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4679) · [Before (L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4713)

```diff
-       (0, DR.h)(gU, (ii => {
+       (0, US.e)(jB, (tt => {
```

#### 273. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4720` → after: `L4686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4686) · [Before (L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4720)

```diff
-             transform: `scale(${Ui})`
+             transform: `scale(${Bt})`
```

#### 274. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4731` → after: `L4697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4697) · [Before (L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4731)

```diff
-       } = (0, PR.H)(), {
+       } = (0, nS.B)(), {
```

#### 275. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4734` → after: `L4700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4700) · [Before (L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4734)

```diff
-       return (0, GR.s)(vi, ".SkyblockRightHud"), null !== Ri || Ui ? (0, ZR.jsx)(lR.g, {
+       return (0, YS.r)(dt, ".SkyblockRightHud"), null !== St || Bt ? (0, MS.jsx)(LS.i, {
```

#### 276. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4753` → after: `L4719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4719) · [Before (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4753)

```diff
-                       color: Pi.v.cyanUiText
+                       color: nt.w.cyanUiText
```

#### 277. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4758` → after: `L4724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4724) · [Before (L4758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4758)

```diff
-                       color: Pi.v.goldUiText
+                       color: nt.w.goldUiText
```

#### 278. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4761` → after: `L4727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4727) · [Before (L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4761)

```diff
-                       level: (0, SR.e)(Wi)
+                       level: (0, xS.f)(Nt)
```

#### 279. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4769` → after: `L4735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4735) · [Before (L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4769)

```diff
-                     children: (0, ZR.jsx)(IR.c, {
+                     children: (0, MS.jsx)(DS.e, {
```

#### 280. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4773` → after: `L4739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4739) · [Before (L4773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4773)

```diff
-                   }), (0, SR.e)(Ri.hudPurseCoins)]
+                   }), (0, xS.f)(St.hudPurseCoins)]
```

#### 281. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4777` → after: `L4743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4743) · [Before (L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4777)

```diff
-                 children: (0, ZR.jsx)(vR.b, {
+                 children: (0, MS.jsx)(dS.c, {
```

#### 282. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4789` → after: `L4755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4755) · [Before (L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4789)

```diff
-     var QR = Ui(65777);
+     var WS = Bt(65635);
```

#### 283. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4797` → after: `L4763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4763) · [Before (L4797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4797)

```diff
-       } = (0, PR.H)();
+       } = (0, nS.B)();
```

#### 284. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4807` → after: `L4773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4773) · [Before (L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4807)

```diff
-     const YR = Ui(65985),
+     const KS = Bt(65849),
```

#### 285. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4812` → after: `L4778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4778) · [Before (L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4812)

```diff
-       return null !== (Ui = dR[ii]) && void 0 !== Ui ? Ui : dR[ui]
+       return null !== (Bt = ZS[tt]) && void 0 !== Bt ? Bt : ZS[rt]
```

#### 286. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4863-L4864` → after: `L4829-L4830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4829-L4830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4829-L4830) · [Before (L4863-L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4863-L4864)

```diff
-     var tR = Ui(7291),
-       TR = Ui(1939);
+     var wS = Bt(7135),
+       hS = Bt(1902);
```

#### 287. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4904` → after: `L4870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4870) · [Before (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4904)

```diff
-             transform: `scaleX(${ui/100})`
+             transform: `scaleX(${rt/100})`
```

#### 288. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4988` → after: `L4954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4954) · [Before (L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4988)

```diff
-               ii.style.left = `${ui.x}px`, ii.style.top = `${ui.y}px`
+               tt.style.left = `${rt.x}px`, tt.style.top = `${rt.y}px`
```

#### 289. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5000-L5001` → after: `L4966-L4967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4966-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4966-L4967) · [Before (L5000-L5001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5000-L5001)

```diff
-     var jR = Ui(65769),
-       nR = Ui(65762);
+     var mS = Bt(65620),
+       yS = Bt(65606);
```

#### 290. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5009` → after: `L4975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4975) · [Before (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5009)

```diff
-       const li = (0, DR.i)(vi, Wi.getSnapshot()),
+       const Lt = (0, US.g)(dt, Nt.getSnapshot()),
```

#### 291. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5012` → after: `L4978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4978) · [Before (L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5012)

```diff
-         } = (0, PR.H)(),
+         } = (0, nS.B)(),
```

#### 292. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5018` → after: `L4984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4984) · [Before (L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5018)

```diff
-         Xi = (0, jR.e)(Pi, Zi, `${li.open}|${li.tab}|${null===Si||void 0===Si||null===(ui=Si.background)||void 0===ui?void 0:ui.geometryKey}`, null !== (Ui = null === Si || void 0 === Si || null === (ei = Si.background) || void 0 === ei ? void 0 : ei.ratio) && void 0 !== Ui ? Ui  … [truncated]
+         it = (0, mS.d)(nt, Mt, `${Lt.open}|${Lt.tab}|${null===xt||void 0===xt||null===(rt=xt.background)||void 0===rt?void 0:rt.geometryKey}`, null !== (Bt = null === xt || void 0 === xt || null === (kt = xt.background) || void 0 === kt ? void 0 : kt.ratio) && void 0 !== Bt ? Bt  … [truncated]
```

#### 293. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5022` → after: `L4988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4988) · [Before (L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5022)

```diff
-           "--map-ratio": String(null !== (Ri = null === Qi || void 0 === Qi ? void 0 : Qi.ratio) && void 0 !== Ri ? Ri : 2),
+           "--map-ratio": String(null !== (St = null === Wt || void 0 === Wt ? void 0 : Wt.ratio) && void 0 !== St ? St : 2),
```

#### 294. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5027` → after: `L4993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4993) · [Before (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5027)

```diff
-           transform: `translate(${100*Xi.view.x}%, ${100*Xi.view.y}%) scale(${Xi.view.zoom})`
+           transform: `translate(${100*it.view.x}%, ${100*it.view.y}%) scale(${it.view.zoom})`
```

#### 295. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5068` → after: `L5034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5034) · [Before (L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5068)

```diff
-             }), (0, ZR.jsx)(TR.h, {
+             }), (0, MS.jsx)(hS.k, {
```

#### 296. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5085` → after: `L5051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5051) · [Before (L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5085)

```diff
-                 style: Zi ? Yi : void 0,
+                 style: Mt ? Kt : void 0,
```

#### 297. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5118-L5119` → after: `L5084-L5085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5084-L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5084-L5085) · [Before (L5118-L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5118-L5119)

```diff
-                         left: `${ii.position[0]}%`,
-                         top: `${ii.position[1]}%`
+                         left: `${tt.position[0]}%`,
+                         top: `${tt.position[1]}%`
```

#### 298. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5121` → after: `L5087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5087) · [Before (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5121)

```diff
-                       children: [(0, ZR.jsxs)(TR.e, {
+                       children: [(0, MS.jsxs)(hS.g, {
```

#### 299. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5154-L5155` → after: `L5120-L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5120-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5120-L5121) · [Before (L5154-L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5154-L5155)

```diff
-                       left: `clamp(3rem, ${ii.position[0]}%, calc(100% - 3rem))`,
-                       top: `clamp(2rem, ${ii.position[1]}%, calc(100% - 2rem))`
+                       left: `clamp(3rem, ${tt.position[0]}%, calc(100% - 3rem))`,
+                       top: `clamp(2rem, ${tt.position[1]}%, calc(100% - 2rem))`
```

#### 300. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5157` → after: `L5123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5123) · [Before (L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5157)

```diff
-                     children: (0, ZR.jsxs)(TR.e, {
+                     children: (0, MS.jsxs)(hS.g, {
```

#### 301. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5221` → after: `L5187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5187) · [Before (L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5221)

```diff
-       } = (0, PR.H)(), {
+       } = (0, nS.B)(), {
```

#### 302. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5227` → after: `L5193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5193) · [Before (L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5227)

```diff
-         children: [Wi && (0, ZR.jsx)(TR.e, {
+         children: [Nt && (0, MS.jsx)(hS.g, {
```

#### 303. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5253-L5254` → after: `L5219-L5220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5219-L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5219-L5220) · [Before (L5253-L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5253-L5254)

```diff
-                 left: `${ii.position[0]}%`,
-                 top: `${ii.position[1]}%`,
+                 left: `${tt.position[0]}%`,
+                 top: `${tt.position[1]}%`,
```

#### 304. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5303` → after: `L5269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5269) · [Before (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5303)

```diff
-       } = (0, PR.H)(), Ri = (0, DR.i)(Au, ui.getSnapshot()), Wi = hR();
+       } = (0, nS.B)(), St = (0, US.g)(zr, rt.getSnapshot()), Nt = jS();
```

#### 305. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5305` → after: `L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5271) · [Before (L5305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5305)

```diff
-         children: ["hud" === Ui && (0, ZR.jsx)(lR.g, {
+         children: ["hud" === Bt && (0, MS.jsx)(LS.i, {
```

#### 306. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5326` → after: `L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5292) · [Before (L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5326)

```diff
-         }), "hud" === Ui && (0, ZR.jsx)(lR.g, {
+         }), "hud" === Bt && (0, MS.jsx)(LS.i, {
```

#### 307. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5372` → after: `L5338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5338) · [Before (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5372)

```diff
-               }), (0, ZR.jsx)(TR.h, {
+               }), (0, MS.jsx)(hS.k, {
```

#### 308. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5381` → after: `L5347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5347) · [Before (L5381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5381)

```diff
-                 children: Ri.skills.map((ii => (0, ZR.jsxs)(TR.e, {
+                 children: St.skills.map((tt => (0, MS.jsxs)(hS.g, {
```

#### 309. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5391` → after: `L5357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5357) · [Before (L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5391)

```diff
-                     children: (0, ZR.jsx)(IR.c, {
+                     children: (0, MS.jsx)(DS.e, {
```

#### 310. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5406` → after: `L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5372) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5406)

```diff
-                       label: `${ii.label}: ${ii.xp}`
+                       label: `${tt.label}: ${tt.xp}`
```

#### 311. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5417` → after: `L5383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5383) · [Before (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5417)

```diff
-                   children: (0, ZR.jsx)(IR.c, {
+                   children: (0, MS.jsx)(DS.e, {
```

#### 312. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5453-L5455` → after: `L5419-L5421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5419-L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5419-L5421) · [Before (L5453-L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5453-L5455)

```diff
-     var NR = Ui(1815),
-       yR = Ui(8168),
-       KR = Ui(476);
+     var CS = Bt(1787),
+       VS = Bt(8136),
+       TS = Bt(471);
```

#### 313. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5464` → after: `L5430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5430) · [Before (L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5464)

```diff
-         children: (0, ZR.jsx)(IR.c, {
+         children: (0, MS.jsx)(DS.e, {
```

#### 314. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5481` → after: `L5447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5447) · [Before (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5481)

```diff
-           label: `${(0,KR.Yb)(ui)}: ${ei}`
+           label: `${(0,TS.Rb)(rt)}: ${kt}`
```

#### 315. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5513` → after: `L5479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5479) · [Before (L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5513)

```diff
-                   children: (0, ZR.jsx)(yR.c, {
+                   children: (0, MS.jsx)(VS.d, {
```

#### 316. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5517` → after: `L5483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5483) · [Before (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5517)

```diff
-                   children: (0, ZR.jsx)(yR.c, {
+                   children: (0, MS.jsx)(VS.d, {
```

#### 317. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5530` → after: `L5496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5496) · [Before (L5530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5530)

```diff
-           return ui ? (0, ZR.jsx)(NR.i, {
+           return rt ? (0, MS.jsx)(CS.h, {
```

#### 318. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5535` → after: `L5501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5501) · [Before (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5535)

```diff
-                 children: (0, ZR.jsx)(yR.c, {
+                 children: (0, MS.jsx)(VS.d, {
```

#### 319. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5555-L5556` → after: `L5521-L5522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5521-L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5521-L5522) · [Before (L5555-L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5555-L5556)

```diff
-       } = (0, PR.H)(), Ri = ui.focusStep;
-       return (0, ZR.jsxs)(TR.e, {
+       } = (0, nS.B)(), St = rt.focusStep;
+       return (0, MS.jsxs)(hS.g, {
```

#### 320. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5567` → after: `L5533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5533) · [Before (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5567)

```diff
-             children: (0, ZR.jsx)(yR.c, {
+             children: (0, MS.jsx)(VS.d, {
```

#### 321. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5595` → after: `L5561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5561) · [Before (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5595)

```diff
-       const ei = (0, DR.i)(wu, ui.getSnapshot()),
+       const kt = (0, US.g)(Hr, rt.getSnapshot()),
```

#### 322. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5598` → after: `L5564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5564) · [Before (L5598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5598)

```diff
-         } = (0, PR.H)(),
+         } = (0, nS.B)(),
```

#### 323. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5616` → after: `L5582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5582) · [Before (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5616)

```diff
-                   children: (0, ZR.jsx)(yR.c, {
+                   children: (0, MS.jsx)(VS.d, {
```

#### 324. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5648` → after: `L5614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5614) · [Before (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5648)

```diff
-               }), (0, ZR.jsx)(TR.h, {
+               }), (0, MS.jsx)(hS.k, {
```

#### 325. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5693` → after: `L5659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5659) · [Before (L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5693)

```diff
-                   children: (0, ZR.jsx)(yR.c, {
+                   children: (0, MS.jsx)(VS.d, {
```

#### 326. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5698` → after: `L5664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5664) · [Before (L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5698)

```diff
-                   children: (0, ZR.jsx)(yR.c, {
+                   children: (0, MS.jsx)(VS.d, {
```

#### 327. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5713` → after: `L5679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5679) · [Before (L5713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5713)

```diff
-                 }), !ei.detail.completed && !ei.detail.tracked && (0, ZR.jsx)(TR.j, {
+                 }), !kt.detail.completed && !kt.detail.tracked && (0, MS.jsx)(hS.l, {
```

#### 328. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5717` → after: `L5683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5683) · [Before (L5717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5717)

```diff
-                 }), ei.detail.canViewDialogue && (0, ZR.jsx)(TR.e, {
+                 }), kt.detail.canViewDialogue && (0, MS.jsx)(hS.g, {
```

#### 329. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5728-L5729` → after: `L5694-L5695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5694-L5695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5694-L5695) · [Before (L5728-L5729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5728-L5729)

```diff
-     var AR = Ui(1845),
-       MR = Ui(4815);
+     var lS = Bt(1815),
+       oS = Bt(4694);
```

#### 330. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5732-L5733` → after: `L5698-L5699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5698-L5699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5698-L5699) · [Before (L5732-L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5732-L5733)

```diff
-       const Wi = ii => "linear" === Ri ? ii : {
-           Fe: Ri,
+       const Nt = tt => "linear" === St ? tt : {
+           lk: St,
```

#### 331. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5742` → after: `L5708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5708) · [Before (L5742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5742)

```diff
-         Ne: ui,
+         uk: rt,
```

#### 332. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5744` → after: `L5710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5710) · [Before (L5744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5744)

```diff
-         Ke: mi
+         Ak: gt
```

#### 333. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5902-L5904` → after: `L5868-L5870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5868-L5870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5868-L5870) · [Before (L5902-L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5902-L5904)

```diff
-     var WW = Ui(42159),
-       mW = Ui(65499),
-       lW = Ui(42154);
+     var NN = Bt(42243),
+       gN = Bt(65378),
+       LN = Bt(42239);
```

#### 334. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5912-L5913` → after: `L5878-L5879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5878-L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5878-L5879) · [Before (L5912-L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5912-L5913)

```diff
-         [mi, li] = null !== (ei = ii.legs) && void 0 !== ei ? ei : [0, 0],
-         [Gi, Ii] = null !== (Ri = ui.legs) && void 0 !== Ri ? Ri : [0, 0];
+         [gt, Lt] = null !== (kt = tt.legs) && void 0 !== kt ? kt : [0, 0],
+         [Yt, Dt] = null !== (St = rt.legs) && void 0 !== St ? St : [0, 0];
```

#### 335. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6125-L6126` → after: `L6091-L6092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6091-L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6091-L6092) · [Before (L6125-L6126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6125-L6126)

```diff
-         const Ui = (0, mW.e)(ii).poseRig;
-         return null !== (ui = QW[ii]) && void 0 !== ui ? ui : void 0 === Ui ? null : XW[Ui]
+         const Bt = (0, gN.d)(tt).poseRig;
+         return null !== (rt = WN[tt]) && void 0 !== rt ? rt : void 0 === Bt ? null : iN[Bt]
```

#### 336. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6136` → after: `L6102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6102) · [Before (L6136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6136)

```diff
-     const sW = (0, qi.lazy)((() => (0, MR.d)(Ui.e(291).then((() => Ui(68065))), (ii => ii.MobPreview))));
+     const XN = (0, Ot.lazy)((() => (0, oS.c)(Bt.e(291).then((() => Bt(67906))), (tt => tt.MobPreview))));
```

#### 337. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6146` → after: `L6112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6112) · [Before (L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6146)

```diff
-       } = (0, PR.H)(), li = hR(), {
+       } = (0, nS.B)(), Lt = jS(), {
```

#### 338. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6165` → after: `L6131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6131) · [Before (L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6165)

```diff
-           }), (0, ZR.jsx)(TR.h, {
+           }), (0, MS.jsx)(hS.k, {
```

#### 339. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6173` → after: `L6139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6139) · [Before (L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6173)

```diff
-             children: [(0, ZR.jsx)(TR.e, {
+             children: [(0, MS.jsx)(hS.g, {
```

#### 340. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6179` → after: `L6145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6145) · [Before (L6179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6179)

```diff
-                 children: (0, ZR.jsx)(AR.e, {
+                 children: (0, MS.jsx)(lS.b, {
```

#### 341. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6195` → after: `L6161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6161) · [Before (L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6195)

```diff
-                   animation: null !== (ui = YW(Gi.bossMobType)) && void 0 !== ui ? ui : void 0
+                   animation: null !== (rt = KN(Yt.bossMobType)) && void 0 !== rt ? rt : void 0
```

#### 342. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6202` → after: `L6168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6168) · [Before (L6202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6202)

```diff
-             }), (0, ZR.jsx)(TR.e, {
+             }), (0, MS.jsx)(hS.g, {
```

#### 343. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6208` → after: `L6174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6174) · [Before (L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6208)

```diff
-                 children: (0, ZR.jsx)(AR.e, {
+                 children: (0, MS.jsx)(lS.b, {
```

#### 344. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6223` → after: `L6189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6189) · [Before (L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6223)

```diff
-               children: null !== (Ui = Gi.bossName) && void 0 !== Ui ? Ui : "???"
+               children: null !== (Bt = Yt.bossName) && void 0 !== Bt ? Bt : "???"
```

#### 345. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6235` → after: `L6201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6201) · [Before (L6235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6235)

```diff
-                     children: (0, ZR.jsx)(IR.c, {
+                     children: (0, MS.jsx)(DS.e, {
```

#### 346. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6241` → after: `L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6207) · [Before (L6241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6241)

```diff
-               }), null === Gi.lockedHintHighlight && (null !== (ei = Gi.lockedHint) && void 0 !== ei ? ei : Gi.summary)]
+               }), null === Yt.lockedHintHighlight && (null !== (kt = Yt.lockedHint) && void 0 !== kt ? kt : Yt.summary)]
```

#### 347. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6253` → after: `L6219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6219) · [Before (L6253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6253)

```diff
-           }), (0, ZR.jsx)(TR.p, {
+           }), (0, MS.jsx)(hS.n, {
```

#### 348. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6268` → after: `L6234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6234) · [Before (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6268)

```diff
-       return (0, ZR.jsxs)(TR.e, {
+       return (0, MS.jsxs)(hS.g, {
```

#### 349. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6303` → after: `L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6269) · [Before (L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6303)

```diff
-       const Ui = (0, DR.i)(Cu, ui.getSnapshot()),
+       const Bt = (0, US.g)(Rr, rt.getSnapshot()),
```

#### 350. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6306` → after: `L6272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6272) · [Before (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6306)

```diff
-         } = (0, PR.H)(),
+         } = (0, nS.B)(),
```

#### 351. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6333` → after: `L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6299) · [Before (L6333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6333)

```diff
-             }), (0, ZR.jsx)(TR.h, {
+             }), (0, MS.jsx)(hS.k, {
```

#### 352. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6379` → after: `L6345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6345) · [Before (L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6379)

```diff
-       return (0, ZR.jsxs)(TR.e, {
+       return (0, MS.jsxs)(hS.g, {
```

#### 353. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6390` → after: `L6356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6356) · [Before (L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6390)

```diff
-           children: (0, ZR.jsx)(IR.c, {
+           children: (0, MS.jsx)(DS.e, {
```

#### 354. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6405` → after: `L6371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6371) · [Before (L6405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6405)

```diff
-             label: `${ui.name}: ${ui.progress}`
+             label: `${rt.name}: ${rt.progress}`
```

#### 355. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6420` → after: `L6386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6386) · [Before (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6420)

```diff
-       } = (0, PR.H)();
+       } = (0, nS.B)();
```

#### 356. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6425` → after: `L6391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6391) · [Before (L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6425)

```diff
-           children: (0, ZR.jsx)(IR.c, {
+           children: (0, MS.jsx)(DS.e, {
```

#### 357. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6456` → after: `L6422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6422) · [Before (L6456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6456)

```diff
-       const Ui = (0, DR.i)(sU, ui.getSnapshot()),
+       const Bt = (0, US.g)(ZB, rt.getSnapshot()),
```

#### 358. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6459` → after: `L6425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6425) · [Before (L6459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6459)

```diff
-         } = (0, PR.H)(),
+         } = (0, nS.B)(),
```

#### 359. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6483` → after: `L6449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6449) · [Before (L6483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6483)

```diff
-             }), (0, ZR.jsx)(TR.h, {
+             }), (0, MS.jsx)(hS.k, {
```

#### 360. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6490` → after: `L6456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6456) · [Before (L6490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6490)

```diff
-             children: Ui.categories.map((ii => (0, ZR.jsxs)(TR.e, {
+             children: Bt.categories.map((tt => (0, MS.jsxs)(hS.g, {
```

#### 361. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6501` → after: `L6467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6467) · [Before (L6501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6501)

```diff
-                 children: (0, ZR.jsx)(IR.c, {
+                 children: (0, MS.jsx)(DS.e, {
```

#### 362. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6538` → after: `L6504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6504) · [Before (L6538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6538)

```diff
-       const Ui = (0, DR.i)(HU, ui.getSnapshot()),
+       const Bt = (0, US.g)(FB, rt.getSnapshot()),
```

#### 363. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6541` → after: `L6507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6507) · [Before (L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6541)

```diff
-         } = (0, PR.H)(),
+         } = (0, nS.B)(),
```

#### 364. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6565` → after: `L6531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6531) · [Before (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6565)

```diff
-             }), (0, ZR.jsx)(TR.h, {
+             }), (0, MS.jsx)(hS.k, {
```

#### 365. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6572` → after: `L6538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6538) · [Before (L6572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6572)

```diff
-               children: ei(`skyblockDevQuests:state_${ii}`)
+               children: kt(`skyblockDevQuests:state_${tt}`)
```

#### 366. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6586` → after: `L6552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6552) · [Before (L6586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6586)

```diff
-               }), ei(`skyblockDevQuests:edge_${ii}`)]
+               }), kt(`skyblockDevQuests:edge_${tt}`)]
```

#### 367. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6667` → after: `L6633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6633) · [Before (L6667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6667)

```diff
-         "--pop-at": `${bU}ms`,
+         "--pop-at": `${oB}ms`,
```

#### 368. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6673` → after: `L6639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6639) · [Before (L6673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6673)

```diff
-         "--ember-left": `${(4+92*(.618034*ui%1)).toFixed(1)}%`,
+         "--ember-left": `${(4+92*(.618034*rt%1)).toFixed(1)}%`,
```

#### 369. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6676-L6677` → after: `L6642-L6643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6642-L6643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6642-L6643) · [Before (L6676-L6677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6676-L6677)

```diff
-         "--ember-duration": `${(5.5+7*ui%5*.9).toFixed(1)}s`,
-         "--ember-delay": `${(-1.37*ui%8).toFixed(2)}s`
+         "--ember-duration": `${(5.5+7*rt%5*.9).toFixed(1)}s`,
+         "--ember-delay": `${(-1.37*rt%8).toFixed(2)}s`
```

#### 370. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6701` → after: `L6667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6667) · [Before (L6701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6701)

```diff
-       ii.style.setProperty("--part-size", `${Math.floor(Math.max(ei,Math.min(...Wi)))}px`)
+       tt.style.setProperty("--part-size", `${Math.floor(Math.max(kt,Math.min(...Nt)))}px`)
```

#### 371. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6709` → after: `L6675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6675) · [Before (L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6709)

```diff
-       const li = (0, DR.i)(ie, mi.getSnapshot()),
+       const Lt = (0, US.g)(EB, gt.getSnapshot()),
```

#### 372. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6712` → after: `L6678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6678) · [Before (L6712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6712)

```diff
-         } = (0, PR.H)(),
+         } = (0, nS.B)(),
```

#### 373. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6741` → after: `L6707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6707) · [Before (L6741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6741)

```diff
-         Qi = null !== (Ui = null === Xi || void 0 === Xi ? void 0 : Xi.preview.tier) && void 0 !== Ui ? Ui : 0,
+         Wt = null !== (Bt = null === it || void 0 === it ? void 0 : it.preview.tier) && void 0 !== Bt ? Bt : 0,
```

#### 374. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6757-L6760` → after: `L6723-L6726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6723-L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6723-L6726) · [Before (L6757-L6760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6757-L6760)

```diff
-                 "--x0": `${(.15*Wi).toFixed(2)}rem`,
-                 "--y0": `${(.15*mi).toFixed(2)}rem`,
-                 "--x": `${Wi.toFixed(2)}rem`,
-                 "--y": `${mi.toFixed(2)}rem`,
+                 "--x0": `${(.15*Nt).toFixed(2)}rem`,
+                 "--y0": `${(.15*gt).toFixed(2)}rem`,
+                 "--x": `${Nt.toFixed(2)}rem`,
+                 "--y": `${gt.toFixed(2)}rem`,
```

#### 375. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6762-L6763` → after: `L6728-L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6728-L6729) · [Before (L6762-L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6762-L6763)

```diff
-                 "--size": `${Ii.toFixed(2)}rem`,
-                 "--duration": `${Math.round(vi)}ms`,
+                 "--size": `${Dt.toFixed(2)}rem`,
+                 "--duration": `${Math.round(dt)}ms`,
```

#### 376. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6775` → after: `L6741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6741) · [Before (L6775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6775)

```diff
-         ti = null !== di && (0, ZR.jsx)(IR.c, {
+         wt = null !== Zt && (0, MS.jsx)(DS.e, {
```

#### 377. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6808` → after: `L6774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6774) · [Before (L6808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6808)

```diff
-             }), (0, ZR.jsx)(TR.h, {
+             }), (0, MS.jsx)(hS.k, {
```

#### 378. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6836` → after: `L6802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6802) · [Before (L6836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6836)

```diff
-                     children: (0, ZR.jsx)(IR.c, {
+                     children: (0, MS.jsx)(DS.e, {
```

#### 379. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6848` → after: `L6814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6814) · [Before (L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6848)

```diff
-                 "--tier": null === di ? "transparent" : Pi.hb[di.enchantmentTier]
+                 "--tier": null === Zt ? "transparent" : nt.Z[Zt.enchantmentTier]
```

#### 380. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6861` → after: `L6827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6827) · [Before (L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6861)

```diff
-                     children: (0, ZR.jsx)(IR.c, {
+                     children: (0, MS.jsx)(DS.e, {
```

#### 381. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6933` → after: `L6899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6899) · [Before (L6933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6933)

```diff
-               }), (0, ZR.jsxs)(TR.p, {
+               }), (0, MS.jsxs)(hS.n, {
```

#### 382. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6944-L6945` → after: `L6910-L6911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6910-L6911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6910-L6911) · [Before (L6944-L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6944-L6945)

```diff
-                       "--settle-y": `${Ui.f.toFixed(2)}px`,
-                       "--settle-turn": `${(180*Math.atan2(Ui.b,Ui.a)/Math.PI).toFixed(2)}deg`
+                       "--settle-y": `${Bt.f.toFixed(2)}px`,
+                       "--settle-turn": `${(180*Math.atan2(Bt.b,Bt.a)/Math.PI).toFixed(2)}deg`
```

#### 383. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6947` → after: `L6913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6913) · [Before (L6947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6947)

```diff
-                   }(Di.current), CU(), mi.forge(!(0, fu.e)())
+                   }(Ut.current), RB(), gt.forge(!(0, ar.d)())
```

#### 384. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6955-L6956` → after: `L6921-L6922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6921-L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6921-L6922) · [Before (L6955-L6956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6955-L6956)

```diff
-                     children: (0, ZR.jsx)(IR.c, {
-                       itemName: KU.b,
+                     children: (0, MS.jsx)(DS.e, {
+                       itemName: VB.c,
```

#### 385. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7006` → after: `L6972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6972) · [Before (L7006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7006)

```diff
-     var NW = Ui(65813);
+     var CN = Bt(65679);
```

#### 386. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7020` → after: `L6986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6986) · [Before (L7020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7020)

```diff
-           children: (0, ZR.jsx)(IR.c, {
+           children: (0, MS.jsx)(DS.e, {
```

#### 387. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7025` → after: `L6991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6991) · [Before (L7025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7025)

```diff
-           children: (0, SR.e)(Ui)
+           children: (0, xS.f)(Bt)
```

#### 388. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7044` → after: `L7010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7010) · [Before (L7044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7044)

```diff
-       } = (0, PR.H)(), li = function(ii) {
+       } = (0, nS.B)(), Lt = function(tt) {
```

#### 389. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7064` → after: `L7030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7030) · [Before (L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7064)

```diff
-           children: [(0, ZR.jsx)(IR.c, {
+           children: [(0, MS.jsx)(DS.e, {
```

#### 390. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7083` → after: `L7049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7049) · [Before (L7083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7083)

```diff
-           }), (0, ZR.jsx)(TR.e, {
+           }), (0, MS.jsx)(hS.g, {
```
