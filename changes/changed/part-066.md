# Changed — Bundle Modifications Report (Part 066 / 137)

- **Updated at**: `2026-12-31T03:58 JST`
- **Part**: `66 / 137` (**441** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 065](part-065.md) · [Part 067 →](part-067.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/365.js` (f61kqq.249dffbe → 1snwdh.321deb68 · continued)

- **File**: `bundles/bloxd.io/chunks/js/365.js` (808 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999)

#### 237. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4292` → after: `L4292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4292) · [Before (L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4292)

```diff
-       return mm instanceof Jx && (mm.module && am.push(nm.g.styleModule.of(mm.module)), Qm = mm.themeType), (null === xm || void 0 === xm ? void 0 : xm.fallback) ? am.push(Zx.of(mm)) : Qm ? am.push(Ax.computeN([nm.g.darkTheme], (xm => xm.facet(nm.g.darkTheme) == ("dark" == Qm) ?  … [truncated]
+       return DD instanceof WE && (DD.module && cD.push(TD.e.styleModule.of(DD.module)), aD = DD.themeType), (null === ED || void 0 === ED ? void 0 : ED.fallback) ? cD.push(ME.of(DD)) : aD ? cD.push(wE.computeN([TD.e.darkTheme], (ED => ED.facet(TD.e.darkTheme) == ("dark" == aD) ?  … [truncated]
```

#### 238. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4296` → after: `L4296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4296) · [Before (L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4296)

```diff
-         this.markCache = Object.create(null), this.tree = Vm(mm.state), this.hx = this.buildDeco(mm, kx(mm.state)), this.decoratedTo = mm.viewport.to
+         this.markCache = Object.create(null), this.tree = FD(DD.state), this.AE = this.buildDeco(DD, AE(DD.state)), this.decoratedTo = DD.viewport.to
```

#### 239. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4306` → after: `L4306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4306) · [Before (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4306)

```diff
-         xm.length < Xm.to && !am && xm.type == this.tree.type && Om >= Xm.to ? (this.hx = this.hx.map(mm.changes), this.decoratedTo = Om) : (xm != this.tree || mm.viewportChanged || am) && (this.tree = xm, this.hx = this.buildDeco(mm.view, Qm), this.decoratedTo = Xm.to)
+         ED.length < mD.to && !cD && ED.type == this.tree.type && kD >= mD.to ? (this.AE = this.AE.map(DD.changes), this.decoratedTo = kD) : (ED != this.tree || DD.viewportChanged || cD) && (this.tree = ED, this.AE = this.buildDeco(DD.view, aD), this.decoratedTo = mD.to)
```

#### 240. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4309-L4310` → after: `L4309-L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4309-L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4309-L4310) · [Before (L4309-L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4309-L4310)

```diff
-         if (!xm || !this.tree.length) return nm.c.none;
-         let Qm = new Om.B;
+         if (!ED || !this.tree.length) return TD.b.none;
+         let aD = new kD.x;
```

#### 241. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4315-L4316` → after: `L4315-L4316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4315-L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4315-L4316) · [Before (L4315-L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4315-L4316)

```diff
-           of mm.yxm)(0, gm.e)(this.tree, xm, ((mm, xm, am) => {
-           Qm.add(mm, xm, this.markCache[am] || (this.markCache[am] = nm.c.mark({
+           of DD.YED)(0, vD.c)(this.tree, ED, ((DD, ED, cD) => {
+           aD.add(DD, ED, this.markCache[cD] || (this.markCache[cD] = TD.b.mark({
```

#### 242. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4323-L4324` → after: `L4323-L4324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4323-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4323-L4324) · [Before (L4323-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4323-L4324)

```diff
-     const Tx = Om.x.high(nm.l.fromClass(Sx, {
-         hx: mm => mm.hx
+     const GE = kD.u.high(TD.k.fromClass(NE, {
+         AE: DD => DD.AE
```

#### 243. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4327` → after: `L4327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4327) · [Before (L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4327)

```diff
-         tag: gm.k.meta,
+         tag: vD.j.meta,
```

#### 244. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4330` → after: `L4330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4330) · [Before (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4330)

```diff
-         tag: gm.k.link,
+         tag: vD.j.link,
```

#### 245. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4333` → after: `L4333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4333) · [Before (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4333)

```diff
-         tag: gm.k.heading,
+         tag: vD.j.heading,
```

#### 246. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4337` → after: `L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4337) · [Before (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4337)

```diff
-         tag: gm.k.emphasis,
+         tag: vD.j.emphasis,
```

#### 247. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4340` → after: `L4340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4340) · [Before (L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4340)

```diff
-         tag: gm.k.strong,
+         tag: vD.j.strong,
```

#### 248. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4343` → after: `L4343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4343) · [Before (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4343)

```diff
-         tag: gm.k.strikethrough,
+         tag: vD.j.strikethrough,
```

#### 249. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4346` → after: `L4346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4346) · [Before (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4346)

```diff
-         tag: gm.k.keyword,
+         tag: vD.j.keyword,
```

#### 250. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4349` → after: `L4349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4349) · [Before (L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4349)

```diff
-         tag: [gm.k.atom, gm.k.bool, gm.k.url, gm.k.contentSeparator, gm.k.labelName],
+         tag: [vD.j.atom, vD.j.bool, vD.j.url, vD.j.contentSeparator, vD.j.labelName],
```

#### 251. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4352` → after: `L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4352) · [Before (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4352)

```diff
-         tag: [gm.k.literal, gm.k.inserted],
+         tag: [vD.j.literal, vD.j.inserted],
```

#### 252. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4355` → after: `L4355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4355) · [Before (L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4355)

```diff
-         tag: [gm.k.string, gm.k.deleted],
+         tag: [vD.j.string, vD.j.deleted],
```

#### 253. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4358` → after: `L4358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4358) · [Before (L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4358)

```diff
-         tag: [gm.k.regexp, gm.k.escape, gm.k.special(gm.k.string)],
+         tag: [vD.j.regexp, vD.j.escape, vD.j.special(vD.j.string)],
```

#### 254. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4361` → after: `L4361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4361) · [Before (L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4361)

```diff
-         tag: gm.k.definition(gm.k.variableName),
+         tag: vD.j.definition(vD.j.variableName),
```

#### 255. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4364` → after: `L4364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4364) · [Before (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4364)

```diff
-         tag: gm.k.local(gm.k.variableName),
+         tag: vD.j.local(vD.j.variableName),
```

#### 256. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4367` → after: `L4367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4367) · [Before (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4367)

```diff
-         tag: [gm.k.typeName, gm.k.namespace],
+         tag: [vD.j.typeName, vD.j.namespace],
```

#### 257. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4370` → after: `L4370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4370) · [Before (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4370)

```diff
-         tag: gm.k.className,
+         tag: vD.j.className,
```

#### 258. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4373` → after: `L4373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4373) · [Before (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4373)

```diff
-         tag: [gm.k.special(gm.k.variableName), gm.k.macroName],
+         tag: [vD.j.special(vD.j.variableName), vD.j.macroName],
```

#### 259. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4376` → after: `L4376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4376) · [Before (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4376)

```diff
-         tag: gm.k.definition(gm.k.propertyName),
+         tag: vD.j.definition(vD.j.propertyName),
```

#### 260. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4379` → after: `L4379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4379) · [Before (L4379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4379)

```diff
-         tag: gm.k.comment,
+         tag: vD.j.comment,
```

#### 261. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4382` → after: `L4382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4382) · [Before (L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4382)

```diff
-         tag: gm.k.invalid,
+         tag: vD.j.invalid,
```

#### 262. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4385` → after: `L4385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4385) · [Before (L4385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4385)

```diff
-       dx = nm.g.baseTheme({
+       KE = TD.e.baseTheme({
```

#### 263. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4395-L4396` → after: `L4395-L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4395-L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4395-L4396) · [Before (L4395-L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4395-L4396)

```diff
-       fx = Om.s.define({
-         combine: mm => (0, Om.Y)(mm, {
+       rE = kD.p.define({
+         combine: DD => (0, kD.Q)(DD, {
```

#### 264. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4403` → after: `L4403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4403) · [Before (L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4403)

```diff
-       hx = nm.c.mark({
+       qE = TD.b.mark({
```

#### 265. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4406` → after: `L4406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4406) · [Before (L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4406)

```diff
-       Ux = nm.c.mark({
+       BE = TD.b.mark({
```

#### 266. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4412` → after: `L4412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4412) · [Before (L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4412)

```diff
-         Qm = mm.matched ? hx : Ux;
+         aD = DD.matched ? qE : BE;
```

#### 267. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4419` → after: `L4419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4419) · [Before (L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4419)

```diff
-       for (let am of mm.selection.iy) {
+       for (let cD of DD.selection.zy) {
```

#### 268. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4424` → after: `L4424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4424) · [Before (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4424)

```diff
-       return nm.c.set(xm, !0)
+       return TD.b.set(ED, !0)
```

#### 269. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4426` → after: `L4426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4426) · [Before (L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4426)

```diff
-     const Ix = [nm.l.fromClass(class {
+     const XE = [TD.k.fromClass(class {
```

#### 270. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4428` → after: `L4428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4428) · [Before (L4428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4428)

```diff
-         this.paused = !1, this.hx = wx(mm.state)
+         this.paused = !1, this.AE = RE(DD.state)
```

#### 271. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4431` → after: `L4431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4431) · [Before (L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4431)

```diff
-         (mm.docChanged || mm.selectionSet || this.paused) && (mm.view.composing ? (this.hx = this.hx.map(mm.changes), this.paused = !0) : (this.hx = wx(mm.state), this.paused = !1))
+         (DD.docChanged || DD.selectionSet || this.paused) && (DD.view.composing ? (this.AE = this.AE.map(DD.changes), this.paused = !0) : (this.AE = RE(DD.state), this.paused = !1))
```

#### 272. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4434` → after: `L4434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4434) · [Before (L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4434)

```diff
-       hx: mm => mm.hx
+       AE: DD => DD.AE
```

#### 273. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4441` → after: `L4441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4441) · [Before (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4441)

```diff
-     const Bx = new Xm.k;
+     const LE = new mD.h;
```

#### 274. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4444` → after: `L4444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4444) · [Before (L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4444)

```diff
-       let am = mm.prop(xm < 0 ? Xm.k.openedBy : Xm.k.closedBy);
+       let cD = DD.prop(ED < 0 ? mD.h.openedBy : mD.h.closedBy);
```

#### 275. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4472` → after: `L4472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4472) · [Before (L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4472)

```diff
-         if (Qm < 0 ? !xm : xm == mm.doc.length) return null;
+         if (aD < 0 ? !ED : ED == DD.doc.length) return null;
```

#### 276. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4556` → after: `L4556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4556) · [Before (L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4556)

```diff
-       jx = [Xm.o.none],
+       hE = [mD.m.none],
```

#### 277. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4584-L4585` → after: `L4584-L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4584-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4584-L4585) · [Before (L4584-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4584-L4585)

```diff
-           let am = mm[Qm] || gm.k[Qm];
-           am ? "function" == typeof am ? xm.length ? xm = xm.map(am) : Cx(Qm, `Modifier ${Qm} used at start of tag`) : xm.length ? Cx(Qm, `Tag ${Qm} used as modifier`) : xm = Array.isArray(am) ? am : [am] : Cx(Qm, `Unknown highlighting tag ${Qm}`)
+           let cD = DD[aD] || vD.j[aD];
+           cD ? "function" == typeof cD ? ED.length ? ED = ED.map(cD) : gE(aD, `Modifier ${aD} used at start of tag`) : ED.length ? gE(aD, `Tag ${aD} used as modifier`) : ED = Array.isArray(cD) ? cD : [cD] : gE(aD, `Unknown highlighting tag ${aD}`)
```

#### 278. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4594` → after: `L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4594) · [Before (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4594)

```diff
-       let Ym = zx[Om] = Xm.o.define({
+       let nD = UE[kD] = mD.m.define({
```

#### 279. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4597` → after: `L4597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4597) · [Before (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4597)

```diff
-         props: [(0, gm.i)({
+         props: [(0, vD.e)({
```

#### 280. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4603` → after: `L4603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4603) · [Before (L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4603)

```diff
-     nm.f.RTL, nm.f.LTR
+     TD.d.RTL, TD.d.LTR
```

#### 281. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4605` → after: `L4605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4605) · [Before (L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4605)

```diff
-   55139: (mm, xm, Qm) => {
+   55575: (DD, ED, aD) => {
```

#### 282. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4607-L4608` → after: `L4607-L4608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4607-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4607-L4608) · [Before (L4607-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4607-L4608)

```diff
-       c: () => tm,
-       f: () => km
+       b: () => bD,
+       d: () => AD
```

#### 283. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4610-L4612` → after: `L4610-L4612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4610-L4612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4610-L4612) · [Before (L4610-L4612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4610-L4612)

```diff
-     var am = Qm(55090),
-       Xm = Qm(55085),
-       Om = Qm(55096);
+     var cD = aD(55524),
+       mD = aD(55517),
+       kD = aD(55537);
```

#### 284. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4626` → after: `L4626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4626) · [Before (L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4626)

```diff
-           cm = new Xm.B,
+           sD = new mD.x,
```

#### 285. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4663` → after: `L4663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4663) · [Before (L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4663)

```diff
-           if (Om) cm.add(mm, mm, am.c.widget({
+           if (kD) sD.add(DD, DD, cD.b.widget({
```

#### 286. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4669` → after: `L4669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4669) · [Before (L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4669)

```diff
-             cm.add(mm, xm, am.c.mark({
+             sD.add(DD, ED, cD.b.mark({
```

#### 287. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4709` → after: `L4709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4709) · [Before (L4709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4709)

```diff
-       return mm.field(bm, !1) ? xm : xm.concat(Xm.J.appendConfig.of(Nm))
+       return DD.field(CD, !1) ? ED : ED.concat(mD.E.appendConfig.of(JD))
```

#### 288. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4711-L4715` → after: `L4711-L4715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4711-L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4711-L4715) · [Before (L4711-L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4711-L4715)

```diff
-     const ym = Xm.J.define(),
-       em = Xm.J.define(),
-       Fm = Xm.J.define(),
-       bm = Xm.K.define({
-         create: () => new gm(am.c.none, null, null),
+     const uD = mD.E.define(),
+       yD = mD.E.define(),
+       SD = mD.E.define(),
+       CD = mD.F.define({
+         create: () => new vD(cD.b.none, null, null),
```

#### 289. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4733` → after: `L4733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4733) · [Before (L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4733)

```diff
-         provide: mm => [am.hb.from(mm, (mm => mm.panel)), am.g.hx.from(mm, (mm => mm.diagnostics))]
+         provide: DD => [cD.bb.from(DD, (DD => DD.panel)), cD.e.AE.from(DD, (DD => DD.diagnostics))]
```

#### 290. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4735` → after: `L4735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4735) · [Before (L4735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4735)

```diff
-     const Vm = am.c.mark({
+     const FD = cD.b.mark({
```

#### 291. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4763` → after: `L4763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4763) · [Before (L4763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4763)

```diff
-       return (0, Om.b)("ul", {
+       return (0, kD.e)("ul", {
```

#### 292. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4780` → after: `L4780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4780) · [Before (L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4780)

```diff
-           let Qm = (0, am.x)(mm, dm.open);
+           let aD = (0, cD.w)(DD, KD.open);
```

#### 293. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4800` → after: `L4800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4800) · [Before (L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4800)

```diff
-       Jm = am.l.fromClass(class {
+       WD = cD.k.fromClass(class {
```

#### 294. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4832` → after: `L4832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4832) · [Before (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4832)

```diff
-               (0, am.U)(this.view.state, mm)
+               (0, cD.S)(this.view.state, DD)
```

#### 295. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4847` → after: `L4847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4847) · [Before (L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4847)

```diff
-     const Am = Xm.s.define({
+     const wD = mD.p.define({
```

#### 296. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4850` → after: `L4850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4850) · [Before (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4850)

```diff
-         ...(0, Xm.Y)(mm.map((mm => mm.config)), {
+         ...(0, mD.Q)(DD.map((DD => DD.config)), {
```

#### 297. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4860-L4861` → after: `L4860-L4861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4860-L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4860-L4861) · [Before (L4860-L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4860-L4861)

```diff
-           needsRefresh: (mm, xm) => mm ? xm ? Qm => mm(Qm) || xm(Qm) : mm : xm,
-           hideOn: (mm, xm) => mm ? xm ? (Qm, am, Xm) => mm(Qm, am, Xm) || xm(Qm, am, Xm) : mm : xm,
+           needsRefresh: (DD, ED) => DD ? ED ? aD => DD(aD) || ED(aD) : DD : ED,
+           hideOn: (DD, ED) => DD ? ED ? (aD, cD, mD) => DD(aD, cD, mD) || ED(aD, cD, mD) : DD : ED,
```

#### 298. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4868` → after: `L4868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4868) · [Before (L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4868)

```diff
-       return mm ? xm ? (Qm, am) => xm(mm(Qm, am), am) : mm : xm
+       return DD ? ED ? (aD, cD) => ED(DD(aD, cD), cD) : DD : ED
```

#### 299. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4881` → after: `L4881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4881) · [Before (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4881)

```diff
-       if (mm) mm: for (let {
+       if (DD) DD: for (let {
```

#### 300. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4900` → after: `L4900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4900) · [Before (L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4900)

```diff
-       return (0, Om.b)("li", {
+       return (0, kD.e)("li", {
```

#### 301. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4902` → after: `L4902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4902) · [Before (L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4902)

```diff
-       }, (0, Om.b)("span", {
+       }, (0, kD.e)("span", {
```

#### 302. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4916` → after: `L4916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4916) · [Before (L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4916)

```diff
-           ym = Km < 0 ? cm : [cm.slice(0, Km), (0, Om.b)("u", cm.slice(Km, Km + 1)), cm.slice(Km + 1)],
+           uD = ID < 0 ? sD : [sD.slice(0, ID), (0, kD.e)("u", sD.slice(ID, ID + 1)), sD.slice(ID + 1)],
```

#### 303. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4918` → after: `L4918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4918) · [Before (L4918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4918)

```diff
-         return (0, Om.b)("button", {
+         return (0, kD.e)("button", {
```

#### 304. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4923` → after: `L4923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4923) · [Before (L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4923)

```diff
-           "aria-label": ` Action: ${cm}${Km<0?"":` (access key "${Xm[am]})"`}.`
+           "aria-label": ` Action: ${sD}${ID<0?"":` (access key "${mD[cD]})"`}.`
```

#### 305. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4925` → after: `L4925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4925) · [Before (L4925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4925)

```diff
-       })), xm.source && (0, Om.b)("div", {
+       })), ED.source && (0, kD.e)("div", {
```

#### 306. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4929` → after: `L4929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4929) · [Before (L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4929)

```diff
-     class Tm extends am.p {
+     class GD extends cD.n {
```

#### 307. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4937` → after: `L4937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4937) · [Before (L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4937)

```diff
-         return (0, Om.b)("span", {
+         return (0, kD.e)("span", {
```

#### 308. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4950` → after: `L4950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4950) · [Before (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4950)

```diff
-         this.list = (0, Om.b)("ul", {
+         this.list = (0, kD.e)("ul", {
```

#### 309. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4981` → after: `L4981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4981) · [Before (L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4981)

```diff
-         }), this.dom = (0, Om.b)("div", {
+         }), this.dom = (0, kD.e)("div", {
```

#### 310. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4983` → after: `L4983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L4983) · [Before (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L4983)

```diff
-         }, this.list, (0, Om.b)("button", {
+         }, this.list, (0, kD.e)("button", {
```

#### 311. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5033` → after: `L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5033) · [Before (L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5033)

```diff
-             xm.top < Qm.top ? this.list.scrollTop -= (Qm.top - xm.top) / am : xm.bottom > Qm.bottom && (this.list.scrollTop += (xm.bottom - Qm.bottom) / am)
+             ED.top < aD.top ? this.list.scrollTop -= (aD.top - ED.top) / cD : ED.bottom > aD.bottom && (this.list.scrollTop += (ED.bottom - aD.bottom) / cD)
```

#### 312. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5069` → after: `L5069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5069) · [Before (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5069)

```diff
-       return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(mm)}</svg>')`
+       return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(DD)}</svg>')`
```

#### 313. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5073` → after: `L5073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5073) · [Before (L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5073)

```diff
-       return sm(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${mm}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
+       return HD(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${DD}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
```

#### 314. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5075` → after: `L5075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5075) · [Before (L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5075)

```diff
-     const fm = am.g.baseTheme({
+     const rD = cD.e.baseTheme({
```

#### 315. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5216-L5217` → after: `L5216-L5217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5216-L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5216-L5217) · [Before (L5216-L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5216-L5217)

```diff
-     am.j;
-     const Nm = [bm, am.g.hx.compute([bm], (mm => {
+     cD.h;
+     const JD = [CD, cD.e.AE.compute([CD], (DD => {
```

#### 316. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5222-L5223` → after: `L5222-L5223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5222-L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5222-L5223) · [Before (L5222-L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5222-L5223)

```diff
-       return xm && Qm && xm.from != xm.to ? am.c.set([Vm.range(xm.from, xm.to)]) : am.c.none
-     })), (0, am.Q)(Dm, {
+       return ED && aD && ED.from != ED.to ? cD.b.set([FD.range(ED.from, ED.to)]) : cD.b.none
+     })), (0, cD.L)(jD, {
```

#### 317. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5227` → after: `L5227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5227) · [Before (L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5227)

```diff
-   55132: (mm, xm, Qm) => {
+   55571: (DD, ED, aD) => {
```

#### 318. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5229-L5231` → after: `L5229-L5231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5229-L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5229-L5231) · [Before (L5229-L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5229-L5231)

```diff
-       b: () => Hm,
-       c: () => um,
-       f: () => mx
+       d: () => OD,
+       g: () => VD,
+       j: () => dD
```

#### 319. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5233-L5235` → after: `L5233-L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5233-L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5233-L5235) · [Before (L5233-L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5233-L5235)

```diff
-     var am = Qm(55090),
-       Xm = Qm(55085),
-       Om = Qm(55096);
+     var cD = aD(55524),
+       mD = aD(55517),
+       kD = aD(55537);
```

#### 320. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5253` → after: `L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5253) · [Before (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5253)

```diff
-         return (0, Xm.Q)(this.buffer, this.bufferPos)
+         return (0, mD.L)(this.buffer, this.bufferPos)
```

#### 321. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5263` → after: `L5263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5263) · [Before (L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5263)

```diff
-           let xm = (0, Xm.eb)(mm),
+           let ED = (0, mD.bb)(DD),
```

#### 322. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5265` → after: `L5265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5265) · [Before (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5265)

```diff
-           this.bufferPos += (0, Xm.U)(mm);
+           this.bufferPos += (0, mD.O)(DD);
```

#### 323. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5402-L5403` → after: `L5402-L5403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5402-L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5402-L5403) · [Before (L5402-L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5402-L5403)

```diff
-       Dm = Xm.s.define({
-         combine: mm => (0, Xm.Y)(mm, Vm, {
+       jD = mD.p.define({
+         combine: DD => (0, mD.Q)(DD, FD, {
```

#### 324. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5414` → after: `L5414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5414) · [Before (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5414)

```diff
-     const Pm = am.c.mark({
+     const eD = cD.b.mark({
```

#### 325. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5417` → after: `L5417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5417) · [Before (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5417)

```diff
-       tm = am.c.mark({
+       bD = cD.b.mark({
```

#### 326. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5424` → after: `L5424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5424) · [Before (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5424)

```diff
-     const Am = am.l.fromClass(class {
+     const wD = cD.k.fromClass(class {
```

#### 327. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5426` → after: `L5426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5426) · [Before (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5426)

```diff
-           this.hx = this.getDeco(mm)
+           this.AE = this.getDeco(DD)
```

#### 328. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5429` → after: `L5429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5429) · [Before (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5429)

```diff
-           (mm.selectionSet || mm.docChanged || mm.viewportChanged) && (this.hx = this.getDeco(mm.view))
+           (DD.selectionSet || DD.docChanged || DD.viewportChanged) && (this.AE = this.getDeco(DD.view))
```

#### 329. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5437` → after: `L5437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5437) · [Before (L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5437)

```diff
-           if (Om.iy.length > 1) return am.c.none;
+           if (kD.zy.length > 1) return cD.b.none;
```

#### 330. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5441` → after: `L5441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5441) · [Before (L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5441)

```diff
-             if (!xm.highlightWordAroundCursor) return am.c.none;
+             if (!ED.highlightWordAroundCursor) return cD.b.none;
```

#### 331. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5443` → after: `L5443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5443) · [Before (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5443)

```diff
-             if (!mm) return am.c.none;
+             if (!DD) return cD.b.none;
```

#### 332. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5447` → after: `L5447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5447) · [Before (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5447)

```diff
-             if (mm < xm.minSelectionLength || mm > 200) return am.c.none;
+             if (DD < ED.minSelectionLength || DD > 200) return cD.b.none;
```

#### 333. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5451-L5452` → after: `L5451-L5452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5451-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5451-L5452) · [Before (L5451-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5451-L5452)

```diff
-                 }(cm, Qm, Ym.from, Ym.to)) return am.c.none
-             } else if (nm = Qm.sliceDoc(Ym.from, Ym.to), !nm) return am.c.none
+                 }(sD, aD, nD.from, nD.to)) return cD.b.none
+             } else if (TD = aD.sliceDoc(nD.from, nD.to), !TD) return cD.b.none
```

#### 334. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5455` → after: `L5455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5455) · [Before (L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5455)

```diff
-           for (let Xm of mm.yxm) {
+           for (let mD of DD.YED) {
```

#### 335. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5462` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5462) · [Before (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5462)

```diff
-               if ((!cm || Jm(cm, Qm, Xm, Om)) && (Ym.empty && Xm <= Ym.from && Om >= Ym.to ? Km.push(tm.range(Xm, Om)) : (Xm >= Ym.to || Om <= Ym.from) && Km.push(Pm.range(Xm, Om)), Km.length > xm.maxMatches)) return am.c.none
+               if ((!sD || WD(sD, aD, mD, kD)) && (nD.empty && mD <= nD.from && kD >= nD.to ? ID.push(bD.range(mD, kD)) : (mD >= nD.to || kD <= nD.from) && ID.push(eD.range(mD, kD)), ID.length > ED.maxMatches)) return cD.b.none
```

#### 336. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5465` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5465) · [Before (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5465)

```diff
-           return am.c.set(Km)
+           return cD.b.set(ID)
```

#### 337. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5468` → after: `L5468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5468) · [Before (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5468)

```diff
-         hx: mm => mm.hx
+         AE: DD => DD.AE
```

#### 338. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5470` → after: `L5470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5470) · [Before (L5470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5470)

```diff
-       Zm = am.g.baseTheme({
+       MD = cD.e.baseTheme({
```

#### 339. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5478-L5479` → after: `L5478-L5479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5478-L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5478-L5479) · [Before (L5478-L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5478-L5479)

```diff
-     const km = Xm.s.define({
-       combine: mm => (0, Xm.Y)(mm, {
+     const AD = mD.p.define({
+       combine: DD => (0, mD.Q)(DD, {
```

#### 340. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5486` → after: `L5486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5486) · [Before (L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5486)

```diff
-         scrollToMatch: mm => am.g.scrollIntoView(mm)
+         scrollToMatch: DD => cD.e.scrollIntoView(DD)
```

#### 341. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5500` → after: `L5500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5500) · [Before (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5500)

```diff
-         return this.literal ? mm : mm.replace(/\\([nrt\\])/g, ((mm, xm) => "n" == xm ? "\n" : "r" == xm ? "\r" : "t" == xm ? "\t" : "\\"))
+         return this.literal ? DD : DD.replace(/\\([nrt\\])/g, ((DD, ED) => "n" == ED ? "\n" : "r" == ED ? "\r" : "t" == ED ? "\t" : "\\"))
```

#### 342. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5511` → after: `L5511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5511) · [Before (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5511)

```diff
-           am = mm.doc ? mm : Xm.o.create({
+           cD = DD.doc ? DD : mD.o.create({
```

#### 343. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5591` → after: `L5591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5591) · [Before (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5591)

```diff
-       return mm.slice((0, Xm.bb)(mm, xm, !1), xm)
+       return DD.slice((0, mD.Y)(DD, ED, !1), ED)
```

#### 344. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5595` → after: `L5595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5595) · [Before (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5595)

```diff
-       return mm.slice(xm, (0, Xm.bb)(mm, xm))
+       return DD.slice(ED, (0, mD.Y)(DD, ED))
```

#### 345. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5640-L5642` → after: `L5640-L5642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5640-L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5640-L5642) · [Before (L5640-L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5640-L5642)

```diff
-     const hm = Xm.J.define(),
-       Um = Xm.J.define(),
-       Nm = Xm.K.define({
+     const qD = mD.E.define(),
+       BD = mD.E.define(),
+       JD = mD.F.define({
```

#### 346. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5645` → after: `L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5645) · [Before (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5645)

```diff
-           for (let Qm of xm.effects) Qm.is(hm) ? mm = new wm(Qm.value.create(), mm.panel) : Qm.is(Um) && (mm = new wm(mm.query, Qm.value ? qm : null));
+           for (let aD of ED.effects) aD.is(qD) ? DD = new RD(aD.value.create(), DD.panel) : aD.is(BD) && (DD = new RD(DD.query, aD.value ? YD : null));
```

#### 347. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5648` → after: `L5648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5648) · [Before (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5648)

```diff
-         provide: mm => am.hb.from(mm, (mm => mm.panel))
+         provide: DD => cD.bb.from(DD, (DD => DD.panel))
```

#### 348. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5655` → after: `L5655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5655) · [Before (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5655)

```diff
-     const Im = am.c.mark({
+     const XD = cD.b.mark({
```

#### 349. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5658` → after: `L5658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5658) · [Before (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5658)

```diff
-       Em = am.c.mark({
+       oD = cD.b.mark({
```

#### 350. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5661` → after: `L5661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5661) · [Before (L5661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5661)

```diff
-       Bm = am.l.fromClass(class {
+       LD = cD.k.fromClass(class {
```

#### 351. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5663` → after: `L5663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5663) · [Before (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5663)

```diff
-           this.view = mm, this.hx = this.highlight(mm.state.field(Nm))
+           this.view = DD, this.AE = this.highlight(DD.state.field(JD))
```

#### 352. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5667` → after: `L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5667) · [Before (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5667)

```diff
-           (xm != mm.startState.field(Nm) || mm.docChanged || mm.selectionSet || mm.viewportChanged) && (this.hx = this.highlight(xm))
+           (ED != DD.startState.field(JD) || DD.docChanged || DD.selectionSet || DD.viewportChanged) && (this.AE = this.highlight(ED))
```

#### 353. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5674` → after: `L5674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5674) · [Before (L5674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5674)

```diff
-           if (!Qm || !xm.spec.valid) return am.c.none;
+           if (!aD || !ED.spec.valid) return cD.b.none;
```

#### 354. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5677-L5678` → after: `L5677-L5678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5677-L5678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5677-L5678) · [Before (L5677-L5678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5677-L5678)

```diff
-           } = this, nm = new Xm.B;
-           for (let am = 0, Xm = Om.yxm, gm = Xm.length; am < gm; am++) {
+           } = this, TD = new mD.x;
+           for (let cD = 0, mD = kD.YED, vD = mD.length; cD < vD; cD++) {
```

#### 355. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5685-L5686` → after: `L5685-L5686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5685-L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5685-L5686) · [Before (L5685-L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5685-L5686)

```diff
-               let Qm = Om.state.selection.iy.some((Qm => Qm.from == mm && Qm.to == xm));
-               nm.add(mm, xm, Qm ? Em : Im)
+               let aD = kD.state.selection.zy.some((aD => aD.from == DD && aD.to == ED));
+               TD.add(DD, ED, aD ? oD : XD)
```

#### 356. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5692` → after: `L5692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5692) · [Before (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5692)

```diff
-         hx: mm => mm.hx
+         AE: DD => DD.AE
```

#### 357. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5708` → after: `L5708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5708) · [Before (L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5708)

```diff
-         let nm = Xm.m.single(Om.from, Om.to),
+         let TD = mD.n.single(kD.from, kD.to),
```

#### 358. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5725` → after: `L5725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5725) · [Before (L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5725)

```diff
-         let gm = Xm.m.single(nm.from, nm.to),
+         let vD = mD.n.single(TD.from, TD.to),
```

#### 359. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5738` → after: `L5738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5738) · [Before (L5738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5738)

```diff
-           selection: Xm.m.create(am.map((mm => Xm.m.range(mm.from, mm.to)))),
+           selection: mD.n.create(cD.map((DD => mD.n.range(DD.from, DD.to)))),
```

#### 360. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5761` → after: `L5761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5761) · [Before (L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5761)

```diff
-         }), ym = Qm.nextMatch(Om, ym.from, ym.to), Fm.push(am.g.announce.of(Om.phrase("replaced match on line $", Om.doc.lineAt(nm).number) + ".")));
+         }), uD = aD.nextMatch(kD, uD.from, uD.to), SD.push(cD.e.announce.of(kD.phrase("replaced match on line $", kD.doc.lineAt(TD).number) + ".")));
```

#### 361. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5763` → after: `L5763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5763) · [Before (L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5763)

```diff
-         return ym && (cm = Xm.m.single(ym.from, ym.to).map(bm), Fm.push(Ox(mm, ym)), Fm.push(Om.facet(km).scrollToMatch(cm.main, mm))), mm.dispatch({
+         return uD && (sD = mD.n.single(uD.from, uD.to).map(CD), SD.push(mE(DD, uD)), SD.push(kD.facet(AD).scrollToMatch(sD.main, DD))), DD.dispatch({
```

#### 362. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5790` → after: `L5790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5790) · [Before (L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5790)

```diff
-           effects: am.g.announce.of(Om),
+           effects: cD.e.announce.of(kD),
```

#### 363. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5806-L5810` → after: `L5806-L5810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5806-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5806-L5810) · [Before (L5806-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5806-L5810)

```diff
-         search: (null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.literal) && void 0 !== Qm ? Qm : cm.literal) ? Ym : Ym.replace(/\n/g, "\\n"),
-         caseSensitive: null !== (am = null === xm || void 0 === xm ? void 0 : xm.caseSensitive) && void 0 !== am ? am : cm.caseSensitive,
-         literal: null !== (Xm = null === xm || void 0 === xm ? void 0 : xm.literal) && void 0 !== Xm ? Xm : cm.literal,
-         regexp: null !== (Om = null === xm || void 0 === xm ? void 0 : xm.regexp) && void 0 !== Om ? Om : cm.regexp,
-         wholeWord: null !== (nm = null === xm || void 0 === xm ? void 0 : xm.wholeWord) && void 0 !== nm ? nm : cm.wholeWord
+         search: (null !== (aD = null === ED || void 0 === ED ? void 0 : ED.literal) && void 0 !== aD ? aD : sD.literal) ? nD : nD.replace(/\n/g, "\\n"),
+         caseSensitive: null !== (cD = null === ED || void 0 === ED ? void 0 : ED.caseSensitive) && void 0 !== cD ? cD : sD.caseSensitive,
+         literal: null !== (mD = null === ED || void 0 === ED ? void 0 : ED.literal) && void 0 !== mD ? mD : sD.literal,
+         regexp: null !== (kD = null === ED || void 0 === ED ? void 0 : ED.regexp) && void 0 !== kD ? kD : sD.regexp,
+         wholeWord: null !== (TD = null === ED || void 0 === ED ? void 0 : ED.wholeWord) && void 0 !== TD ? TD : sD.wholeWord
```

#### 364. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5815` → after: `L5815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5815) · [Before (L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5815)

```diff
-       let xm = (0, am.x)(mm, qm);
+       let ED = (0, cD.w)(DD, YD);
```

#### 365. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5834` → after: `L5834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5834) · [Before (L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5834)

```diff
-           effects: [Um.of(!0), xm ? hm.of(zm(mm.state, xm.query.spec)) : Xm.J.appendConfig.of(gx)]
+           effects: [BD.of(!0), ED ? qD.of(UD(DD.state, ED.query.spec)) : mD.E.appendConfig.of(TE)]
```

#### 366. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5841` → after: `L5841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5841) · [Before (L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5841)

```diff
-         let Qm = (0, am.x)(mm, qm);
+         let aD = (0, cD.w)(DD, YD);
```

#### 367. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5873` → after: `L5873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5873) · [Before (L5873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5873)

```diff
-           if (am.iy.length > 1 || am.main.empty) return !1;
+           if (cD.zy.length > 1 || cD.main.empty) return !1;
```

#### 368. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5880` → after: `L5880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5880) · [Before (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5880)

```diff
-             Km.value.from == Om && (cm = Ym.length), Ym.push(Xm.m.range(Km.value.from, Km.value.to))
+             ID.value.from == kD && (sD = nD.length), nD.push(mD.n.range(ID.value.from, ID.value.to))
```

#### 369. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5883` → after: `L5883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5883) · [Before (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5883)

```diff
-             selection: Xm.m.create(Ym, cm),
+             selection: mD.n.create(nD, sD),
```

#### 370. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5895` → after: `L5895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5895) · [Before (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5895)

```diff
-           } = (0, am.eb)(mm, {
+           } = (0, cD._)(DD, {
```

#### 371. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5913` → after: `L5913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5913) · [Before (L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5913)

```diff
-               Fm = cm ? +cm : gm.number;
+               SD = sD ? +sD : vD.number;
```

#### 372. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5919` → after: `L5919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5919) · [Before (L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5919)

```diff
-               Vm = Xm.m.cursor(bm.from + Math.max(0, Math.min(em, bm.length)));
+               FD = mD.n.cursor(CD.from + Math.max(0, Math.min(yD, CD.length)));
```

#### 373. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5921` → after: `L5921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5921) · [Before (L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5921)

```diff
-               effects: [Om, am.g.scrollIntoView(Vm.from, {
+               effects: [kD, cD.e.scrollIntoView(FD.from, {
```

#### 374. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5935` → after: `L5935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5935) · [Before (L5935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5935)

```diff
-             iy: Om
+             zy: kD
```

#### 375. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5943` → after: `L5943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5943) · [Before (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5943)

```diff
-             } = xm, Om = Xm.m.create(am.iy.map((mm => xm.wordAt(mm.head) || Xm.m.cursor(mm.head))), am.mainIndex);
+             } = ED, kD = mD.n.create(cD.zy.map((DD => ED.wordAt(DD.head) || mD.n.cursor(DD.head))), cD.mainIndex);
```

#### 376. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5952` → after: `L5952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5952) · [Before (L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5952)

```diff
-           if (xm.selection.iy.some((mm => xm.sliceDoc(mm.from, mm.to) != nm))) return !1;
+           if (ED.selection.zy.some((DD => ED.sliceDoc(DD.from, DD.to) != TD))) return !1;
```

#### 377. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5956` → after: `L5956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5956) · [Before (L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5956)

```diff
-               iy: am
+               zy: cD
```

#### 378. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5972-L5973` → after: `L5972-L5973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5972-L5973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5972-L5973) · [Before (L5972-L5973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5972-L5973)

```diff
-             selection: xm.selection.addRange(Xm.m.range(Ym.from, Ym.to), !1),
-             effects: am.g.scrollIntoView(Ym.to)
+             selection: ED.selection.addRange(mD.n.range(nD.from, nD.to), !1),
+             effects: cD.e.scrollIntoView(nD.to)
```

#### 379. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5984` → after: `L5984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5984) · [Before (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5984)

```diff
-           return (0, Om.b)("button", {
+           return (0, kD.e)("button", {
```

#### 380. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L5991` → after: `L5991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L5991) · [Before (L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L5991)

```diff
-         this.commit = this.commit.bind(this), this.searchField = (0, Om.b)("input", {
+         this.commit = this.commit.bind(this), this.searchField = (0, kD.e)("input", {
```

#### 381. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6001` → after: `L6001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6001) · [Before (L6001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6001)

```diff
-         }), this.replaceField = (0, Om.b)("input", {
+         }), this.replaceField = (0, kD.e)("input", {
```

#### 382. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6010` → after: `L6010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6010) · [Before (L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6010)

```diff
-         }), this.caseField = (0, Om.b)("input", {
+         }), this.caseField = (0, kD.e)("input", {
```

#### 383. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6016` → after: `L6016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6016) · [Before (L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6016)

```diff
-         }), this.reField = (0, Om.b)("input", {
+         }), this.reField = (0, kD.e)("input", {
```

#### 384. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6022` → after: `L6022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6022) · [Before (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6022)

```diff
-         }), this.wordField = (0, Om.b)("input", {
+         }), this.wordField = (0, kD.e)("input", {
```

#### 385. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6028` → after: `L6028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6028) · [Before (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6028)

```diff
-         }), this.dom = (0, Om.b)("div", {
+         }), this.dom = (0, kD.e)("div", {
```

#### 386. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6031` → after: `L6031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6031) · [Before (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6031)

```diff
-         }, [this.searchField, Qm("next", (() => lm(mm)), [Qx(mm, "next")]), Qm("prev", (() => Mm(mm)), [Qx(mm, "previous")]), Qm("select", (() => im(mm)), [Qx(mm, "all")]), (0, Om.b)("label", null, [this.caseField, Qx(mm, "match case")]), (0, Om.b)("label", null, [this.reField, Q … [truncated]
+         }, [this.searchField, aD("next", (() => iD(DD)), [EE(DD, "next")]), aD("prev", (() => zD(DD)), [EE(DD, "previous")]), aD("select", (() => fD(DD)), [EE(DD, "all")]), (0, kD.e)("label", null, [this.caseField, EE(DD, "match case")]), (0, kD.e)("label", null, [this.reField, E … [truncated]
```

#### 387. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6051` → after: `L6051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6051) · [Before (L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6051)

```diff
-         (0, am.bb)(this.view, mm, "search-panel") ? mm.preventDefault(): 13 == mm.keyCode && mm.target == this.searchField ? (mm.preventDefault(), (mm.shiftKey ? Mm : lm)(this.view)) : 13 == mm.keyCode && mm.target == this.replaceField && (mm.preventDefault(), Wm(this.view))
+         (0, cD.X)(this.view, DD, "search-panel") ? DD.preventDefault(): 13 == DD.keyCode && DD.target == this.searchField ? (DD.preventDefault(), (DD.shiftKey ? zD : iD)(this.view)) : 13 == DD.keyCode && DD.target == this.replaceField && (DD.preventDefault(), lD(this.view))
```

#### 388. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6092` → after: `L6092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6092) · [Before (L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6092)

```diff
-           } return am.g.announce.of(`${mm.state.phrase("current match")}. ${cm} ${mm.state.phrase("on line")} ${Om.number}.`)
+           } return cD.e.announce.of(`${DD.state.phrase("current match")}. ${sD} ${DD.state.phrase("on line")} ${kD.number}.`)
```

#### 389. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6094` → after: `L6094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6094) · [Before (L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6094)

```diff
-     const nx = am.g.baseTheme({
+     const kE = cD.e.baseTheme({
```

#### 390. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6132` → after: `L6132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6132) · [Before (L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6132)

```diff
-       gx = [Nm, Xm.x.low(Bm), nx]
+       TE = [JD, mD.u.low(LD), kE]
```

#### 391. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6134` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6134) · [Before (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6134)

```diff
-   55090: (mm, xm, Qm) => {
+   55524: (DD, ED, aD) => {
```

#### 392. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6136-L6141` → after: `L6136-L6142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6136-L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6136-L6142) · [Before (L6136-L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6136-L6141)

```diff
-       c: () => fm,
-       f: () => cx,
-       g: () => SX,
-       j: () => nn,
-       l: () => Cx,
-       p: () => sm,
+       b: () => rD,
+       d: () => sE,
+       e: () => Gm,
+       h: () => vT,
+       k: () => gE,
+       n: () => HD,
+       o: () => Hk,
```

#### 393. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6145-L6147` → after: `L6146-L6150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6146-L6150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6146-L6150) · [Before (L6145-L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6145-L6147)

```diff
-       x: () => CO,
-       B: () => qO,
-       E: () => Kn,
+       y: () => pk,
+       C: () => yT,
+       I: () => ek,
+       F: () => rT,
+       K: () => Ck,
```

#### 394. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6149-L6150` → after: `L6152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6152) · [Before (L6149-L6150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6149-L6150)

```diff
-       H: () => Gn,
-       O: () => FO,
+       M: () => Jm,
```

#### 395. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6155-L6156` → after: `L6157-L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6157-L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6157-L6158) · [Before (L6155-L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6155-L6156)

```diff
-       W: () => AO,
-       Z: () => SO,
+       X: () => om,
+       _: () => cT,
```

#### 396. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6158-L6160` → after: `L6160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6160) · [Before (L6158-L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6158-L6160)

```diff
-       eb: () => Qn,
-       hb: () => xn,
-       kb: () => BO
+       cb: () => ik
```

#### 397. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6162` → after: `L6162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6162) · [Before (L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6162)

```diff
-     for (var am = Qm(55085), Xm = Qm(55093), Om = {
+     for (var cD = aD(55517), mD = aD(55528), kD = {
```

#### 398. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6244` → after: `L6244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6244) · [Before (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6244)

```diff
-     var ym = Qm(55096);
+     var uD = aD(55537);
```

#### 399. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6350` → after: `L6350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6350) · [Before (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6350)

```diff
-     class fm extends am.G {
+     class rD extends cD.A {
```

#### 400. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6382` → after: `L6382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6382) · [Before (L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6382)

```diff
-         return am.C.of(mm, xm)
+         return cD.z.of(DD, ED)
```

#### 401. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6388` → after: `L6388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6388) · [Before (L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6388)

```diff
-     fm.none = am.C.empty;
+     rD.none = cD.z.empty;
```

#### 402. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6424` → after: `L6424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6424) · [Before (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6424)

```diff
-     Um.prototype.mapMode = am.u.TrackBefore, Um.prototype.point = !0;
+     BD.prototype.mapMode = cD.t.TrackBefore, BD.prototype.point = !0;
```

#### 403. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6427` → after: `L6427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6427) · [Before (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6427)

```diff
-         super(xm, Qm, Om, mm), this.block = Xm, this.isReplace = nm, this.mapMode = Xm ? xm <= 0 ? am.u.TrackBefore : am.u.TrackAfter : am.u.TrackDel
+         super(ED, aD, kD, DD), this.block = mD, this.isReplace = TD, this.mapMode = mD ? ED <= 0 ? cD.t.TrackBefore : cD.t.TrackAfter : cD.t.TrackDel
```

#### 404. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6454-L6455` → after: `L6454-L6455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6454-L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6454-L6455) · [Before (L6454-L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6454-L6455)

```diff
-         start: null !== Qm && void 0 !== Qm ? Qm : xm,
-         end: null !== am && void 0 !== am ? am : xm
+         start: null !== aD && void 0 !== aD ? aD : ED,
+         end: null !== cD && void 0 !== cD ? cD : ED
```

#### 405. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6465` → after: `L6465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6465) · [Before (L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6465)

```diff
-     class Em extends am.G {
+     class oD extends cD.A {
```

#### 406. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6477` → after: `L6477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6477) · [Before (L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6477)

```diff
-         return am.C.of(mm, xm)
+         return cD.z.of(DD, ED)
```

#### 407. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6483` → after: `L6483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6483) · [Before (L6483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6483)

```diff
-       return xm = 11 == mm.nodeType ? mm.getSelection ? mm : mm.ownerDocument : mm, xm.getSelection()
+       return ED = 11 == DD.nodeType ? DD.getSelection ? DD : DD.ownerDocument : DD, ED.getSelection()
```

#### 408. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6729` → after: `L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6729) · [Before (L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6729)

```diff
-         return this.level % 2 ? yx : Kx
+         return this.level % 2 ? uE : IE
```

#### 409. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6746` → after: `L6746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6746) · [Before (L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6746)

```diff
-             (Xm < 0 || (0 != am ? am < 0 ? nm.from < xm : nm.to > xm : mm[Xm].level > nm.level)) && (Xm = Om)
+             (mD < 0 || (0 != cD ? cD < 0 ? TD.from < ED : TD.to > ED : DD[mD].level > TD.level)) && (mD = kD)
```

#### 410. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6776` → after: `L6776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6776) · [Before (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6776)

```diff
-             em = xm ? am : am + 1,
+             yD = ED ? cD : cD + 1,
```

#### 411. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6778` → after: `L6778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6778) · [Before (L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6778)

```diff
-           mm: for (;;)
+           DD: for (;;)
```

#### 412. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6797` → after: `L6797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6797) · [Before (L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6797)

```diff
-               if (Fm == Qm || (xm ? Ax[Fm] != gm : Ax[Fm] == gm)) break;
+               if (SD == aD || (ED ? wE[SD] != vD : wE[SD] == vD)) break;
```

#### 413. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6809` → after: `L6809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6809) · [Before (L6809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6809)

```diff
-               em = Qm ? am : am + 1,
+               yD = aD ? cD : cD + 1,
```

#### 414. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6811` → after: `L6811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6811) · [Before (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6811)

```diff
-             mm: for (;;)
+             DD: for (;;)
```

#### 415. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6830` → after: `L6830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6830) · [Before (L6830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6830)

```diff
-                 if (Fm == xm || (Qm ? Ax[Fm - 1] != gm : Ax[Fm - 1] == gm)) break;
+                 if (SD == ED || (aD ? wE[SD - 1] != vD : wE[SD - 1] == vD)) break;
```

#### 416. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6845` → after: `L6845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6845) · [Before (L6845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6845)

```diff
-             512 == Xm ? Xm = Qm : 8 == Xm && 4 == am && (Xm = 16), Ax[xm] = 4 == Xm ? 2 : Xm, 7 & Xm && (am = Xm), Qm = Xm
+             512 == mD ? mD = aD : 8 == mD && 4 == cD && (mD = 16), wE[ED] = 4 == mD ? 2 : mD, 7 & mD && (cD = mD), aD = mD
```

#### 417. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6849` → after: `L6849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6849) · [Before (L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6849)

```diff
-             if (128 == Xm) mm < gm - 1 && xm == Ax[mm + 1] && 24 & xm ? Xm = Ax[mm] = xm : Ax[mm] = 256;
+             if (128 == mD) DD < vD - 1 && ED == wE[DD + 1] && 24 & ED ? mD = wE[DD] = ED : wE[DD] = 256;
```

#### 418. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6872` → after: `L6872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6872) · [Before (L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6872)

```diff
-                       Qm = 2 & xm ? Xm : 4 & xm ? 1 & xm ? Om : Xm : 0;
+                       aD = 2 & ED ? mD : 4 & ED ? 1 & ED ? kD : mD : 0;
```

#### 419. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6938` → after: `L6938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6938) · [Before (L6938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6938)

```diff
-         Ym = tx.find(xm, gm, null !== (nm = Xm.bidiLevel) && void 0 !== nm ? nm : -1, Xm.assoc),
+         nD = bE.find(ED, vD, null !== (TD = mD.bidiLevel) && void 0 !== TD ? TD : -1, mD.assoc),
```

#### 420. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6946` → after: `L6946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6946) · [Before (L6946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6946)

```diff
-       let ym = (0, am.bb)(mm.text, gm, cm.forward(Om, Qm));
+       let uD = (0, cD.Y)(DD.text, vD, sD.forward(kD, aD));
```

#### 421. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6949` → after: `L6949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6949) · [Before (L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6949)

```diff
-       return em && ym == Km && em.level + (Om ? 0 : 1) < cm.level ? am.m.cursor(em.side(!Om, Qm) + mm.from, em.forward(Om, Qm) ? 1 : -1, em.level) : am.m.cursor(ym + mm.from, cm.forward(Om, Qm) ? -1 : 1, cm.level)
+       return yD && uD == ID && yD.level + (kD ? 0 : 1) < sD.level ? cD.n.cursor(yD.side(!kD, aD) + DD.from, yD.forward(kD, aD) ? 1 : -1, yD.level) : cD.n.cursor(uD + DD.from, sD.forward(kD, aD) ? -1 : 1, sD.level)
```

#### 422. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6960-L6969` → after: `L6960-L6969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6960-L6969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6960-L6969) · [Before (L6960-L6969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6960-L6969)

```diff
-     const sx = am.s.define(),
-       Gx = am.s.define(),
-       fx = am.s.define(),
-       hx = am.s.define(),
-       Ux = am.s.define(),
-       Nx = am.s.define(),
-       wx = am.s.define(),
-       Ix = am.s.define(),
-       Ex = am.s.define(),
-       Bx = am.s.define({
+     const HE = cD.p.define(),
+       QE = cD.p.define(),
+       rE = cD.p.define(),
+       qE = cD.p.define(),
+       BE = cD.p.define(),
+       JE = cD.p.define(),
+       RE = cD.p.define(),
+       XE = cD.p.define(),
+       oE = cD.p.define(),
+       LE = cD.p.define({
```

#### 423. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6972` → after: `L6972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6972) · [Before (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6972)

```diff
-       px = am.s.define({
+       xE = cD.p.define({
```

#### 424. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6975` → after: `L6975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6975) · [Before (L6975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6975)

```diff
-       lx = am.s.define();
+       iE = cD.p.define();
```

#### 425. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6985` → after: `L6985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6985) · [Before (L6985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6985)

```diff
-         return this.range.to <= mm.doc.length ? this : new Mx(am.m.cursor(mm.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
+         return this.range.to <= DD.doc.length ? this : new zE(cD.n.cursor(DD.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
```

#### 426. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6988` → after: `L6988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6988) · [Before (L6988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6988)

```diff
-     const ix = am.J.define({
+     const fE = cD.E.define({
```

#### 427. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6991` → after: `L6991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6991) · [Before (L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6991)

```diff
-       Wx = am.J.define();
+       lE = cD.E.define();
```

#### 428. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6997` → after: `L6997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L6997) · [Before (L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L6997)

```diff
-     const qx = am.s.define({
+     const YE = cD.p.define({
```

#### 429. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7001` → after: `L7001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7001) · [Before (L7001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7001)

```diff
-     const Lx = am.s.define({
+     const pE = cD.p.define({
```

#### 430. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7026` → after: `L7026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7026) · [Before (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7026)

```diff
-           hx: Om
+           AE: kD
```

#### 431. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7079-L7085` → after: `L7079-L7085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7079-L7085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7079-L7085) · [Before (L7079-L7085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7079-L7085)

```diff
-     const Hx = am.s.define(),
-       mQ = am.s.define(),
-       xQ = am.s.define(),
-       QQ = am.s.define(),
-       aQ = am.s.define(),
-       XQ = am.s.define(),
-       OQ = am.s.define();
+     const OE = cD.p.define(),
+       dE = cD.p.define(),
+       Da = cD.p.define(),
+       Ea = cD.p.define(),
+       aa = cD.p.define(),
+       ca = cD.p.define(),
+       ma = cD.p.define();
```

#### 432. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7092` → after: `L7092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7092) · [Before (L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7092)

```diff
-       return am.C.spans(Xm, xm.from, xm.to, {
+       return cD.z.spans(mD, ED.from, ED.to, {
```

#### 433. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7114` → after: `L7114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7114) · [Before (L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7114)

```diff
-     const gQ = am.s.define();
+     const Ta = cD.p.define();
```

#### 434. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7132` → after: `L7132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7132) · [Before (L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7132)

```diff
-     const vQ = am.s.define();
+     const na = cD.p.define();
```

#### 435. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7259` → after: `L7259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7259) · [Before (L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7259)

```diff
-               "style" == Qm ? mm.style.cssText = am : mm.getAttribute(Qm) != am && mm.setAttribute(Qm, am)
+               "style" == aD ? DD.style.cssText = cD : DD.getAttribute(aD) != cD && DD.setAttribute(aD, cD)
```

#### 436. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7337` → after: `L7337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7337) · [Before (L7337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7337)

```diff
-           Xm = (null === mm || void 0 === mm ? void 0 : mm.node) == Qm ? mm : null,
+           mD = (null === DD || void 0 === DD ? void 0 : DD.node) == aD ? DD : null,
```

#### 437. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7455` → after: `L7455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7455) · [Before (L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7455)

```diff
-         let gm = (xm < 0 ? am : Om) || am || Om;
+         let vD = (ED < 0 ? cD : kD) || cD || kD;
```

#### 438. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7458` → after: `L7458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7458) · [Before (L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7458)

```diff
-           offset: gm == am ? Xm : nm
+           offset: vD == cD ? mD : TD
```

#### 439. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7555` → after: `L7555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7555) · [Before (L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7555)

```diff
-         if (Qm) return Lm(this.dom.getBoundingClientRect(), this.length ? 0 == mm : xm <= 0);
+         if (aD) return pD(this.dom.getBoundingClientRect(), this.length ? 0 == DD : ED <= 0);
```

#### 440. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7561` → after: `L7561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7561) · [Before (L7561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7561)

```diff
-           for (let Xm = am ? xm.length - 1 : 0; Qm = xm[Xm], !(mm > 0 ? 0 == Xm : Xm == xm.length - 1 || Qm.top < Qm.bottom); Xm += am ? -1 : 1);
+           for (let mD = cD ? ED.length - 1 : 0; aD = ED[mD], !(DD > 0 ? 0 == mD : mD == ED.length - 1 || aD.top < aD.bottom); mD += cD ? -1 : 1);
```

#### 441. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7566` → after: `L7566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7566) · [Before (L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7566)

```diff
-         if (!this.length) return am.L.empty;
+         if (!this.length) return cD.H.empty;
```

#### 442. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7570` → after: `L7570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7570) · [Before (L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7570)

```diff
-         if (!mm) return am.L.empty;
+         if (!DD) return cD.H.empty;
```

#### 443. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7590` → after: `L7590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7590) · [Before (L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7590)

```diff
-         return am.L.empty
+         return cD.H.empty
```

#### 444. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7621` → after: `L7621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7621) · [Before (L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7621)

```diff
-           !(xm > 0 ? gm.length <= mm : gm.length < mm) || Qm && !1 === Qm.skip(gm, 0, gm.length) && gm.isComposite ? (nm.push({
+           !(ED > 0 ? vD.length <= DD : vD.length < DD) || aD && !1 === aD.skip(vD, 0, vD.length) && vD.isComposite ? (TD.push({
```

#### 445. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7780` → after: `L7780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7780) · [Before (L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7780)

```diff
-         this.textOff + mm <= this.text.length ? this.textOff += mm : (this.skipCount += mm - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
+         this.textOff + DD <= this.text.length ? this.textOff += DD : (this.skipCount += DD - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
```

#### 446. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7847` → after: `L7847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7847) · [Before (L7847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7847)

```diff
-         this.view = mm, this.hx = Xm, this.disallowBlockEffectsFor = Om, this.openWidget = !1, this.openMarks = 0, this.cache = new dQ(mm), this.text = new TQ(mm.state.doc), this.builder = new SQ(this.cache, new VQ(mm, mm.contentDOM), am.C.iter(Qm)), this.cache.reused.set(xm, 2), … [truncated]
+         this.view = DD, this.AE = mD, this.disallowBlockEffectsFor = kD, this.openWidget = !1, this.openMarks = 0, this.cache = new Ka(DD), this.text = new Ga(DD.state.doc), this.builder = new Na(this.cache, new Fa(DD, DD.contentDOM), cD.z.iter(aD)), this.cache.reused.set(ED, 2), … [truncated]
```

#### 447. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7912` → after: `L7912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7912) · [Before (L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7912)

```diff
-           nm = am.C.spans(this.hx, mm, xm, {
+           TD = cD.z.spans(this.AE, DD, ED, {
```

#### 448. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7947` → after: `L7947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7947) · [Before (L7947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7947)

```diff
-                 null == gm ? (Xm.addLineStartIfNotCovered(Qm), Xm.addBreak(), nm++) : (Xm.ensureLine(Qm), Xm.addText(gm, am, nm == mm ? Om : am.length), nm += gm.length), Qm = null
+                 null == vD ? (mD.addLineStartIfNotCovered(aD), mD.addBreak(), TD++) : (mD.ensureLine(aD), mD.addText(vD, cD, TD == DD ? kD : cD.length), TD += vD.length), aD = null
```

#### 449. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7963` → after: `L7963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L7963) · [Before (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L7963)

```diff
-           mm instanceof tQ ? xm.push(mm) : (null === mm || void 0 === mm ? void 0 : mm.isLine()) ? Qm = mm : mm instanceof DQ || ("DIV" != am.nodeName || Qm || am == this.view.contentDOM ? Qm || xm.push(tQ.of(new hm({
+           DD instanceof ba ? ED.push(DD) : (null === DD || void 0 === DD ? void 0 : DD.isLine()) ? aD = DD : DD instanceof ja || ("DIV" != cD.nodeName || aD || cD == this.view.contentDOM ? aD || ED.push(ba.of(new qD({
```

#### 450. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8022` → after: `L8022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8022) · [Before (L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8022)

```diff
-         this.view = mm, this.hx = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = fm.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidth … [truncated]
+         this.view = DD, this.AE = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = rD.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidth … [truncated]
```

#### 451. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8069` → after: `L8069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8069) · [Before (L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8069)

```diff
-         let nm = this.hx,
+         let TD = this.AE,
```

#### 452. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8074-L8075` → after: `L8074-L8075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8074-L8075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8074-L8075) · [Before (L8074-L8075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8074-L8075)

```diff
-           return am.C.compare(mm, xm, Qm, Xm), Xm.changes
-         }(nm, this.hx, mm.changes);
+           return cD.z.compare(DD, ED, aD, mD), mD.changes
+         }(TD, this.AE, DD.changes);
```

#### 453. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8079` → after: `L8079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8079) · [Before (L8079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8079)

```diff
-           return am.C.compare(mm, xm, Qm, Xm), Xm.changes
+           return cD.z.compare(DD, ED, aD, mD), mD.changes
```

#### 454. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8091` → after: `L8091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8091) · [Before (L8091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8091)

```diff
-               am = new sQ(this.view, Qm, this.blockWrappers, this.hx, this.dynamicDecorationMap);
+               cD = new Ha(this.view, aD, this.blockWrappers, this.AE, this.dynamicDecorationMap);
```

#### 455. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8141` → after: `L8141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8141) · [Before (L8141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8141)

```diff
-                   let xm = (1 == mm ? gx : Yx)(nm.node, nm.offset);
+                   let ED = (1 == DD ? TE : vE)(TD.node, TD.offset);
```

#### 456. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8187` → after: `L8187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8187) · [Before (L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8187)

```diff
-         if (!Qm.isComposite()) return Qm.isText() ? mm == Qm.dom ? am + xm : am + (xm ? Qm.length : 0) : am;
+         if (!aD.isComposite()) return aD.isText() ? DD == aD.dom ? cD + ED : cD + (ED ? aD.length : 0) : cD;
```

#### 457. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8198` → after: `L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8198) · [Before (L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8198)

```diff
-             Xm = am < 0 ? mm : mm.nextSibling
+             mD = cD < 0 ? DD : DD.nextSibling
```

#### 458. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8243` → after: `L8243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8243) · [Before (L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8243)

```diff
-         return Qm.isLine() ? Qm : null
+         return aD.isLine() ? aD : null
```

#### 459. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8260` → after: `L8260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8260) · [Before (L8260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8260)

```diff
-               let mm = (0, am.bb)(xm.text, Qm);
+               let DD = (0, cD.Y)(ED.text, aD);
```

#### 460. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8367` → after: `L8367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8367) · [Before (L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8367)

```diff
-         for (Xm.length && (this.dynamicDecorationMap[mm++] = Qm, xm.push(am.C.join(Xm))), this.hx = [this.editContextFormatting, ...xm, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; mm < this.hx.length;) this.dynamicDecorationMap[mm++] = !1;
+         for (mD.length && (this.dynamicDecorationMap[DD++] = aD, ED.push(cD.z.join(mD))), this.AE = [this.editContextFormatting, ...ED, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; DD < this.AE.length;) this.dynamicDecorationMap[DD++] = !1;
```

#### 461. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8384` → after: `L8384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8384) · [Before (L8384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8384)

```diff
-           Xm = this.coordsAt(am.head, null !== (xm = am.assoc) && void 0 !== xm ? xm : am.empty ? 0 : am.head > am.anchor ? -1 : 1);
+           mD = this.coordsAt(cD.head, null !== (ED = cD.assoc) && void 0 !== ED ? ED : cD.empty ? 0 : cD.head > cD.anchor ? -1 : 1);
```

#### 462. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8434` → after: `L8434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8434) · [Before (L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8434)

```diff
-                   Dm = ("center" == Xm && am <= Om ? xm.top + am / 2 - Om / 2 : "start" == Xm || "center" == Xm && Qm < 0 ? xm.top - nm : xm.bottom - Om + nm) - mm.top
+                   jD = ("center" == mD && cD <= kD ? ED.top + cD / 2 - kD / 2 : "start" == mD || "center" == mD && aD < 0 ? ED.top - TD : ED.bottom - kD + TD) - DD.top
```

#### 463. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8436` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8436) · [Before (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8436)

```diff
-                 if ("nearest" == am ? xm.left < mm.left + Om ? (Vm = xm.left - (mm.left + Om), Qm > 0 && xm.right > mm.right + Vm && (Vm = xm.right - mm.right + Om)) : xm.right > mm.right - Om && (Vm = xm.right - mm.right + Om, Qm < 0 && xm.left < mm.left + Vm && (Vm = xm.left -  … [truncated]
+                 if ("nearest" == cD ? ED.left < DD.left + kD ? (FD = ED.left - (DD.left + kD), aD > 0 && ED.right > DD.right + FD && (FD = ED.right - DD.right + kD)) : ED.right > DD.right - kD && (FD = ED.right - DD.right + kD, aD < 0 && ED.left < DD.left + FD && (FD = ED.left -  … [truncated]
```

#### 464. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8571` → after: `L8571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8571) · [Before (L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8571)

```diff
-             mm && (Xm.type != Gm.Text || mm.type == Xm.type && !(Qm < 0 ? Xm.from < xm : Xm.to > xm)) || (mm = Xm)
+             DD && (mD.type != QD.Text || DD.type == mD.type && !(aD < 0 ? mD.from < ED : mD.to > ED)) || (DD = mD)
```

#### 465. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8606` → after: `L8606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8606) · [Before (L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8606)

```diff
-             xm = Om < 0 ? mm : Xm, am = Om
+             ED = kD < 0 ? DD : mD, cD = kD
```

#### 466. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8615-L8616` → after: `L8615-L8616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8615-L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8615-L8616) · [Before (L8615-L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8615-L8616)

```diff
-       for (let Xm = 0; Xm < xm.iy.length; Xm++) {
-         let Om = xm.iy[Xm],
+       for (let mD = 0; mD < ED.zy.length; mD++) {
+         let kD = ED.zy[mD],
```

#### 467. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8620` → after: `L8620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8620) · [Before (L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8620)

```diff
-           xm != Om.from && (nm = am.m.cursor(xm, -1))
+           ED != kD.from && (TD = cD.n.cursor(ED, -1))
```

#### 468. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8624` → after: `L8624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8624) · [Before (L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8624)

```diff
-           xm == Om.from && Qm == Om.to || (nm = am.m.range(Om.from == Om.anchor ? xm : Qm, Om.from == Om.head ? xm : Qm))
+           ED == kD.from && aD == kD.to || (TD = cD.n.range(kD.from == kD.anchor ? ED : aD, kD.from == kD.head ? ED : aD))
```

#### 469. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8626` → after: `L8626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8626) · [Before (L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8626)

```diff
-         nm && (Qm || (Qm = xm.iy.slice()), Qm[Xm] = nm)
+         TD && (aD || (aD = ED.zy.slice()), aD[mD] = TD)
```

#### 470. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8628` → after: `L8628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8628) · [Before (L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8628)

```diff
-       return Qm ? am.m.create(Qm, xm.mainIndex) : xm
+       return aD ? cD.n.create(aD, ED.mainIndex) : ED
```

#### 471. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8633` → after: `L8633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8633) · [Before (L8633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8633)

```diff
-       return Xm == Qm.from ? Qm : am.m.cursor(Xm, Xm < Qm.from ? 1 : -1)
+       return mD == aD.from ? aD : cD.n.cursor(mD, mD < aD.from ? 1 : -1)
```

#### 472. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8656` → after: `L8656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8656) · [Before (L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8656)

```diff
-           if (xm && (Xm < 0 ? xm.top <= Km + gm : xm.bottom >= Km + gm)) break
+           if (ED && (mD < 0 ? ED.top <= ID + vD : ED.bottom >= ID + vD)) break
```

#### 473. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8659` → after: `L8659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8659) · [Before (L8659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8659)

```diff
-         Km = Xm > 0 ? Om.bottom + xm : Om.top - xm
+         ID = mD > 0 ? kD.bottom + ED : kD.top - ED
```

#### 474. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8671` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8671) · [Before (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8671)

```diff
-             return Qm.from + (0, am.db)(gm, nm, mm.state.tabSize)
+             return aD.from + (0, cD._)(vD, TD, DD.state.tabSize)
```

#### 475. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8715` → after: `L8715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8715) · [Before (L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8715)

```diff
-         mm: for (; Om < nm;) {
+         DD: for (; kD < TD;) {
```

#### 476. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8718` → after: `L8718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8718) · [Before (L8718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8718)

```diff
-           xm: if (gm.has(em)) {
+           ED: if (vD.has(yD)) {
```

#### 477. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8746` → after: `L8746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8746) · [Before (L8746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8746)

```diff
-           let Xm = Qm && (!am || this.y - Qm.bottom < am.top - this.y) ? Qm : am;
+           let mD = aD && (!cD || this.y - aD.bottom < cD.top - this.y) ? aD : cD;
```

#### 478. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8761` → after: `L8761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8761) · [Before (L8761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8761)

```diff
-         for (let Om = 0; Om < mm.length; Om = (0, am.bb)(mm.text, Om)) Qm.push(xm + Om);
+         for (let kD = 0; kD < DD.length; kD = (0, cD.Y)(DD.text, kD)) aD.push(ED + kD);
```

#### 479. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8841` → after: `L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8841) · [Before (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8841)

```diff
-         for (let Qm of this.points)(3 == mm.nodeType ? Qm.node == mm : mm.contains(Qm.node)) && (Qm.pos = this.text.length + (ma(mm, Qm.node, Qm.offset) ? xm : 0))
+         for (let aD of this.points)(3 == DD.nodeType ? aD.node == DD : DD.contains(aD.node)) && (aD.pos = this.text.length + (da(DD, aD.node, aD.offset) ? ED : 0))
```

#### 480. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8898` → after: `L8898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8898) · [Before (L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8898)

```diff
-             return Qm > -1 && Xm > -1 ? am.m.single(Qm + xm, Xm + xm) : null
+             return aD > -1 && mD > -1 ? cD.n.single(aD + ED, mD + ED) : null
```

#### 481. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8912` → after: `L8912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8912) · [Before (L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8912)

```diff
-           if (mm.inputState.composing > -1 && gm.iy.length > 1) this.newSel = gm.replaceRange(am.m.range(Xm, Qm));
+           if (DD.inputState.composing > -1 && vD.zy.length > 1) this.newSel = vD.replaceRange(cD.n.range(mD, aD));
```

#### 482. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8916-L8917` → after: `L8916-L8917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8916-L8917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8916-L8917) · [Before (L8916-L8917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8916-L8917)

```diff
-             xm && (Xm = mm.inputState.lastTouchY <= xm.bottom ? -1 : 1), this.newSel = am.m.create([am.m.cursor(Qm, Xm)])
-           } else this.newSel = am.m.single(Xm, Qm)
+             ED && (mD = DD.inputState.lastTouchY <= ED.bottom ? -1 : 1), this.newSel = cD.n.create([cD.n.cursor(aD, mD)])
+           } else this.newSel = cD.n.single(mD, aD)
```

#### 483. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8972` → after: `L8972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8972) · [Before (L8972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8972)

```diff
-           insert: am.L.of(xm.text.slice(nm.from - mm, Km).split(RQ))
+           insert: cD.H.of(ED.text.slice(TD.from - DD, ID).split(Za))
```

#### 484. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8976` → after: `L8976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8976) · [Before (L8976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8976)

```diff
-           insert: am.L.of(xm.text.slice(ym.from, ym.toB).split(RQ))
+           insert: cD.H.of(ED.text.slice(uD.from, uD.toB).split(Za))
```

#### 485. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8980` → after: `L8980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8980) · [Before (L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8980)

```diff
-       if ((km.mac || km.android) && Qm && Qm.from == Qm.to && Qm.from == nm.head - 1 && /^\. ?$/.test(Qm.insert.toString()) && "off" == mm.contentDOM.getAttribute("autocorrect") ? (Xm && 2 == Qm.insert.length && (Xm = am.m.single(Xm.main.anchor - 1, Xm.main.head - 1)), Qm = {
+       if ((AD.mac || AD.android) && aD && aD.from == aD.to && aD.from == TD.head - 1 && /^\. ?$/.test(aD.insert.toString()) && "off" == DD.contentDOM.getAttribute("autocorrect") ? (mD && 2 == aD.insert.length && (mD = cD.n.single(mD.main.anchor - 1, mD.main.head - 1)), aD = {
```

#### 486. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8983` → after: `L8983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8983) · [Before (L8983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8983)

```diff
-           insert: am.L.of([Qm.insert.toString().replace(".", " ")])
+           insert: cD.H.of([aD.insert.toString().replace(".", " ")])
```

#### 487. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8988` → after: `L8988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8988) · [Before (L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8988)

```diff
-         } : km.chrome && Qm && Qm.from == Qm.to && Qm.from == nm.head && "\n " == Qm.insert.toString() && mm.lineWrapping && (Xm && (Xm = am.m.single(Xm.main.anchor - 1, Xm.main.head - 1)), Qm = {
+         } : AD.chrome && aD && aD.from == aD.to && aD.from == TD.head && "\n " == aD.insert.toString() && DD.lineWrapping && (mD && (mD = cD.n.single(mD.main.anchor - 1, mD.main.head - 1)), aD = {
```

#### 488. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8991` → after: `L8991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L8991) · [Before (L8991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L8991)

```diff
-           insert: am.L.of([" "])
+           insert: cD.H.of([" "])
```

#### 489. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9024` → after: `L9024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9024) · [Before (L9024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9024)

```diff
-           selection: am.m.cursor(xm.from + xm.insert.length, -1)
+           selection: cD.n.cursor(ED.from + ED.insert.length, -1)
```

#### 490. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9033` → after: `L9033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9033) · [Before (L9033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9033)

```diff
-           if (Om.selection.iy.length > 1 && (mm.inputState.composing >= 0 || mm.inputState.compositionPendingChange) && xm.to <= nm.to + 10 && xm.to >= nm.to - 10) {
+           if (kD.selection.zy.length > 1 && (DD.inputState.composing >= 0 || DD.inputState.compositionPendingChange) && ED.to <= TD.to + 10 && ED.to >= TD.to - 10) {
```

#### 491. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9062` → after: `L9062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9062) · [Before (L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9062)

```diff
-                 range: Ym ? am.m.range(Math.max(0, Ym.anchor + bm), Math.max(0, Ym.head + bm)) : Qm.map(Fm)
+                 range: nD ? cD.n.range(Math.max(0, nD.anchor + CD), Math.max(0, nD.head + CD)) : aD.map(SD)
```

#### 492. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9092` → after: `L9092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9092) · [Before (L9092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9092)

```diff
-         Om -= Qm <= Om && Qm >= nm ? Om - Qm : 0, gm = Om + (gm - nm), nm = Om
+         kD -= aD <= kD && aD >= TD ? kD - aD : 0, vD = kD + (vD - TD), TD = kD
```

#### 493. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9094` → after: `L9094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9094) · [Before (L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9094)

```diff
-         Om -= Qm <= Om && Qm >= gm ? Om - Qm : 0, nm = Om + (nm - gm), gm = Om
+         kD -= aD <= kD && aD >= vD ? kD - aD : 0, TD = kD + (TD - vD), vD = kD
```

#### 494. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9159` → after: `L9159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9159) · [Before (L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9159)

```diff
-         return !!xm && (!("Enter" == xm.key && mm && mm.from < mm.to && /^\S+$/.test(mm.insert.toString())) && (this.pendingIOSKey = void 0, Ox(this.view.contentDOM, xm.key, xm.keyCode, xm instanceof KeyboardEvent ? xm : void 0)))
+         return !!ED && (!("Enter" == ED.key && DD && DD.from < DD.to && /^\S+$/.test(DD.insert.toString())) && (this.pendingIOSKey = void 0, mE(this.view.contentDOM, ED.key, ED.keyCode, ED instanceof KeyboardEvent ? ED : void 0)))
```

#### 495. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9335-L9336` → after: `L9335-L9336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9335-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9335-L9336) · [Before (L9335-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9335-L9336)

```diff
-         gm = nm.lines == Xm.selection.iy.length;
-       if (null != da && Xm.selection.iy.every((mm => mm.empty)) && da == nm.toString()) {
+         vD = TD.lines == mD.selection.zy.length;
+       if (null != Kc && mD.selection.zy.every((DD => DD.empty)) && Kc == TD.toString()) {
```

#### 496. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9350` → after: `L9350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9350) · [Before (L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9350)

```diff
-             range: am.m.cursor(Qm.from + cm.length)
+             range: cD.n.cursor(aD.from + sD.length)
```

#### 497. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9361` → after: `L9361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9361) · [Before (L9361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9361)

```diff
-           range: am.m.cursor(mm.from + xm.length)
+           range: cD.n.cursor(DD.from + ED.length)
```

#### 498. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9371` → after: `L9371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9371) · [Before (L9371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9371)

```diff
-       if (1 == Xm) return am.m.cursor(xm, Qm);
+       if (1 == mD) return cD.n.cursor(ED, aD);
```

#### 499. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9377` → after: `L9377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9377) · [Before (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9377)

```diff
-         if (0 == Om.length) return am.m.cursor(xm);
+         if (0 == kD.length) return cD.n.cursor(ED);
```

#### 500. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9381` → after: `L9381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9381) · [Before (L9381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9381)

```diff
-         Qm < 0 ? gm = (0, am.bb)(Om.text, nm, !1) : Ym = (0, am.bb)(Om.text, nm);
+         aD < 0 ? vD = (0, cD.Y)(kD.text, TD, !1) : nD = (0, cD.Y)(kD.text, TD);
```

#### 501. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9384` → after: `L9384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9384) · [Before (L9384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9384)

```diff
-           let mm = (0, am.bb)(Om.text, gm, !1);
+           let DD = (0, cD.Y)(kD.text, vD, !1);
```

#### 502. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9389` → after: `L9389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9389) · [Before (L9389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9389)

```diff
-           let mm = (0, am.bb)(Om.text, Ym);
+           let DD = (0, cD.Y)(kD.text, nD);
```

#### 503. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9393` → after: `L9393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9393) · [Before (L9393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9393)

```diff
-         return am.m.range(gm + Om.from, Ym + Om.from)
+         return cD.n.range(vD + kD.from, nD + kD.from)
```

#### 504. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9400` → after: `L9400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9400) · [Before (L9400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9400)

```diff
-         return gm < mm.state.doc.length && gm == Om.to && gm++, am.m.range(nm, gm)
+         return vD < DD.state.doc.length && vD == kD.to && vD++, cD.n.range(TD, vD)
```

#### 505. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9439` → after: `L9439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9439) · [Before (L9439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9439)

```diff
-                 Km = Om < Km.from ? am.m.range(Om, nm, Km.assoc) : am.m.range(nm, Om, Km.assoc)
+                 ID = kD < ID.from ? cD.n.range(kD, TD, ID.assoc) : cD.n.range(TD, kD, ID.assoc)
```

#### 506. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9441-L9442` → after: `L9441-L9442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9441-L9442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9441-L9442) · [Before (L9441-L9442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9441-L9442)

```diff
-               return nm ? Om.replaceRange(Om.main.extend(Km.from, Km.to, Km.assoc)) : gm && 1 == Xm && Om.iy.length > 1 && (Ym = function(mm, xm) {
-                 for (let Qm = 0; Qm < mm.iy.length; Qm++) {
+               return TD ? kD.replaceRange(kD.main.extend(ID.from, ID.to, ID.assoc)) : vD && 1 == mD && kD.zy.length > 1 && (nD = function(DD, ED) {
+                 for (let aD = 0; aD < DD.zy.length; aD++) {
```

#### 507. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9446-L9447` → after: `L9446-L9447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9446-L9447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9446-L9447) · [Before (L9446-L9447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9446-L9447)

```diff
-                   } = mm.iy[Qm];
-                   if (Xm <= xm && Om >= xm) return am.m.create(mm.iy.slice(0, Qm).concat(mm.iy.slice(Qm + 1)), mm.mainIndex == Qm ? 0 : mm.mainIndex - (mm.mainIndex > Qm ? 1 : 0))
+                   } = DD.zy[aD];
+                   if (mD <= ED && kD >= ED) return cD.n.create(DD.zy.slice(0, aD).concat(DD.zy.slice(aD + 1)), DD.mainIndex == aD ? 0 : DD.mainIndex - (DD.mainIndex > aD ? 1 : 0))
```

#### 508. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9450` → after: `L9450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9450) · [Before (L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9450)

```diff
-               }(Om, cm.pos)) ? Ym : gm ? Om.addRange(Km) : am.m.create([Km])
+               }(kD, sD.pos)) ? nD : vD ? kD.addRange(ID) : cD.n.create([ID])
```

#### 509. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9518` → after: `L9518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9518) · [Before (L9518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9518)

```diff
-           (mm >= Qm.to || xm <= Qm.from) && (Qm = am.m.range(mm, xm))
+           (DD >= aD.to || ED <= aD.from) && (aD = cD.n.range(DD, ED))
```

#### 510. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9565` → after: `L9565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9565) · [Before (L9565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9565)

```diff
-         iy: am,
+         zy: cD,
```

#### 511. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9571` → after: `L9571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9571) · [Before (L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9571)

```diff
-         for (let Xm of mm.selection.iy) Xm.empty || (xm.push(mm.sliceDoc(Xm.from, Xm.to)), Qm.push(Xm));
+         for (let mD of DD.selection.zy) mD.empty || (ED.push(DD.sliceDoc(mD.from, mD.to)), aD.push(mD));
```

#### 512. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9577` → after: `L9577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9577) · [Before (L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9577)

```diff
-             of mm.selection.iy) {
+             of DD.selection.zy) {
```

#### 513. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9588` → after: `L9588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9588) · [Before (L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9588)

```diff
-           iy: Qm,
+           zy: aD,
```

#### 514. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9593` → after: `L9593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9593) · [Before (L9593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9593)

```diff
-       da = Xm ? Qm : null, "cut" != xm.type || mm.state.readOnly || mm.dispatch({
+       Kc = mD ? aD : null, "cut" != ED.type || DD.state.readOnly || DD.dispatch({
```

#### 515. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9678` → after: `L9678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9678) · [Before (L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9678)

```diff
-         this.lineWrapping = mm, this.doc = am.L.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
+         this.lineWrapping = DD, this.doc = cD.H.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
```

#### 516. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9783` → after: `L9783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9783) · [Before (L9783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9783)

```diff
-           } = am[nm], ym = Xm.lineAt(gm, pa.ByPosNoHeight, Qm.setDoc(xm), 0, 0), em = ym.to >= Ym ? ym : Xm.lineAt(Ym, pa.ByPosNoHeight, Qm, 0, 0);
+           } = cD[TD], uD = mD.lineAt(vD, xc.ByPosNoHeight, aD.setDoc(ED), 0, 0), yD = uD.to >= nD ? uD : mD.lineAt(nD, xc.ByPosNoHeight, aD, 0, 0);
```

#### 517. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9825` → after: `L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9825) · [Before (L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9825)

```diff
-       return mm == xm ? mm : (mm.constructor != xm.constructor && (Na = !0), xm)
+       return DD == ED ? DD : (DD.constructor != ED.constructor && (Jc = !0), ED)
```

#### 518. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9987` → after: `L9987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L9987) · [Before (L9987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L9987)

```diff
-             Xm < 0 && (gm = -Xm, Xm = am.heights[am.index++]), -1 == nm ? nm = Xm : Math.abs(Xm - nm) >= la && (nm = -2);
+             mD < 0 && (vD = -mD, mD = cD.heights[cD.index++]), -1 == TD ? TD = mD : Math.abs(mD - TD) >= ic && (TD = -2);
```

#### 519. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10015` → after: `L10015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10015) · [Before (L10015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10015)

```diff
-           gm = xm == pa.ByHeight ? mm < Om : mm < nm,
+           vD = ED == xc.ByHeight ? DD < kD : DD < TD,
```

#### 520. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10017` → after: `L10017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10017) · [Before (L10017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10017)

```diff
-         if (this.break || (gm ? Ym.to < nm : Ym.from > nm)) return Ym;
+         if (this.break || (vD ? nD.to < TD : nD.from > TD)) return nD;
```

#### 521. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10141` → after: `L10141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10141) · [Before (L10141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10141)

```diff
-         return am.C.spans(xm, Qm, Xm, Om, 0), Om.finish(Qm)
+         return cD.z.spans(ED, aD, mD, kD, 0), kD.finish(aD)
```

#### 522. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10232` → after: `L10232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10232) · [Before (L10232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10232)

```diff
-         }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos =  … [truncated]
+         }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos =  … [truncated]
```

#### 523. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10234` → after: `L10234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10234) · [Before (L10234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10234)

```diff
-         this.heightOracle = new Ia(Qm), this.stateDeco = vX(xm), this.heightMap = Ma.empty().applyChanges(this.stateDeco, am.L.empty, this.heightOracle.setDoc(xm.doc), [new cQ(0, 0, 0, xm.doc.length)]);
+         this.heightOracle = new Xc(aD), this.stateDeco = sm(ED), this.heightMap = zc.empty().applyChanges(this.stateDeco, cD.H.empty, this.heightOracle.setDoc(ED.doc), [new sa(0, 0, 0, ED.doc.length)]);
```

#### 524. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10263` → after: `L10263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10263) · [Before (L10263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10263)

```diff
-         return this.scaler = this.heightMap.height <= 7e6 ? YX : new cX(this.heightOracle, this.heightMap, this.viewports), mm.eq(this.scaler) ? 0 : 2
+         return this.scaler = this.heightMap.height <= 7e6 ? nm : new Im(this.heightOracle, this.heightMap, this.viewports), DD.eq(this.scaler) ? 0 : 2
```

#### 525. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10278` → after: `L10278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10278) · [Before (L10278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10278)

```diff
-             return am.C.compare(mm, xm, Qm, Xm, 0), Xm.changes
+             return cD.z.compare(DD, ED, aD, mD, 0), mD.changes
```

#### 526. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10313` → after: `L10313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10313) · [Before (L10313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10313)

```diff
-         let Vm = (this.printing ? xX : mX)(xm, this.paddingTop),
+         let FD = (this.printing ? Dm : dc)(ED, this.paddingTop),
```

#### 527. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10336-L10337` → after: `L10336-L10337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10336-L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10336-L10337) · [Before (L10336-L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10336-L10337)

```diff
-             let Om = Qm.from == this.viewport.from ? xm : mm.docView.measureVisibleLineHeights(Qm);
-             this.heightMap = (nm ? Ma.empty().applyChanges(this.stateDeco, am.L.empty, this.heightOracle, [new cQ(0, 0, 0, mm.state.doc.length)]) : this.heightMap).updateHeight(Xm, 0, nm, new Ea(Qm.from, Om))
+             let kD = aD.from == this.viewport.from ? ED : DD.docView.measureVisibleLineHeights(aD);
+             this.heightMap = (TD ? zc.empty().applyChanges(this.stateDeco, cD.H.empty, this.heightOracle, [new sa(0, 0, 0, DD.state.doc.length)]) : this.heightMap).updateHeight(mD, 0, TD, new oc(aD.from, kD))
```

#### 528. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10418-L10419` → after: `L10418-L10419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10418-L10419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10418-L10419) · [Before (L10418-L10419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10418-L10419)

```diff
-               if (nm < cm.to && xm && Qm && xm.yxm.some((mm => mm.from <= nm && mm.to >= nm))) {
-                 let mm = xm.moveToLineBoundary(am.m.cursor(nm), !1, !0).head;
+               if (TD < sD.to && ED && aD && ED.YED.some((DD => DD.from <= TD && DD.to >= TD))) {
+                 let DD = ED.moveToLineBoundary(cD.n.cursor(TD), !1, !0).head;
```

#### 529. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10423` → after: `L10423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10423) · [Before (L10423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10423)

```diff
-               Fm = new QX(Xm, nm, mm, Qm || mm < 2e6 ? mm : 2e6)
+               SD = new Em(mD, TD, DD, aD || DD < 2e6 ? DD : 2e6)
```

#### 530. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10433` → after: `L10433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10433) · [Before (L10433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10433)

```diff
-               am.C.spans(Qm, mm, xm, {
+               cD.z.spans(aD, DD, ED, {
```

#### 531. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10447` → after: `L10447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10447) · [Before (L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10447)

```diff
-                 iy: Xm
+                 zy: mD
```

#### 532. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10482` → after: `L10482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10482) · [Before (L10482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10482)

```diff
-         return this.heightOracle.lineWrapping ? mm.height * Xm : am.total * this.heightOracle.charWidth * Xm
+         return this.heightOracle.lineWrapping ? DD.height * mD : cD.total * this.heightOracle.charWidth * mD
```

#### 533. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10491` → after: `L10491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10491) · [Before (L10491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10491)

```diff
-         am.C.spans(xm, this.viewport.from, this.viewport.to, {
+         cD.z.spans(ED, this.viewport.from, this.viewport.to, {
```

#### 534. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10501` → after: `L10501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10501) · [Before (L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10501)

```diff
-         if (Qm.length != this.yxm.length) Xm = 12;
+         if (aD.length != this.YED.length) mD = 12;
```

#### 535. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10504` → after: `L10504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10504) · [Before (L10504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10504)

```diff
-             let xm = this.yxm[am],
+             let ED = this.YED[cD],
```

#### 536. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10508` → after: `L10508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10508) · [Before (L10508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10508)

```diff
-         return this.yxm = Qm, Xm
+         return this.YED = aD, mD
```

#### 537. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10521` → after: `L10521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10521) · [Before (L10521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10521)

```diff
-         return xm.from >= this.viewport.from || this.viewportLines[0].top - mm > 200 ? xm : this.viewportLines[0]
+         return ED.from >= this.viewport.from || this.viewportLines[0].top - DD > 200 ? ED : this.viewportLines[0]
```

#### 538. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10542` → after: `L10542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10542) · [Before (L10542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10542)

```diff
-         iy: am
+         zy: cD
```

#### 539. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10563` → after: `L10563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10563) · [Before (L10563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10563)

```diff
-         of mm.iy) {
+         of DD.zy) {
```

#### 540. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10584` → after: `L10584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10584) · [Before (L10584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10584)

```diff
-       return Qm.length && xm.push(am.C.join(Qm)), xm
+       return aD.length && ED.push(cD.z.join(aD)), ED
```

#### 541. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10634` → after: `L10634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10634) · [Before (L10634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10634)

```diff
-     const yX = am.s.define({
+     const ym = cD.p.define({
```

#### 542. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10637` → after: `L10637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10637) · [Before (L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10637)

```diff
-       eX = am.s.define({
+       Sm = cD.p.define({
```

#### 543. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10652` → after: `L10652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10652) · [Before (L10652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10652)

```diff
-           if (!Qm || !Qm[xm]) throw new RangeError(`Unsupported selector: ${xm}`);
+           if (!aD || !aD[ED]) throw new RangeError(`Unsupported selector: ${ED}`);
```

#### 544. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10985` → after: `L10985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10985) · [Before (L10985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10985)

```diff
-         }), this.onSelectionChange = this.onSelectionChange.bind(this), this.lD = this.lD.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof Resize … [truncated]
+         }), this.onSelectionChange = this.onSelectionChange.bind(this), this.cW = this.cW.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof Resize … [truncated]
```

#### 545. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L10987` → after: `L10987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L10987) · [Before (L10987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L10987)

```diff
-           (null === (mm = this.view.docView) || void 0 === mm ? void 0 : mm.lastUpdate) < Date.now() - 75 && this.lD()
+           (null === (DD = this.view.docView) || void 0 === DD ? void 0 : DD.lastUpdate) < Date.now() - 75 && this.cW()
```

#### 546. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11196` → after: `L11196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11196) · [Before (L11196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11196)

```diff
-         mm.addEventListener("resize", this.lD), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : mm.addEventListener("beforeprint", this.onPrint), mm.addEventListener("scrol … [truncated]
+         DD.addEventListener("resize", this.cW), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : DD.addEventListener("beforeprint", this.onPrint), DD.addEventListener("scrol … [truncated]
```

#### 547. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11199` → after: `L11199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11199) · [Before (L11199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11199)

```diff
-         mm.removeEventListener("scroll", this.onScroll), mm.removeEventListener("resize", this.lD), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : mm.removeEventL … [truncated]
+         DD.removeEventListener("scroll", this.onScroll), DD.removeEventListener("resize", this.cW), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : DD.removeEventL … [truncated]
```

#### 548. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11217` → after: `L11217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11217) · [Before (L11217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11217)

```diff
-         xm = Xm != mm.dom ? Xm : Qm > 0 ? xm.nextSibling : xm.previousSibling
+         ED = mD != DD.dom ? mD : aD > 0 ? ED.nextSibling : ED.previousSibling
```

#### 549. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11257` → after: `L11257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11257) · [Before (L11257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11257)

```diff
-           gm == this.from && Om < this.from ? gm = Om : Ym == this.to && Om > this.to && (Ym = Om);
+           vD == this.from && kD < this.from ? vD = kD : nD == this.to && kD > this.to && (nD = kD);
```

#### 550. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11260` → after: `L11260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11260) · [Before (L11260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11260)

```diff
-             let xm = am.m.single(this.toEditorPos(Qm.selectionStart), this.toEditorPos(Qm.selectionEnd));
+             let ED = cD.n.single(this.toEditorPos(aD.selectionStart), this.toEditorPos(aD.selectionEnd));
```

#### 551. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11269` → after: `L11269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11269) · [Before (L11269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11269)

```diff
-             insert: am.L.of(Qm.text.slice(Km.from, Km.toB).split("\n"))
+             insert: cD.H.of(aD.text.slice(ID.from, ID.toB).split("\n"))
```

#### 552. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11274` → after: `L11274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11274) · [Before (L11274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11274)

```diff
-               insert: am.L.of([Qm.text.replace(".", " ")])
+               insert: cD.H.of([aD.text.replace(".", " ")])
```

#### 553. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11277` → after: `L11277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11277) · [Before (L11277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11277)

```diff
-             na(mm, ym, am.m.single(this.toEditorPos(Qm.selectionStart, xm), this.toEditorPos(Qm.selectionEnd, xm)))
+             kc(DD, uD, cD.n.single(this.toEditorPos(aD.selectionStart, ED), this.toEditorPos(aD.selectionEnd, ED)))
```

#### 554. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11297` → after: `L11297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11297) · [Before (L11297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11297)

```diff
-                 let mm = `text-decoration: underline ${/^[a-z]/.test(xm)?xm+" ":"Dashed"==xm?"dashed ":"Squiggle"==xm?"wavy ":""}${/thin/i.test(am)?1:2}px`;
+                 let DD = `text-decoration: underline ${/^[a-z]/.test(ED)?ED+" ":"Dashed"==ED?"dashed ":"Squiggle"==ED?"wavy ":""}${/thin/i.test(cD)?1:2}px`;
```

#### 555. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11398-L11399` → after: `L11398-L11399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11398-L11399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11398-L11399) · [Before (L11398-L11399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11398-L11399)

```diff
-       get yxm() {
-         return this.viewState.yxm
+       get YED() {
+         return this.viewState.YED
```

#### 556. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11437` → after: `L11437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11437) · [Before (L11437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11437)

```diff
-         let Xm = 1 == xm.length && xm[0] instanceof am.O ? xm : 1 == xm.length && Array.isArray(xm[0]) ? xm[0] : [this.state.update(...xm)];
+         let mD = 1 == ED.length && ED[0] instanceof cD.J ? ED : 1 == ED.length && Array.isArray(ED[0]) ? ED[0] : [this.state.update(...ED)];
```

#### 557. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11469` → after: `L11469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11469) · [Before (L11469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11469)

```diff
-               ym = new Mx(mm.empty ? mm : am.m.cursor(mm.head, mm.head > mm.anchor ? -1 : 1), "nearest", "nearest", Xm, Qm)
+               uD = new zE(DD.empty ? DD : cD.n.cursor(DD.head, DD.head > DD.anchor ? -1 : 1), "nearest", "nearest", mD, aD)
```

#### 558. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11569` → after: `L11569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11569) · [Before (L11569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11569)

```diff
-             Km.flags |= gm, xm ? xm.flags |= gm : xm = Km, this.updateState = 2, Km.empty || (this.updatePlugins(Km), this.inputState.update(Km), this.updateAttrs(), ym = this.docView.update(Km), ym && this.docViewUpdate());
+             ID.flags |= vD, ED ? ED.flags |= vD : ED = ID, this.updateState = 2, ID.empty || (this.updatePlugins(ID), this.inputState.update(ID), this.updateAttrs(), uD = this.docView.update(ID), uD && this.docViewUpdate());
```

#### 559. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11585` → after: `L11585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11585) · [Before (L11585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11585)

```diff
-                     am += mm, Qm ? Qm.scrollTop += mm : this.win.scrollBy(0, mm), Om = -1;
+                     cD += DD, aD ? aD.scrollTop += DD : this.win.scrollBy(0, DD), kD = -1;
```

#### 560. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11600` → after: `L11600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11600) · [Before (L11600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11600)

```diff
-         return FX + " " + (this.state.facet(eX) ? VX : bX) + " " + this.state.facet(yX)
+         return Cm + " " + (this.state.facet(Sm) ? jm : Fm) + " " + this.state.facet(ym)
```

#### 561. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11614` → after: `L11614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11614) · [Before (L11614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11614)

```diff
-             style: `${km.tabSize}: ${this.state.tabSize}`,
+             style: `${AD.tabSize}: ${this.state.tabSize}`,
```

#### 562. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11705` → after: `L11705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11705) · [Before (L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11705)

```diff
-         return am.m.cursor(Om.side(xm, Xm) + mm.from, Om.forward(!xm, Xm) ? 1 : -1)
+         return cD.n.cursor(kD.side(ED, mD) + DD.from, kD.forward(!ED, mD) ? 1 : -1)
```

#### 563. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11718` → after: `L11718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11718) · [Before (L11718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11718)

```diff
-             if (null != gm) return am.m.cursor(gm, Qm ? -1 : 1)
+             if (null != vD) return cD.n.cursor(vD, aD ? -1 : 1)
```

#### 564. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11720` → after: `L11720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11720) · [Before (L11720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11720)

```diff
-           return am.m.cursor(Qm ? Om.to : Om.from, Qm ? -1 : 1)
+           return cD.n.cursor(aD ? kD.to : kD.from, aD ? -1 : 1)
```

#### 565. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11727` → after: `L11727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11727) · [Before (L11727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11727)

```diff
-           if (Om == (Qm ? mm.state.doc.length : 0)) return am.m.cursor(Om, xm.assoc);
+           if (kD == (aD ? DD.state.doc.length : 0)) return cD.n.cursor(kD, ED.assoc);
```

#### 566. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11730` → after: `L11730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11730) · [Before (L11730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11730)

```diff
-             Km = mm.coordsAtPos(Om, xm.assoc || ((xm.empty ? Qm : xm.head == xm.from) ? 1 : -1)),
+             ID = DD.coordsAtPos(kD, ED.assoc || ((ED.empty ? aD : ED.head == ED.from) ? 1 : -1)),
```

#### 567. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11739` → after: `L11739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11739) · [Before (L11739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11739)

```diff
-             bm = null !== Xm && void 0 !== Xm ? Xm : Fm;
+             CD = null !== mD && void 0 !== mD ? mD : SD;
```

#### 568. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11746` → after: `L11746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11746) · [Before (L11746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11746)

```diff
-             if (Qm ? xm > cm.bottom : xm < cm.top) return am.m.cursor(Xm.pos, Xm.assoc);
+             if (aD ? ED > sD.bottom : ED < sD.top) return cD.n.cursor(mD.pos, mD.assoc);
```

#### 569. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11749` → after: `L11749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11749) · [Before (L11749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11749)

```diff
-             if (!Om || (Qm ? Km > gm : Km < gm)) return am.m.cursor(Xm.pos, Xm.assoc, void 0, Ym)
+             if (!kD || (aD ? ID > vD : ID < vD)) return cD.n.cursor(mD.pos, mD.assoc, void 0, nD)
```

#### 570. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11817` → after: `L11817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11817) · [Before (L11817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11817)

```diff
-         this._root != mm && (this._root = mm, this.observer.setWindow((9 == mm.nodeType ? mm : mm.ownerDocument).defaultView || window), this.mountStyles())
+         this._root != DD && (this._root = DD, this.observer.setWindow((9 == DD.nodeType ? DD : DD.ownerDocument).defaultView || window), this.mountStyles())
```

#### 571. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11827` → after: `L11827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11827) · [Before (L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11827)

```diff
-         return ix.of(new Mx("number" == typeof mm ? am.m.cursor(mm) : mm, null !== (Qm = xm.y) && void 0 !== Qm ? Qm : "nearest", null !== (Xm = xm.x) && void 0 !== Xm ? Xm : "nearest", null !== (Om = xm.yMargin) && void 0 !== Om ? Om : 5, null !== (nm = xm.xMargin) && void 0 !== … [truncated]
+         return fE.of(new zE("number" == typeof DD ? cD.n.cursor(DD) : DD, null !== (aD = ED.y) && void 0 !== aD ? aD : "nearest", null !== (mD = ED.x) && void 0 !== mD ? mD : "nearest", null !== (kD = ED.yMargin) && void 0 !== kD ? kD : 5, null !== (TD = ED.xMargin) && void 0 !== … [truncated]
```

#### 572. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11834` → after: `L11834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11834) · [Before (L11834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11834)

```diff
-         return ix.of(new Mx(am.m.cursor(Qm.from), "start", "start", Qm.top - mm, xm, !0))
+         return fE.of(new zE(cD.n.cursor(aD.from), "start", "start", aD.top - DD, ED, !0))
```

#### 573. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11851` → after: `L11851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11851) · [Before (L11851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11851)

```diff
-           am = [yX.of(Qm), vQ.of(uX(`.${Qm}`, mm))];
+           cD = [ym.of(aD), na.of(em(`.${aD}`, DD))];
```

#### 574. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11855` → after: `L11855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11855) · [Before (L11855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11855)

```diff
-         return am.x.lowest(vQ.of(uX("." + FX, mm, DX)))
+         return cD.u.lowest(na.of(em("." + Cm, DD, Vm)))
```

#### 575. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11864` → after: `L11864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11864) · [Before (L11864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11864)

```diff
-     SX.styleModule = vQ, SX.inputHandler = Nx, SX.clipboardInputFilter = Ix, SX.clipboardOutputFilter = Ex, SX.scrollHandler = lx, SX.focusChangeEffect = wx, SX.perLineTextDirection = Bx, SX.exceptionSink = hx, SX.updateListener = Ux, SX.editable = qx, SX.mouseSelectionStyle = fx … [truncated]
+     Gm.styleModule = na, Gm.inputHandler = JE, Gm.clipboardInputFilter = XE, Gm.clipboardOutputFilter = oE, Gm.scrollHandler = iE, Gm.focusChangeEffect = RE, Gm.perLineTextDirection = LE, Gm.exceptionSink = qE, Gm.updateListener = BE, Gm.editable = YE, Gm.mouseSelectionStyle = rE … [truncated]
```

#### 576. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11868` → after: `L11868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11868) · [Before (L11868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11868)

```diff
-         for (let am of mm) "number" == typeof am ? xm = Qm = am : ({
+         for (let cD of DD) "number" == typeof cD ? ED = aD = cD : ({
```

#### 577. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11877` → after: `L11877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11877) · [Before (L11877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11877)

```diff
-     }), SX.scrollMargins = gQ, SX.darkTheme = eX, SX.cspNonce = am.s.define({
+     }), Gm.scrollMargins = Ta, Gm.darkTheme = Sm, Gm.cspNonce = cD.p.define({
```

#### 578. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11881` → after: `L11881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11881) · [Before (L11881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11881)

```diff
-     }), SX.announce = am.J.define();
+     }), Gm.announce = cD.E.define();
```

#### 579. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11913` → after: `L11913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11913) · [Before (L11913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11913)

```diff
-     const hX = am.x.default(SX.domEventHandlers({
+     const Bm = cD.u.default(Gm.domEventHandlers({
```

#### 580. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L11916` → after: `L11916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L11916) · [Before (L11916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L11916)

```diff
-       UX = am.s.define({
+       Jm = cD.p.define({
```

#### 581. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12012` → after: `L12012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12012) · [Before (L12012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12012)

```diff
-           var xm = !(gm && mm.metaKey && mm.shiftKey && !mm.ctrlKey && !mm.altKey || Ym && mm.shiftKey && mm.key && 1 == mm.key.length || "Unidentified" == mm.key) && mm.key || (mm.shiftKey ? nm : Om)[mm.keyCode] || mm.key || "Unidentified";
+           var ED = !(vD && DD.metaKey && DD.shiftKey && !DD.ctrlKey && !DD.altKey || nD && DD.shiftKey && DD.key && 1 == DD.key.length || "Unidentified" == DD.key) && DD.key || (DD.shiftKey ? TD : kD)[DD.keyCode] || DD.key || "Unidentified";
```

#### 582. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12015-L12016` → after: `L12015-L12016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12015-L12016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12015-L12016) · [Before (L12015-L12016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12015-L12016)

```diff
-         Km = (0, am.Q)(cm, 0),
-         ym = (0, am.U)(Km) == cm.length && " " != cm,
+         ID = (0, cD.L)(sD, 0),
+         uD = (0, cD.O)(ID) == sD.length && " " != sD,
```

#### 583. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12072-L12073` → after: `L12072-L12073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12072-L12073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12072-L12073) · [Before (L12072-L12073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12072-L12073)

```diff
-             Vm = Fm.type == Gm.Text ? Fm : null,
-             Dm = bm.type == Gm.Text ? bm : null;
+             FD = SD.type == QD.Text ? SD : null,
+             jD = CD.type == QD.Text ? CD : null;
```

#### 584. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12106` → after: `L12106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12106) · [Before (L12106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12106)

```diff
-               Fm && bm && (Xm = Math.min(Fm.top, bm.top, Xm), nm = Math.max(Fm.bottom, bm.bottom, nm), Km == cx.LTR ? gm.push(Om && Qm ? ym : Fm.left, Om && cm ? em : bm.right) : gm.push(!Om && cm ? ym : bm.left, !Om && Qm ? em : Fm.right))
+               SD && CD && (mD = Math.min(SD.top, CD.top, mD), TD = Math.max(SD.bottom, CD.bottom, TD), ID == sE.LTR ? vD.push(kD && aD ? uD : SD.left, kD && sD ? yD : CD.right) : vD.push(!kD && sD ? uD : CD.left, !kD && aD ? yD : SD.right))
```

#### 585. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12108-L12110` → after: `L12108-L12110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12108-L12110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12108-L12110) · [Before (L12108-L12110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12108-L12110)

```diff
-             let cm = null !== xm && void 0 !== xm ? xm : am.from,
-               Km = null !== Qm && void 0 !== Qm ? Qm : am.to;
-             for (let Om of mm.yxm)
+             let sD = null !== ED && void 0 !== ED ? ED : cD.from,
+               ID = null !== aD && void 0 !== aD ? aD : cD.to;
+             for (let kD of DD.YED)
```

#### 586. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12162` → after: `L12162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12162) · [Before (L12162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12162)

```diff
-       return null == gm || null == Ym ? am : {
+       return null == vD || null == nD ? cD : {
```

#### 587. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12194` → after: `L12194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12194) · [Before (L12194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12194)

```diff
-         mm == this.scaleX && xm == this.scaleY || (this.scaleX = mm, this.scaleY = xm, this.dom.style.transform = `scale(${1/mm}, ${1/xm})`)
+         DD == this.scaleX && ED == this.scaleY || (this.scaleX = DD, this.scaleY = ED, this.dom.style.transform = `scale(${1/DD}, ${1/ED})`)
```

#### 588. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12215` → after: `L12215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12215) · [Before (L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12215)

```diff
-     const qX = am.s.define();
+     const Um = cD.p.define();
```

#### 589. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12220-L12221` → after: `L12220-L12221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12220-L12221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12220-L12221) · [Before (L12220-L12221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12220-L12221)

```diff
-     const LX = am.s.define({
-       combine: mm => (0, am.Y)(mm, {
+     const gm = cD.p.define({
+       combine: DD => (0, cD.Q)(DD, {
```

#### 590. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12245` → after: `L12245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12245) · [Before (L12245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12245)

```diff
-         for (let Om of xm.selection.iy) {
+         for (let kD of ED.selection.zy) {
```

#### 591. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12249` → after: `L12249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12249) · [Before (L12249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12249)

```diff
-               Qm = Om.empty ? Om : am.m.cursor(Om.head, Om.assoc);
+               aD = kD.empty ? kD : cD.n.cursor(kD.head, kD.assoc);
```

#### 592. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12275` → after: `L12275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12275) · [Before (L12275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12275)

```diff
-               iy: Xm
+               zy: mD
```

#### 593. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12281-L12282` → after: `L12281-L12282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12281-L12282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12281-L12282) · [Before (L12281-L12282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12281-L12282)

```diff
-             for (let Xm of MX.forRange(mm, "cm-selectionHandle cm-selectionHandle-start", am.m.cursor(Qm.from, 1))) xm.push(Xm);
-             for (let Xm of MX.forRange(mm, "cm-selectionHandle cm-selectionHandle-end", am.m.cursor(Qm.to, 1))) xm.push(Xm)
+             for (let mD of fm.forRange(DD, "cm-selectionHandle cm-selectionHandle-start", cD.n.cursor(aD.from, 1))) ED.push(mD);
+             for (let mD of fm.forRange(DD, "cm-selectionHandle cm-selectionHandle-end", cD.n.cursor(aD.to, 1))) ED.push(mD)
```

#### 594. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12289` → after: `L12289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12289) · [Before (L12289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12289)

```diff
-       QO = am.x.highest(SX.theme({
+       ak = cD.u.highest(Gm.theme({
```

#### 595. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12306` → after: `L12306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12306) · [Before (L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12306)

```diff
-       aO = am.J.define({
+       ck = cD.E.define({
```

#### 596. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12309` → after: `L12309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12309) · [Before (L12309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12309)

```diff
-       XO = am.K.define({
+       mk = cD.F.define({
```

#### 597. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12406` → after: `L12406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12406) · [Before (L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12406)

```diff
-         let xm = new am.B,
+         let ED = new cD.x,
```

#### 598. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12414` → after: `L12414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12414) · [Before (L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12414)

```diff
-             let Qm = mm.yxm;
+             let aD = DD.YED;
```

#### 599. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12421` → after: `L12421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12421) · [Before (L12421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12421)

```diff
-               of Qm) Xm = Math.max(mm.state.doc.lineAt(Xm).from, Xm - xm), Om = Math.min(mm.state.doc.lineAt(Om).to, Om + xm), am.length && am[am.length - 1].to >= Xm ? am[am.length - 1].to = Om : am.push({
+               of aD) mD = Math.max(DD.state.doc.lineAt(mD).from, mD - ED), kD = Math.min(DD.state.doc.lineAt(kD).to, kD + ED), cD.length && cD[cD.length - 1].to >= mD ? cD[cD.length - 1].to = kD : cD.push({
```

#### 600. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12437` → after: `L12437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12437) · [Before (L12437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12437)

```diff
-         for (let Xm of mm.yxm) {
+         for (let mD of DD.YED) {
```

#### 601. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12499` → after: `L12499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12499) · [Before (L12499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12499)

```diff
-     const eO = am.s.define({
+     const Sk = cD.p.define({
```

#### 602. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12501` → after: `L12501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12501) · [Before (L12501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12501)

```diff
-         let xm = (0, am.Y)(mm, {
+         let ED = (0, cD.Q)(DD, {
```

#### 603. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12510` → after: `L12510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12510) · [Before (L12510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12510)

```diff
-             yO = null != (null !== (mm = xm.tabSize) && void 0 !== mm ? mm : xm.MozTabSize)
+             yk = null != (null !== (DD = ED.tabSize) && void 0 !== DD ? DD : ED.MozTabSize)
```

#### 604. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12521` → after: `L12521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12521) · [Before (L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12521)

```diff
-           this.view = mm, this.hx = fm.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(mm.state.facet(eO)), this.hx = this.decorator.createDeco(mm)
+           this.view = DD, this.AE = rD.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(DD.state.facet(Sk)), this.AE = this.decorator.createDeco(DD)
```

#### 605. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12529` → after: `L12529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12529) · [Before (L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12529)

```diff
-               } = Qm.state, nm = (0, am.Q)(xm[0], 0);
+               } = aD.state, TD = (0, cD.L)(ED[0], 0);
```

#### 606. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12533` → after: `L12533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12533) · [Before (L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12533)

```diff
-                   nm = (0, am.$)(mm.text, xm, Xm - mm.from);
+                   TD = (0, cD.U)(DD.text, ED, mD - DD.from);
```

#### 607. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12547` → after: `L12547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12547) · [Before (L12547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12547)

```diff
-           mm.startState.facet(eO) != xm ? (this.decorator = this.makeDecorator(xm), this.hx = this.decorator.createDeco(mm.view)) : this.hx = this.decorator.updateDeco(mm, this.hx)
+           DD.startState.facet(Sk) != ED ? (this.decorator = this.makeDecorator(ED), this.AE = this.decorator.createDeco(DD.view)) : this.AE = this.decorator.updateDeco(DD, this.AE)
```

#### 608. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12550` → after: `L12550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12550) · [Before (L12550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12550)

```diff
-         hx: mm => mm.hx
+         AE: DD => DD.AE
```

#### 609. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12599` → after: `L12599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12599) · [Before (L12599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12599)

```diff
-           this.hx = this.getDeco(mm)
+           this.AE = this.getDeco(DD)
```

#### 610. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12602` → after: `L12602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12602) · [Before (L12602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12602)

```diff
-           (mm.docChanged || mm.selectionSet) && (this.hx = this.getDeco(mm.view))
+           (DD.docChanged || DD.selectionSet) && (this.AE = this.getDeco(DD.view))
```

#### 611. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12607` → after: `L12607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12607) · [Before (L12607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12607)

```diff
-           for (let am of mm.state.selection.iy) {
+           for (let cD of DD.state.selection.zy) {
```

#### 612. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12614` → after: `L12614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12614) · [Before (L12614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12614)

```diff
-         hx: mm => mm.hx
+         AE: DD => DD.AE
```

#### 613. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12654` → after: `L12654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12654) · [Before (L12654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12654)

```diff
-         hx: mm => mm.hx
+         AE: DD => DD.AE
```

#### 614. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12672` → after: `L12672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12672) · [Before (L12672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12672)

```diff
-         }(mm, xm.clientX) : (0, am.$)(Xm.text, mm.state.tabSize, Qm - Xm.from);
+         }(DD, ED.clientX) : (0, cD.U)(mD.text, DD.state.tabSize, aD - mD.from);
```

#### 615. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12707` → after: `L12707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12707) · [Before (L12707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12707)

```diff
-                 Qm.length <= Ym && nm.push(am.m.range(Qm.from + gm, Qm.to + Ym))
+                 aD.length <= nD && TD.push(cD.n.range(aD.from + vD, aD.to + nD))
```

#### 616. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12714-L12715` → after: `L12714-L12715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12714-L12715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12714-L12715) · [Before (L12714-L12715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12714-L12715)

```diff
-                   Xm = (0, am.db)(Qm.text, gm, mm.tabSize, !0);
-                 if (Xm < 0) nm.push(am.m.cursor(Qm.to));
+                   mD = (0, cD._)(aD.text, vD, DD.tabSize, !0);
+                 if (mD < 0) TD.push(cD.n.cursor(aD.to));
```

#### 617. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12717-L12718` → after: `L12717-L12718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12717-L12718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12717-L12718) · [Before (L12717-L12718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12717-L12718)

```diff
-                   let xm = (0, am.db)(Qm.text, Ym, mm.tabSize);
-                   nm.push(am.m.range(Qm.from + Xm, Qm.from + xm))
+                   let ED = (0, cD._)(aD.text, nD, DD.tabSize);
+                   TD.push(cD.n.range(aD.from + mD, aD.from + ED))
```

#### 618. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12724` → after: `L12724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12724) · [Before (L12724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12724)

```diff
-           return Ym.length ? nm ? am.m.create(Ym.concat(Xm.iy)) : am.m.create(Ym) : Xm
+           return nD.length ? TD ? cD.n.create(nD.concat(mD.zy)) : cD.n.create(nD) : mD
```

#### 619. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12768` → after: `L12768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12768) · [Before (L12768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12768)

```diff
-         return (null === (xm = mm.plugin(am)) || void 0 === xm ? void 0 : xm.isDown) ? rO : null
+         return (null === (ED = DD.plugin(cD)) || void 0 === ED ? void 0 : ED.isDown) ? Kk : null
```

#### 620. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12817` → after: `L12817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12817) · [Before (L12817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12817)

```diff
-     const hO = am.s.define({
+     const Bk = cD.p.define({
```

#### 621. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12965` → after: `L12965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12965) · [Before (L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12965)

```diff
-               Dm = null !== (xm = UO.get(cm)) && void 0 !== xm ? xm : em.bottom - em.top,
+               jD = null !== (ED = Jk.get(sD)) && void 0 !== ED ? ED : yD.bottom - yD.top,
```

#### 622. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L12982` → after: `L12982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L12982) · [Before (L12982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L12982)

```diff
-               for (let mm of nm) mm.left < km && mm.right > tm && mm.top < Zm + Dm && mm.bottom > Zm && (Zm = Jm ? mm.top - Dm - 2 - bm : mm.bottom + bm + 2);
+               for (let DD of TD) DD.left < AD && DD.right > bD && DD.top < MD + jD && DD.bottom > MD && (MD = WD ? DD.top - jD - 2 - CD : DD.bottom + CD + 2);
```

#### 623. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13076` → after: `L13076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13076) · [Before (L13076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13076)

```diff
-       BO = am.s.define({
+       ik = cD.p.define({
```

#### 624. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13079` → after: `L13079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13079) · [Before (L13079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13079)

```diff
-       pO = am.s.define({
+       zk = cD.p.define({
```

#### 625. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13136` → after: `L13136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13136) · [Before (L13136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13136)

```diff
-           return null !== (xm = mm.end) && void 0 !== xm ? xm : mm.pos
+           return null !== (ED = DD.end) && void 0 !== ED ? ED : DD.pos
```

#### 626. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13178` → after: `L13178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13178) · [Before (L13178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13178)

```diff
-           Xm = xm.x < Qm.left ? -nm : nm
+           mD = ED.x < aD.left ? -TD : TD
```

#### 627. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13187` → after: `L13187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13187) · [Before (L13187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13187)

```diff
-               effects: this.setHover.of(Array.isArray(Qm) ? Qm : [Qm])
+               effects: this.setHover.of(Array.isArray(aD) ? aD : [aD])
```

#### 628. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13191` → after: `L13191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13191) · [Before (L13191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13191)

```diff
-           effects: this.setHover.of(Array.isArray(Om) ? Om : [Om])
+           effects: this.setHover.of(Array.isArray(kD) ? kD : [kD])
```

#### 629. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13226-L13227` → after: `L13226-L13227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13226-L13227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13226-L13227) · [Before (L13226-L13227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13226-L13227)

```diff
-           } = am[0] || this.pending, Om = null !== (Qm = null === (xm = am[0]) || void 0 === xm ? void 0 : xm.end) && void 0 !== Qm ? Qm : Xm;
-           (Xm == Om ? this.view.posAtCoords(this.lastMove) == Xm : function(mm, xm, Qm, am, Xm) {
+           } = cD[0] || this.pending, kD = null !== (aD = null === (ED = cD[0]) || void 0 === ED ? void 0 : ED.end) && void 0 !== aD ? aD : mD;
+           (mD == kD ? this.view.posAtCoords(this.lastMove) == mD : function(DD, ED, aD, cD, mD) {
```

#### 630. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13271-L13272` → after: `L13271-L13272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13271-L13272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13271-L13272) · [Before (L13271-L13272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13271-L13272)

```diff
-         Qm = am.J.define(),
-         Xm = am.K.define({
+         aD = cD.E.define(),
+         mD = cD.F.define({
```

#### 631. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13278` → after: `L13278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13278) · [Before (L13278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13278)

```diff
-                 let mm = Xm.changes.mapPos(Qm.pos, -1, am.u.TrackDel);
+                 let DD = mD.changes.mapPos(aD.pos, -1, cD.t.TrackDel);
```

#### 632. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13303-L13304` → after: `L13303-L13304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13303-L13304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13303-L13304) · [Before (L13303-L13304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13303-L13304)

```diff
-     const zO = am.J.define();
-     const LO = am.s.define({
+     const gk = cD.E.define();
+     const Zk = cD.p.define({
```

#### 633. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13339` → after: `L13339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13339) · [Before (L13339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13339)

```diff
-             gm < 0 ? (xm = Qm(mm.view), nm.push(xm)) : (xm = this.panels[gm], xm.update && xm.update(mm)), am.push(xm), (xm.top ? Xm : Om).push(xm)
+             vD < 0 ? (ED = aD(DD.view), TD.push(ED)) : (ED = this.panels[vD], ED.update && ED.update(DD)), cD.push(ED), (ED.top ? mD : kD).push(ED)
```

#### 634. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13396` → after: `L13396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13396) · [Before (L13396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13396)

```diff
-     const xn = am.s.define({
+     const aT = cD.p.define({
```

#### 635. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13405-L13407` → after: `L13405-L13407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13405-L13407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13405-L13407) · [Before (L13405-L13407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13405-L13407)

```diff
-             if (am = (0, ym.b)("form"), xm.input) {
-               let mm = (0, ym.b)("input", xm.input);
-               /^(text|password|number|email|tel|url)$/.test(mm.type) && mm.classList.add("cm-textfield"), mm.name || (mm.name = "input"), am.appendChild((0, ym.b)("label", (xm.label || "") + ": ", mm))
+             if (cD = (0, uD.e)("form"), ED.input) {
+               let DD = (0, uD.e)("input", ED.input);
+               /^(text|password|number|email|tel|url)$/.test(DD.type) && DD.classList.add("cm-textfield"), DD.name || (DD.name = "input"), cD.appendChild((0, uD.e)("label", (ED.label || "") + ": ", DD))
```

#### 636. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13409` → after: `L13409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13409) · [Before (L13409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13409)

```diff
-             am.appendChild(document.createTextNode(" ")), am.appendChild((0, ym.b)("button", {
+             cD.appendChild(document.createTextNode(" ")), cD.appendChild((0, uD.e)("button", {
```

#### 637. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13423` → after: `L13423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13423) · [Before (L13423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13423)

```diff
-           let Om = (0, ym.b)("div", am, (0, ym.b)("button", {
+           let kD = (0, uD.e)("div", cD, (0, uD.e)("button", {
```

#### 638. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13448` → after: `L13448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13448) · [Before (L13448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13448)

```diff
-         effects: am.J.appendConfig.of(an.init((() => [Om])))
+         effects: cD.E.appendConfig.of(mT.init((() => [kD])))
```

#### 639. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13460` → after: `L13460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13460) · [Before (L13460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13460)

```diff
-     const an = am.K.define({
+     const mT = cD.F.define({
```

#### 640. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13468-L13470` → after: `L13468-L13470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13468-L13470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13468-L13470) · [Before (L13468-L13470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13468-L13470)

```diff
-       Xn = am.J.define(),
-       On = am.J.define();
-     class nn extends am.G {
+       kT = cD.E.define(),
+       TT = cD.E.define();
+     class vT extends cD.A {
```

#### 641. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13479-L13481` → after: `L13479-L13481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13479-L13481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13479-L13481) · [Before (L13479-L13481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13479-L13481)

```diff
-     nn.prototype.elementClass = "", nn.prototype.toDOM = void 0, nn.prototype.mapMode = am.u.TrackBefore, nn.prototype.startSide = nn.prototype.endSide = -1, nn.prototype.point = !0;
-     const gn = am.s.define(),
-       Yn = am.s.define(),
+     vT.prototype.elementClass = "", vT.prototype.toDOM = void 0, vT.prototype.mapMode = cD.t.TrackBefore, vT.prototype.startSide = vT.prototype.endSide = -1, vT.prototype.point = !0;
+     const nT = cD.p.define(),
+       sT = cD.p.define(),
```

#### 642. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13486` → after: `L13486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13486) · [Before (L13486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13486)

```diff
-         markers: () => am.C.empty,
+         markers: () => cD.z.empty,
```

#### 643. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13495` → after: `L13495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13495) · [Before (L13495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13495)

```diff
-       cn = am.s.define();
+       uT = cD.p.define();
```

#### 644. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13503` → after: `L13503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13503) · [Before (L13503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13503)

```diff
-     const yn = am.s.define({
+     const ST = cD.p.define({
```

#### 645. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13536` → after: `L13536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13536) · [Before (L13536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13536)

```diff
-         let Qm = am.C.iter(this.view.state.facet(gn), this.view.viewport.from),
+         let aD = cD.z.iter(this.view.state.facet(nT), this.view.viewport.from),
```

#### 646. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13560` → after: `L13560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13560) · [Before (L13560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13560)

```diff
-           Xm = mm.docChanged || mm.heightChanged || mm.viewportChanged || !am.C.eq(mm.startState.facet(gn), mm.state.facet(gn), mm.view.viewport.from, mm.view.viewport.to);
+           mD = DD.docChanged || DD.heightChanged || DD.viewportChanged || !cD.z.eq(DD.startState.facet(nT), DD.state.facet(nT), DD.view.viewport.from, DD.view.viewport.to);
```

#### 647. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13597` → after: `L13597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13597) · [Before (L13597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13597)

```diff
-       return Array.isArray(mm) ? mm : [mm]
+       return Array.isArray(DD) ? DD : [DD]
```

#### 648. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13605` → after: `L13605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13605) · [Before (L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13605)

```diff
-         this.gutter = mm, this.height = Qm, this.i = 0, this.cursor = am.C.iter(mm.markers, xm.from)
+         this.gutter = DD, this.height = aD, this.i = 0, this.cursor = cD.z.iter(DD.markers, ED.from)
```

#### 649. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13664` → after: `L13664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13664) · [Before (L13664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13664)

```diff
-         return !am.C.eq(this.markers, xm, Qm.from, Qm.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(mm)
+         return !cD.z.eq(this.markers, ED, aD.from, aD.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(DD)
```

#### 650. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13716-L13719` → after: `L13716-L13719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13716-L13719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13716-L13719) · [Before (L13716-L13719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13716-L13719)

```diff
-     const tn = am.s.define(),
-       Jn = am.s.define(),
-       An = am.s.define({
-         combine: mm => (0, am.Y)(mm, {
+     const wT = cD.p.define(),
+       MT = cD.p.define(),
+       AT = cD.p.define({
+         combine: DD => (0, cD.Q)(DD, {
```

#### 651. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13765` → after: `L13765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13765) · [Before (L13765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13765)

```diff
-         return Qm == mm.number ? mm : new Zn(Qm)
+         return aD == DD.number ? DD : new PT(aD)
```

#### 652. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13789` → after: `L13789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13789) · [Before (L13789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13789)

```diff
-         for (let am of mm.selection.iy) {
+         for (let cD of DD.selection.zy) {
```

#### 653. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13793` → after: `L13793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13793) · [Before (L13793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13793)

```diff
-         return am.C.of(xm)
+         return cD.z.of(ED)
```

#### 654. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13800` → after: `L13800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13800) · [Before (L13800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13800)

```diff
-   55109: (mm, xm, Qm) => {
+   55549: (DD, ED, aD) => {
```

#### 655. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13802-L13803` → after: `L13802-L13804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13802-L13804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13802-L13804) · [Before (L13802-L13803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13802-L13803)

```diff
-       A: () => bm,
-       e: () => am,
+       b: () => cD,
+       f: () => SD,
+       h: () => TD,
```

#### 656. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13807-L13808` → after: `L13807-L13808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13807-L13808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13807-L13808) · [Before (L13807-L13808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13807-L13808)

```diff
-       o: () => cm,
-       r: () => hm,
+       p: () => qD,
+       t: () => JD,
```

#### 657. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13949` → after: `L13949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13949) · [Before (L13949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13949)

```diff
-           for (let [mm, xm] of Xm) this.props["number" == typeof mm ? mm : mm.id] = xm
+           for (let [DD, ED] of mD) this.props["number" == typeof DD ? DD : DD.id] = ED
```

#### 658. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13989` → after: `L13989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L13989) · [Before (L13989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L13989)

```diff
-           for (let Om = am instanceof Jm ? am : am.context.parent; Om; Om = Om.parent)
+           for (let kD = cD instanceof WD ? cD : cD.context.parent; kD; kD = kD.parent)
```

#### 659. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14059` → after: `L14059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14059) · [Before (L14059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14059)

```diff
-               throw new RangeError(`Unrecognized record size: ${Sm}`)
+               throw new RangeError(`Unrecognized record size: ${ND}`)
```

#### 660. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14074` → after: `L14074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14074) · [Before (L14074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14074)

```diff
-                 am = Vm >= Ym ? Vm : -1,
+                 cD = FD >= nD ? FD : -1,
```

#### 661. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14153` → after: `L14153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14153) · [Before (L14153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14153)

```diff
-             mm: for (let Om = Qm.pos - mm; Qm.pos > Om;) {
+             DD: for (let kD = aD.pos - DD; aD.pos > kD;) {
```

#### 662. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14172` → after: `L14172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14172) · [Before (L14172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14172)

```diff
-             return (xm < 0 || am == mm) && (Km.size = am, Km.start = Xm, Km.skip = nm), Km.size > 4 ? Km : void 0
+             return (ED < 0 || cD == DD) && (ID.size = cD, ID.start = mD, ID.skip = TD), ID.size > 4 ? ID : void 0
```

#### 663. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14189` → after: `L14189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14189) · [Before (L14189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14189)

```diff
-             } else - 3 == nm ? ym = am : -4 == nm && (em = am);
+             } else - 3 == TD ? uD = cD : -4 == TD && (yD = cD);
```

#### 664. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14195` → after: `L14195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14195) · [Before (L14195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14195)

```diff
-           let Sm = null !== (xm = mm.length) && void 0 !== xm ? xm : km.length ? om[0] + km[0].length : 0;
+           let ND = null !== (ED = DD.length) && void 0 !== ED ? ED : AD.length ? PD[0] + AD[0].length : 0;
```

#### 665. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14287` → after: `L14287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14287) · [Before (L14287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14287)

```diff
-       for (var Xm; mm.from == mm.to || (Qm < 1 ? mm.from >= xm : mm.from > xm) || (Qm > -1 ? mm.to <= xm : mm.to < xm);) {
+       for (var mD; DD.from == DD.to || (aD < 1 ? DD.from >= ED : DD.from > ED) || (aD > -1 ? DD.to <= ED : DD.to < ED);) {
```

#### 666. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14369` → after: `L14369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14369) · [Before (L14369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14369)

```diff
-               return Xm & Fm.IncludeAnonymous || !Ym.type.isAnonymous ? Ym : Ym.nextChild(xm < 0 ? Km.children.length - 1 : 0, xm, Qm, am, Xm)
+               return mD & SD.IncludeAnonymous || !nD.type.isAnonymous ? nD : nD.nextChild(ED < 0 ? ID.children.length - 1 : 0, ED, aD, cD, mD)
```

#### 667. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14373` → after: `L14373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14373) · [Before (L14373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14373)

```diff
-           if (mm = Om.index >= 0 ? Om.index + xm : xm < 0 ? -1 : Om._parent._tree.children.length, Om = Om._parent, !Om) return null
+           if (DD = kD.index >= 0 ? kD.index + ED : ED < 0 ? -1 : kD._parent._tree.children.length, kD = kD._parent, !kD) return null
```

#### 668. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14401` → after: `L14401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14401) · [Before (L14401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14401)

```diff
-             if ((xm > 0 || Om ? mm <= Xm : mm < Xm) && (xm < 0 || Om ? am >= Xm : am > Xm)) return new Jm(Qm.tree, Qm.overlay[0].from + this.from, -1, this)
+             if ((ED > 0 || kD ? DD <= mD : DD < mD) && (ED < 0 || kD ? cD >= mD : cD > mD)) return new WD(aD.tree, aD.overlay[0].from + this.from, -1, this)
```

#### 669. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14439` → after: `L14439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14439) · [Before (L14439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14439)

```diff
-         if (Xm.type.is(xm) && Om.push(Xm.node), !Xm.nextSibling()) return null == am ? Om : []
+         if (mD.type.is(ED) && kD.push(mD.node), !mD.nextSibling()) return null == cD ? kD : []
```

#### 670. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14550` → after: `L14550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14550) · [Before (L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14550)

```diff
-       return am ? Xm[xm] = am : Xm.splice(xm, 1), new Tm(Xm, Qm)
+       return cD ? mD[ED] = cD : mD.splice(ED, 1), new GD(mD, aD)
```

#### 671. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14687` → after: `L14687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14687) · [Before (L14687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14687)

```diff
-           (this.from == this.to || (xm < 1 ? this.from >= mm : this.from > mm) || (xm > -1 ? this.to <= mm : this.to < mm)) && this.parent(););
+           (this.from == this.to || (ED < 1 ? this.from >= DD : this.from > DD) || (ED > -1 ? this.to <= DD : this.to < DD)) && this.parent(););
```

#### 672. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14696` → after: `L14696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14696) · [Before (L14696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14696)

```diff
-         if (mm && mm.context == this.buffer) mm: for (let am = this.index, Xm = this.stack.length; Xm >= 0;) {
+         if (DD && DD.context == this.buffer) DD: for (let cD = this.index, mD = this.stack.length; mD >= 0;) {
```

#### 673. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14902` → after: `L14902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14902) · [Before (L14902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14902)

```diff
-   55115: (mm, xm, Qm) => {
+   55552: (DD, ED, aD) => {
```

#### 674. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14905-L14907` → after: `L14906-L14907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14906-L14907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14906-L14907) · [Before (L14905-L14907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14905-L14907)

```diff
-       i: () => Ym,
-       j: () => ym,
-       k: () => sm
+       f: () => uD,
+       j: () => HD
```

#### 675. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14909` → after: `L14909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14909) · [Before (L14909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14909)

```diff
-     var am = Qm(55109);
+     var cD = aD(55549);
```

#### 676. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14919` → after: `L14919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14919) · [Before (L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14919)

```diff
-         for (let xm of this.modified) xm.name && (mm = `${xm.name}(${mm})`);
+         for (let ED of this.modified) ED.name && (DD = `${ED.name}(${DD})`);
```

#### 677. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14923` → after: `L14923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/365.js#L14923) · [Before (L14923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/365.js#L14923)

```diff
-         let Qm = "string" == typeof mm ? mm : "?";
+         let aD = "string" == typeof DD ? DD : "?";
```
