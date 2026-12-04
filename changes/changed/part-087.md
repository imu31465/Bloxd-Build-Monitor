# Changed — Bundle Modifications Report (Part 087 / 150)

- **Updated at**: `2026-12-05T01:40 JST`
- **Part**: `87 / 150` (**394** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 086](part-086.md) · [Part 088 →](part-088.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/98.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/98.js` (4986 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec)

#### 978. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7954-L7955` → after: `L8033-L8034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8033-L8034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8033-L8034) · [Before (L7954-L7955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L7954-L7955)

```diff
-         if (!ss || null === this.lq.lfs) return void(this.startedSystem && (this.pSystem.stop(), this.startedSystem = !1));
-         const ds = this.lq.lfs,
+         if (!FF || null === this.Nk.LKF) return void(this.startedSystem && (this.pSystem.stop(), this.startedSystem = !1));
+         const cF = this.Nk.LKF,
```

#### 979. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7959-L7960` → after: `L8038-L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8038-L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8038-L8039) · [Before (L7959-L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L7959-L7960)

```diff
-           } = (0, Fs.d)(ds.position, Bs.f[ds.vds].uL, 0, this.boxWidth);
-         (0, Ks.p)(this.pSystem, xs, fs), this.updateParticleSystemColour();
+           } = (0, BF.b)(cF.position, sF.g[cF.McF].aB, 0, this.boxWidth);
+         (0, kF.l)(this.pSystem, IF, KF), this.updateParticleSystemColour();
```

#### 980. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7963` → after: `L8042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8042) · [Before (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L7963)

```diff
-         Gs.x = this.lq.lfs.normal[0] + 1, Gs.y = this.lq.lfs.normal[1] + 1, Gs.z = this.lq.lfs.normal[2] + 1, Ys.x = this.lq.lfs.normal[0] - 1, Ys.y = this.lq.lfs.normal[1] - 1, Ys.z = this.lq.lfs.normal[2] - 1, 0 !== this.lq.lfs.normal[0] ? (Gs.x = this.lq.lfs.normal[0], Ys.x =  … [truncated]
+         AF.x = this.Nk.LKF.normal[0] + 1, AF.y = this.Nk.LKF.normal[1] + 1, AF.z = this.Nk.LKF.normal[2] + 1, uF.x = this.Nk.LKF.normal[0] - 1, uF.y = this.Nk.LKF.normal[1] - 1, uF.z = this.Nk.LKF.normal[2] - 1, 0 !== this.Nk.LKF.normal[0] ? (AF.x = this.Nk.LKF.normal[0], uF.x =  … [truncated]
```

#### 981. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7966` → after: `L8045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8045) · [Before (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L7966)

```diff
-         const ss = this.lq.kF(this.lq.lfs.position);
+         const FF = this.Nk.kS(this.Nk.LKF.position);
```

#### 982. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7968` → after: `L8047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8047) · [Before (L7968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L7968)

```diff
-         const ds = es.getUniqueColoursForParticleSystem(this.lq.lfs.position);
+         const cF = pF.getUniqueColoursForParticleSystem(this.Nk.LKF.position);
```

#### 983. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7978` → after: `L8057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8057) · [Before (L7978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L7978)

```diff
-         ss.addRampGradient(0, (0, Ks.d)(fs));
+         FF.addRampGradient(0, (0, kF.e)(KF));
```

#### 984. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7982` → after: `L8061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8061) · [Before (L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L7982)

```diff
-           ss.addRampGradient(Gs / ds.length - 1e-4, (0, Ks.d)(xs)), ss.addRampGradient(Gs / ds.length, (0, Ks.d)(fs))
+           FF.addRampGradient(AF / cF.length - 1e-4, (0, kF.e)(IF)), FF.addRampGradient(AF / cF.length, (0, kF.e)(KF))
```

#### 985. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7985` → after: `L8064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8064) · [Before (L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L7985)

```diff
-         ss.addRampGradient(1, (0, Ks.d)(Bs))
+         FF.addRampGradient(1, (0, kF.e)(sF))
```

#### 986. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7988-L7990` → after: `L8067-L8069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8067-L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8067-L8069) · [Before (L7988-L7990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L7988-L7990)

```diff
-         const ds = (0, Ns.e)().kF(ss);
-         if (0 !== ds) return rs.c.getAverageColours((0, Ns.d)().getMetaInfo(ds).rootName);
-         console.error(new Error(`getPosColourForParticleSystem called on air block ${JSON.stringify(ss)}`).stack)
+         const cF = (0, GF.h)().kS(FF);
+         if (0 !== cF) return bF.b.getAverageColours((0, GF.d)().getMetaInfo(cF).rootName);
+         console.error(new Error(`getPosColourForParticleSystem called on air block ${JSON.stringify(FF)}`).stack)
```

#### 987. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7999-L8004` → after: `L8078-L8083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8078-L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8078-L8083) · [Before (L7999-L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L7999-L8004)

```diff
-       const ds = ss.CE.v_("sprintParticles", 50);
-       ds.texture = (0, ws.o)(ss.CE.x_(), Rs), ds.blendMode = fs.f.Standard, ds.addColorGradient(0, (0, Ks.j)(213, 237, 255, 1), (0, Ks.j)(109, 170, 238, 1)), ds.addColorGradient(.2, (0, Ks.j)(213, 237, 255, 1), (0, Ks.j)(109, 170, 238, 1)), ds.addColorGradient(1, (0, Ks.j)(213, 2 … [truncated]
-       ds.minLifeTime = .2, ds.maxLifeTime = .4, ds.minEmitPower = 30, ds.maxEmitPower = 50, ds.emitRate = 5, ds.gravity = new Ls.kK(0, -100, 0), ds.minSize = .15, ds.maxSize = .3, ds.addVelocityGradient(0, .075, .15), ds.addVelocityGradient(1, .075, .15), (0, Ks.r)(ss, ds), ds.cr … [truncated]
-       const xs = ss.CE.v_("AJ", 50);
-       xs.texture = (0, ws.o)(ss.CE.x_(), bs), xs.blendMode = fs.f.Standard, xs.addColorGradient(0, (0, Ks.j)(255, 167, 0, 1), (0, Ks.j)(255, 103, 0, 1)), xs.addColorGradient(.2, (0, Ks.j)(255, 167, 0, 1), (0, Ks.j)(255, 103, 0, 1)), xs.addColorGradient(1, (0, Ks.j)(255, 167, 0, 0 … [truncated]
-       xs.minLifeTime = .15, xs.maxLifeTime = .3, xs.minEmitPower = 30, xs.maxEmitPower = 50, xs.emitRate = 5, xs.gravity = new Ls.kK(0, -100, 0), xs.minSize = .15, xs.maxSize = .3, xs.addVelocityGradient(0, .075, .15), xs.addVelocityGradient(1, .075, .15), (0, Ks.r)(ss, xs), xs.c … [truncated]
+       const cF = FF.UG.OE("sprintParticles", 50);
+       cF.texture = (0, QF.u)(FF.UG.vN(), fF), cF.blendMode = KF.g.Standard, cF.addColorGradient(0, (0, kF.i)(213, 237, 255, 1), (0, kF.i)(109, 170, 238, 1)), cF.addColorGradient(.2, (0, kF.i)(213, 237, 255, 1), (0, kF.i)(109, 170, 238, 1)), cF.addColorGradient(1, (0, kF.i)(213, 2 … [truncated]
+       cF.minLifeTime = .2, cF.maxLifeTime = .4, cF.minEmitPower = 30, cF.maxEmitPower = 50, cF.emitRate = 5, cF.gravity = new YF.vY(0, -100, 0), cF.minSize = .15, cF.maxSize = .3, cF.addVelocityGradient(0, .075, .15), cF.addVelocityGradient(1, .075, .15), (0, kF.q)(FF, cF), cF.cr … [truncated]
+       const IF = FF.UG.OE("KA", 50);
+       IF.texture = (0, QF.u)(FF.UG.vN(), eF), IF.blendMode = KF.g.Standard, IF.addColorGradient(0, (0, kF.i)(255, 167, 0, 1), (0, kF.i)(255, 103, 0, 1)), IF.addColorGradient(.2, (0, kF.i)(255, 167, 0, 1), (0, kF.i)(255, 103, 0, 1)), IF.addColorGradient(1, (0, kF.i)(255, 167, 0, 0 … [truncated]
+       IF.minLifeTime = .15, IF.maxLifeTime = .3, IF.minEmitPower = 30, IF.maxEmitPower = 50, IF.emitRate = 5, IF.gravity = new YF.vY(0, -100, 0), IF.minSize = .15, IF.maxSize = .3, IF.addVelocityGradient(0, .075, .15), IF.addVelocityGradient(1, .075, .15), (0, kF.q)(FF, IF), IF.c … [truncated]
```

#### 988. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8026` → after: `L8105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8105) · [Before (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8026)

```diff
-         blendMode: fs.f.Standard
+         blendMode: KF.g.Standard
```

#### 989. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8063` → after: `L8142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8142) · [Before (L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8063)

```diff
-         blendMode: fs.f.Standard
+         blendMode: KF.g.Standard
```

#### 990. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8100` → after: `L8179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8179) · [Before (L8100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8100)

```diff
-         blendMode: fs.f.Standard
+         blendMode: KF.g.Standard
```

#### 991. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8105` → after: `L8184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8184) · [Before (L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8105)

```diff
-         this.pSystem = ss, this.maxLifetimeSecs = ds, this.stopTimeout = null, this.started = !1, this.stopAt = 0, this.UK = !1, ss.manualEmitCount = 0
+         this.pSystem = FF, this.maxLifetimeSecs = cF, this.stopTimeout = null, this.started = !1, this.stopAt = 0, this.lY = !1, FF.manualEmitCount = 0
```

#### 992. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8108` → after: `L8187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8187) · [Before (L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8108)

```diff
-         this.UK || (this.pSystem.manualEmitCount = ss, this.started || (this.pSystem.start(), this.started = !0), this.stopAt = performance.now() + 1e3 * this.maxLifetimeSecs, null === this.stopTimeout && this.scheduleStop(1e3 * this.maxLifetimeSecs))
+         this.lY || (this.pSystem.manualEmitCount = FF, this.started || (this.pSystem.start(), this.started = !0), this.stopAt = performance.now() + 1e3 * this.maxLifetimeSecs, null === this.stopTimeout && this.scheduleStop(1e3 * this.maxLifetimeSecs))
```

#### 993. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8111` → after: `L8190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8190) · [Before (L8111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8111)

```diff
-         this.UK = !0, null !== this.stopTimeout && (clearTimeout(this.stopTimeout), this.stopTimeout = null), this.pSystem.dispose()
+         this.lY = !0, null !== this.stopTimeout && (clearTimeout(this.stopTimeout), this.stopTimeout = null), this.pSystem.dispose()
```

#### 994. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8123` → after: `L8202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8202) · [Before (L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8123)

```diff
-       (0, Ks.r)(ss, ds.pSystem), (0, Ks.q)(ds.pSystem, xs), ds.emitAmount(fs)
+       (0, kF.q)(FF, cF.pSystem), (0, kF.n)(cF.pSystem, IF), cF.emitAmount(KF)
```

#### 995. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8125` → after: `L8204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8204) · [Before (L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8125)

```diff
-     const Zs = (0, Bs.j)("Fat Brown Mushroom");
+     const TF = (0, sF.k)("Fat Brown Mushroom");
```

#### 996. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8129` → after: `L8208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8208) · [Before (L8129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8129)

```diff
-       As(ss, ds === Zs ? Ys.h.BounceBrownMushroom : Ys.h.BounceRedMushroom, xs)
+       XF(FF, cF === TF ? uF.f.BounceBrownMushroom : uF.f.BounceRedMushroom, IF)
```

#### 997. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8133` → after: `L8212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8212) · [Before (L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8133)

```diff
-       const fs = ds === Ys.h.Bunnyhop || ds === Ys.h.JumpPad;
+       const KF = cF === uF.f.Bunnyhop || cF === uF.f.JumpPad;
```

#### 998. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8135-L8136` → after: `L8214-L8215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8214-L8215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8214-L8215) · [Before (L8135-L8136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8135-L8136)

```diff
-       ds === Ys.h.Bunnyhop ? (Bs = [213, 237, 255], Xs = [109, 170, 238]) : ds === Ys.h.BounceRedMushroom ? (Bs = [196, 63, 63], Xs = [148, 53, 53]) : ds === Ys.h.BounceBrownMushroom ? (Bs = [186, 132, 91], Xs = [153, 107, 72]) : ds === Ys.h.BunnyhopBounce ? (Bs = [217, 170, 2],  … [truncated]
-       const rs = ss.uH.JR(ss.I5);
+       cF === uF.f.Bunnyhop ? (sF = [213, 237, 255], iF = [109, 170, 238]) : cF === uF.f.BounceRedMushroom ? (sF = [196, 63, 63], iF = [148, 53, 53]) : cF === uF.f.BounceBrownMushroom ? (sF = [186, 132, 91], iF = [153, 107, 72]) : cF === uF.f.BunnyhopBounce ? (sF = [217, 170, 2],  … [truncated]
+       const bF = FF.dD.VV(FF.lN);
```

#### 999. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8139` → after: `L8218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8218) · [Before (L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8139)

```diff
-         const ss = 1 === xs[1] ? Gs.e.gV - .4 : 0;
+         const FF = 1 === IF[1] ? AF.g.MJ - .4 : 0;
```

#### 1000. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8147` → after: `L8226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8226) · [Before (L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8147)

```diff
-       const Ns = fs ? Hs : vs;
+       const GF = KF ? CF : xF;
```

#### 1001. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8168` → after: `L8247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8247) · [Before (L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8168)

```diff
-         this.lq = ss, this.cfg = xs, this.pool = [], this.currentIndex = 0;
+         this.Nk = FF, this.cfg = IF, this.pool = [], this.currentIndex = 0;
```

#### 1002. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8179` → after: `L8258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8258) · [Before (L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8179)

```diff
-         const Ls = this.lq.camera.JR();
+         const YF = this.Nk.camera.VV();
```

#### 1003. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8181` → after: `L8260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8260) · [Before (L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8181)

```diff
-         const Vs = null !== (xs = ds.hideDist) && void 0 !== xs ? xs : this.cfg.hideDist;
+         const zF = null !== (IF = cF.hideDist) && void 0 !== IF ? IF : this.cfg.hideDist;
```

#### 1004. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8186` → after: `L8265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8265) · [Before (L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8186)

```diff
-         (0, Ks.p)(us, Os, ps), us.minEmitPower = null !== (fs = ds.minEmitPower) && void 0 !== fs ? fs : us.minEmitPower, us.maxEmitPower = null !== (Bs = ds.maxEmitPower) && void 0 !== Bs ? Bs : us.maxEmitPower, us.minSize = null !== (Gs = ds.minSize) && void 0 !== Gs ? Gs : us. … [truncated]
+         (0, kF.l)(tF, SF, VF), tF.minEmitPower = null !== (KF = cF.minEmitPower) && void 0 !== KF ? KF : tF.minEmitPower, tF.maxEmitPower = null !== (sF = cF.maxEmitPower) && void 0 !== sF ? sF : tF.maxEmitPower, tF.minSize = null !== (AF = cF.minSize) && void 0 !== AF ? AF : tF. … [truncated]
```

#### 1005. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8190` → after: `L8269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8269) · [Before (L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8190)

```diff
-           xs = this.lq.CE.v_(`particlePool_${ss}`, 50),
+           IF = this.Nk.UG.OE(`particlePool_${FF}`, 50),
```

#### 1006. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8192` → after: `L8271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8271) · [Before (L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8192)

```diff
-         xs.texture = (0, ws.o)(this.lq.CE.x_(), fs), xs.blendMode = ds.blendMode, xs.minLifeTime = ds.minLifeTime, xs.maxLifeTime = ds.maxLifeTime, xs.minEmitPower = ds.minEmitPower, xs.maxEmitPower = ds.maxEmitPower, xs.minSize = ds.minSize, xs.maxSize = ds.maxSize, xs.gravity = … [truncated]
+         IF.texture = (0, QF.u)(this.Nk.UG.vN(), KF), IF.blendMode = cF.blendMode, IF.minLifeTime = cF.minLifeTime, IF.maxLifeTime = cF.maxLifeTime, IF.minEmitPower = cF.minEmitPower, IF.maxEmitPower = cF.maxEmitPower, IF.minSize = cF.minSize, IF.maxSize = cF.maxSize, IF.gravity = … [truncated]
```

#### 1007. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8194` → after: `L8273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8273) · [Before (L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8194)

```diff
-         this.applyColorGradients(xs, ds.colorGradients), (0, Ks.r)(this.lq, xs), xs.createBoxEmitter(new Ls.kK(Math.min(ds.dir1[0], ds.dir2[0]), Math.min(ds.dir1[1], ds.dir2[1]), Math.min(ds.dir1[2], ds.dir2[2])), new Ls.kK(Math.max(ds.dir1[0], ds.dir2[0]), Math.max(ds.dir1[1], d … [truncated]
+         this.applyColorGradients(IF, cF.colorGradients), (0, kF.q)(this.Nk, IF), IF.createBoxEmitter(new YF.vY(Math.min(cF.dir1[0], cF.dir2[0]), Math.min(cF.dir1[1], cF.dir2[1]), Math.min(cF.dir1[2], cF.dir2[2])), new YF.vY(Math.max(cF.dir1[0], cF.dir2[0]), Math.max(cF.dir1[1], c … [truncated]
```

#### 1008. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8204` → after: `L8283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8283) · [Before (L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8204)

```diff
-             const ds = (0, Ks.j)(Gs.color[0], Gs.color[1], Gs.color[2], 1);
+             const cF = (0, kF.i)(AF.color[0], AF.color[1], AF.color[2], 1);
```

#### 1009. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8208-L8209` → after: `L8287-L8288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8287-L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8287-L8288) · [Before (L8208-L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8208-L8209)

```diff
-             const ds = (0, Ks.j)(Gs.minColor[0], Gs.minColor[1], Gs.minColor[2], null !== (fs = Gs.minColor[3]) && void 0 !== fs ? fs : 1),
-               xs = (0, Ks.j)(Gs.maxColor[0], Gs.maxColor[1], Gs.maxColor[2], null !== (Bs = Gs.maxColor[3]) && void 0 !== Bs ? Bs : 1);
+             const cF = (0, kF.i)(AF.minColor[0], AF.minColor[1], AF.minColor[2], null !== (KF = AF.minColor[3]) && void 0 !== KF ? KF : 1),
+               IF = (0, kF.i)(AF.maxColor[0], AF.maxColor[1], AF.maxColor[2], null !== (sF = AF.maxColor[3]) && void 0 !== sF ? sF : 1);
```

#### 1010. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8215-L8216` → after: `L8294-L8295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8294-L8295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8294-L8295) · [Before (L8215-L8216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8215-L8216)

```diff
-     function as(ss, ds) {
-       if (!(0, Vs.P)(ds.hideDist)) {
+     function lF(FF, cF) {
+       if (!(0, zF.y)(cF.hideDist)) {
```

#### 1011. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8218-L8219` → after: `L8297-L8298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8297-L8298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8297-L8298) · [Before (L8218-L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8218-L8219)

```diff
-         for (let ss = 0; ss < 3; ss++) xs.push((0, Xs.A)(ds.pos1[ss], ds.pos2[ss], .5));
-         const fs = ss.uH.JR(ss.I5),
+         for (let FF = 0; FF < 3; FF++) IF.push((0, iF.w)(cF.pos1[FF], cF.pos2[FF], .5));
+         const KF = FF.dD.VV(FF.lN),
```

#### 1012. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8226` → after: `L8305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8305) · [Before (L8226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8226)

```diff
-   41035: (ss, ds, xs) => {
+   40787: (FF, cF, IF) => {
```

#### 1013. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8230-L8242` → after: `L8309-L8321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8309-L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8309-L8321) · [Before (L8230-L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8230-L8242)

```diff
-     var fs = xs(40434),
-       Bs = xs(41057),
-       Gs = xs(41083),
-       Ys = xs(40522),
-       Xs = xs(41070),
-       rs = xs(41086),
-       Es = xs(5046),
-       qs = xs(41045),
-       Ns = xs(41042),
-       Ks = xs(40505),
-       ws = xs(40422),
-       Ls = xs(40455),
-       Vs = xs(2807);
+     var KF = IF(40239),
+       sF = IF(40807),
+       AF = IF(40827),
+       uF = IF(40337),
+       iF = IF(40816),
+       bF = IF(40833),
+       oF = IF(4970),
+       rF = IF(40796),
+       GF = IF(40789),
+       kF = IF(40321),
+       QF = IF(40225),
+       YF = IF(40261),
+       zF = IF(2707);
```

#### 1014. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8253-L8254` → after: `L8332-L8333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8332-L8333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8332-L8333) · [Before (L8253-L8254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8253-L8254)

```diff
-           ambientLevel: Ns.e.ambient,
-           diffuseLevel: Ns.e.diffuse
+           ambientLevel: GF.b.ambient,
+           diffuseLevel: GF.b.diffuse
```

#### 1015. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8293-L8294` → after: `L8372-L8373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8372-L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8372-L8373) · [Before (L8293-L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8293-L8294)

```diff
-           name: `${es}${Ns}`,
-           Dw: ds,
+           name: `${pF}${GF}`,
+           bB: cF,
```

#### 1016. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8297-L8298` → after: `L8376-L8377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8376-L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8376-L8377) · [Before (L8297-L8298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8297-L8298)

```diff
-         Fs && (0, fs.N)(Rs);
-         const bs = Es.c.getBlockAtlasArr().map((ss => (0, Bs.g)(ss, ds, xs)));
+         BF && (0, KF.K)(fF);
+         const eF = oF.b.getBlockAtlasArr().map((FF => (0, sF.f)(FF, cF, IF)));
```

#### 1017. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8301` → after: `L8380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8380) · [Before (L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8301)

```diff
-               transparencyMode: fs.s.alphaTest,
+               transparencyMode: KF.r.alphaTest,
```

#### 1018. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8315` → after: `L8394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8394) · [Before (L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8315)

```diff
-               transparencyMode: fs.s.alphaBlend
+               transparencyMode: KF.r.alphaBlend
```

#### 1019. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8317` → after: `L8396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8396) · [Before (L8317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8317)

```diff
-           }), is && (0, Ys.d)(Rs, (0, Vs.e)().CE), Os && (0, Ks.d)(Rs, !0), bs.length > 0) {
+           }), JF && (0, uF.c)(fF, (0, zF.h)().UG), SF && (0, kF.d)(fF, !0), eF.length > 0) {
```

#### 1020. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8319-L8321` → after: `L8398-L8400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8398-L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8398-L8400) · [Before (L8319-L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8319-L8321)

```diff
-             urls: Es.c.getBlockAtlasArr(),
-             pixels: Es.c.getBlockAtlasPixels(),
-             layerWidth: Es.c.getBlockAtlasWidth()
+             urls: oF.b.getBlockAtlasArr(),
+             pixels: oF.b.getBlockAtlasPixels(),
+             layerWidth: oF.b.getBlockAtlasWidth()
```

#### 1021. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8323` → after: `L8402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8402) · [Before (L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8323)

```diff
-           (0, fs.w)(Rs, Xs.k, (0, Gs.l)(ss, bs, void 0, this.Vw(), !1))
+           (0, KF.v)(fF, iF.h, (0, AF.g)(FF, eF, void 0, this.Dz(), !1))
```

#### 1022. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8325` → after: `L8404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8404) · [Before (L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8325)

```diff
-         return (0, Ls.i)(Ss), ss[es] = Ss, Ss
+         return (0, YF.t)(MF), FF[pF] = MF, MF
```

#### 1023. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8334` → after: `L8413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8413) · [Before (L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8334)

```diff
-     (0, rs.h)(Fs);
+     (0, bF.n)(BF);
```

#### 1024. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8337` → after: `L8416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8416) · [Before (L8337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8337)

```diff
-   41320: (ss, ds, xs) => {
+   41051: (FF, cF, IF) => {
```

#### 1025. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8340` → after: `L8419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8419) · [Before (L8340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8340)

```diff
-       f: () => ls
+       i: () => HF
```

#### 1026. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8342` → after: `L8421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8421) · [Before (L8342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8342)

```diff
-     var fs = xs(40795);
+     var KF = IF(40567);
```

#### 1027. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8363` → after: `L8442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8442) · [Before (L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8363)

```diff
-     var Ys = xs(40323);
+     var uF = IF(40116);
```

#### 1028. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8391-L8392` → after: `L8470-L8471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8470-L8471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8470-L8471) · [Before (L8391-L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8391-L8392)

```diff
-             fs = Number.isNaN(fs) ? ss : fs, ds += this.childWeights[Bs], xs += this.childWeights[Bs] * ss
-           } return ds > 0 ? xs / ds : Number.isNaN(fs) ? 0 : fs
+             KF = Number.isNaN(KF) ? FF : KF, cF += this.childWeights[sF], IF += this.childWeights[sF] * FF
+           } return cF > 0 ? IF / cF : Number.isNaN(KF) ? 0 : KF
```

#### 1029. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8404` → after: `L8483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8483) · [Before (L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8404)

```diff
-         fs = xs > 0 ? fs / xs : 1 / Bs;
+         KF = IF > 0 ? KF / IF : 1 / sF;
```

#### 1030. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8419` → after: `L8498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8498) · [Before (L8419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8419)

```diff
-           const ss = this.gaitPhase + this.restGap() * (0, Ys.t)(8 * xs, ds);
+           const FF = this.gaitPhase + this.restGap() * (0, uF.r)(8 * IF, cF);
```

#### 1031. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8436` → after: `L8515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8515) · [Before (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8436)

```diff
-         Ys !== (null !== (fs = null === (Bs = this.current) || void 0 === Bs ? void 0 : Bs.state) && void 0 !== fs ? fs : null) && (this.current = null === Ys ? null : this.enter(Ys, Gs)), this.updateWeights(ds, xs)
+         uF !== (null !== (KF = null === (sF = this.current) || void 0 === sF ? void 0 : sF.state) && void 0 !== KF ? KF : null) && (this.current = null === uF ? null : this.enter(uF, AF)), this.updateWeights(cF, IF)
```

#### 1032. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8451` → after: `L8530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8530) · [Before (L8451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8451)

```diff
-           const ss = this.instances.reduce(((ss, ds) => ds !== fs && (ss === fs || ds.weight < ss.weight) ? ds : ss));
+           const FF = this.instances.reduce(((FF, cF) => cF !== KF && (FF === KF || cF.weight < FF.weight) ? cF : FF));
```

#### 1033. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8466` → after: `L8545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8545) · [Before (L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8466)

```diff
-         for (const Ns of this.instances) Ns.weight = Ns === fs ? Ys : Ns.weight * Es, (Ns === fs || Ns.weight > Xs) && (this.instances[qs++] = Ns);
+         for (const GF of this.instances) GF.weight = GF === KF ? uF : GF.weight * oF, (GF === KF || GF.weight > iF) && (this.instances[rF++] = GF);
```

#### 1034. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8473` → after: `L8552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8552) · [Before (L8473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8473)

```diff
-         this.inputs = new Float64Array(fs.g.Count), this.states = [], this.sleptSeconds = 0
+         this.inputs = new Float64Array(KF.i.Count), this.states = [], this.sleptSeconds = 0
```

#### 1035. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8476` → after: `L8555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8555) · [Before (L8476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8476)

```diff
-         for (let xs = 0; xs < fs.g.Count; xs++) this.inputs[xs] = ss[xs];
+         for (let IF = 0; IF < KF.i.Count; IF++) this.inputs[IF] = FF[IF];
```

#### 1036. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8521-L8522` → after: `L8600-L8601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8600-L8601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8600-L8601) · [Before (L8521-L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8521-L8522)

```diff
-     var Fs = xs(40753),
-       is = xs(40800);
+     var BF = IF(40533),
+       JF = IF(40574);
```

#### 1037. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8540` → after: `L8619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8619) · [Before (L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8540)

```diff
-         return null !== (ds = this.indexByLowerName.get(ss.toLowerCase())) && void 0 !== ds ? ds : -1
+         return null !== (cF = this.indexByLowerName.get(FF.toLowerCase())) && void 0 !== cF ? cF : -1
```

#### 1038. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8543-L8544` → after: `L8622-L8623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8622-L8623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8622-L8623) · [Before (L8543-L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8543-L8544)

```diff
-     var us = xs(40764),
-       gs = xs(40772);
+     var tF = IF(40541),
+       RF = IF(40553);
```

#### 1039. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8557` → after: `L8636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8636) · [Before (L8557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8557)

```diff
-         return ss === gs.l.Once && (xs > 0 ? this.elapsed >= fs : this.elapsed > fs)
+         return FF === RF.e.Once && (IF > 0 ? this.elapsed >= KF : this.elapsed > KF)
```

#### 1040. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8588` → after: `L8667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8667) · [Before (L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8588)

```diff
-           xs.elapsed < ds.startDelaySeconds || (xs.weight = xs.fadeInSeconds > 0 ? Math.min(1, xs.weight + ss / xs.fadeInSeconds) : 1, ds.loop === gs.l.Once && xs.weight >= 1 && xs.elapsed >= ds.startDelaySeconds + ds.lengthSeconds - xs.fadeOutSeconds * xs.speed && (xs.stopping = … [truncated]
+           IF.elapsed < cF.startDelaySeconds || (IF.weight = IF.fadeInSeconds > 0 ? Math.min(1, IF.weight + FF / IF.fadeInSeconds) : 1, cF.loop === RF.e.Once && IF.weight >= 1 && IF.elapsed >= cF.startDelaySeconds + cF.lengthSeconds - IF.fadeOutSeconds * IF.speed && (IF.stopping = … [truncated]
```

#### 1041. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8600-L8603` → after: `L8679-L8682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8679-L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8679-L8682) · [Before (L8600-L8603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8600-L8603)

```diff
-     var Ss = xs(40781),
-       bs = xs(40804),
-       Ws = xs(40342),
-       cs = xs(40779);
+     var MF = IF(40560),
+       eF = IF(40583),
+       DF = IF(40135),
+       LF = IF(40556);
```

#### 1042. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8610-L8611` → after: `L8689-L8690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8689-L8690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8689-L8690) · [Before (L8610-L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8610-L8611)

```diff
-         this.pose = new Ws.f(xs), this.accumulator = new Ws.e(xs), this.inputs = new Float64Array(fs.g.Count + ds.filters.length), this.layers = ds.layers.map(((ds, xs) => new Es(ds, ss.layerMasks[xs]))), this.runtimes = ds.pools.map((ss => ({
-           queries: new Float64Array(cs.d.Count),
+         this.pose = new DF.g(IF), this.accumulator = new DF.d(IF), this.inputs = new Float64Array(KF.i.Count + cF.filters.length), this.layers = cF.layers.map(((cF, IF) => new oF(cF, FF.layerMasks[IF]))), this.runtimes = cF.pools.map((FF => ({
+           queries: new Float64Array(LF.g.Count),
```

#### 1043. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8615` → after: `L8694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8694) · [Before (L8615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8615)

```diff
-           return null !== (xs = ss.variables.slots.get(ds.name)) && void 0 !== xs ? xs : -1
+           return null !== (IF = FF.variables.slots.get(cF.name)) && void 0 !== IF ? IF : -1
```

#### 1044. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8631` → after: `L8710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8710) · [Before (L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8631)

```diff
-         this.inputs[ss] = Number.isFinite(ds) ? ds : 0
+         this.inputs[FF] = Number.isFinite(cF) ? cF : 0
```

#### 1045. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8658` → after: `L8737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8737) · [Before (L8658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8658)

```diff
-           Xs = (0, Ss.i)(this.rigged.binding.pools, ss);
+           iF = (0, MF.g)(this.rigged.binding.pools, FF);
```

#### 1046. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8663` → after: `L8742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8742) · [Before (L8663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8663)

```diff
-         } = Xs, qs = ys(xs, 0, 1), Ns = (qs > 0 || 0 === Ys ? rs.startDelaySeconds + qs * rs.lengthSeconds : 0) + ys(Bs, 0, Ts) * Ys, Ks = new es(Hs + rs.id, rs, Es, us.e.Add, null, Gs, Gs, Ys, Ns);
+         } = iF, rF = PF(IF, 0, 1), GF = (rF > 0 || 0 === uF ? bF.startDelaySeconds + rF * bF.lengthSeconds : 0) + PF(sF, 0, qF) * uF, kF = new pF(CF + bF.id, bF, oF, tF.i.Add, null, AF, AF, uF, GF);
```

#### 1047. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8667` → after: `L8746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8746) · [Before (L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8667)

```diff
-         const ds = (0, Ss.i)(this.rigged.binding.pools, ss);
+         const cF = (0, MF.g)(this.rigged.binding.pools, FF);
```

#### 1048. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8671` → after: `L8750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8750) · [Before (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8671)

```diff
-         const ds = (0, Ss.i)(this.rigged.binding.pools, ss);
+         const cF = (0, MF.g)(this.rigged.binding.pools, FF);
```

#### 1049. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8682` → after: `L8761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8761) · [Before (L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8682)

```diff
-         const xs = Math.max(0, Number.isFinite(ss) ? ss : 0);
+         const IF = Math.max(0, Number.isFinite(FF) ? FF : 0);
```

#### 1050. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8689` → after: `L8768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8768) · [Before (L8689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8689)

```diff
-         const Gs = this.travelBacklog * (0, Ys.t)(20, xs);
+         const AF = this.travelBacklog * (0, uF.r)(20, IF);
```

#### 1051. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8697` → after: `L8776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8776) · [Before (L8697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8697)

```diff
-               for (let xs = 0; xs < ss.length; xs++) ds[fs.g.Count + xs] = (0, fs.h)(ss[xs], ds)
+               for (let IF = 0; IF < FF.length; IF++) cF[KF.i.Count + IF] = (0, KF.l)(FF[IF], cF)
```

#### 1052. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8715-L8716` → after: `L8794-L8795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8794-L8795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8794-L8795) · [Before (L8715-L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8715-L8716)

```diff
-               const Bs = (0, fs.h)(ss[xs], ds);
-               if (Math.abs(ds[fs.g.Count + xs] - Bs) > 1e-6 * Math.max(1, Math.abs(Bs))) return !1
+               const sF = (0, KF.l)(FF[IF], cF);
+               if (Math.abs(cF[KF.i.Count + IF] - sF) > 1e-6 * Math.max(1, Math.abs(sF))) return !1
```

#### 1053. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8729-L8730` → after: `L8808-L8809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8808-L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8808-L8809) · [Before (L8729-L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8729-L8730)

```diff
-             Xs = (0, fs.h)(Gs, this.inputs),
-             rs = fs.g.Count + Bs,
+             iF = (0, KF.l)(AF, this.inputs),
+             bF = KF.i.Count + sF,
```

#### 1054. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8733` → after: `L8812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8812) · [Before (L8733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8733)

```diff
-           this.inputs[rs] = ds ? Xs : Es + (Xs - Es) * (0, Ys.t)(qs, ss)
+           this.inputs[bF] = cF ? iF : oF + (iF - oF) * (0, uF.r)(rF, FF)
```

#### 1055. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8741` → after: `L8820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8820) · [Before (L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8741)

```diff
-           (0, fs.j)(Bs, this.inputs, this.ageSeconds, ss, this.travelled);
+           (0, KF.p)(sF, this.inputs, this.ageSeconds, FF, this.travelled);
```

#### 1056. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8770` → after: `L8849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8849) · [Before (L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8770)

```diff
-         rs && this.accumulator.applyTo(this.pose, ss.weight, Gs.mode === us.e.Override), this.accumulator.clear()
+         bF && this.accumulator.applyTo(this.pose, FF.weight, AF.mode === tF.i.Override), this.accumulator.clear()
```

#### 1057. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8803` → after: `L8882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8882) · [Before (L8803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8803)

```diff
-           this.accumulator.applyTo(this.pose, 1, ss.mode === us.e.Override, !0), this.accumulator.clear()
+           this.accumulator.applyTo(this.pose, 1, FF.mode === tF.i.Override, !0), this.accumulator.clear()
```

#### 1058. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8807-L8808` → after: `L8886-L8887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8886-L8887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8886-L8887) · [Before (L8807-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8807-L8808)

```diff
-         ds.queries[cs.d.AnimTime] = xs;
-         const Gs = fs * Math.max(0, (0, bs.c)(ss.blendWeight, ds));
+         cF.queries[LF.g.AnimTime] = IF;
+         const AF = KF * Math.max(0, (0, eF.b)(FF.blendWeight, cF));
```

#### 1059. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8811` → after: `L8890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8890) · [Before (L8811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8811)

```diff
-           rs = ss.loop === gs.l.Loop,
+           bF = FF.loop === RF.e.Loop,
```

#### 1060. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8820` → after: `L8899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8899) · [Before (L8820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8820)

```diff
-             (0, bs.h)(Ns.rotation, xs, rs, ds, qs);
+             (0, eF.j)(GF.rotation, IF, bF, cF, rF);
```

#### 1061. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8824` → after: `L8903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8903) · [Before (L8824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8824)

```diff
-             (0, bs.h)(Ns.position, xs, rs, ds, qs);
+             (0, eF.j)(GF.position, IF, bF, cF, rF);
```

#### 1062. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8828` → after: `L8907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8907) · [Before (L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8828)

```diff
-             (0, bs.h)(Ns.scale, xs, rs, ds, qs);
+             (0, eF.j)(GF.scale, IF, bF, cF, rF);
```

#### 1063. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8839` → after: `L8918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8918) · [Before (L8839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8839)

```diff
-         return xs < 0 ? ss.constant : xs < fs.g.Count ? ds[xs] : this.inputs[xs]
+         return IF < 0 ? FF.constant : IF < KF.i.Count ? cF[IF] : this.inputs[IF]
```

#### 1064. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8853` → after: `L8932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8932) · [Before (L8853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8853)

```diff
-           inputs: [...[...fs.f].map((ss => {
+           inputs: [...[...KF.e].map((FF => {
```

#### 1065. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8862-L8863` → after: `L8941-L8942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8941-L8942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8941-L8942) · [Before (L8862-L8863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8862-L8863)

```diff
-             raw: (0, fs.h)(ss, this.inputs),
-             value: this.inputs[fs.g.Count + ds]
+             raw: (0, KF.l)(FF, this.inputs),
+             value: this.inputs[KF.i.Count + cF]
```

#### 1066. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8893-L8894` → after: `L8972-L8973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8972-L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8972-L8973) · [Before (L8893-L8894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8893-L8894)

```diff
-       const Bs = fs.queries[cs.d.DeltaTime];
-       fs.queries[cs.d.AnimTime] = ds, fs.queries[cs.d.DeltaTime] = xs;
+       const sF = KF.queries[LF.g.DeltaTime];
+       KF.queries[LF.g.AnimTime] = cF, KF.queries[LF.g.DeltaTime] = IF;
```

#### 1067. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8896` → after: `L8975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8975) · [Before (L8896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8896)

```diff
-       return fs.queries[cs.d.DeltaTime] = Bs, Gs
+       return KF.queries[LF.g.DeltaTime] = sF, AF
```

#### 1068. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8902` → after: `L8981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8981) · [Before (L8902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8902)

```diff
-       return Number.isNaN(ss) ? fs : Math.min(xs, Math.max(ds, ss))
+       return Number.isNaN(FF) ? KF : Math.min(IF, Math.max(cF, FF))
```

#### 1069. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8904-L8905` → after: `L8983-L8984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8983-L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8983-L8984) · [Before (L8904-L8905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8904-L8905)

```diff
-     var Zs = xs(40757),
-       Cs = xs(5140);
+     var TF = IF(40536),
+       dF = IF(5059);
```

#### 1070. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8909` → after: `L8988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8988) · [Before (L8909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8909)

```diff
-     function as(ss, ds) {
+     function lF(FF, cF) {
```

#### 1071. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8911` → after: `L8990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8990) · [Before (L8911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8911)

```diff
-         (xs.severity === gs.e.Error ? console.error : console.warn)(`Animation for ${ss}: ${xs.source}: ${xs.message}`)
+         (IF.severity === RF.b.Error ? console.error : console.warn)(`Animation for ${FF}: ${IF.source}: ${IF.message}`)
```

#### 1072. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8916` → after: `L8995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8995) · [Before (L8916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8916)

```diff
-           this.bindings = new Map, this.pack = null, this.drawnWithPlayerRig = () => !1, this.rigged = new WeakMap, this.Rss = 0
+           this.bindings = new Map, this.pack = null, this.drawnWithPlayerRig = () => !1, this.rigged = new WeakMap, this.p_ = 0
```

#### 1073. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8919` → after: `L8998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L8998) · [Before (L8919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8919)

```diff
-           return this.Rss
+           return this.p_
```

#### 1074. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8922` → after: `L9001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9001) · [Before (L8922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8922)

```diff
-           this.Rss++
+           this.p_++
```

#### 1075. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8945` → after: `L9024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9024) · [Before (L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8945)

```diff
-           return [xs, fs].some((xs => null !== xs && new is.c(xs, new ps(ss, ds)).animatesAnyBone))
+           return [IF, KF].some((IF => null !== IF && new JF.b(IF, new VF(FF, cF)).animatesAnyBone))
```

#### 1076. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8971` → after: `L9050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9050) · [Before (L8971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8971)

```diff
-               fs = Array.from(Bs, (ss => null !== ss && void 0 !== ss ? ss : "")), os.set(xs, fs)
+               KF = Array.from(sF, (FF => null !== FF && void 0 !== FF ? FF : "")), OF.set(IF, KF)
```

#### 1077. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8988` → after: `L9067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9067) · [Before (L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8988)

```diff
-             Bs = new is.c(ds, new ps(ss, xs));
+             sF = new JF.b(cF, new VF(FF, IF));
```

#### 1078. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8990` → after: `L9069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9069) · [Before (L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8990)

```diff
-             as(Gs ? `${ss} (texture pack)` : ss, Bs.diagnostics), Gs && !Bs.animatesAnyBone && console.error(`Animation for ${ss} (texture pack): its clips move none of the model's bones (Root alone, the whole model, doesn't count), so it plays its own animation`), fs.set(xs, Bs)
+             lF(AF ? `${FF} (texture pack)` : FF, sF.diagnostics), AF && !sF.animatesAnyBone && console.error(`Animation for ${FF} (texture pack): its clips move none of the model's bones (Root alone, the whole model, doesn't count), so it plays its own animation`), KF.set(IF, sF)
```

#### 1079. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8999-L9002` → after: `L9078-L9081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9078-L9081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9078-L9081) · [Before (L8999-L9002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L8999-L9002)

```diff
-           const ds = (0, Fs.e)(),
-             xs = Zs.h.has(ss) || this.drawnWithPlayerRig(ss),
-             fs = (0, Zs.n)(ds, xs ? zs : ss, []);
-           as(ss, fs.diagnostics);
+           const cF = (0, BF.b)(),
+             IF = TF.d.has(FF) || this.drawnWithPlayerRig(FF),
+             KF = (0, TF.h)(cF, IF ? yF : FF, []);
+           lF(FF, KF.diagnostics);
```

#### 1080. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9005-L9006` → after: `L9084-L9085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9084-L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9084-L9085) · [Before (L9005-L9006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9005-L9006)

```diff
-             const xs = (0, Zs.q)(this.getPack(), ds, ss);
-             as(`${ss} (texture pack)`, xs.diagnostics), Bs = xs.binding
+             const IF = (0, TF.j)(this.getPack(), cF, FF);
+             lF(`${FF} (texture pack)`, IF.diagnostics), sF = IF.binding
```

#### 1081. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9014` → after: `L9093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9093) · [Before (L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9014)

```diff
-           null === this.pack && (this.pack = (0, Zs.u)(null !== null ? null : (0, Cs.d)(), "texturePack"), as("the texture pack", this.pack.diagnostics));
+           null === this.pack && (this.pack = (0, TF.o)(null !== null ? null : (0, dF.c)(), "texturePack"), lF("the texture pack", this.pack.diagnostics));
```

#### 1082. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9020` → after: `L9099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9099) · [Before (L9020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9020)

```diff
-   40745: (ss, ds, xs) => {
+   40524: (FF, cF, IF) => {
```

#### 1083. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9025-L9027` → after: `L9102-L9106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9102-L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9102-L9106) · [Before (L9025-L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9025-L9027)

```diff
-       g: () => qs,
-       h: () => ws,
-       k: () => Ks
+       e: () => zF,
+       i: () => GF,
+       k: () => rF,
+       n: () => QF,
+       o: () => kF
```

#### 1084. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9029-L9033` → after: `L9108-L9112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9108-L9112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9108-L9112) · [Before (L9029-L9033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9029-L9033)

```diff
-     var fs = xs(40753),
-       Bs = xs(40804),
-       Gs = xs(40772),
-       Ys = xs(40323),
-       Xs = xs(40779);
+     var KF = IF(40533),
+       sF = IF(40583),
+       AF = IF(40553),
+       uF = IF(40116),
+       iF = IF(40556);
```

#### 1085. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9042` → after: `L9121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9121) · [Before (L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9042)

```diff
-           null !== ds ? (fs.push(Ys), Bs.push(ds)) : console.warn(`${ss.id} animates ${Ys.name}, which the model has no node for`)
+           null !== cF ? (KF.push(uF), sF.push(cF)) : console.warn(`${FF.id} animates ${uF.name}, which the model has no node for`)
```

#### 1086. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9053` → after: `L9132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9132) · [Before (L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9053)

```diff
-           queries: new Float64Array(Xs.d.Count),
+           queries: new Float64Array(iF.g.Count),
```

#### 1087. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9082-L9083` → after: `L9161-L9162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9161-L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9161-L9162) · [Before (L9082-L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9082-L9083)

```diff
-         xs.queries[Xs.d.AnimTime] = Vs, xs.queries[Xs.d.LifeTime] = ss;
-         const Fs = ds.loop === Gs.l.Loop,
+         IF.queries[iF.g.AnimTime] = zF, IF.queries[iF.g.LifeTime] = FF;
+         const BF = cF.loop === AF.e.Loop,
```

#### 1088. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9091` → after: `L9170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9170) · [Before (L9091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9091)

```diff
-           if (null !== ss && (is ? fs.fill(0) : (0, Bs.h)(ss, Vs, Fs, xs, fs), (0, Ys.m)(qs[Os] + fs[0], qs[Os + 1] + fs[1], qs[Os + 2] + fs[2], this.trigs[Gs], Es), Ns.set(Es, 4 * Gs)), null !== ds) {
+           if (null !== FF && (JF ? KF.fill(0) : (0, sF.j)(FF, zF, BF, IF, KF), (0, uF.k)(rF[SF] + KF[0], rF[SF + 1] + KF[1], rF[SF + 2] + KF[2], this.trigs[AF], oF), GF.set(oF, 4 * AF)), null !== cF) {
```

#### 1089. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9095` → after: `L9174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9174) · [Before (L9095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9095)

```diff
-             is ? fs.fill(0) : (0, Bs.h)(ds, Vs, Fs, xs, fs), Ks[Os] = ss.x + fs[0] * rs, Ks[Os + 1] = ss.y + fs[1] * rs, Ks[Os + 2] = ss.z + fs[2] * rs
+             JF ? KF.fill(0) : (0, sF.j)(cF, zF, BF, IF, KF), kF[SF] = FF.x + KF[0] * bF, kF[SF + 1] = FF.y + KF[1] * bF, kF[SF + 2] = FF.z + KF[2] * bF
```

#### 1090. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9101` → after: `L9180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9180) · [Before (L9101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9101)

```diff
-             is ? fs.fill(1) : (0, Bs.h)(Xs, Vs, Fs, xs, fs), ws[Os] = ss.x * fs[0], ws[Os + 1] = ss.y * fs[1], ws[Os + 2] = ss.z * fs[2]
+             JF ? KF.fill(1) : (0, sF.j)(iF, zF, BF, IF, KF), QF[SF] = FF.x * KF[0], QF[SF + 1] = FF.y * KF[1], QF[SF + 2] = FF.z * KF[2]
```

#### 1091. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9110-L9111` → after: `L9189-L9190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9189-L9190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9189-L9190) · [Before (L9110-L9111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9110-L9111)

```diff
-       } = (0, fs.e)(), Bs = xs.find(ss);
-       return null === Bs ? (console.warn(`Cosmetic clip ${ss} is not a built-in clip`), null) : new Es(Bs, xs.variables.createValues(), ds)
+       } = (0, KF.b)(), sF = IF.find(FF);
+       return null === sF ? (console.warn(`Cosmetic clip ${FF} is not a built-in clip`), null) : new oF(sF, IF.variables.createValues(), cF)
```

#### 1092. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9118` → after: `L9197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9197) · [Before (L9118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9118)

```diff
-         scale: ss.yE.clone()
+         scale: FF.HG.clone()
```

#### 1093. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9132` → after: `L9211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9211) · [Before (L9132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9132)

```diff
-         Xs.rotationQuaternion.set(xs[ss], xs[ss + 1], xs[ss + 2], xs[ss + 3]), Xs.position.set(fs[Ys], fs[Ys + 1], fs[Ys + 2]), Xs.yE.set(Bs[Ys], Bs[Ys + 1], Bs[Ys + 2])
+         iF.rotationQuaternion.set(IF[FF], IF[FF + 1], IF[FF + 2], IF[FF + 3]), iF.position.set(KF[uF], KF[uF + 1], KF[uF + 2]), iF.HG.set(sF[uF], sF[uF + 1], sF[uF + 2])
```

#### 1094. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9155` → after: `L9234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9234) · [Before (L9155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9155)

```diff
-           return null !== (ds = fs.get(ss)) && void 0 !== ds ? ds : null
+           return null !== (cF = KF.get(FF)) && void 0 !== cF ? cF : null
```

#### 1095. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9191` → after: `L9270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9270) · [Before (L9191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9191)

```diff
-   41356: (ss, ds, xs) => {
+   41097: (FF, cF, IF) => {
```

#### 1096. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9193` → after: `L9272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9272) · [Before (L9193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9193)

```diff
-       c: () => rs
+       d: () => bF
```

#### 1097. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9195-L9196` → after: `L9274-L9275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9274-L9275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9274-L9275) · [Before (L9195-L9196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9195-L9196)

```diff
-     var fs = xs(40271),
-       Bs = xs(40264);
+     var KF = IF(40068),
+       sF = IF(40065);
```

#### 1098. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9199` → after: `L9278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9278) · [Before (L9199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9199)

```diff
-       Xs = new fs.kK;
+       iF = new KF.vY;
```

#### 1099. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9203` → after: `L9282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9282) · [Before (L9203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9203)

```diff
-       const Es = ss.uH.getState(ds, "animator");
+       const oF = FF.dD.getState(cF, "animator");
```

#### 1100. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9207` → after: `L9286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9286) · [Before (L9207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9207)

```diff
-         Y_: Ns
+         Xw: GF
```

#### 1101. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9210` → after: `L9289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9289) · [Before (L9210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9210)

```diff
-       const Ks = null !== (rs = Es.getDrawnNode(Gs)) && void 0 !== rs ? rs : Es.getDrawnNode(Ys);
+       const kF = null !== (bF = oF.getDrawnNode(AF)) && void 0 !== bF ? bF : oF.getDrawnNode(uF);
```

#### 1102. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9213` → after: `L9292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9292) · [Before (L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9213)

```diff
-       null !== ws && (fs.kK.TransformNormalFromFloatsToRef(Ks.currentPosX, Ks.currentPosY, Ks.currentPosZ, qs.getNodeWorldMatrix(Ns, ws), Xs), xs[0] += Xs.x, xs[1] += Xs.y, xs[2] += Xs.z)
+       null !== QF && (KF.vY.TransformNormalFromFloatsToRef(kF.currentPosX, kF.currentPosY, kF.currentPosZ, rF.getNodeWorldMatrix(GF, QF), iF), IF[0] += iF.x, IF[1] += iF.y, IF[2] += iF.z)
```

#### 1103. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9216` → after: `L9295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9295) · [Before (L9216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9216)

```diff
-   41091: (ss, ds, xs) => {
+   40837: (FF, cF, IF) => {
```

#### 1104. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9219-L9220` → after: `L9298-L9299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9298-L9299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9298-L9299) · [Before (L9219-L9220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9219-L9220)

```diff
-       e: () => Xs,
-       h: () => Ys
+       f: () => iF,
+       j: () => uF
```

#### 1105. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9222-L9223` → after: `L9301-L9302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9301-L9302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9301-L9302) · [Before (L9222-L9223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9222-L9223)

```diff
-     var fs = xs(5046),
-       Bs = xs(41035);
+     var KF = IF(4970),
+       sF = IF(40787);
```

#### 1106. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9227` → after: `L9306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9306) · [Before (L9227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9227)

```diff
-       return fs.c.getImagesPerAtlas().length > 1 && Bs.b.Vw()
+       return KF.b.getImagesPerAtlas().length > 1 && sF.b.Dz()
```

#### 1107. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9232` → after: `L9311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9311) · [Before (L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9232)

```diff
-       return xs ? Bs : (ss + Bs) / fs.c.getImagesPerAtlas()[0]
+       return IF ? sF : (FF + sF) / KF.b.getImagesPerAtlas()[0]
```

#### 1108. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9235` → after: `L9314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9314) · [Before (L9235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9235)

```diff
-   41121: (ss, ds, xs) => {
+   40868: (FF, cF, IF) => {
```

#### 1109. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9240-L9241` → after: `L9317-L9320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9317-L9320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9317-L9320) · [Before (L9240-L9241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9240-L9241)

```diff
-       k: () => ks,
-       l: () => As
+       i: () => dF,
+       g: () => TF,
+       m: () => nF,
+       o: () => XF
```

#### 1110. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9243-L9257` → after: `L9322-L9336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9322-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9322-L9336) · [Before (L9243-L9257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9243-L9257)

```diff
-     var fs = xs(40271),
-       Bs = xs(5860),
-       Gs = xs(11351),
-       Ys = xs(744),
-       Xs = xs(40380),
-       rs = xs(40455),
-       Es = xs(41142),
-       qs = xs(40434),
-       Ns = xs(41064),
-       Ks = xs(41139),
-       ws = xs(5090),
-       Ls = xs(41124),
-       Vs = xs(40375),
-       Fs = xs(5046),
-       is = xs(5051);
+     var KF = IF(40068),
+       sF = IF(5791),
+       AF = IF(11284),
+       uF = IF(741),
+       iF = IF(40173),
+       bF = IF(40261),
+       oF = IF(40889),
+       rF = IF(40239),
+       GF = IF(40813),
+       kF = IF(40885),
+       QF = IF(5021),
+       YF = IF(40872),
+       zF = IF(40169),
+       BF = IF(4970),
+       JF = IF(4973);
```

#### 1111. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9275` → after: `L9354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9354) · [Before (L9275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9275)

```diff
-               const fs = [...null !== (ds = ss.extensionsUsed) && void 0 !== ds ? ds : [], ...null !== (xs = ss.extensionsRequired) && void 0 !== xs ? xs : []];
+               const KF = [...null !== (cF = FF.extensionsUsed) && void 0 !== cF ? cF : [], ...null !== (IF = FF.extensionsRequired) && void 0 !== IF ? IF : []];
```

#### 1112. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9278-L9279` → after: `L9357-L9358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9357-L9358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9357-L9358) · [Before (L9278-L9279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9278-L9279)

```diff
-           const ws = null !== (ds = Ns.materials) && void 0 !== ds ? ds : [],
-             Ls = null !== (xs = Ns.meshes) && void 0 !== xs ? xs : [];
+           const QF = null !== (cF = GF.materials) && void 0 !== cF ? cF : [],
+             YF = null !== (IF = GF.meshes) && void 0 !== IF ? IF : [];
```

#### 1113. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9281` → after: `L9360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9360) · [Before (L9281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9281)

```diff
-           const Vs = null !== (fs = Ls[0].primitives) && void 0 !== fs ? fs : [];
+           const zF = null !== (KF = YF[0].primitives) && void 0 !== KF ? KF : [];
```

#### 1114. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9285` → after: `L9364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9364) · [Before (L9285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9285)

```diff
-               const xs = null !== (ds = ss.nodes) && void 0 !== ds ? ds : [];
+               const IF = null !== (cF = FF.nodes) && void 0 !== cF ? cF : [];
```

#### 1115. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9289` → after: `L9368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9368) · [Before (L9289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9289)

```diff
-             is = null !== (Bs = Fs.pbrMetallicRoughness) && void 0 !== Bs ? Bs : {},
+             JF = null !== (sF = BF.pbrMetallicRoughness) && void 0 !== sF ? sF : {},
```

#### 1116. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9293` → after: `L9372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9372) · [Before (L9293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9293)

```diff
-           return JSON.stringify([Os, ps, null !== (Gs = is.baseColorFactor) && void 0 !== Gs ? Gs : [1, 1, 1, 1], null !== (Ys = Fs.emissiveFactor) && void 0 !== Ys ? Ys : [0, 0, 0], null !== (Xs = Fs.doubleSided) && void 0 !== Xs && Xs, null !== (rs = Fs.alphaMode) && void 0 !== … [truncated]
+           return JSON.stringify([SF, VF, null !== (AF = JF.baseColorFactor) && void 0 !== AF ? AF : [1, 1, 1, 1], null !== (uF = BF.emissiveFactor) && void 0 !== uF ? uF : [0, 0, 0], null !== (iF = BF.doubleSided) && void 0 !== iF && iF, null !== (bF = BF.alphaMode) && void 0 !== … [truncated]
```

#### 1117. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9322` → after: `L9401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9401) · [Before (L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9322)

```diff
-         if ("extensions" === ds && Object.keys(null !== xs && void 0 !== xs ? xs : {}).some((ss => !Rs.has(ss))) || bs(xs)) return !0
+         if ("extensions" === cF && Object.keys(null !== IF && void 0 !== IF ? IF : {}).some((FF => !fF.has(FF))) || eF(IF)) return !0
```

#### 1118. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9334` → after: `L9413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9413) · [Before (L9334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9334)

```diff
-       const Vs = null !== (Ys = Ls.byteOffset) && void 0 !== Ys ? Ys : 0,
+       const zF = null !== (uF = YF.byteOffset) && void 0 !== uF ? uF : 0,
```

#### 1119. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9340` → after: `L9419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9419) · [Before (L9340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9340)

```diff
-       return [(ps = ds.subarray(Vs, Vs + Fs), `${cs(ps,2166136261).toString(16)}-${cs(ps,1867293075).toString(16)}-${ps.length}`), ws.mimeType, null !== (Xs = xs.texCoord) && void 0 !== Xs ? Xs : 0, null !== (rs = is.wrapS) && void 0 !== rs ? rs : gs, null !== (Es = is.wrapT) &&  … [truncated]
+       return [(VF = cF.subarray(zF, zF + BF), `${LF(VF,2166136261).toString(16)}-${LF(VF,1867293075).toString(16)}-${VF.length}`), QF.mimeType, null !== (iF = IF.texCoord) && void 0 !== iF ? iF : 0, null !== (bF = JF.wrapS) && void 0 !== bF ? bF : RF, null !== (oF = JF.wrapT) &&  … [truncated]
```

#### 1120. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9348-L9351` → after: `L9427-L9430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9427-L9430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9427-L9430) · [Before (L9348-L9351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9348-L9351)

```diff
-     var Hs = xs(41131),
-       vs = xs(40469),
-       Us = xs(40422),
-       Ts = xs(2807);
+     var CF = IF(40876),
+       xF = IF(40286),
+       aF = IF(40225),
+       qF = IF(2707);
```

#### 1121. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9356` → after: `L9435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9435) · [Before (L9356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9356)

```diff
-       return ys * (null !== (ds = ss.modelScale) && void 0 !== ds ? ds : 1)
+       return PF * (null !== (cF = FF.modelScale) && void 0 !== cF ? cF : 1)
```

#### 1122. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9365` → after: `L9444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9444) · [Before (L9365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9365)

```diff
-       } = null !== (ds = ss.customModelInfo) && void 0 !== ds ? ds : {}, rs = null !== (xs = null === (fs = ss.model) || void 0 === fs ? void 0 : fs.split("|")) && void 0 !== xs ? xs : [], Es = rs.includes("rotatable") && Bs.f.includes(rs[0]), qs = Es || "CustomModel" === rs[0];
+       } = null !== (cF = FF.customModelInfo) && void 0 !== cF ? cF : {}, bF = null !== (IF = null === (KF = FF.model) || void 0 === KF ? void 0 : KF.split("|")) && void 0 !== IF ? IF : [], oF = bF.includes("rotatable") && sF.f.includes(bF[0]), rF = oF || "CustomModel" === bF[0];
```

#### 1123. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9368-L9370` → after: `L9447-L9449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9447-L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9447-L9449) · [Before (L9368-L9370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9368-L9370)

```diff
-         yOffset: qs ? Gs : 0,
-         yRotation: Es ? Ys : 0,
-         xRotation: Es ? Xs : 0
+         yOffset: rF ? AF : 0,
+         yRotation: oF ? uF : 0,
+         xRotation: oF ? iF : 0
```

#### 1124. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9375-L9376` → after: `L9454-L9455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9454-L9455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9454-L9455) · [Before (L9375-L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9375-L9376)

```diff
-       const ds = Gs.f[ss.meta.rootName];
-       return (0, Ys.P)(ss.blockModel) || ss.blockModel === ds.blockModel ? ds : ss
+       const cF = AF.g[FF.meta.rootName];
+       return (0, uF.y)(FF.blockModel) || FF.blockModel === cF.blockModel ? cF : FF
```

#### 1125. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9379` → after: `L9458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9458) · [Before (L9379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9379)

```diff
-       as = new Map,
+       lF = new Map,
```

#### 1126. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9403-L9404` → after: `L9482-L9483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9482-L9483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9482-L9483) · [Before (L9403-L9404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9403-L9404)

```diff
-         emissiveColor: null !== (ds = null === (xs = ss.emissiveColor) || void 0 === xs ? void 0 : xs.join(",")) && void 0 !== ds ? ds : "",
-         textureAnimation: ss.textureAnimation ? `${ss.textureAnimation.frames}x${ss.textureAnimation.animationInterval}` : ""
+         emissiveColor: null !== (cF = null === (IF = FF.emissiveColor) || void 0 === IF ? void 0 : IF.join(",")) && void 0 !== cF ? cF : "",
+         textureAnimation: FF.textureAnimation ? `${FF.textureAnimation.frames}x${FF.textureAnimation.animationInterval}` : ""
```

#### 1127. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9415` → after: `L9494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9494) · [Before (L9415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9415)

```diff
-       if (Fs.c.getModelOverride(ds)) return null;
+       if (BF.b.getModelOverride(cF)) return null;
```

#### 1128. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9419` → after: `L9498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9498) · [Before (L9419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9419)

```diff
-         const xs = (0, ws.k)(Fs.c.getModel(ss, is.g.BLOCK).url);
+         const IF = (0, QF.k)(BF.b.getModel(FF, JF.c.BLOCK).url);
```

#### 1129. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9428` → after: `L9507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9507) · [Before (L9428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9428)

```diff
-       return null === fs ? null : `${fs}|${ms(xs)}`
+       return null === KF ? null : `${KF}|${UF(IF)}`
```

#### 1130. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9432` → after: `L9511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9511) · [Before (L9432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9432)

```diff
-       if ((0, Ls.b)(ss), !ds.blockModel) throw new Error(`"${ds.name}" has a GLB model type ("${ds.model}") but no blockModel`);
+       if ((0, YF.d)(FF), !cF.blockModel) throw new Error(`"${cF.name}" has a GLB model type ("${cF.model}") but no blockModel`);
```

#### 1131. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9462` → after: `L9541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9541) · [Before (L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9462)

```diff
-         ws = null === Ys ? void 0 : as.get(Ys),
+         QF = null === uF ? void 0 : lF.get(uF),
```

#### 1132. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9470-L9473` → after: `L9549-L9552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9549-L9552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9549-L9552) · [Before (L9470-L9473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9470-L9473)

```diff
-           await Fs.c.requiredAssetsAreGenerated();
-           const Ls = Fs.c.getModelOverride(Gs) ? void 0 : ws.textureAnimation,
-             Os = Fs.c.getModel(Gs, is.g.BLOCK).url,
-             ps = () => Fs.c.getModelOverride(Gs) ? {
+           await BF.b.requiredAssetsAreGenerated();
+           const YF = BF.b.getModelOverride(AF) ? void 0 : QF.textureAnimation,
+             SF = BF.b.getModel(AF, JF.c.BLOCK).url,
+             VF = () => BF.b.getModelOverride(AF) ? {
```

#### 1133. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9476` → after: `L9555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9555) · [Before (L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9476)

```diff
-                 rootUrl: Fs.c.getModel(Gs, is.g.BLOCK, !0).url
+                 rootUrl: BF.b.getModel(AF, JF.c.BLOCK, !0).url
```

#### 1134. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9480` → after: `L9559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9559) · [Before (L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9480)

```diff
-           const gs = await (0, vs.j)("", ss, Os, ps, (async ds => {
+           const RF = await (0, xF.k)("", FF, SF, VF, (async cF => {
```

#### 1135. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9495-L9496` → after: `L9574-L9575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9574-L9575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9574-L9575) · [Before (L9495-L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9495-L9496)

```diff
-                   name: `${Gs}BlockModelMeshMat`,
-                   Dw: ss,
+                   name: `${AF}BlockModelMeshMat`,
+                   bB: FF,
```

#### 1136. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9505` → after: `L9584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9584) · [Before (L9505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9505)

```diff
-                     fillMode: 0 === fs.primitive.mode ? Xs.b.PointListDrawMode : Xs.b.TriangleFillMode
+                     fillMode: 0 === KF.primitive.mode ? iF.e.PointListDrawMode : iF.e.TriangleFillMode
```

#### 1137. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9508` → after: `L9587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9587) · [Before (L9508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9508)

```diff
-                     (0, qs.w)(ss, Ns.c, (0, Ns.i)(Ls.frames, Ls.animationInterval))
+                     (0, rF.v)(FF, GF.c, (0, GF.g)(YF.frames, YF.animationInterval))
```

#### 1138. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9515` → after: `L9594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9594) · [Before (L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9515)

```diff
-             const Ks = (await Promise.allSettled([ds.decodeGeometries(), Es && (0, rs.o)(Es)])).find((ss => "rejected" === ss.status));
+             const kF = (await Promise.allSettled([cF.decodeGeometries(), oF && (0, bF.F)(oF)])).find((FF => "rejected" === FF.status));
```

#### 1139. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9525` → after: `L9604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9604) · [Before (L9525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9525)

```diff
-           if (!us) throw new Error(`"${Gs}" imported no renderable mesh`);
+           if (!tF) throw new Error(`"${AF}" imported no renderable mesh`);
```

#### 1140. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9529` → after: `L9608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9608) · [Before (L9529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9529)

```diff
-           } = us, Ss = null !== (Bs = us.material) && void 0 !== Bs ? Bs : await xs, bs = (0, Vs.r)(gs, es);
+           } = tF, MF = null !== (sF = tF.material) && void 0 !== sF ? sF : await IF, eF = (0, zF.p)(RF, pF);
```

#### 1141. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9532` → after: `L9611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9611) · [Before (L9532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9532)

```diff
-           (0, Ks.m)(bs, gs.worldMatrix(es, !0, Ys.scale), !0);
+           (0, kF.i)(eF, RF.worldMatrix(pF, !0, uF.scale), !0);
```

#### 1142. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9541` → after: `L9620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9620) · [Before (L9541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9541)

```diff
-           Ws.isIdentity() || (0, Ks.m)(bs, Ws.m, !0);
+           DF.isIdentity() || (0, kF.i)(eF, DF.m, !0);
```

#### 1143. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9543-L9545` → after: `L9622-L9624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9622-L9624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9622-L9624) · [Before (L9543-L9545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9543-L9545)

```diff
-           ws.unlit || Rs || (bs.named.color = (0, Vs.n)(bs.positions.length / 3, Vs.c, bs.named.color));
-           const cs = (0, Es.q)((0, Ts.e)().CE, `${Gs}blockGlbMesh`, bs);
-           return cs.sideOrientation = Xs.b.ClockWiseSideOrientation, cs.rotationQuaternion = es.part ? null : fs.Quaternion.Identity(), cs.hasVertexAlpha = !es.primitive.draco && (0, Hs.g)(es.primitive), cs.material = Ss, cs.jL = !1, cs
+           QF.unlit || fF || (eF.named.color = (0, zF.l)(eF.positions.length / 3, zF.d, eF.named.color));
+           const LF = (0, oF.r)((0, qF.h)().UG, `${AF}blockGlbMesh`, eF);
+           return LF.sideOrientation = iF.e.ClockWiseSideOrientation, LF.rotationQuaternion = pF.part ? null : KF.Quaternion.Identity(), LF.hasVertexAlpha = !pF.primitive.draco && (0, CF.g)(pF.primitive), LF.material = MF, LF.rB = !1, LF
```

#### 1144. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9551` → after: `L9630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9630) · [Before (L9551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9551)

```diff
-         ss.catch((() => {})), as.set(Ys, ss)
+         FF.catch((() => {})), lF.set(uF, FF)
```

#### 1145. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9554` → after: `L9633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9633) · [Before (L9554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9554)

```diff
-         zs.delete(Bs), ls.delete(Bs), ps && as.delete(Ys)
+         yF.delete(sF), HF.delete(sF), VF && lF.delete(uF)
```

#### 1146. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9564` → after: `L9643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9643) · [Before (L9564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9564)

```diff
-   41124: (ss, ds, xs) => {
+   40872: (FF, cF, IF) => {
```

#### 1147. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9566` → after: `L9645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9645) · [Before (L9566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9566)

```diff
-       b: () => fs
+       d: () => KF
```

#### 1148. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9571` → after: `L9650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9650) · [Before (L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9571)

```diff
-   41170: (ss, ds, xs) => {
+   40909: (FF, cF, IF) => {
```

#### 1149. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9573` → after: `L9652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9652) · [Before (L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9573)

```diff
-       d: () => Bs
+       b: () => sF
```

#### 1150. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9575` → after: `L9654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9654) · [Before (L9575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9575)

```diff
-     var fs = xs(40586);
+     var KF = IF(40398);
```

#### 1151. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9580` → after: `L9659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9659) · [Before (L9580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9580)

```diff
-         Xs = (0, fs.f)(ds);
+         iF = (0, KF.d)(cF);
```

#### 1152. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9592` → after: `L9671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9671) · [Before (L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9592)

```diff
-   41300: (ss, ds, xs) => {
+   41031: (FF, cF, IF) => {
```

#### 1153. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9595-L9596` → after: `L9674-L9675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9674-L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9674-L9675) · [Before (L9595-L9596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9595-L9596)

```diff
-       g: () => rs,
-       j: () => qs
+       f: () => bF,
+       g: () => rF
```

#### 1154. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9598-L9601` → after: `L9677-L9680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9677-L9680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9677-L9680) · [Before (L9598-L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9598-L9601)

```diff
-     var fs = xs(40586),
-       Bs = xs(40546),
-       Gs = xs(40375),
-       Ys = xs(41298);
+     var KF = IF(40398),
+       sF = IF(40360),
+       AF = IF(40169),
+       uF = IF(41029);
```

#### 1155. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9605-L9610` → after: `L9684-L9689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9684-L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9684-L9689) · [Before (L9605-L9610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9605-L9610)

```diff
-       const Ys = ss.CE.Oqs[xs];
-       Ys.dW(!0);
-       const rs = ss.pE.bss(ss.kF(ds)),
-         Es = (0, fs.f)(rs),
-         qs = ds.map(((ds, xs) => ds + (Es[xs] + Es[xs + 3]) / 2 - ss.fN[xs]));
-       Ys.yE.set(Es[3] - Es[0], Es[4] - Es[1], Es[5] - Es[2]);
+       const uF = FF.UG.wrF[IF];
+       uF.pR(!0);
+       const bF = FF.DG.M_(FF.kS(cF)),
+         oF = (0, KF.d)(bF),
+         rF = cF.map(((cF, IF) => cF + (oF[IF] + oF[IF + 3]) / 2 - FF.rQ[IF]));
+       uF.HG.set(oF[3] - oF[0], oF[4] - oF[1], oF[5] - oF[2]);
```

#### 1156. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9618-L9620` → after: `L9697-L9699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9697-L9699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9697-L9699) · [Before (L9618-L9620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9618-L9620)

```diff
-             Gs = fs ? Ys.yE.y : Bs ? Ys.yE.z : Ys.yE.x,
-             Xs = fs ? Ys.yE.z : Bs ? Ys.yE.x : Ys.yE.y;
-           return .5 + (ss - .5) * (ds % 2 === 0 ? Gs : Xs)
+             AF = KF ? uF.HG.y : sF ? uF.HG.z : uF.HG.x,
+             iF = KF ? uF.HG.z : sF ? uF.HG.x : uF.HG.y;
+           return .5 + (FF - .5) * (cF % 2 === 0 ? AF : iF)
```

#### 1157. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9624` → after: `L9703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9703) · [Before (L9624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9624)

```diff
-       })), (0, Bs.s)(Ys, qs[0], qs[1], qs[2]), Ys
+       })), (0, sF.r)(uF, rF[0], rF[1], rF[2]), uF
```

#### 1158. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9631-L9633` → after: `L9710-L9712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9710-L9712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9710-L9712) · [Before (L9631-L9633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9631-L9633)

```diff
-       const fs = Ys.m,
-         Bs = Ys.u / ds,
-         Gs = Ys.u / xs,
+       const KF = uF.k,
+         sF = uF.v / cF,
+         AF = uF.v / IF,
```

#### 1159. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9640` → after: `L9719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9719) · [Before (L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9640)

```diff
-   40264: (ss, ds, xs) => {
+   40065: (FF, cF, IF) => {
```

#### 1160. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9648-L9653` → after: `L9727-L9732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9727-L9732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9727-L9732) · [Before (L9648-L9653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9648-L9653)

```diff
-     var fs = xs(456),
-       Bs = xs(2304),
-       Gs = xs(40330),
-       Ys = xs(40344),
-       Xs = xs(40271),
-       rs = xs(40323);
+     var KF = IF(450),
+       sF = IF(2240),
+       AF = IF(40123),
+       uF = IF(40141),
+       iF = IF(40068),
+       bF = IF(40116);
```

#### 1161. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9720` → after: `L9799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9799) · [Before (L9720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9720)

```diff
-           } = qs, Ks = Ns.currentAnimationType, Ls = null !== Ks && Ks !== Gs.f.Movement;
+           } = rF, kF = GF.currentAnimationType, YF = null !== kF && kF !== AF.e.Movement;
```

#### 1162. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9744` → after: `L9823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9823) · [Before (L9744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9744)

```diff
-         gs || (0, rs.m)(Ys[0] + ws, Ys[1] + Fs, Ys[2] + ps, ss.eulerTrig, is);
+         RF || (0, bF.k)(uF[0] + QF, uF[1] + BF, uF[2] + VF, FF.eulerTrig, JF);
```

#### 1163. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9751` → after: `L9830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9830) · [Before (L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9751)

```diff
-             Os[0] = -Ks[0], Os[1] = -Ks[1], Os[2] = -Ks[2], Os[3] = Ks[3], ss.takeoverRotation.set([ds.x, ds.y, ds.z, ds.w]), (0, rs.i)(Os, ss.takeoverRotation, ss.takeoverRotation), ss.takeoverPosition.set([Gs.currentPosX, Gs.currentPosY, Gs.currentPosZ]);
+             SF[0] = -kF[0], SF[1] = -kF[1], SF[2] = -kF[2], SF[3] = kF[3], FF.takeoverRotation.set([cF.x, cF.y, cF.z, cF.w]), (0, bF.j)(SF, FF.takeoverRotation, FF.takeoverRotation), FF.takeoverPosition.set([AF.currentPosX, AF.currentPosY, AF.currentPosZ]);
```

#### 1164. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9755` → after: `L9834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9834) · [Before (L9755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9755)

```diff
-           if (ss.takeover += (1 - ss.takeover) * (0, rs.t)(12, Bs), ss.takeover > .999) ss.takeover = 1;
+           if (FF.takeover += (1 - FF.takeover) * (0, bF.r)(12, sF), FF.takeover > .999) FF.takeover = 1;
```

#### 1165. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9778` → after: `L9857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9857) · [Before (L9778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9778)

```diff
-           (0, rs.i)(Ks, is, is);
+           (0, bF.j)(kF, JF, JF);
```

#### 1166. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9795` → after: `L9874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9874) · [Before (L9795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9795)

```diff
-         return (fs[0] !== ds.baseRotX || fs[1] !== ds.baseRotY || fs[2] !== ds.baseRotZ) && (fs[0] = ds.baseRotX, fs[1] = ds.baseRotY, fs[2] = ds.baseRotZ, Xs.Quaternion.RotationYawPitchRollToRef(ds.baseRotY, ds.baseRotX, ds.baseRotZ, ps), xs[0] = ps.x, xs[1] = ps.y, xs[2] = ps.z … [truncated]
+         return (KF[0] !== cF.baseRotX || KF[1] !== cF.baseRotY || KF[2] !== cF.baseRotZ) && (KF[0] = cF.baseRotX, KF[1] = cF.baseRotY, KF[2] = cF.baseRotZ, iF.Quaternion.RotationYawPitchRollToRef(cF.baseRotY, cF.baseRotX, cF.baseRotZ, VF), IF[0] = VF.x, IF[1] = VF.y, IF[2] = VF.z … [truncated]
```

#### 1167. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9820-L9821` → after: `L9899-L9900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9899-L9900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9899-L9900) · [Before (L9820-L9821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9820-L9821)

```diff
-         const [Ys, Xs, rs] = fs.e.eulerYXZFromQuaternion(Gs.thinNode.rotationQuat);
-         Gs.currentRotX = fs.e.computeShortestRotation(Gs.baseRotX, Ys), Gs.currentRotY = fs.e.computeShortestRotation(Gs.baseRotY, Xs), Gs.currentRotZ = fs.e.computeShortestRotation(Gs.baseRotZ, rs), Bs ? (ss.heldForClip = !0, Gs.rotX = Gs.currentRotX, Gs.rotY = Gs.currentRotY, G … [truncated]
+         const [uF, iF, bF] = KF.d.eulerYXZFromQuaternion(AF.thinNode.rotationQuat);
+         AF.currentRotX = KF.d.computeShortestRotation(AF.baseRotX, uF), AF.currentRotY = KF.d.computeShortestRotation(AF.baseRotY, iF), AF.currentRotZ = KF.d.computeShortestRotation(AF.baseRotZ, bF), sF ? (FF.heldForClip = !0, AF.rotX = AF.currentRotX, AF.rotY = AF.currentRotY, A … [truncated]
```

#### 1168. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9842` → after: `L9921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9921) · [Before (L9842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9842)

```diff
-     var Ss = xs(40334);
+     var MF = IF(40131);
```

#### 1169. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9846` → after: `L9925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9925) · [Before (L9846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9846)

```diff
-       const Gs = ss.CE.B_,
+       const AF = FF.UG.Jw,
```

#### 1170. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9848` → after: `L9927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9927) · [Before (L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9848)

```diff
-           I5: Ys
+           lN: uF
```

#### 1171. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9850` → after: `L9929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9929) · [Before (L9850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9850)

```diff
-       return Gs.has(xs) && Gs.getCulledForEntity(xs, ds) && ds !== Ys && (null === (fs = ss.uH.wBs(ds)) || void 0 === fs ? void 0 : fs.SK) !== Ys && (null === (Bs = ss.uH.wBs(Ys)) || void 0 === Bs ? void 0 : Bs.SK) !== ds
+       return AF.has(IF) && AF.getCulledForEntity(IF, cF) && cF !== uF && (null === (KF = FF.dD.sAF(cF)) || void 0 === KF ? void 0 : KF.qY) !== uF && (null === (sF = FF.dD.sAF(uF)) || void 0 === sF ? void 0 : sF.qY) !== cF
```

#### 1172. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9854` → after: `L9933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9933) · [Before (L9854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9854)

```diff
-         this.e_ = void 0, this.lq = void 0, this.thinInstMgr = void 0, this.Y_ = null, this.zBs = null, this.paused = !1, this.pausedDt = 0, this.idle = !1, this.manualRotationEpoch = 0, this.rigPose = null, this.rigFrame = 0, this.writeRigNodePosition = ss => {
+         this.TE = void 0, this.Nk = void 0, this.thinInstMgr = void 0, this.Xw = null, this.PAF = null, this.paused = !1, this.pausedDt = 0, this.idle = !1, this.manualRotationEpoch = 0, this.rigPose = null, this.rigFrame = 0, this.writeRigNodePosition = FF => {
```

#### 1173. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9864` → after: `L9943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9943) · [Before (L9864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9864)

```diff
-           eJ: Bs
+           oF: sF
```

#### 1174. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9866` → after: `L9945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9945) · [Before (L9866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9866)

```diff
-         Bs && this.updateNodeAnimations(Bs, ds, Gs.b.Start)
+         sF && this.updateNodeAnimations(sF, cF, AF.c.Start)
```

#### 1175. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9873` → after: `L9952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9952) · [Before (L9873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9873)

```diff
-           eJ: fs
+           oF: KF
```

#### 1176. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9875` → after: `L9954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9954) · [Before (L9875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9875)

```diff
-         ds.reset(), fs && this.updateNodeAnimations(fs, ss, Gs.b.Stop)
+         cF.reset(), KF && this.updateNodeAnimations(KF, FF, AF.c.Stop)
```

#### 1177. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9885` → after: `L9964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9964) · [Before (L9885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9885)

```diff
-         (null === (ds = this.rigPose) || void 0 === ds ? void 0 : ds.controller) !== ss && (null === (xs = this.rigPose) || void 0 === xs || xs.releaseAll(this.thinInstMgr, this.Y_), this.rigPose = null === ss ? null : new gs(ss, ((ss, ds) => this.getRigNodeTransform(ss, ds)), (( … [truncated]
+         (null === (cF = this.rigPose) || void 0 === cF ? void 0 : cF.controller) !== FF && (null === (IF = this.rigPose) || void 0 === IF || IF.releaseAll(this.thinInstMgr, this.Xw), this.rigPose = null === FF ? null : new RF(FF, ((FF, cF) => this.getRigNodeTransform(FF, cF)), (( … [truncated]
```

#### 1178. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9891` → after: `L9970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9970) · [Before (L9891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9891)

```diff
-         return null !== (ss = null === (ds = this.rigPose) || void 0 === ds ? void 0 : ds.controller) && void 0 !== ss ? ss : null
+         return null !== (FF = null === (cF = this.rigPose) || void 0 === cF ? void 0 : cF.controller) && void 0 !== FF ? FF : null
```

#### 1179. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9895` → after: `L9974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9974) · [Before (L9895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9895)

```diff
-         return null !== (ds = this.nodeTransforms[this.getAliasedNodeName(ss)]) && void 0 !== ds ? ds : null
+         return null !== (cF = this.nodeTransforms[this.getAliasedNodeName(FF)]) && void 0 !== cF ? cF : null
```

#### 1180. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9899-L9900` → after: `L9978-L9979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9978-L9979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9978-L9979) · [Before (L9899-L9900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9899-L9900)

```diff
-           if (this.thinInstMgr.getNamedNodeOrNull(this.Y_, Zs) !== ds) return null;
-           const ss = `${Zs}#${ds}`;
+           if (this.thinInstMgr.getNamedNodeOrNull(this.Xw, TF) !== cF) return null;
+           const FF = `${TF}#${cF}`;
```

#### 1181. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9903-L9904` → after: `L9982-L9983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9982-L9983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9982-L9983) · [Before (L9903-L9904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9903-L9904)

```diff
-         const xs = this.getOrCreateTransformIfNodeExists(ds === Cs ? Zs : ss);
-         return (null === xs || void 0 === xs ? void 0 : xs.thinNodeIndex) === ds ? xs : null
+         const IF = this.getOrCreateTransformIfNodeExists(cF === dF ? TF : FF);
+         return (null === IF || void 0 === IF ? void 0 : IF.thinNodeIndex) === cF ? IF : null
```

#### 1182. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9907` → after: `L9986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9986) · [Before (L9907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9907)

```diff
-         if (this.thinInstMgr.has(this.Y_))
+         if (this.thinInstMgr.has(this.Xw))
```

#### 1183. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9919` → after: `L9998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L9998) · [Before (L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9919)

```diff
-             xs || this.thinInstMgr.setNodePosition(this.Y_, ds, fs, Bs, Gs), this.thinInstMgr.setNodeRotationEuler(this.Y_, ds, Ys, Xs, rs), ws(ss, this.thinInstMgr, this.Y_)
+             IF || this.thinInstMgr.setNodePosition(this.Xw, cF, KF, sF, AF), this.thinInstMgr.setNodeRotationEuler(this.Xw, cF, uF, iF, bF), QF(FF, this.thinInstMgr, this.Xw)
```

#### 1184. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9936` → after: `L10015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10015) · [Before (L9936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9936)

```diff
-         null !== Bs && void 0 !== Bs && Bs.scaleBase ? (Bs.scaleBase = [ds, xs, fs], Ks(Bs, this.thinInstMgr, this.Y_)) : this.thinInstMgr.setNodeScale(this.Y_, ss, ds, xs, fs)
+         null !== sF && void 0 !== sF && sF.scaleBase ? (sF.scaleBase = [cF, IF, KF], kF(sF, this.thinInstMgr, this.Xw)) : this.thinInstMgr.setNodeScale(this.Xw, FF, cF, IF, KF)
```

#### 1185. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9941` → after: `L10020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10020) · [Before (L9941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9941)

```diff
-           if (!this.zBs.aBs) return;
+           if (!this.PAF.TAF) return;
```

#### 1186. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9945-L9946` → after: `L10024-L10025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10024-L10025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10024-L10025) · [Before (L9945-L9946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9945-L9946)

```diff
-         if (!this.zBs.aBs) return;
-         const fs = Bs.e.lerpWeight(Us * (ss + this.pausedDt)),
+         if (!this.PAF.TAF) return;
+         const KF = sF.b.lerpWeight(aF * (FF + this.pausedDt)),
```

#### 1187. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9949` → after: `L10028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10028) · [Before (L9949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9949)

```diff
-         null !== Gs && (this.rigFrame++, Ys = Gs.apply((ss + this.pausedDt) / 1e3, this.rigFrame, this.thinInstMgr, this.Y_, this.writeRigNodePosition, ds)), this.paused = !1, this.pausedDt = 0;
+         null !== AF && (this.rigFrame++, uF = AF.apply((FF + this.pausedDt) / 1e3, this.rigFrame, this.thinInstMgr, this.Xw, this.writeRigNodePosition, cF)), this.paused = !1, this.pausedDt = 0;
```

#### 1188. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9953` → after: `L10032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10032) · [Before (L9953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9953)

```diff
-           if (!Bs.thinNode.aBs) {
+           if (!sF.thinNode.TAF) {
```

#### 1189. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9960` → after: `L10039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10039) · [Before (L9960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9960)

```diff
-           null !== ss && 0 !== ss.rotation.length ? this.renderNodeAnimatedRotation(Bs, fs) : Bs.isRotDirty && this.flushNodeRotation(Bs, fs), null !== ss && 0 !== ss.position.length ? this.renderNodeAnimatedPosition(Bs, fs) : Bs.isPosDirty && this.flushNodePosition(Bs, fs), null … [truncated]
+           null !== FF && 0 !== FF.rotation.length ? this.renderNodeAnimatedRotation(sF, KF) : sF.isRotDirty && this.flushNodeRotation(sF, KF), null !== FF && 0 !== FF.position.length ? this.renderNodeAnimatedPosition(sF, KF) : sF.isPosDirty && this.flushNodePosition(sF, KF), null … [truncated]
```

#### 1190. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9974` → after: `L10053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10053) · [Before (L9974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9974)

```diff
-           if (fs.zE(ss), !fs.hasCurrentAnimationFinished()) {
+           if (KF.mG(FF), !KF.hasCurrentAnimationFinished()) {
```

#### 1191. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9979` → after: `L10058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10058) · [Before (L9979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9979)

```diff
-           Bs.gJ !== Gs.m.LoopOnLastFrame ? (this.snapNodesToFinalKeyframes(Bs, xs), this.stopAnimation(xs)) : (fs.rewindPastLoops(), this.rewindNodeAnimationTimelines(Bs, xs), ds = !0)
+           sF.bF !== AF.l.LoopOnLastFrame ? (this.snapNodesToFinalKeyframes(sF, IF), this.stopAnimation(IF)) : (KF.rewindPastLoops(), this.rewindNodeAnimationTimelines(sF, IF), cF = !0)
```

#### 1192. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9985` → after: `L10064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10064) · [Before (L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9985)

```diff
-           eJ: xs
+           oF: IF
```

#### 1193. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9995` → after: `L10074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10074) · [Before (L9995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L9995)

```diff
-           eJ: xs
+           oF: IF
```

#### 1194. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10017` → after: `L10096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10096) · [Before (L10017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10017)

```diff
-               ss[0] = ds[0], ss[1] = ds[1], ss[2] = ds[2], Ks(Bs, this.thinInstMgr, this.Y_)
+               FF[0] = cF[0], FF[1] = cF[1], FF[2] = cF[2], kF(sF, this.thinInstMgr, this.Xw)
```

#### 1195. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10023` → after: `L10102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10102) · [Before (L10023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10023)

```diff
-           xs = ds ? Zs : this.getAliasedNodeName(ss);
+           IF = cF ? TF : this.getAliasedNodeName(FF);
```

#### 1196. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10027` → after: `L10106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10106) · [Before (L10027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10027)

```diff
-         const Bs = ds ? Cs : this.thinInstMgr.getNamedNodeOrNull(this.Y_, xs);
+         const sF = cF ? dF : this.thinInstMgr.getNamedNodeOrNull(this.Xw, IF);
```

#### 1197. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10039` → after: `L10118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10118) · [Before (L10039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10039)

```diff
-             return [Ys, null === fs ? null : null !== (ds = null === Xs || void 0 === Xs || null === (xs = Xs.eJ) || void 0 === xs ? void 0 : xs[fs]) && void 0 !== ds ? ds : null]
+             return [uF, null === KF ? null : null !== (cF = null === iF || void 0 === iF || null === (IF = iF.oF) || void 0 === IF ? void 0 : IF[KF]) && void 0 !== cF ? cF : null]
```

#### 1198. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10041` → after: `L10120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10120) · [Before (L10041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10041)

```diff
-           Ys = this.thinInstMgr.dGs(this.Y_, ds),
+           uF = this.thinInstMgr.NAF(this.Xw, cF),
```

#### 1199. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10047` → after: `L10126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10126) · [Before (L10047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10047)

```diff
-           restRotation: this.thinInstMgr.getRestRotation(this.Y_, ds),
+           restRotation: this.thinInstMgr.getRestRotation(this.Xw, cF),
```

#### 1200. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10083` → after: `L10162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10162) · [Before (L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10083)

```diff
-         return null !== (ds = null === (xs = this.nodeNameAliases) || void 0 === xs ? void 0 : xs[ss]) && void 0 !== ds ? ds : ss
+         return null !== (cF = null === (IF = this.nodeNameAliases) || void 0 === IF ? void 0 : IF[FF]) && void 0 !== cF ? cF : FF
```

#### 1201. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10089` → after: `L10168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10168) · [Before (L10089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10089)

```diff
-           null !== Ys && (Ys.animationByType[ds] = xs === Gs.b.Start && null !== (fs = ss[Bs]) && void 0 !== fs ? fs : null, this.updateCurrentNodeAnimation(Ys), Ys.currentAnimationType === ds && (Ys.rotAnimationIndex = 0, Ys.posAnimationIndex = 0, Ys.scaleAnimationIndex = 0))
+           null !== uF && (uF.animationByType[cF] = IF === AF.c.Start && null !== (KF = FF[sF]) && void 0 !== KF ? KF : null, this.updateCurrentNodeAnimation(uF), uF.currentAnimationType === cF && (uF.rotAnimationIndex = 0, uF.posAnimationIndex = 0, uF.scaleAnimationIndex = 0))
```

#### 1202. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10114` → after: `L10193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10193) · [Before (L10114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10114)

```diff
-         const xs = as[ds],
+         const IF = lF[cF],
```

#### 1203. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10130` → after: `L10209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10209) · [Before (L10130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10130)

```diff
-             Es = Ys.cJ,
+             oF = uF.YF,
```

#### 1204. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10132-L10134` → after: `L10211-L10213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10211-L10213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10211-L10213) · [Before (L10132-L10134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10132-L10134)

```diff
-             Ns = Ys.WJ;
-           switch (Ys.bJ) {
-             case Gs.j.Linear: {
+             GF = uF.QF;
+           switch (uF.kF) {
+             case AF.h.Linear: {
```

#### 1205. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10144` → after: `L10223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10223) · [Before (L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10144)

```diff
-             case Gs.j.CatmullRomSpline: {
+             case AF.h.CatmullRomSpline: {
```

#### 1206. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10158-L10160` → after: `L10237-L10239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10237-L10239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10237-L10239) · [Before (L10158-L10160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10158-L10160)

```diff
-                   vJ: Ys,
-                   UJ: Xs
-                 } = Es[Gs], qs = Number.isFinite(Ys) ? Ys : 0, Ns = Number.isFinite(Xs) ? Xs : 0;
+                   BF: uF,
+                   JF: iF
+                 } = oF[AF], rF = Number.isFinite(uF) ? uF : 0, GF = Number.isFinite(iF) ? iF : 0;
```

#### 1207. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10166-L10167` → after: `L10245-L10246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10245-L10246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10245-L10246) · [Before (L10166-L10167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10166-L10167)

```diff
-               const ss = Ys.bJ;
-               throw new Error(`Unimplemented lerp mode: ${ss}`)
+               const FF = uF.kF;
+               throw new Error(`Unimplemented lerp mode: ${FF}`)
```

#### 1208. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10190-L10192` → after: `L10269-L10271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10269-L10271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10269-L10271) · [Before (L10190-L10192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10190-L10192)

```diff
-         const Ys = null !== ds ? fs.e.computeShortestRotation(ss.currentRotX, ds) : 0,
-           Xs = null !== xs ? fs.e.computeShortestRotation(ss.currentRotY, xs) : 0,
-           rs = null !== Bs ? fs.e.computeShortestRotation(ss.currentRotZ, Bs) : 0,
+         const uF = null !== cF ? KF.d.computeShortestRotation(FF.currentRotX, cF) : 0,
+           iF = null !== IF ? KF.d.computeShortestRotation(FF.currentRotY, IF) : 0,
+           bF = null !== sF ? KF.d.computeShortestRotation(FF.currentRotZ, sF) : 0,
```

#### 1209. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10215` → after: `L10294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10294) · [Before (L10215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10215)

```diff
-         this.thinInstMgr.setNodeRotationEuler(this.Y_, ds, xs + Gs, fs + Ys, Bs + Xs)
+         this.thinInstMgr.setNodeRotationEuler(this.Xw, cF, IF + AF, KF + uF, sF + iF)
```

#### 1210. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10222` → after: `L10301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10301) · [Before (L10222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10222)

```diff
-         this.thinInstMgr.setNodePosition(this.Y_, ss.thinNodeIndex, ds, xs, fs)
+         this.thinInstMgr.setNodePosition(this.Xw, FF.thinNodeIndex, cF, IF, KF)
```

#### 1211. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10226-L10228` → after: `L10305-L10307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10305-L10307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10305-L10307) · [Before (L10226-L10228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10226-L10228)

```diff
-           lq: ds,
-           e_: xs
-         } = this, fs = void 0 === ds || void 0 === xs ? void 0 : ds.uH.RJs(xs);
+           Nk: cF,
+           TE: IF
+         } = this, KF = void 0 === cF || void 0 === IF ? void 0 : cF.dD.YsF(IF);
```

#### 1212. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10230` → after: `L10309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10309) · [Before (L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10230)

```diff
-         const Bs = ds.uH.gjs(xs).Pjs,
+         const sF = cF.dD.fFF(IF).ZFF,
```

#### 1213. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10243` → after: `L10322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10322) · [Before (L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10243)

```diff
-         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.FJ = 1
+         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.KF = 1
```

#### 1214. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10246` → after: `L10325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10325) · [Before (L10246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10246)

```diff
-         this.currentAnimationScript = ss, this.elapsedAnimationTimeMs = ds * ss.uJ, this.elapsedAnimationTimeFraction = ds, this.FJ = xs
+         this.currentAnimationScript = FF, this.elapsedAnimationTimeMs = cF * FF.iF, this.elapsedAnimationTimeFraction = cF, this.KF = IF
```

#### 1215. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10249` → after: `L10328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10328) · [Before (L10249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10249)

```diff
-         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.FJ = 1
+         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.KF = 1
```

#### 1216. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10258` → after: `L10337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10337) · [Before (L10258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10258)

```diff
-         this.FJ = ss
+         this.KF = FF
```

#### 1217. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10263-L10264` → after: `L10342-L10343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10342-L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10342-L10343) · [Before (L10263-L10264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10263-L10264)

```diff
-           uJ: ds,
-           gJ: xs
+           iF: cF,
+           bF: IF
```

#### 1218. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10266` → after: `L10345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10345) · [Before (L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10266)

```diff
-         this.elapsedAnimationTimeMs += ss * this.FJ, this.elapsedAnimationTimeFraction = this.elapsedAnimationTimeMs / ds, this.elapsedAnimationTimeFraction >= 1 && xs !== Gs.m.LoopOnLastFrame && (this.elapsedAnimationTimeMs = ds, this.elapsedAnimationTimeFraction = 1)
+         this.elapsedAnimationTimeMs += FF * this.KF, this.elapsedAnimationTimeFraction = this.elapsedAnimationTimeMs / cF, this.elapsedAnimationTimeFraction >= 1 && IF !== AF.l.LoopOnLastFrame && (this.elapsedAnimationTimeMs = cF, this.elapsedAnimationTimeFraction = 1)
```

#### 1219. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10270` → after: `L10349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10349) · [Before (L10270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10270)

```diff
-           uJ: ss
+           iF: FF
```

#### 1220. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10276` → after: `L10355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10355) · [Before (L10276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10276)

```diff
-         return this.elapsedAnimationTimeFraction >= 1 && (null === (ss = this.currentAnimationScript) || void 0 === ss ? void 0 : ss.gJ) !== Gs.m.HoldOnLastFrame
+         return this.elapsedAnimationTimeFraction >= 1 && (null === (FF = this.currentAnimationScript) || void 0 === FF ? void 0 : FF.bF) !== AF.l.HoldOnLastFrame
```

#### 1221. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10285` → after: `L10364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10364) · [Before (L10285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10285)

```diff
-         pH: function(ds, xs) {
+         PD: function(cF, IF) {
```

#### 1222. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10287` → after: `L10366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10366) · [Before (L10287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10287)

```diff
-           xs.lq = ss, xs.thinInstMgr = ss.CE.B_, xs.nodeNameAliases = null !== (fs = null === (Bs = (0, Ys.e)(xs.modelLifeformType)) || void 0 === Bs ? void 0 : Bs.nodeNameAliases) && void 0 !== fs ? fs : null, (0, Ss.c)(ss).animations.restore(ds, xs)
+           IF.Nk = FF, IF.thinInstMgr = FF.UG.Jw, IF.nodeNameAliases = null !== (KF = null === (sF = (0, uF.e)(IF.modelLifeformType)) || void 0 === sF ? void 0 : sF.nodeNameAliases) && void 0 !== KF ? KF : null, (0, MF.e)(FF).animations.restore(cF, IF)
```

#### 1223. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10289` → after: `L10368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10368) · [Before (L10289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10289)

```diff
-         rD: function(ss, ds) {
+         jU: function(FF, cF) {
```

#### 1224. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10292` → after: `L10371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10371) · [Before (L10292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10292)

```diff
-         UH: function(ds, xs) {
+         lD: function(cF, IF) {
```

#### 1225. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10296-L10298` → after: `L10375-L10377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10375-L10377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10375-L10377) · [Before (L10296-L10298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10296-L10298)

```diff
-               Y_: xs
-             } = Bs, Gs = null !== xs && bs(ss, Bs.e_, xs);
-             Gs ? Bs.renderPaused(ds) : Bs.render(ds), null === (fs = ss.uH.getState(Bs.e_, "genericLifeform")) || void 0 === fs || fs.followLimbs(Gs)
+               Xw: IF
+             } = sF, AF = null !== IF && eF(FF, sF.TE, IF);
+             AF ? sF.renderPaused(cF) : sF.render(cF), null === (KF = FF.dD.getState(sF.TE, "genericLifeform")) || void 0 === KF || KF.followLimbs(AF)
```

#### 1226. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10310` → after: `L10389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10389) · [Before (L10310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10310)

```diff
-       as = {
+       lF = {
```

#### 1227. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10316` → after: `L10395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10395) · [Before (L10316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10316)

```diff
-   41639: (ss, ds, xs) => {
+   41375: (FF, cF, IF) => {
```

#### 1228. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10325` → after: `L10404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10404) · [Before (L10325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10325)

```diff
-     var fs = xs(467),
+     var KF = IF(462),
```

#### 1229. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10327-L10333` → after: `L10406-L10412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10406-L10412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10406-L10412) · [Before (L10327-L10333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10327-L10333)

```diff
-       Gs = xs(41338),
-       Ys = xs(40387),
-       Xs = xs(40699),
-       rs = xs(41611),
-       Es = xs(40511);
-     const qs = new Ys.b(1, 0, 0, .5),
-       Ns = new Ys.b(0, 0, 0, 0),
+       AF = IF(41082),
+       uF = IF(40175),
+       iF = IF(40489),
+       bF = IF(41344),
+       oF = IF(40324);
+     const rF = new uF.c(1, 0, 0, .5),
+       GF = new uF.c(0, 0, 0, 0),
```

#### 1230. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10339-L10340` → after: `L10418-L10419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10418-L10419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10418-L10419) · [Before (L10339-L10340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10339-L10340)

```diff
-       const Gs = null !== ss && void 0 !== ss ? ss : Bs().create();
-       return Bs().max(Gs, null !== ds && void 0 !== ds ? ds : Bs().ZERO, null !== xs && void 0 !== xs ? xs : Bs().ZERO), Bs().max(Gs, Gs, null !== fs && void 0 !== fs ? fs : Bs().ZERO), Bs().scale(Gs, Gs, Ks), Gs
+       const AF = null !== FF && void 0 !== FF ? FF : sF().create();
+       return sF().max(AF, null !== cF && void 0 !== cF ? cF : sF().ZERO, null !== IF && void 0 !== IF ? IF : sF().ZERO), sF().max(AF, AF, null !== KF && void 0 !== KF ? KF : sF().ZERO), sF().scale(AF, AF, kF), AF
```

#### 1231. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10345` → after: `L10424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10424) · [Before (L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10345)

```diff
-       const Gs = null === (Bs = ss.uH.jBs(ds)) || void 0 === Bs ? void 0 : Bs._heldLightTintFloor;
+       const AF = null === (sF = FF.dD.msF(cF)) || void 0 === sF ? void 0 : sF._heldLightTintFloor;
```

#### 1232. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10351` → after: `L10430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10430) · [Before (L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10351)

```diff
-         this.lifeformType = null, this.Y_ = null, this.zBs = null, this.lastHurtTime = -1 / 0, this.overlayColourOverride = null, this.isReplayLocalPlayer = !1, this._hurtOverlaySet = !1, this._defaultOverlayColour = Ns, this._lightLevels = Xs.e.slice(), this._transformPaused = ! … [truncated]
+         this.lifeformType = null, this.Xw = null, this.PAF = null, this.lastHurtTime = -1 / 0, this.overlayColourOverride = null, this.isReplayLocalPlayer = !1, this._hurtOverlaySet = !1, this._defaultOverlayColour = GF, this._lightLevels = iF.d.slice(), this._transformPaused = ! … [truncated]
```

#### 1233. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10354` → after: `L10433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10433) · [Before (L10354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10354)

```diff
-         this.zBs.aBs && (this._transformPaused = ss, ss || Gs.b[this.lifeformType].meshApi.updateTransform(this.e_, this.Y_))
+         this.PAF.TAF && (this._transformPaused = FF, FF || AF.b[this.lifeformType].meshApi.updateTransform(this.TE, this.Xw))
```

#### 1234. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10367-L10368` → after: `L10446-L10447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10446-L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10446-L10447) · [Before (L10367-L10368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10367-L10368)

```diff
-         UH: function(ds, xs) {
-           const fs = ss.Zk - 300;
+         lD: function(cF, IF) {
+           const KF = FF.UH - 300;
```

#### 1235. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10371-L10374` → after: `L10450-L10453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10450-L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10450-L10453) · [Before (L10371-L10374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10371-L10374)

```diff
-               Y_: ds,
-               zBs: xs
-             } = Ys, Xs = xs.aBs;
-             if (!Xs && Ys.e_ !== ss.I5 && !Ys.isReplayLocalPlayer) continue;
+               Xw: cF,
+               PAF: IF
+             } = uF, iF = IF.TAF;
+             if (!iF && uF.TE !== FF.lN && !uF.isReplayLocalPlayer) continue;
```

#### 1236. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10379-L10380` → after: `L10458-L10459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10458-L10459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10458-L10459) · [Before (L10379-L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10379-L10380)

```diff
-                 xs = null !== (Bs = Ys.overlayColourOverride) && void 0 !== Bs ? Bs : Ns;
-               Ys._hurtOverlaySet !== ss ? (Ks.updateMeshOverlayColour(ds, ss ? qs : xs), Ys._hurtOverlaySet = ss, Ys._defaultOverlayColour = xs) : xs !== Ys._defaultOverlayColour && (Ys._defaultOverlayColour = xs, ss || Ks.updateMeshOverlayColour(ds, xs))
+                 IF = null !== (sF = uF.overlayColourOverride) && void 0 !== sF ? sF : GF;
+               uF._hurtOverlaySet !== FF ? (kF.updateMeshOverlayColour(cF, FF ? rF : IF), uF._hurtOverlaySet = FF, uF._defaultOverlayColour = IF) : IF !== uF._defaultOverlayColour && (uF._defaultOverlayColour = IF, FF || kF.updateMeshOverlayColour(cF, IF))
```

#### 1237. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10382` → after: `L10461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10461) · [Before (L10382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10382)

```diff
-             if (ss.CE.Pw) {
+             if (FF.UG.IB) {
```

#### 1238. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10384-L10386` → after: `L10463-L10465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10463-L10465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10463-L10465) · [Before (L10384-L10386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10384-L10386)

```diff
-                 fs = (0, rs.k)(ss, Ys.e_),
-                 Bs = Vs(ss, Ys.e_, fs, Fs);
-               (0, Es.Z)(xs[0], xs[1], xs[2], xs[3], Bs) && (xs.set(Bs), Ks.updateMeshLightLevels(ds, xs))
+                 KF = (0, bF.m)(FF, uF.TE),
+                 sF = zF(FF, uF.TE, KF, BF);
+               (0, oF.ab)(IF[0], IF[1], IF[2], IF[3], sF) && (IF.set(sF), kF.updateMeshLightLevels(cF, IF))
```

#### 1239. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10393` → after: `L10472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10472) · [Before (L10393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10393)

```diff
-   41401: (ss, ds, xs) => {
+   41139: (FF, cF, IF) => {
```

#### 1240. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10400` → after: `L10479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10479) · [Before (L10400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10400)

```diff
-     var fs = xs(467),
+     var KF = IF(462),
```

#### 1241. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10402-L10404` → after: `L10481-L10483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10481-L10483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10481-L10483) · [Before (L10402-L10404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10402-L10404)

```diff
-       Gs = xs(41027),
-       Ys = xs(5881),
-       Xs = xs(2793);
+       AF = IF(40780),
+       uF = IF(5801),
+       iF = IF(2694);
```

#### 1242. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10407` → after: `L10486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10486) · [Before (L10407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10407)

```diff
-         this.zoomXYOffsetLerpFactor = .2, this.lq = void 0, this.lq = ss
+         this.zoomXYOffsetLerpFactor = .2, this.Nk = void 0, this.Nk = FF
```

#### 1243. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10413` → after: `L10492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10492) · [Before (L10413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10413)

```diff
-         const ss = this.lq.CE.Lds().Vds;
+         const FF = this.Nk.UG.rcF().GcF;
```

#### 1244. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10417` → after: `L10496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10496) · [Before (L10417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10417)

```diff
-         const ss = this.lq.CE.Lds().Vds;
+         const FF = this.Nk.UG.rcF().GcF;
```

#### 1245. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10454` → after: `L10533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10533) · [Before (L10454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10454)

```diff
-           if (ss.zoom >= this.lq.camera.ejs) return void this._adjustTowardsZoomLevel(ss)
+           if (FF.zoom >= this.Nk.camera.MFF) return void this._adjustTowardsZoomLevel(FF)
```

#### 1246. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10461` → after: `L10540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10540) · [Before (L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10461)

```diff
-         const fs = this.lq.bloxd.hjs(this.lq.I5),
+         const KF = this.Nk.bloxd.NFF(this.Nk.lN),
```

#### 1247. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10468-L10481` → after: `L10547-L10560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10547-L10560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10547-L10560) · [Before (L10468-L10481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10468-L10481)

```diff
-           Xs = this.lq.CE.Lds().Vds;
-         Math.abs(Xs[0] - Bs) < 1e-4 ? Ys.x = Bs : Ys.x = Xs[0] + (Bs - Xs[0]) * this.zoomXYOffsetLerpFactor, Math.abs(Xs[1] - Gs) < 1e-4 ? Ys.y = Gs : Ys.y = Xs[1] + (Gs - Xs[1]) * this.zoomXYOffsetLerpFactor, Xs[0] = Ys.x, Xs[1] = Ys.y, this.lq.camera.targetX = Ys.x, this.lq.cam … [truncated]
-       }
-     }
-     var qs = xs(41260),
-       Ns = xs(456),
-       Ks = xs(19),
-       ws = xs(2807),
-       Ls = xs(41407),
-       Vs = xs(41634),
-       Fs = xs(40271),
-       is = xs(40546),
-       Os = xs(41631),
-       ps = xs(40323);
+           iF = this.Nk.UG.rcF().GcF;
+         Math.abs(iF[0] - sF) < 1e-4 ? uF.x = sF : uF.x = iF[0] + (sF - iF[0]) * this.zoomXYOffsetLerpFactor, Math.abs(iF[1] - AF) < 1e-4 ? uF.y = AF : uF.y = iF[1] + (AF - iF[1]) * this.zoomXYOffsetLerpFactor, iF[0] = uF.x, iF[1] = uF.y, this.Nk.camera.targetX = uF.x, this.Nk.cam … [truncated]
+       }
+     }
+     var rF = IF(40993),
+       GF = IF(450),
+       kF = IF(34),
+       QF = IF(2707),
+       YF = IF(41143),
+       zF = IF(41370),
+       BF = IF(40068),
+       JF = IF(40360),
+       SF = IF(41367),
+       VF = IF(40116);
```

#### 1248. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10488-L10489` → after: `L10567-L10568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10567-L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10567-L10568) · [Before (L10488-L10489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10488-L10489)

```diff
-     var Ws = xs(41315);
-     const cs = new Fs.kK(1, 0, 0),
+     var DF = IF(41042);
+     const LF = new BF.vY(1, 0, 0),
```

#### 1249. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10493` → after: `L10572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10572) · [Before (L10493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10493)

```diff
-     class Ts extends Ls.d {
+     class qF extends YF.b {
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10495` → after: `L10574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10574) · [Before (L10495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10495)

```diff
-         super(ss, ds, xs, Bs), this.breakingItem = void 0, this.firstPersonMesh = null, this.firstPersonPosOffset = new Fs.kK(0, 0, 0), this.firstPersonRotation = new Fs.kK(0, 0, 0), this.drivingShare = 0, this.breakingItem = fs, this.heldItemState = ds
+         super(FF, cF, IF, sF), this.breakingItem = void 0, this.firstPersonMesh = null, this.firstPersonPosOffset = new BF.vY(0, 0, 0), this.firstPersonRotation = new BF.vY(0, 0, 0), this.drivingShare = 0, this.breakingItem = KF, this.heldItemState = cF
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10501` → after: `L10580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10580) · [Before (L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10501)

```diff
-         super.selected(ss, ds), this.breakingItem.selected(ss), this.typeObj = ss, this.disposeOfMeshes(), this.firstPersonMesh = this.typeObj.getHeldMesh(ds), this.firstPersonMesh.dW(!1), this.hNs()
+         super.selected(FF, cF), this.breakingItem.selected(FF), this.typeObj = FF, this.disposeOfMeshes(), this.firstPersonMesh = this.typeObj.getHeldMesh(cF), this.firstPersonMesh.pR(!1), this.MkF()
```

#### 1252. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10503-L10504` → after: `L10582-L10583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10582-L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10582-L10583) · [Before (L10503-L10504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10503-L10504)

```diff
-       tBs() {
-         return super.tBs(), this.trySwingBlock(Date.now()), this.breakingItem.tBs()
+       nAF() {
+         return super.nAF(), this.trySwingBlock(Date.now()), this.breakingItem.nAF()
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10509-L10510` → after: `L10588-L10589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10588-L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10588-L10589) · [Before (L10509-L10510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10509-L10510)

```diff
-       hBs() {
-         return this.trySwingBlock(Date.now()), this.breakingItem.hBs()
+       ZAF() {
+         return this.trySwingBlock(Date.now()), this.breakingItem.ZAF()
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10512-L10513` → after: `L10591-L10592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10591-L10592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10591-L10592) · [Before (L10512-L10513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10512-L10513)

```diff
-       nBs() {
-         return this.breakingItem.nBs()
+       hAF() {
+         return this.breakingItem.hAF()
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10515-L10516` → after: `L10594-L10595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10594-L10595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10594-L10595) · [Before (L10515-L10516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10515-L10516)

```diff
-       kBs() {
-         return super.kBs(), this.breakingItem.kBs()
+       UAF() {
+         return super.UAF(), this.breakingItem.UAF()
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10519` → after: `L10598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10598) · [Before (L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10519)

```diff
-         this.breakingItem.zE(ss, ds) && this.trySwingBlock(ds)
+         this.breakingItem.mG(FF, cF) && this.trySwingBlock(cF)
```

#### 1257. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10524` → after: `L10603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10603) · [Before (L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10524)

```diff
-             const ss = this.lq.uH.vJs(this.heldItemState.e_);
+             const FF = this.Nk.dD.tsF(this.heldItemState.TE);
```

#### 1258. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10532-L10534` → after: `L10611-L10613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10611-L10613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10611-L10613) · [Before (L10532-L10534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10532-L10534)

```diff
-         const ds = new Fs.kK(.2 + this.firstPersonPosOffset.x, -.15 + this.firstPersonPosOffset.y, .17 + this.firstPersonPosOffset.z),
-           xs = new Fs.kK(0, -3 * Math.PI / 7, -Math.PI / 6).add(this.firstPersonRotation);
-         (0, Ys.b)(this.typeObj.type) && (xs.z = 0, xs.y -= Math.PI / 2);
+         const cF = new BF.vY(.2 + this.firstPersonPosOffset.x, -.15 + this.firstPersonPosOffset.y, .17 + this.firstPersonPosOffset.z),
+           IF = new BF.vY(0, -3 * Math.PI / 7, -Math.PI / 6).add(this.firstPersonRotation);
+         (0, uF.c)(this.typeObj.type) && (IF.z = 0, IF.y -= Math.PI / 2);
```

#### 1259. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10537` → after: `L10616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10616) · [Before (L10537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10537)

```diff
-         if (Bs && (fs = (0, Os.i)(xs, Bs, Hs), xs.vxs(0)), ss - this.heldItemState._lastSwingStart < this.heldItemState.swingDuration) {
+         if (sF && (KF = (0, SF.j)(IF, sF, CF), IF.RIF(0)), FF - this.heldItemState._lastSwingStart < this.heldItemState.swingDuration) {
```

#### 1260. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10548` → after: `L10627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10627) · [Before (L10548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10548)

```diff
-         fs ? (0, is.w)(this.firstPersonMesh, fs.x, fs.y, fs.z, fs.w) : (this.firstPersonMesh.rotationQuaternion = null, this.firstPersonMesh.rotation.set(xs.x, xs.y, xs.z)), (0, is.s)(this.firstPersonMesh, ds.x, ds.y, ds.z)
+         KF ? (0, JF.t)(this.firstPersonMesh, KF.x, KF.y, KF.z, KF.w) : (this.firstPersonMesh.rotationQuaternion = null, this.firstPersonMesh.rotation.set(IF.x, IF.y, IF.z)), (0, JF.r)(this.firstPersonMesh, cF.x, cF.y, cF.z)
```

#### 1261. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10551` → after: `L10630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10630) · [Before (L10551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10551)

```diff
-         if (this.reposeIfDrivingChanged(), !this.lq.CE.Pw) return;
+         if (this.reposeIfDrivingChanged(), !this.Nk.UG.IB) return;
```

#### 1262. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10553` → after: `L10632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10632) · [Before (L10553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10553)

```diff
-         null !== ds && this.lq.CE.B_.getActuallyVisible(ds) && this._updateHeldMeshLighting()
+         null !== cF && this.Nk.UG.Jw.getActuallyVisible(cF) && this._updateHeldMeshLighting()
```

#### 1263. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10557` → after: `L10636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10636) · [Before (L10557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10557)

```diff
-         return null !== (ss = null === (ds = (0, Ws.getRigController)(this.lq, this.heldItemState.e_)) || void 0 === ds ? void 0 : ds.stateWeight("arms", "driving")) && void 0 !== ss ? ss : 0
+         return null !== (FF = null === (cF = (0, DF.getRigController)(this.Nk, this.heldItemState.TE)) || void 0 === cF ? void 0 : cF.stateWeight("arms", "driving")) && void 0 !== FF ? FF : 0
```

#### 1264. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10562` → after: `L10641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10641) · [Before (L10562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10562)

```diff
-         ss !== this.drivingShare && (Math.abs(ss - this.drivingShare) > .01 || 0 === ss || 1 === ss) && (this.drivingShare = ss, this.hNs())
+         FF !== this.drivingShare && (Math.abs(FF - this.drivingShare) > .01 || 0 === FF || 1 === FF) && (this.drivingShare = FF, this.MkF())
```

#### 1265. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10567-L10568` → after: `L10646-L10647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10646-L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10646-L10647) · [Before (L10567-L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10567-L10568)

```diff
-       DNs() {
-         if (this.isFirstPersonLocalPlayer()) return this.firstPersonMesh.dW(!0), this.releaseThirdPersonThinObject(), this.firstPersonMesh.parent = this.lq.CE.camera, this.firstPersonMesh.yE.set(.1, .1, .1), void this.setFirstPersonMeshPosition(Date.now());
+       ekF() {
+         if (this.isFirstPersonLocalPlayer()) return this.firstPersonMesh.pR(!0), this.releaseThirdPersonThinObject(), this.firstPersonMesh.parent = this.Nk.UG.camera, this.firstPersonMesh.HG.set(.1, .1, .1), void this.setFirstPersonMeshPosition(Date.now());
```

#### 1266. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10571` → after: `L10650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10650) · [Before (L10571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10571)

```diff
-         this.firstPersonMesh.dW(!1);
+         this.firstPersonMesh.pR(!1);
```

#### 1267. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10577` → after: `L10656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10656) · [Before (L10577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10577)

```diff
-           if ((0, Os.h)(this.typeObj, ds.itemOffset, this.thirdPersonPose), this.drivingShare = this.holderDrivingShare(), this.drivingShare > 0) {
+           if ((0, SF.f)(this.typeObj, cF.itemOffset, this.thirdPersonPose), this.drivingShare = this.holderDrivingShare(), this.drivingShare > 0) {
```

#### 1268. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10579` → after: `L10658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10658) · [Before (L10579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10579)

```diff
-             Gs = ss.rotation, Ys = ss.quaternion, Xs = ss.usesQuaternion, rs = this.drivingShare, Es = ss.quaternion, (0, ps.q)(gs[0] * rs, gs[1] * rs, gs[2] * rs, es), Fs.Matrix.FromQuaternionToRef(Fs.Quaternion.FromArrayToRef(es, 0, Rs), Ss), Ss.transposeToRef(Ss), Xs ? Fs.Matr … [truncated]
+             AF = FF.rotation, uF = FF.quaternion, iF = FF.usesQuaternion, bF = this.drivingShare, oF = FF.quaternion, (0, VF.n)(RF[0] * bF, RF[1] * bF, RF[2] * bF, pF), BF.Matrix.FromQuaternionToRef(BF.Quaternion.FromArrayToRef(pF, 0, fF), MF), MF.transposeToRef(MF), iF ? BF.Matr … [truncated]
```

#### 1269. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10583` → after: `L10662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10662) · [Before (L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10583)

```diff
-           const [ss, xs, Gs] = null !== (fs = ds.itemOffset) && void 0 !== fs ? fs : [0, 0, 0], [Ys, Xs, rs] = null !== (Bs = ds.rotation) && void 0 !== Bs ? Bs : [0, 0, 0];
+           const [FF, IF, AF] = null !== (KF = cF.itemOffset) && void 0 !== KF ? KF : [0, 0, 0], [uF, iF, bF] = null !== (sF = cF.rotation) && void 0 !== sF ? sF : [0, 0, 0];
```

#### 1270. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10593` → after: `L10672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10672) · [Before (L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10593)

```diff
-           yE: Es
+           HG: oF
```

#### 1271. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10596` → after: `L10675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10675) · [Before (L10596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10596)

```diff
-         const qs = (0, Ys.b)(this.typeObj.type),
+         const rF = (0, uF.c)(this.typeObj.type),
```

#### 1272. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10603-L10605` → after: `L10682-L10684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10682-L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10682-L10684) · [Before (L10603-L10605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10603-L10605)

```diff
-           Fs.kK.TransformCoordinatesFromFloatsToRef(Ks, ws, Ls, ss, Xs)
-         } else Xs.Bfs(Ks, ws, Ls);
-         qs ? (Es.Bfs(Ns, Ns, Ns), rs.Bfs(fs, Math.PI / 2 + Bs, -Math.PI / 2 + Gs)) : "TwoDTool" === this.typeObj.type || this.typeObj.holdAsAiming ? (Es.Bfs(Ns, -Ns, Ns), rs.Bfs(Math.PI + fs, Math.PI / 2 + Bs, .35 * Math.PI + Gs)) : (Es.Bfs(Ns, -Ns, Ns), rs.Bfs(Math.PI + fs, Math … [truncated]
+           BF.vY.TransformCoordinatesFromFloatsToRef(kF, QF, YF, FF, iF)
+         } else iF.gIF(kF, QF, YF);
+         rF ? (oF.gIF(GF, GF, GF), bF.gIF(KF, Math.PI / 2 + sF, -Math.PI / 2 + AF)) : "TwoDTool" === this.typeObj.type || this.typeObj.holdAsAiming ? (oF.gIF(GF, -GF, GF), bF.gIF(Math.PI + KF, Math.PI / 2 + sF, .35 * Math.PI + AF)) : (oF.gIF(GF, -GF, GF), bF.gIF(Math.PI + KF, Math … [truncated]
```

#### 1273. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10618-L10623` → after: `L10697-L10702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10697-L10702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10697-L10702) · [Before (L10618-L10623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10618-L10623)

```diff
-     var ys = xs(41639),
-       Zs = xs(41338),
-       Cs = xs(41045),
-       As = xs(11351),
-       zs = xs(11392);
-     const as = {
+     var PF = IF(41375),
+       TF = IF(41082),
+       dF = IF(40796),
+       XF = IF(11284),
+       yF = IF(11338);
+     const lF = {
```

#### 1274. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10633` → after: `L10712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10712) · [Before (L10633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10633)

```diff
-       if ((null === (fs = As.f[ss]) || void 0 === fs ? void 0 : fs.meta.rootId) !== ds) return !1;
+       if ((null === (KF = XF.g[FF]) || void 0 === KF ? void 0 : KF.meta.rootId) !== cF) return !1;
```

#### 1275. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10638-L10639` → after: `L10717-L10718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10717-L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10717-L10718) · [Before (L10638-L10639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10638-L10639)

```diff
-         } = As.f[ss].meta;
-         return ds === zs.d.bot ? [0, 1, 0] : ds === zs.d.top ? [0, -1, 0] : as[xs]
+         } = XF.g[FF].meta;
+         return cF === yF.c.bot ? [0, 1, 0] : cF === yF.c.top ? [0, -1, 0] : lF[IF]
```

#### 1276. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10646-L10647` → after: `L10725-L10726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10725-L10726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10725-L10726) · [Before (L10646-L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10646-L10647)

```diff
-       const xs = null === (ds = As.f[ss]) || void 0 === ds ? void 0 : ds.slabFullBlock;
-       return void 0 === xs ? null : As.f[xs].id
+       const IF = null === (cF = XF.g[FF]) || void 0 === cF ? void 0 : cF.slabFullBlock;
+       return void 0 === IF ? null : XF.g[IF].id
```

#### 1277. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10662-L10671` → after: `L10741-L10750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10741-L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10741-L10750) · [Before (L10662-L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10662-L10671)

```diff
-     var Is = xs(41667),
-       Qs = xs(11401),
-       ks = xs(41465),
-       Ps = xs(40821),
-       ns = xs(2912),
-       Ms = xs(40699),
-       ts = xs(16),
-       hs = xs(1704),
-       Ds = xs(41282),
-       sj = xs(41285);
+     var hF = IF(41407),
+       mF = IF(11350),
+       nF = IF(41211),
+       ZF = IF(40602),
+       jF = IF(2811),
+       NF = IF(40489),
+       wF = IF(26),
+       EF = IF(1649),
+       gF = IF(41018),
+       WF = IF(41020);
```

#### 1278. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10678-L10679` → after: `L10757-L10758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10757-L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10757-L10758) · [Before (L10678-L10679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10678-L10679)

```diff
-             const fs = (0, ws.e)();
-             return fs.pE.Bjs(fs.mE.Jjs(ss, ds, xs))
+             const KF = (0, QF.h)();
+             return KF.DG.uFF(KF.NG.AFF(FF, cF, IF))
```

#### 1279. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10684` → after: `L10763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10763) · [Before (L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10684)

```diff
-           return !(null === (ss = (0, ws.e)().oR) || void 0 === ss || !ss.ezBridging) && ts.c.get("clientEscMenuOptions").ezBridging
+           return !(null === (FF = (0, QF.h)().mV) || void 0 === FF || !FF.ezBridging) && wF.c.get("clientEscMenuOptions").ezBridging
```

#### 1280. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10689-L10692` → after: `L10768-L10771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10768-L10771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10768-L10771) · [Before (L10689-L10692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10689-L10692)

```diff
-           const fs = (0, ws.e)();
-           if (fs.Zfs) return null;
-           if (fs.Cfs) return null;
-           const Bs = fs.uH.JR(fs.I5),
+           const KF = (0, QF.h)();
+           if (KF.fKF) return null;
+           if (KF.MKF) return null;
+           const sF = KF.dD.VV(KF.lN),
```

#### 1281. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10694` → after: `L10773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10773) · [Before (L10694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10694)

```diff
-             Ys = ts.c.get("isTouchScreen") || (0, hs.j)() ? void 0 : Bs,
+             uF = wF.c.get("isTouchScreen") || (0, EF.h)() ? void 0 : sF,
```

#### 1282. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10696-L10701` → after: `L10775-L10780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10775-L10780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10775-L10780) · [Before (L10696-L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10696-L10701)

```diff
-           fs.xds(null !== (ds = fs.Dfs) && void 0 !== ds ? ds : fs.camera.kjs(), Xs);
-           const rs = null !== (xs = fs.sJs) && void 0 !== xs ? xs : fs.camera.Gds(),
-             Es = (fs.Dfs ? fs.camera.ejs : 0) + (0, ws.d)().getBlockReach(fs.I5),
-             qs = fs.pickBlock(Xs, rs, Es, ((ds, xs, Bs, Xs) => !!fs.yfs(ds) || !(Bs > Gs || fs.uH.uJs(xs, Bs, Xs, fs.pE.bss(ss))) && (!!Ds.c.has(xs, Bs, Xs) || (0, Cs.r)(this.isSolidAt, xs, Bs, Xs, Ys))));
-           if (!qs || fs.yfs(qs.vds)) return null;
-           if (Ds.c.has(qs.position[0], qs.position[1], qs.position[2])) return null;
+           KF.gFF(null !== (cF = KF.OKF) && void 0 !== cF ? cF : KF.camera.nFF(), iF);
+           const bF = null !== (IF = KF.UKF) && void 0 !== IF ? IF : KF.camera.ccF(),
+             oF = (KF.OKF ? KF.camera.MFF : 0) + (0, QF.d)().getBlockReach(KF.lN),
+             rF = KF.pickBlock(iF, bF, oF, ((cF, IF, sF, iF) => !!KF.pKF(cF) || !(sF > AF || KF.dD.GsF(IF, sF, iF, KF.DG.M_(FF))) && (!!gF.b.has(IF, sF, iF) || (0, dF.s)(this.isSolidAt, IF, sF, iF, uF))));
+           if (!rF || KF.pKF(rF.McF)) return null;
+           if (gF.b.has(rF.position[0], rF.position[1], rF.position[2])) return null;
```

#### 1283. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10703-L10704` → after: `L10782-L10783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10782-L10783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10782-L10783) · [Before (L10703-L10704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10703-L10704)

```diff
-           const Ns = (0, Cs.v)(Xs, rs, qs.position);
-           return Ns > Es ? null : this.canPlaceAt(qs.position, qs.vds, ss) ? fs.RN(Xs, rs, Ns + Cs.d, fs.yfs) ? null : {
+           const GF = (0, dF.A)(iF, bF, rF.position);
+           return GF > oF ? null : this.canPlaceAt(rF.position, rF.McF, FF) ? KF.qQ(iF, bF, GF + dF.c, KF.pKF) ? null : {
```

#### 1284. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10711-L10713` → after: `L10790-L10792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10790-L10792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10790-L10792) · [Before (L10711-L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10711-L10713)

```diff
-           const ds = (0, ws.e)();
-           if (!ss || ds.kfs) return void this.hide();
-           this.hadTargetLastFrame = !0, null !== ss.tower || ds.Ifs || ds.CE.nfs(!1, null, null);
+           const cF = (0, QF.h)();
+           if (!FF || cF.PKF) return void this.hide();
+           this.hadTargetLastFrame = !0, null !== FF.tower || cF.aKF || cF.UG.XKF(!1, null, null);
```

#### 1285. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10715-L10716` → after: `L10794-L10795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10794-L10795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10794-L10795) · [Before (L10715-L10716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10715-L10716)

```diff
-             fs = ds.gJs(ss.cell, null, jj);
-           (0, is.s)(xs, fs[0] + .5, fs[1] + .5, fs[2] + .5), (0, Ms.g)(ds, xs, ss.cell[0], ss.cell[1], ss.cell[2]), xs.dW(!0)
+             KF = cF.ksF(FF.cell, null, vF);
+           (0, JF.r)(IF, KF[0] + .5, KF[1] + .5, KF[2] + .5), (0, NF.e)(cF, IF, FF.cell[0], FF.cell[1], FF.cell[2]), IF.pR(!0)
```

#### 1286. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10719` → after: `L10798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10798) · [Before (L10719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10719)

```diff
-           return ds !== xs && (0, ws.d)().playerCanPlaceItem((0, ws.e)().I5, ss[0], ss[1], ss[2], xs)
+           return cF !== IF && (0, QF.d)().playerCanPlaceItem((0, QF.h)().lN, FF[0], FF[1], FF[2], IF)
```

#### 1287. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10723` → after: `L10802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10802) · [Before (L10723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10723)

```diff
-           null === (ss = this.ghostMesh) || void 0 === ss || ss.dW(!1), this.hadTargetLastFrame && (this.hadTargetLastFrame = !1, (0, ws.e)().zfs(!0))
+           null === (FF = this.ghostMesh) || void 0 === FF || FF.pR(!1), this.hadTargetLastFrame && (this.hadTargetLastFrame = !1, (0, QF.h)().DKF(!0))
```

#### 1288. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10726` → after: `L10805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10805) · [Before (L10726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10726)

```diff
-           return this.ghostMesh || (this.ghostMesh = (0, sj.f)((0, ws.e)())), this.ghostMesh
+           return this.ghostMesh || (this.ghostMesh = (0, WF.f)((0, QF.h)())), this.ghostMesh
```

#### 1289. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10729-L10732` → after: `L10808-L10811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10808-L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10808-L10811) · [Before (L10729-L10732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10729-L10732)

```diff
-     var Jj = xs(41641),
-       Bj = xs(41649),
-       Gj = xs(8207),
-       Yj = xs(910);
+     var Kc = IF(41384),
+       sc = IF(41391),
+       Ac = IF(8270),
+       uc = IF(934);
```

#### 1290. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10736-L10737` → after: `L10815-L10816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10815-L10816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10815-L10816) · [Before (L10736-L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10736-L10737)

```diff
-         const ds = (0, Yj.f)();
-         return null !== ds && null !== (ss = (0, ws.e)().oR) && void 0 !== ss && ss.ezTowering && ts.c.get("clientEscMenuOptions").ezTowering ? ds : null
+         const cF = (0, uc.c)();
+         return null !== cF && null !== (FF = (0, QF.h)().mV) && void 0 !== FF && FF.ezTowering && wF.c.get("clientEscMenuOptions").ezTowering ? cF : null
```

#### 1291. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10740-L10741` → after: `L10819-L10820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10819-L10820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10819-L10820) · [Before (L10740-L10741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10740-L10741)

```diff
-         const xs = (0, ws.e)(),
-           fs = xs.Zfs;
+         const IF = (0, QF.h)(),
+           KF = IF.fKF;
```

#### 1292. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10743-L10747` → after: `L10822-L10826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10822-L10826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10822-L10826) · [Before (L10743-L10747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10743-L10747)

```diff
-         if (!xs.pE.Bjs(fs.vds) || As.f[fs.vds].canBePlacedOver) return null;
-         const Bs = xs.I5,
-           [Gs, Ys, Xs] = fs.OL;
-         if (Ys !== Math.floor(xs.uH.JR(Bs)[1])) return null;
-         const rs = xs.uH.vJs(Bs);
+         if (!IF.DG.uFF(KF.McF) || XF.g[KF.McF].canBePlacedOver) return null;
+         const sF = IF.lN,
+           [AF, uF, iF] = KF.CB;
+         if (uF !== Math.floor(IF.dD.VV(sF)[1])) return null;
+         const bF = IF.dD.tsF(sF);
```

#### 1293. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10751-L10753` → after: `L10830-L10832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10830-L10832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10830-L10832) · [Before (L10751-L10753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10751-L10753)

```diff
-         if (xs.uH.Uss(Bs).resting[1] >= 0 && !0 !== xs.pE.CN(fs.vds)) return null;
-         if (Ds.c.has(Gs, Ys, Xs)) return null;
-         const qs = (ss, ds, fs) => xs.kF([ss, ds, fs]),
+         if (IF.dD.P_(sF).resting[1] >= 0 && !0 !== IF.DG.mQ(KF.McF)) return null;
+         if (gF.b.has(AF, uF, iF)) return null;
+         const rF = (FF, cF, KF) => IF.kS([FF, cF, KF]),
```

#### 1294. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10755-L10757` → after: `L10834-L10836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10834-L10836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10834-L10836) · [Before (L10755-L10757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10755-L10757)

```diff
-         if (0 !== Ns && !As.f[Ns].UN && !As.f[Ns].canBePlacedOver || ms(qs, fs.position, fs.normal, ss)) return null;
-         const Ks = xs.pE.bss(ss);
-         return xs.uH.uJs(Gs, Ys, Xs, Ks) && (0, ws.d)().playerCanPlaceItem(Bs, Gs, Ys, Xs, ss, !0) && this.liftsOnto(Gs, Ys, Xs, ss) ? {
+         if (0 !== GF && !XF.g[GF].HQ && !XF.g[GF].canBePlacedOver || UF(rF, KF.position, KF.normal, FF)) return null;
+         const kF = IF.DG.M_(FF);
+         return IF.dD.GsF(AF, uF, iF, kF) && (0, QF.d)().playerCanPlaceItem(sF, AF, uF, iF, FF, !0) && this.liftsOnto(AF, uF, iF, FF) ? {
```

#### 1295. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10764-L10766` → after: `L10843-L10845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10843-L10845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10843-L10845) · [Before (L10764-L10766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10764-L10766)

```diff
-         const ss = (0, ws.e)(),
-           ds = ss.I5,
-           xs = ss.uH.qJs(ds),
+         const FF = (0, QF.h)(),
+           cF = FF.lN,
+           IF = FF.dD.csF(cF),
```

#### 1296. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10768` → after: `L10847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10847) · [Before (L10768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10768)

```diff
-         return !xs._flying && !(0, Gj.g)(!0 === fs.getClientPredictedOption(ds, "creative"), xs.physicsState.type) && fs.getClientPredictedOption(ds, "jumpAmount") > 0
+         return !IF._flying && !(0, Ac.d)(!0 === KF.getClientPredictedOption(cF, "creative"), IF.physicsState.type) && KF.getClientPredictedOption(cF, "jumpAmount") > 0
```

#### 1297. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10771` → after: `L10850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10850) · [Before (L10771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10771)

```diff
-         const Bs = (0, ws.e)(),
+         const sF = (0, QF.h)(),
```

#### 1298. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10774-L10775` → after: `L10853-L10854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10853-L10854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10853-L10854) · [Before (L10774-L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10774-L10775)

```diff
-             mE: Ys,
-             fN: Xs
+             NG: uF,
+             rQ: iF
```

#### 1299. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10777-L10779` → after: `L10856-L10858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10856-L10858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10856-L10858) · [Before (L10777-L10779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10777-L10779)

```diff
-           rs = Bs.uH.Uss(Bs.I5);
-         if (!(0, Jj.b)(rs)) return !1;
-         return (0, Jj.e)(((Gs, rs, Es) => {
+           bF = sF.dD.P_(sF.lN);
+         if (!(0, Kc.c)(bF)) return !1;
+         return (0, Kc.d)(((AF, bF, oF) => {
```

#### 1300. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10783-L10786` → after: `L10862-L10865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10862-L10865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10862-L10865) · [Before (L10783-L10786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10783-L10786)

```diff
-           if (qs !== ss || Ns !== ds || Ks !== xs) return Ys.BN(qs, Ns, Ks);
-           const ws = Bs.pE.CN(fs);
-           return (0, Bj.c)(ss, ds, xs, fs, ws, Ys.Wss, Ys.sB, Ys.Hss)
-         }), Gs.Vss, rs.Uq) > 0
+           if (rF !== FF || GF !== cF || kF !== IF) return uF.kQ(rF, GF, kF);
+           const QF = sF.DG.mQ(KF);
+           return (0, sc.g)(FF, cF, IF, KF, QF, uF.L_, uF.Qc, uF.x_)
+         }), AF.Q_, bF.Hk) > 0
```

#### 1301. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10805-L10806` → after: `L10884-L10885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10884-L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10884-L10885) · [Before (L10805-L10806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10805-L10806)

```diff
-         const Bs = (0, ws.e)(),
-           Gs = Bs.I5,
+         const sF = (0, QF.h)(),
+           AF = sF.lN,
```

#### 1302. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10810` → after: `L10889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10889) · [Before (L10810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10810)

```diff
-           } = Bs.uH.gjs(Gs);
+           } = sF.dD.fFF(AF);
```

#### 1303. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10815` → after: `L10894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10894) · [Before (L10815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10815)

```diff
-         }(Ys, Xs, fs.cell) || 0 !== Bs.uH.vJs(Gs).speed || null !== (0, ws.d)().getRiddenVehicleEId(Gs) || !xs() ? (this.pending = null, null) : Ys[1] >= fs.cell[1] + 1 ? (this.pending = null, fs.cell) : (Ej(), null)
+         }(uF, iF, KF.cell) || 0 !== sF.dD.tsF(AF).speed || null !== (0, QF.d)().getRiddenVehicleEId(AF) || !IF() ? (this.pending = null, null) : uF[1] >= KF.cell[1] + 1 ? (this.pending = null, KF.cell) : (oc(), null)
```

#### 1304. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10820-L10821` → after: `L10899-L10900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10899-L10900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10899-L10900) · [Before (L10820-L10821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10820-L10821)

```diff
-       const ss = (0, ws.e)();
-       ss.uH.Uss(ss.I5).resting[1] < 0 && (ss.uH.GBs().towerJump = !0)
+       const FF = (0, QF.h)();
+       FF.dD.P_(FF.lN).resting[1] < 0 && (FF.dD.EsF().towerJump = !0)
```

#### 1305. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10823-L10824` → after: `L10902-L10903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10902-L10903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10902-L10903) · [Before (L10823-L10824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10823-L10824)

```diff
-     var qj = xs(41440),
-       Nj = xs(41192);
+     var rc = IF(41174),
+       Gc = IF(40925);
```

#### 1306. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10827` → after: `L10906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10906) · [Before (L10827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10827)

```diff
-         super(...arguments), this.assistTarget = null, this.towerJump = new rj, this.holdsBlock = () => null !== this.getBlockIdToPlace(), this.blockAt = (ss, ds, xs) => this.lq.kF([ss, ds, xs])
+         super(...arguments), this.assistTarget = null, this.towerJump = new bc, this.holdsBlock = () => null !== this.getBlockIdToPlace(), this.blockAt = (FF, cF, IF) => this.Nk.kS([FF, cF, IF])
```

#### 1307. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10829-L10831` → after: `L10908-L10910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10908-L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10908-L10910) · [Before (L10829-L10831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10829-L10831)

```diff
-       sKs() {
-         const ss = super.sKs();
-         return ss.tookAction || ss.preventPlacement ? ss : (this.place(), {
+       DkF() {
+         const FF = super.DkF();
+         return FF.tookAction || FF.preventPlacement ? FF : (this.place(), {
```

#### 1308. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10836-L10838` → after: `L10915-L10917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10915-L10917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10915-L10917) · [Before (L10836-L10838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10836-L10838)

```diff
-       hBs() {
-         const ss = super.hBs();
-         return ss.tookAction || ss.preventPlacement ? ss : (this.place(), {
+       ZAF() {
+         const FF = super.ZAF();
+         return FF.tookAction || FF.preventPlacement ? FF : (this.place(), {
```

#### 1309. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10844` → after: `L10923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10923) · [Before (L10844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10844)

```diff
-         if (super.zE(ss, ds), this.heldItemState.e_ === this.lq.I5) {
+         if (super.mG(FF, cF), this.heldItemState.TE === this.Nk.lN) {
```

#### 1310. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10849` → after: `L10928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10928) · [Before (L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10849)

```diff
-           null !== fs && (0, Cs.u)(fs) ? this.lq.Zfs ? this.assistTarget = null !== xs ? Xj.computeTarget(fs, xs) : null : this.assistTarget = ss ? fj.computeTarget(fs) : null : this.assistTarget = null
+           null !== KF && (0, dF.w)(KF) ? this.Nk.fKF ? this.assistTarget = null !== IF ? ic.computeTarget(KF, IF) : null : this.assistTarget = FF ? Ic.computeTarget(KF) : null : this.assistTarget = null
```

#### 1311. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10856` → after: `L10935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10935) · [Before (L10856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10856)

```diff
-         super.reset(), this.heldItemState.e_ === this.lq.I5 && (this.assistTarget = null, this.towerJump.reset(), fj.hide())
+         super.reset(), this.heldItemState.TE === this.Nk.lN && (this.assistTarget = null, this.towerJump.reset(), Ic.hide())
```

#### 1312. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10861` → after: `L10940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10940) · [Before (L10861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10861)

```diff
-           kX: ds.cell,
+           tb: cF.cell,
```

#### 1313. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10863` → after: `L10942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10942) · [Before (L10863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10863)

```diff
-           Xss: null,
+           A_: null,
```

#### 1314. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10869` → after: `L10948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10948) · [Before (L10869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10869)

```diff
-         const xs = this.lq.Zfs;
+         const IF = this.Nk.fKF;
```

#### 1315. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10873-L10874` → after: `L10952-L10953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10952-L10953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10952-L10953) · [Before (L10873-L10874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10873-L10874)

```diff
-           Xss: xs.Xss,
-           targetId: xs.vds,
+           A_: IF.A_,
+           targetId: IF.McF,
```

#### 1316. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10880` → after: `L10959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10959) · [Before (L10880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10880)

```diff
-           kX: xs.position,
+           tb: IF.position,
```

#### 1317. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10884` → after: `L10963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10963) · [Before (L10884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10884)

```diff
-         return Bs && (0, ws.d)().posSatisfiesModifyConstraints(this.lq.I5, Bs.pos[0], Bs.pos[1], Bs.pos[2]) ? {
+         return sF && (0, QF.d)().posSatisfiesModifyConstraints(this.Nk.lN, sF.pos[0], sF.pos[1], sF.pos[2]) ? {
```

#### 1318. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10886` → after: `L10965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10965) · [Before (L10886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10886)

```diff
-           kX: Bs.pos,
+           tb: sF.pos,
```

#### 1319. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10890` → after: `L10969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10969) · [Before (L10890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10890)

```diff
-           kX: xs.OL,
+           tb: IF.CB,
```

#### 1320. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10895-L10897` → after: `L10974-L10976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10974-L10976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10974-L10976) · [Before (L10895-L10897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10895-L10897)

```diff
-         if (!this.lq.uH.tfs(this.lq.I5, this.lq.uH.names.inventory)) return this.lq.oR ? Gs.w[this.lq.oR.defaultBlock].id : null;
-         const ss = this.lq.uH.UJs(this.lq.I5).selectedItem;
-         return ss && (0, Ys.c)(ss.typeObj.type) ? ss.typeObj.id : null
+         if (!this.Nk.dD.lKF(this.Nk.lN, this.Nk.dD.names.inventory)) return this.Nk.mV ? AF.s[this.Nk.mV.defaultBlock].id : null;
+         const FF = this.Nk.dD.RsF(this.Nk.lN).selectedItem;
+         return FF && (0, uF.d)(FF.typeObj.type) ? FF.typeObj.id : null
```

#### 1321. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10900` → after: `L10979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10979) · [Before (L10900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10900)

```diff
-         const xs = this.towerJump.zE(ss, ds, this.holdsBlock);
+         const IF = this.towerJump.mG(FF, cF, this.holdsBlock);
```

#### 1322. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10902` → after: `L10981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10981) · [Before (L10902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10902)

```diff
-           const ss = this.lq.kF([xs[0], xs[1] - 1, xs[2]]);
+           const FF = this.Nk.kS([IF[0], IF[1] - 1, IF[2]]);
```

#### 1323. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10904` → after: `L10983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10983) · [Before (L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10904)

```diff
-             kX: xs,
+             tb: IF,
```

#### 1324. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10906` → after: `L10985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10985) · [Before (L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10906)

```diff
-             Xss: null,
+             A_: null,
```

#### 1325. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10916` → after: `L10995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10995) · [Before (L10916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10916)

```diff
-         ss && ("jump" !== ss.tower ? this.placeBlock(ss) : this.towerJump.press(ss.kX, Date.now()))
+         FF && ("jump" !== FF.tower ? this.placeBlock(FF) : this.towerJump.press(FF.tb, Date.now()))
```

#### 1326. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10920` → after: `L10999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L10999) · [Before (L10920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10920)

```diff
-         const xs = this.lq.uH.tfs(this.lq.I5, this.lq.uH.names.inventory),
+         const IF = this.Nk.dD.lKF(this.Nk.lN, this.Nk.dD.names.inventory),
```

#### 1327. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10922` → after: `L11001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11001) · [Before (L10922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10922)

```diff
-             kX: fs,
+             tb: KF,
```

#### 1328. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10928-L10930` → after: `L11007-L11009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11007-L11009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11007-L11009) · [Before (L10928-L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10928-L10930)

```diff
-             oR: qs
-           } = this.lq,
-           Ns = (0, Cs.f)(qs.creative, Es ? qs.ezToweringGrowMs : qs.ezBridgingGrowMs),
+             mV: rF
+           } = this.Nk,
+           GF = (0, dF.g)(rF.creative, oF ? rF.ezToweringGrowMs : rF.ezBridgingGrowMs),
```

#### 1329. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10932-L10933` → after: `L11011-L11012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11011-L11012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11011-L11012) · [Before (L10932-L10933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10932-L10933)

```diff
-         if (Ls && Ds.c.has(fs[0], fs[1], fs[2])) return;
-         const Vs = (0, ws.d)().posSatisfiesModifyConstraints(this.lq.I5, fs[0], fs[1], fs[2]);
+         if (YF && gF.b.has(KF[0], KF[1], KF[2])) return;
+         const zF = (0, QF.d)().posSatisfiesModifyConstraints(this.Nk.lN, KF[0], KF[1], KF[2]);
```

#### 1330. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10936-L10938` → after: `L11015-L11017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11015-L11017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11015-L11017) · [Before (L10936-L10938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10936-L10938)

```diff
-           null !== rs ? ds = rs : null === Gs.w[ds].meta.rot && null === Gs.w[ds].meta.halfblockPlacement || (ds = this.getPlaceBlockRotatedId(ds, ss));
-           const Os = this.lq.uH.vJs(this.lq.I5).crouching;
-           if (ds = (0, Is.e)(this.blockAt, qs, Vs, is, ds, !1, Os), (0, ws.d)().playerCanPlaceItem(this.lq.I5, qs, Vs, is, ds, Es)) {
+           null !== bF ? cF = bF : null === AF.s[cF].meta.rot && null === AF.s[cF].meta.halfblockPlacement || (cF = this.getPlaceBlockRotatedId(cF, FF));
+           const SF = this.Nk.dD.tsF(this.Nk.lN).crouching;
+           if (cF = (0, hF.e)(this.blockAt, rF, zF, JF, cF, !1, SF), (0, QF.d)().playerCanPlaceItem(this.Nk.lN, rF, zF, JF, cF, oF)) {
```

#### 1331. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10940-L10942` → after: `L11019-L11021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11019-L11021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11019-L11021) · [Before (L10940-L10942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10940-L10942)

```diff
-             const ss = this.lq.kF([qs, Vs, is]);
-             if ((null !== rs || 0 === ss || As.f[ss].UN || null !== (Fs = As.f[ss]) && void 0 !== Fs && Fs.canBePlacedOver) && ds !== ss) {
-               this.lq.uH.vJs(this.heldItemState.e_).setArmsAreSwinging();
+             const FF = this.Nk.kS([rF, zF, JF]);
+             if ((null !== bF || 0 === FF || XF.g[FF].HQ || null !== (BF = XF.g[FF]) && void 0 !== BF && BF.canBePlacedOver) && cF !== FF) {
+               this.Nk.dD.tsF(this.heldItemState.TE).setArmsAreSwinging();
```

#### 1332. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10946-L10952` → after: `L11025-L11031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11025-L11031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11025-L11031) · [Before (L10946-L10952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10946-L10952)

```diff
-                   (0, Xs.sendColyMessage)(ns.zg, {
-                     kX: ss,
-                     QY: ds,
-                     PX: (0, Gs.p)(),
-                     nX: xs,
-                     MX: fs,
-                     uB: Bs
+                   (0, iF.sendColyMessage)(jF.yg, {
+                     tb: FF,
+                     Ou: cF,
+                     Rb: (0, AF.m)(),
+                     pb: IF,
+                     fb: KF,
+                     Gu: sF
```

#### 1333. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10954-L10955` → after: `L11033-L11034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11033-L11034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11033-L11034) · [Before (L10954-L10955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10954-L10955)

```diff
-                 }(rs, ds, Ys, Es, (0, ws.d)().client.inventoryPrediction.record(qj.b.place((() => Fs)))), Ls ? Ds.c.addUnconfirmed(rs, ds, Ns) : ((0, ws.d)().jV(rs[0], rs[1], rs[2], ds, void 0, this.lq.I5), (0, Nj.h)(rs[0], rs[1], rs[2]), (0, Gs.y)(ds, !1)), (0, ws.d)().client.tr … [truncated]
-                 const ss = this.lq.uH.UJs(this.lq.I5);
+                 }(bF, cF, uF, oF, (0, QF.d)().client.inventoryPrediction.record(rc.b.place((() => BF)))), YF ? gF.b.addUnconfirmed(bF, cF, GF) : ((0, QF.d)().IJ(bF[0], bF[1], bF[2], cF, void 0, this.Nk.lN), (0, Gc.k)(bF[0], bF[1], bF[2]), (0, AF.w)(cF, !1)), (0, QF.d)().client.tr … [truncated]
+                 const FF = this.Nk.dD.RsF(this.Nk.lN);
```

#### 1334. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10958` → after: `L11037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11037) · [Before (L10958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10958)

```diff
-               Ys || ("Board" === this.bloxd.getMetaInfo(ds).rootName && Ks.k.EE("EditBoard", {
+               uF || ("Board" === this.bloxd.getMetaInfo(cF).rootName && kF.k.YG("EditBoard", {
```

#### 1335. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10960` → after: `L11039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11039) · [Before (L10960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10960)

```diff
-               }), "Custom Lobby Block" === this.bloxd.getMetaInfo(ds).rootName && Ks.k.EE("EditCustomLobbyBlock", {
+               }), "Custom Lobby Block" === this.bloxd.getMetaInfo(cF).rootName && kF.k.YG("EditCustomLobbyBlock", {
```

#### 1336. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10965-L10966` → after: `L11044-L11045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11044-L11045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11044-L11045) · [Before (L10965-L10966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10965-L10966)

```diff
-         } else Vs || !this.lq.oR.canChange && !this.lq.oR.cantChangeError && "You cannot modify this block" === this.lq.oR.cantChangeError || Ks.k.EE("showBottomMessage", {
-           message: this.lq.oR.cantBuildError || this.lq.oR.cantChangeError,
+         } else zF || !this.Nk.mV.canChange && !this.Nk.mV.cantChangeError && "You cannot modify this block" === this.Nk.mV.cantChangeError || kF.k.YG("showBottomMessage", {
+           message: this.Nk.mV.cantBuildError || this.Nk.mV.cantChangeError,
```

#### 1337. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10972` → after: `L11051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11051) · [Before (L10972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10972)

```diff
-           kX: xs,
+           tb: IF,
```

#### 1338. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10974` → after: `L11053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11053) · [Before (L10974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10974)

```diff
-           Xss: Bs,
+           A_: sF,
```

#### 1339. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10977-L10979` → after: `L11056-L11058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11056-L11058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11056-L11058) · [Before (L10977-L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10977-L10979)

```diff
-         const Ys = As.f[ss].meta.rootName,
-           Xs = As.f[Ys].id;
-         if ("Stairs" === As.f[Xs].model) {
+         const uF = XF.g[FF].meta.rootName,
+           iF = XF.g[uF].id;
+         if ("Stairs" === XF.g[iF].model) {
```

#### 1340. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10982` → after: `L11061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11061) · [Before (L10982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10982)

```diff
-           return As.f[this.getVariantName(Ys, this.getFacingRot(), ds)].id
+           return XF.g[this.getVariantName(uF, this.getFacingRot(), cF)].id
```

#### 1341. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10984-L10985` → after: `L11063-L11064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11063-L11064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11063-L11064) · [Before (L10984-L10985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10984-L10985)

```diff
-         if ((0, Qs.K)(As.f[Xs])) return As.f[this.getVariantName(Ys, this.getFacingRot(), null)].id;
-         const rs = null !== As.f[Xs].meta.halfblockPlacement;
+         if ((0, mF.D)(XF.g[iF])) return XF.g[this.getVariantName(uF, this.getFacingRot(), null)].id;
+         const bF = null !== XF.g[iF].meta.halfblockPlacement;
```

#### 1342. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10987-L10989` → after: `L11066-L11068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11066-L11068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11066-L11068) · [Before (L10987-L10989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10987-L10989)

```diff
-         if (rs && (qs = 1 === fs[1] ? "bot" : -1 === fs[1] ? "top" : "side"), 0 === fs[1] ? 1 === fs[0] ? Es = 2 : 1 === fs[2] ? Es = 1 : -1 === fs[0] ? Es = 4 : (-1 === fs[2] || console.error("invalid normal", fs), Es = 3) : Es = rs && "rotatable" !== As.f[Xs].model ? 1 : this.g … [truncated]
-           const ss = (0, ks.m)(this.blockAt, xs, Gs, fs, Es);
-           return As.f[this.getVariantName(ss.root, ss.rot, null)].id
+         if (bF && (rF = 1 === KF[1] ? "bot" : -1 === KF[1] ? "top" : "side"), 0 === KF[1] ? 1 === KF[0] ? oF = 2 : 1 === KF[2] ? oF = 1 : -1 === KF[0] ? oF = 4 : (-1 === KF[2] || console.error("invalid normal", KF), oF = 3) : oF = bF && "rotatable" !== XF.g[iF].model ? 1 : this.g … [truncated]
+           const FF = (0, nF.l)(this.blockAt, IF, AF, KF, oF);
+           return XF.g[this.getVariantName(FF.root, FF.rot, null)].id
```

#### 1343. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10992` → after: `L11071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11071) · [Before (L10992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10992)

```diff
-         return "top" !== qs || As.f[Ns] || (Ns = this.getVariantName(Ys, Es, "bot")), As.f[Ns].id
+         return "top" !== rF || XF.g[GF] || (GF = this.getVariantName(uF, oF, "bot")), XF.g[GF].id
```

#### 1344. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10995-L10996` → after: `L11074-L11075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11074-L11075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11074-L11075) · [Before (L10995-L10996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10995-L10996)

```diff
-         const fs = As.f[ss].meta.metaStr.split("|");
-         return fs[1] = `rot${ds}`, null !== xs && (fs[2] = xs), fs.join("|") === As.f[ss].meta.metaStr ? ss : [ss, ...fs].join("|")
+         const KF = XF.g[FF].meta.metaStr.split("|");
+         return KF[1] = `rot${cF}`, null !== IF && (KF[2] = IF), KF.join("|") === XF.g[FF].meta.metaStr ? FF : [FF, ...KF].join("|")
```

#### 1345. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10999` → after: `L11078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11078) · [Before (L10999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L10999)

```diff
-         const ss = Ns.e.mod(Ps.b.getAimHeading(this.lq) + Math.PI, 2 * Math.PI);
+         const FF = GF.d.mod(ZF.e.getAimHeading(this.Nk) + Math.PI, 2 * Math.PI);
```

#### 1346. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11003-L11007` → after: `L11082-L11086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11082-L11086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11082-L11086) · [Before (L11003-L11007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11003-L11007)

```diff
-     var wj = xs(39486),
-       Lj = xs(40190);
-     const Vj = (0, Lj.m)(["Wood Crossbow", "Stone Crossbow", "Iron Crossbow", "Gold Crossbow", "Diamond Crossbow"], "Crossbow"),
-       Fj = [Lj.n["Timed Spike Bomb"].id],
-       ij = (0, Lj.m)(["Wood Bow", "Stone Bow", "Iron Bow", "Gold Bow", "Diamond Bow"], "Bow");
+     var Qc = IF(39339),
+       Yc = IF(40013);
+     const zc = (0, Yc.i)(["Wood Crossbow", "Stone Crossbow", "Iron Crossbow", "Gold Crossbow", "Diamond Crossbow"], "Crossbow"),
+       Bc = [Yc.m["Timed Spike Bomb"].id],
+       Jc = (0, Yc.i)(["Wood Bow", "Stone Bow", "Iron Bow", "Gold Bow", "Diamond Bow"], "Bow");
```

#### 1347. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11013` → after: `L11092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11092) · [Before (L11013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11013)

```diff
-         super.selected(ss, ds), this.heldItemState.e_ === this.lq.I5 && (this.inInvenIdx = this.bloxd.TJs(this.lq.I5).getSelectedSlotIndex())
+         super.selected(FF, cF), this.heldItemState.TE === this.Nk.lN && (this.inInvenIdx = this.bloxd.psF(this.Nk.lN).getSelectedSlotIndex())
```

#### 1348. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11015` → after: `L11094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11094) · [Before (L11015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11015)

```diff
-       jKs() {
+       LkF() {
```

#### 1349. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11018-L11019` → after: `L11097-L11098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11097-L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11097-L11098) · [Before (L11018-L11019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11018-L11019)

```diff
-       QBs() {
-         return super.QBs(), this.upFire()
+       OAF() {
+         return super.OAF(), this.upFire()
```

#### 1350. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11028` → after: `L11107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11107) · [Before (L11028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11028)

```diff
-         return super.jKs().tookAction || this.startCharging(Date.now()), {
+         return super.LkF().tookAction || this.startCharging(Date.now()), {
```

#### 1351. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11040-L11041` → after: `L11119-L11120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11119-L11120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11119-L11120) · [Before (L11040-L11041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11040-L11041)

```diff
-         if (super.zE(ss, ds), this.heldItemState.e_ !== this.lq.I5) return;
-         const xs = this.bloxd.TJs(this.lq.I5);
+         if (super.mG(FF, cF), this.heldItemState.TE !== this.Nk.lN) return;
+         const IF = this.bloxd.psF(this.Nk.lN);
```

#### 1352. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11044-L11045` → after: `L11123-L11124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11123-L11124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11123-L11124) · [Before (L11044-L11045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11044-L11045)

```diff
-             Bs = this.bloxd.getItemStat(this.lq.I5, this.getHeldName(), "chargeStages");
-           if (this.typeObj.requiresArrow && null === this.bloxd.getNearestArrowInInven(this.lq.I5, this.inInvenIdx)) this.finishCharging(!1, ds), this.sendFinishCharging(!1, 0, null);
+             sF = this.bloxd.getItemStat(this.Nk.lN, this.getHeldName(), "chargeStages");
+           if (this.typeObj.requiresArrow && null === this.bloxd.getNearestArrowInInven(this.Nk.lN, this.inInvenIdx)) this.finishCharging(!1, cF), this.sendFinishCharging(!1, 0, null);
```

#### 1353. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11047` → after: `L11126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11126) · [Before (L11047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11047)

```diff
-             const Gs = this.typeObj.chargeTime * Ns.f.getQuickChargeMultiplier(xs.getItemAtIdx(this.inInvenIdx)) / Bs * ss;
+             const AF = this.typeObj.chargeTime * GF.e.getQuickChargeMultiplier(IF.getItemAtIdx(this.inInvenIdx)) / sF * FF;
```

#### 1354. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11056` → after: `L11135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11135) · [Before (L11056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11056)

```diff
-                 const ds = Vj.includes(this.typeObj.meta.rootId) ? qj.b.replace(this.inInvenIdx, ss, `${(0,Lj.i)(this.typeObj.meta.rootName)} Crossbow Charged`) : null;
+                 const cF = zc.includes(this.typeObj.meta.rootId) ? rc.b.replace(this.inInvenIdx, FF, `${(0,Yc.e)(this.typeObj.meta.rootName)} Crossbow Charged`) : null;
```

#### 1355. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11063` → after: `L11142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11142) · [Before (L11063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11063)

```diff
-           this.typeObj.chargeSound && ds - this.lastChargeSoundTime > 200 && (wj.b.play(this.typeObj.chargeSound, .55 + .1 * Math.random()).rate(.9 + .2 * Math.random()), this.lastChargeSoundTime = ds)
+           this.typeObj.chargeSound && cF - this.lastChargeSoundTime > 200 && (Qc.c.play(this.typeObj.chargeSound, .55 + .1 * Math.random()).rate(.9 + .2 * Math.random()), this.lastChargeSoundTime = cF)
```

#### 1356. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11068` → after: `L11147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11147) · [Before (L11068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11068)

```diff
-           const ss = this.heldItemState.e_ === this.lq.I5 ? this.typeObj.chargeTime * Ns.f.getQuickChargeMultiplier(this.bloxd.TJs(this.lq.I5).getItemAtIdx(this.inInvenIdx)) : this.typeObj.chargeTime,
+           const FF = this.heldItemState.TE === this.Nk.lN ? this.typeObj.chargeTime * GF.e.getQuickChargeMultiplier(this.bloxd.psF(this.Nk.lN).getItemAtIdx(this.inInvenIdx)) : this.typeObj.chargeTime,
```

#### 1357. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11071` → after: `L11150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11150) · [Before (L11071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11071)

```diff
-           this.firstPersonPosOffset.x = -.05 * fs, this.firstPersonPosOffset.y = .13 * fs, this.firstPersonPosOffset.z = -.05 * fs, xs > .25 && (this.firstPersonPosOffset.y += .0012 * Math.sin(22 * (xs - .25) * Math.min(xs, .8)) * Math.min(xs, .8)), ij.includes(this.typeObj.meta. … [truncated]
+           this.firstPersonPosOffset.x = -.05 * KF, this.firstPersonPosOffset.y = .13 * KF, this.firstPersonPosOffset.z = -.05 * KF, IF > .25 && (this.firstPersonPosOffset.y += .0012 * Math.sin(22 * (IF - .25) * Math.min(IF, .8)) * Math.min(IF, .8)), Jc.includes(this.typeObj.meta. … [truncated]
```

#### 1358. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11083` → after: `L11162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11162) · [Before (L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11083)

```diff
-         this.isCharging = !1, this.chargingStart = 0, this.firstPersonPosOffset.x = 0, this.firstPersonPosOffset.y = 0, this.firstPersonPosOffset.z = 0, null === (ss = this.lq.uH.getState(this.lq.I5, "playerCameraAdjustment")) || void 0 === ss || ss.fovMultiplier.removeMultiplier … [truncated]
+         this.isCharging = !1, this.chargingStart = 0, this.firstPersonPosOffset.x = 0, this.firstPersonPosOffset.y = 0, this.firstPersonPosOffset.z = 0, null === (FF = this.Nk.dD.getState(this.Nk.lN, "playerCameraAdjustment")) || void 0 === FF || FF.fovMultiplier.removeMultiplier … [truncated]
```

#### 1359. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11086` → after: `L11165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11165) · [Before (L11086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11086)

```diff
-         super.reset(), this.heldItemState.e_ === this.lq.I5 ? (this.isCharging && this.sendFinishCharging(!1, 0, null), this.finishCharging(!1, Date.now())) : this.clearChargingPose()
+         super.reset(), this.heldItemState.TE === this.Nk.lN ? (this.isCharging && this.sendFinishCharging(!1, 0, null), this.finishCharging(!1, Date.now())) : this.clearChargingPose()
```

#### 1360. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11089-L11092` → after: `L11168-L11171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11168-L11171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11168-L11171) · [Before (L11089-L11092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11089-L11092)

```diff
-         if (this.typeObj.requiresArrow && null === this.bloxd.getNearestArrowInInven(this.lq.I5, this.inInvenIdx)) return;
-         this.isCharging = !0, this.chargingStart = ss, this.lq.uH.GBs().canRunCombinator.setBooleanType("charging", !1);
-         const ds = this.bloxd.TJs(this.lq.I5),
-           xs = this.typeObj.chargeTime * Ns.f.getQuickChargeMultiplier(ds.getItemAtIdx(this.inInvenIdx)),
+         if (this.typeObj.requiresArrow && null === this.bloxd.getNearestArrowInInven(this.Nk.lN, this.inInvenIdx)) return;
+         this.isCharging = !0, this.chargingStart = FF, this.Nk.dD.EsF().canRunCombinator.setBooleanType("charging", !1);
+         const cF = this.bloxd.psF(this.Nk.lN),
+           IF = this.typeObj.chargeTime * GF.e.getQuickChargeMultiplier(cF.getItemAtIdx(this.inInvenIdx)),
```

#### 1361. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11094` → after: `L11173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11173) · [Before (L11094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11094)

```diff
-         Ks.k.EE("middleScreenBarInitiate", {
+         kF.k.YG("middleScreenBarInitiate", {
```

#### 1362. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11096` → after: `L11175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11175) · [Before (L11096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11096)

```diff
-           hd: !1,
+           bA: !1,
```

#### 1363. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11098` → after: `L11177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11177) · [Before (L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11098)

```diff
-         }), (0, Xs.sendColyMessage)(ns._j)
+         }), (0, iF.sendColyMessage)(jF.Uj)
```

#### 1364. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11101` → after: `L11180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11180) · [Before (L11101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11101)

```diff
-         if (this.firstPersonPosOffset.x = 0, this.firstPersonPosOffset.y = 0, this.firstPersonPosOffset.z = 0, this.lq.uH.getState(this.lq.I5, "playerCameraAdjustment").fovMultiplier.removeMultiplier("chargeableZoom"), this.updateItemToStage(1), this.lq.uH.GBs().canRunCombinator. … [truncated]
+         if (this.firstPersonPosOffset.x = 0, this.firstPersonPosOffset.y = 0, this.firstPersonPosOffset.z = 0, this.Nk.dD.getState(this.Nk.lN, "playerCameraAdjustment").fovMultiplier.removeMultiplier("chargeableZoom"), this.updateItemToStage(1), this.Nk.dD.EsF().canRunCombinator. … [truncated]
```

#### 1365. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11105-L11108` → after: `L11184-L11187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11184-L11187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11184-L11187) · [Before (L11105-L11108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11105-L11108)

```diff
-               fs = this.bloxd.getItemStat(this.lq.I5, this.getHeldName(), "chargeStages"),
-               Bs = null !== (xs = this.bloxd.getItemStat(this.lq.I5, this.getHeldName(), "minChargeStateToUse")) && void 0 !== xs ? xs : 1,
-               Gs = this.bloxd.TJs(this.lq.I5),
-               Ys = this.typeObj.chargeTime * Ns.f.getQuickChargeMultiplier(Gs.getItemAtIdx(this.inInvenIdx)),
+               KF = this.bloxd.getItemStat(this.Nk.lN, this.getHeldName(), "chargeStages"),
+               sF = null !== (IF = this.bloxd.getItemStat(this.Nk.lN, this.getHeldName(), "minChargeStateToUse")) && void 0 !== IF ? IF : 1,
+               AF = this.bloxd.psF(this.Nk.lN),
+               uF = this.typeObj.chargeTime * GF.e.getQuickChargeMultiplier(AF.getItemAtIdx(this.inInvenIdx)),
```

#### 1366. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11117-L11120` → after: `L11196-L11199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11196-L11199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11196-L11199) · [Before (L11117-L11120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11117-L11120)

```diff
-         (0, Xs.sendColyMessage)(ns.Ch, {
-           GE: ss,
-           YE: ds,
-           uB: fs
+         (0, iF.sendColyMessage)(jF.uh, {
+           ob: FF,
+           rb: cF,
+           Gu: KF
```

#### 1367. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11124` → after: `L11203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11203) · [Before (L11124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11124)

```diff
-         this.sendFinishCharging(!0, ss, qj.b.eat(this.lq.I5, this.inInvenIdx, this.typeObj.name)), wj.b.play("burp", 1).rate(.9 + .2 * Math.random())
+         this.sendFinishCharging(!0, FF, rc.b.eat(this.Nk.lN, this.inInvenIdx, this.typeObj.name)), Qc.c.play("burp", 1).rate(.9 + .2 * Math.random())
```

#### 1368. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11128` → after: `L11207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11207) · [Before (L11128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11128)

```diff
-         const ds = this.bloxd.TJs(this.lq.I5);
+         const cF = this.bloxd.psF(this.Nk.lN);
```

#### 1369. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11134` → after: `L11213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11213) · [Before (L11134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11134)

```diff
-         const ds = this.bloxd.TJs(this.lq.I5);
+         const cF = this.bloxd.psF(this.Nk.lN);
```

#### 1370. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11137` → after: `L11216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11216) · [Before (L11137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11137)

```diff
-           const fs = 1 === ss ? this.typeObj.meta.rootName : `${this.typeObj.meta.rootName}|meta|charging${ss}`,
+           const KF = 1 === FF ? this.typeObj.meta.rootName : `${this.typeObj.meta.rootName}|meta|charging${FF}`,
```

#### 1371. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11145` → after: `L11224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/98.js#L11224) · [Before (L11145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/98.js#L11145)

```diff
-         super(ss, ds, xs, fs, Bs), this.inInvenIdx = void 0, this.inUse = void 0, this.dir = void 0, this.gB = void 0, this.firstPersonPosOffset = new Fs.kK(.1, 0, .15), this.firstPersonRotation = new Fs.kK(0, -Math.PI / 2, Math.PI / 7)
+         super(FF, cF, IF, KF, sF), this.inInvenIdx = void 0, this.inUse = void 0, this.dir = void 0, this.Zu = void 0, this.firstPersonPosOffset = new BF.vY(.1, 0, .15), this.firstPersonRotation = new BF.vY(0, -Math.PI / 2, Math.PI / 7)
```
